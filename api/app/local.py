"""Single-user development workspace. Only exposed by explicit local opt-in."""

import io
import json
import os
import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager
from datetime import date
from decimal import ROUND_HALF_UP, Decimal
from pathlib import Path
from typing import Annotated, Literal
from xml.sax.saxutils import escape

from fastapi import APIRouter, HTTPException, Request, Response
from pydantic import BaseModel, BeforeValidator, Field, StringConstraints
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from .calculations import (
    CENT,
    EstimateLine,
    PreviewRequest,
    Quantity,
    UnitPrice,
    preview_estimate,
    require_decimal_string,
)

router = APIRouter(prefix="/api/v1/local", tags=["Espacio local"])
Name = Annotated[
    str, StringConstraints(strip_whitespace=True, min_length=1, max_length=160)
]
Unit = Literal["m²", "m³", "m", "pieza", "jornal"]
Scope = Literal["Completo", "Mano de obra", "Material"]
CONCEPTS = {
    "Muro de block": ("m²",),
    "Losa": ("m²", "m³"),
    "Piso o firme": ("m²", "m"),
    "Barda de piedra": ("m³", "m²"),
    "Colocación de azulejo": ("m²",),
    "Revoque o aplanado": ("m²",),
    "Demolición": ("m²", "m³", "pieza"),
    "Cimentación": ("m³", "pieza"),
}
SCHEMA = """
create table if not exists clients(id integer primary key, name text not null);
create table if not exists projects(
    id integer primary key, name text not null, client_id integer references clients(id)
);
create table if not exists estimates(
    id integer primary key, name text not null, project_id integer not null references projects(id)
);
create table if not exists items(
    id integer primary key, estimate_id integer not null references estimates(id),
    name text not null, unit text not null, quantity text not null,
    unit_price text not null, amount text not null, source text not null, detail text
);
create table if not exists rules(
    id integer primary key, concept text not null, unit text not null, scope text not null,
    specification text not null, tiers text not null, unique(concept, unit, scope, specification)
);
create table if not exists quotes(
    id integer primary key, estimate_id integer not null references estimates(id),
    version integer not null, total text not null, created_at text not null default current_timestamp,
    snapshot text not null, pdf blob not null, unique(estimate_id, version)
);
create table if not exists estimate_adjustments(
    estimate_id integer primary key references estimates(id), discount text not null,
    overhead text not null, tax text not null
);
create table if not exists estimate_terms(
    estimate_id integer primary key references estimates(id), issuer text not null,
    valid_until text, conditions text not null
);
"""


@contextmanager
def database(request: Request, *, write: bool = False) -> Iterator[sqlite3.Connection]:
    if os.environ.get("OBRACOST_LOCAL_WORKSPACE") != "1" or request.client.host not in {
        "127.0.0.1",
        "::1",
    }:
        raise HTTPException(404, "El espacio local no está disponible.")
    if request.url.hostname not in {"localhost", "127.0.0.1", "::1"}:
        raise HTTPException(403, "El espacio local requiere una dirección de loopback.")
    origin = request.headers.get("origin")
    web_origins = os.environ.get(
        "OBRACOST_WEB_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
    )
    if origin and origin not in {entry.strip() for entry in web_origins.split(",")}:
        raise HTTPException(403, "Origen no autorizado para el espacio local.")
    path = Path(os.environ.get("OBRACOST_LOCAL_DB", ".local/obracost.sqlite3"))
    path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(path, timeout=10)
    connection.row_factory = sqlite3.Row
    try:
        connection.execute("pragma foreign_keys=on")
        connection.executescript(SCHEMA)
        if write:
            connection.execute("begin immediate")
        with connection:
            yield connection
    finally:
        connection.close()


class Named(BaseModel):
    name: Name


class NewProject(Named):
    client_id: int


class NewEstimate(Named):
    project_id: int


Percentage = Annotated[
    Decimal,
    Field(ge=0, le=100, decimal_places=2),
    BeforeValidator(require_decimal_string),
]


class Adjustments(BaseModel):
    discount: Percentage
    overhead: Percentage
    tax: Percentage


class Measurement(BaseModel):
    length: Quantity
    width: Quantity
    depth: Quantity | None = None
    opening: Quantity | None = None


class RevisedQuantity(BaseModel):
    quantity: Quantity


class Terms(BaseModel):
    issuer: Annotated[str, StringConstraints(strip_whitespace=True, max_length=120)] = (
        ""
    )
    valid_until: date | None = None
    conditions: Annotated[
        str, StringConstraints(strip_whitespace=True, max_length=1500)
    ] = ""


class Selection(BaseModel):
    concept: Name
    unit: Unit
    scope: Scope
    specification: Annotated[
        str, StringConstraints(strip_whitespace=True, max_length=80)
    ] = ""


class Tier(BaseModel):
    upper: Quantity | None = None
    rate: UnitPrice


class NewRule(Selection):
    tiers: Annotated[list[Tier], Field(min_length=1, max_length=12)]


class Suggestion(Selection):
    quantity: Quantity


class NewItem(BaseModel):
    name: Name
    unit: Unit
    quantity: Quantity
    unit_price: UnitPrice | None = None
    suggestion: Selection | None = None


def rows(db, sql, parameters=()):
    return [dict(row) for row in db.execute(sql, parameters)]


def need(db, sql, parameters, message):
    row = db.execute(sql, parameters).fetchone()
    if row is None:
        raise HTTPException(404, message)
    return dict(row)


def valid_concept(selection: Selection):
    if selection.unit not in CONCEPTS.get(selection.concept, ()):
        raise HTTPException(422, "La unidad no corresponde al concepto elegido.")


def compute_suggestion(db, selection: Selection, quantity: Decimal):
    valid_concept(selection)
    rule = db.execute(
        "select * from rules where concept=? and unit=? and scope=? and specification=?",
        (
            selection.concept,
            selection.unit,
            selection.scope,
            selection.specification.casefold(),
        ),
    ).fetchone()
    if rule is None:
        raise HTTPException(
            404,
            "No hay una tarifa para ese concepto, unidad, alcance y especificación.",
        )
    left = quantity
    previous = Decimal(0)
    total = Decimal(0)
    components = []
    for tier in json.loads(rule["tiers"]):
        upper = Decimal(tier["upper"]) if tier["upper"] is not None else None
        consumed = min(left, upper - previous) if upper is not None else left
        rate = Decimal(tier["rate"])
        amount = (consumed * rate).quantize(CENT, rounding=ROUND_HALF_UP)
        total += amount
        components.append(
            {"quantity": str(consumed), "rate": str(rate), "amount": str(amount)}
        )
        left -= consumed
        if not left:
            break
        previous = upper
    return {
        "rule_id": rule["id"],
        "quantity": str(quantity),
        "amount": str(total),
        "scope": rule["scope"],
        "specification": rule["specification"],
        "unit_price": str(
            (total / quantity).quantize(Decimal("0.0001"), rounding=ROUND_HALF_UP)
        ),
        "components": components,
    }


@router.get("/workspace")
def workspace(request: Request):
    with database(request) as db:
        return {
            "clients": rows(db, "select * from clients order by id desc"),
            "projects": rows(
                db,
                """
                select projects.*, clients.name as client from projects
                left join clients on clients.id=projects.client_id order by projects.id desc
            """,
            ),
            "estimates": rows(
                db,
                """
                select estimates.*, projects.name as project,
                    (select count(*) from items where estimate_id=estimates.id) as count
                from estimates join projects on projects.id=estimates.project_id order by estimates.id desc
            """,
            ),
            "rules": [
                {**row, "tiers": json.loads(row["tiers"])}
                for row in rows(db, "select * from rules order by id desc")
            ],
            "concepts": CONCEPTS,
        }


@router.post("/clients", status_code=201)
def create_client(request: Request, payload: Named):
    with database(request, write=True) as db:
        return {
            "id": db.execute(
                "insert into clients(name) values (?)", (payload.name,)
            ).lastrowid
        }


@router.post("/projects", status_code=201)
def create_project(request: Request, payload: NewProject):
    with database(request, write=True) as db:
        need(
            db,
            "select id from clients where id=?",
            (payload.client_id,),
            "Cliente inexistente.",
        )
        cursor = db.execute(
            "insert into projects(name,client_id) values (?,?)",
            (payload.name, payload.client_id),
        )
        return {"id": cursor.lastrowid}


@router.post("/estimates", status_code=201)
def create_estimate(request: Request, payload: NewEstimate):
    with database(request, write=True) as db:
        need(
            db,
            "select id from projects where id=?",
            (payload.project_id,),
            "Obra inexistente.",
        )
        cursor = db.execute(
            "insert into estimates(name,project_id) values (?,?)",
            (payload.name, payload.project_id),
        )
        return {"id": cursor.lastrowid}


def estimate_detail(db, estimate_id):
    result = need(
        db,
        """
        select estimates.*, projects.name as project, clients.name as client
        from estimates join projects on projects.id=estimates.project_id
        left join clients on clients.id=projects.client_id where estimates.id=?
    """,
        (estimate_id,),
        "Presupuesto inexistente.",
    )
    items = rows(
        db, "select * from items where estimate_id=? order by id", (estimate_id,)
    )
    for item in items:
        item["detail"] = json.loads(item["detail"]) if item["detail"] else None
    subtotal = sum((Decimal(line["amount"]) for line in items), Decimal("0.00"))
    rule = db.execute(
        "select discount, overhead, tax from estimate_adjustments where estimate_id=?",
        (estimate_id,),
    ).fetchone()
    rates = dict(rule) if rule else dict.fromkeys(("discount", "overhead", "tax"), "0")
    terms = db.execute(
        "select issuer, valid_until, conditions from estimate_terms where estimate_id=?",
        (estimate_id,),
    ).fetchone()

    def percent(base: Decimal, key: str) -> Decimal:
        return (base * Decimal(rates[key]) / 100).quantize(CENT, rounding=ROUND_HALF_UP)

    discount = percent(subtotal, "discount")
    overhead = percent(subtotal - discount, "overhead")
    tax = percent(subtotal - discount + overhead, "tax")
    return {
        **result,
        "items": items,
        "subtotal": str(subtotal),
        "adjustments": rates,
        "terms": dict(terms) if terms else Terms().model_dump(mode="json"),
        "discount": str(discount),
        "overhead": str(overhead),
        "tax": str(tax),
        "total": str(subtotal - discount + overhead + tax),
        "quotes": rows(
            db,
            """
            select id, version, total, created_at from quotes where estimate_id=? order by version desc
        """,
            (estimate_id,),
        ),
    }


@router.get("/estimates/{estimate_id}")
def get_estimate(request: Request, estimate_id: int):
    with database(request) as db:
        return estimate_detail(db, estimate_id)


@router.post("/estimates/{estimate_id}/adjustments")
def save_adjustments(request: Request, estimate_id: int, payload: Adjustments):
    with database(request, write=True) as db:
        need(
            db,
            "select id from estimates where id=?",
            (estimate_id,),
            "Presupuesto inexistente.",
        )
        db.execute(
            """insert into estimate_adjustments(estimate_id,discount,overhead,tax) values (?,?,?,?)
            on conflict(estimate_id) do update set
            discount=excluded.discount, overhead=excluded.overhead, tax=excluded.tax""",
            (
                estimate_id,
                str(payload.discount),
                str(payload.overhead),
                str(payload.tax),
            ),
        )
        return estimate_detail(db, estimate_id)


@router.post("/estimates/{estimate_id}/terms")
def save_terms(request: Request, estimate_id: int, payload: Terms):
    with database(request, write=True) as db:
        need(
            db,
            "select id from estimates where id=?",
            (estimate_id,),
            "Presupuesto inexistente.",
        )
        db.execute(
            """insert into estimate_terms (estimate_id,issuer,valid_until,conditions) values (?,?,?,?)
            on conflict(estimate_id) do update set issuer=excluded.issuer,
            valid_until=excluded.valid_until, conditions=excluded.conditions""",
            (
                estimate_id,
                payload.issuer,
                payload.valid_until.isoformat() if payload.valid_until else None,
                payload.conditions,
            ),
        )
        return estimate_detail(db, estimate_id)


@router.post("/measurements")
def measure(request: Request, payload: Measurement):
    with database(request):
        amount = (payload.length * payload.width - (payload.opening or 0)) * (
            payload.depth or 1
        )
        rounded = amount.quantize(Decimal("0.0001"), rounding=ROUND_HALF_UP)
        if rounded <= 0 or rounded >= 100_000_000:
            raise HTTPException(422, "La cantidad queda fuera del rango permitido.")
        return {
            "quantity": format(rounded.normalize(), "f"),
            "unit": "m³" if payload.depth else "m²",
        }


@router.post("/rules", status_code=201)
def save_rule(request: Request, payload: NewRule):
    with database(request, write=True) as db:
        valid_concept(payload)
        upper_bounds = [tier.upper for tier in payload.tiers[:-1]]
        if payload.tiers[-1].upper is not None or any(
            bound is None for bound in upper_bounds
        ):
            raise HTTPException(422, "Solo el último tramo puede quedar sin límite.")
        if upper_bounds != sorted(set(upper_bounds)):
            raise HTTPException(422, "Los límites deben aumentar sin repetirse.")
        try:
            cursor = db.execute(
                "insert into rules(concept,unit,scope,specification,tiers) values (?,?,?,?,?)",
                (
                    payload.concept,
                    payload.unit,
                    payload.scope,
                    payload.specification.casefold(),
                    json.dumps(
                        [tier.model_dump(mode="json") for tier in payload.tiers]
                    ),
                ),
            )
        except sqlite3.IntegrityError as exc:
            raise HTTPException(
                409, "Ya existe una tarifa para esa combinación."
            ) from exc
        return {"id": cursor.lastrowid}


@router.post("/suggestions")
def suggest(request: Request, payload: Suggestion):
    with database(request) as db:
        return compute_suggestion(db, payload, payload.quantity)


@router.post("/estimates/{estimate_id}/items", status_code=201)
def add_item(request: Request, estimate_id: int, payload: NewItem):
    with database(request, write=True) as db:
        need(
            db,
            "select id from estimates where id=?",
            (estimate_id,),
            "Presupuesto inexistente.",
        )
        if payload.suggestion is not None:
            if (
                payload.suggestion.unit != payload.unit
                or payload.suggestion.concept != payload.name
            ):
                raise HTTPException(
                    422, "La sugerencia debe corresponder al concepto y unidad."
                )
            detail = compute_suggestion(db, payload.suggestion, payload.quantity)
            rate, amount, source = (
                detail["unit_price"],
                detail["amount"],
                "Tarifa por tramos",
            )
        elif payload.unit_price is not None:
            detail = None
            rate = str(payload.unit_price)
            amount = str(
                preview_estimate(
                    PreviewRequest(
                        lines=[
                            EstimateLine(
                                quantity=str(payload.quantity), unit_price=rate
                            )
                        ]
                    )
                ).subtotal
            )
            source = "Manual"
        else:
            raise HTTPException(422, "Captura un precio o aplica una tarifa.")
        cursor = db.execute(
            """
            insert into items(estimate_id,name,unit,quantity,unit_price,amount,source,detail)
            values (?,?,?,?,?,?,?,?)
        """,
            (
                estimate_id,
                payload.name,
                payload.unit,
                str(payload.quantity),
                rate,
                amount,
                source,
                json.dumps(detail) if detail else None,
            ),
        )
        return {"id": cursor.lastrowid}


@router.delete("/estimates/{estimate_id}/items/{item_id}", status_code=204)
def remove_item(request: Request, estimate_id: int, item_id: int):
    with database(request, write=True) as db:
        if not db.execute(
            "delete from items where estimate_id=? and id=?", (estimate_id, item_id)
        ).rowcount:
            raise HTTPException(404, "Partida inexistente.")
    return Response(status_code=204)


@router.post("/estimates/{estimate_id}/items/{item_id}/quantity")
def revise_quantity(
    request: Request, estimate_id: int, item_id: int, payload: RevisedQuantity
):
    with database(request, write=True) as db:
        line = need(
            db,
            "select * from items where estimate_id=? and id=?",
            (estimate_id, item_id),
            "Partida inexistente.",
        )
        detail = None
        rate = line["unit_price"]
        if line["detail"]:
            rule_id = json.loads(line["detail"])["rule_id"]
            rule = need(
                db, "select * from rules where id=?", (rule_id,), "Tarifa inexistente."
            )
            detail = compute_suggestion(
                db, Selection.model_validate(rule), payload.quantity
            )
            rate, amount = detail["unit_price"], detail["amount"]
        else:
            amount = str(
                preview_estimate(
                    PreviewRequest(
                        lines=[
                            EstimateLine(
                                quantity=str(payload.quantity), unit_price=rate
                            ),
                        ]
                    )
                ).subtotal
            )
        db.execute(
            "update items set quantity=?,unit_price=?,amount=?,detail=? where id=? and estimate_id=?",
            (
                str(payload.quantity),
                rate,
                amount,
                json.dumps(detail) if detail else None,
                item_id,
                estimate_id,
            ),
        )
        return estimate_detail(db, estimate_id)


def pdf_document(data, version):
    buffer = io.BytesIO()
    styles = getSampleStyleSheet()
    styles["Title"].textColor = colors.HexColor("#102B3A")
    col = [["Concepto", "Cantidad", "P. unitario*", "Importe"]]
    for line in data["items"]:
        description = escape(line["name"])
        if line["detail"]:
            scope = " · ".join(
                line["detail"][key]
                for key in ("scope", "specification")
                if line["detail"].get(key)
            )
            if scope:
                description += (
                    '<br/><font size="8" color="#526b79">' + escape(scope) + "</font>"
                )
        col.append(
            [
                Paragraph(description, styles["BodyText"]),
                f"{line['quantity']} {line['unit']}",
                f"${Decimal(line['unit_price']):,.4f}"
                if line["detail"]
                else f"${Decimal(line['unit_price']):,.2f}",
                f"${Decimal(line['amount']):,.2f}",
            ]
        )
    table = Table(col, colWidths=[235, 75, 95, 95], repeatRows=1)
    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#102B3A")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#CADAE3")),
                ("ALIGN", (1, 1), (-1, -1), "RIGHT"),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
            ]
        )
    )
    doc = SimpleDocTemplate(
        buffer, leftMargin=42, rightMargin=42, title="Cotización ObraCost"
    )
    adjustments = []
    for key, label, sign in (
        ("discount", "Descuento", "-"),
        ("overhead", "Indirectos", "+"),
        ("tax", "Impuesto", "+"),
    ):
        if Decimal(data[key]):
            adjustments.append(
                Paragraph(
                    f"{label}: {sign}${Decimal(data[key]):,.2f} MXN", styles["Normal"]
                )
            )
    terms = data["terms"]
    identification = []
    if terms["issuer"]:
        identification.append(
            Paragraph("Emisor: " + escape(terms["issuer"]), styles["Normal"])
        )
    if terms["valid_until"]:
        deadline = date.fromisoformat(terms["valid_until"]).strftime("%d/%m/%Y")
        identification.append(
            Paragraph("Vigencia hasta: " + deadline, styles["Normal"])
        )
    conditions = (
        [
            Spacer(1, 10),
            Paragraph("Condiciones", styles["Heading3"]),
            Paragraph(
                escape(terms["conditions"]).replace("\n", "<br/>"), styles["Normal"]
            ),
        ]
        if terms["conditions"]
        else []
    )
    doc.build(
        [
            Paragraph("ObraCost | Cotización", styles["Title"]),
            Paragraph(
                f"Folio OC-{data['id']:04d} · Versión {version}", styles["Normal"]
            ),
            *identification,
            Paragraph("Obra: " + escape(data["project"]), styles["Heading2"]),
            Paragraph(
                "Cliente: " + escape(data["client"] or "Sin asignar"), styles["Normal"]
            ),
            Paragraph(escape(data["name"]), styles["Normal"]),
            Spacer(1, 18),
            table,
            Spacer(1, 14),
            Paragraph(
                "*Precio promedio cuando se aplica una tarifa por tramos.",
                styles["Normal"],
            ),
            Spacer(1, 8),
            *(
                [
                    Paragraph(
                        f"Subtotal: ${Decimal(data['subtotal']):,.2f} MXN",
                        styles["Normal"],
                    )
                ]
                if adjustments
                else []
            ),
            *adjustments,
            Paragraph(f"Total: ${Decimal(data['total']):,.2f} MXN", styles["Heading2"]),
            *conditions,
        ]
    )
    return buffer.getvalue()


@router.post("/estimates/{estimate_id}/quotes", status_code=201)
def issue_quote(request: Request, estimate_id: int):
    with database(request, write=True) as db:
        data = estimate_detail(db, estimate_id)
        if not data["items"]:
            raise HTTPException(422, "Agrega una partida antes de emitir.")
        if not data["client"]:
            raise HTTPException(422, "La obra necesita un cliente para emitir.")
        version = data["quotes"][0]["version"] + 1 if data["quotes"] else 1
        del data["quotes"]
        snapshot = json.dumps(data, sort_keys=True)
        latest = db.execute(
            "select id, version, total, snapshot from quotes where estimate_id=? order by version desc limit 1",
            (estimate_id,),
        ).fetchone()
        if latest and json.loads(latest["snapshot"]) == data:
            return {key: latest[key] for key in ("id", "version", "total")}
        pdf = pdf_document(data, version)
        cursor = db.execute(
            """
            insert into quotes(estimate_id,version,total,snapshot,pdf) values (?,?,?,?,?)
        """,
            (estimate_id, version, data["total"], snapshot, pdf),
        )
        return {"id": cursor.lastrowid, "version": version, "total": data["total"]}


@router.get("/quotes/{quote_id}/pdf")
def download_quote(request: Request, quote_id: int):
    with database(request) as db:
        quote = need(
            db,
            "select pdf,version,estimate_id from quotes where id=?",
            (quote_id,),
            "Cotización inexistente.",
        )
        filename = f"OC-{quote['estimate_id']:04d}-v{quote['version']}.pdf"
        return Response(
            quote["pdf"],
            media_type="application/pdf",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Cache-Control": "no-store",
            },
        )
