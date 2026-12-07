import pytest
from fastapi.testclient import TestClient

from app.main import app

BASE = "/api/v1/local"


@pytest.mark.parametrize(
    ("concept", "unit"),
    [
        ("Muro de block", "m²"),
        ("Losa", "m²"),
        ("Piso o firme", "m²"),
        ("Barda de piedra", "m³"),
        ("Colocación de azulejo", "m²"),
        ("Revoque o aplanado", "m²"),
        ("Demolición", "pieza"),
        ("Cimentación", "m³"),
    ],
)
def test_catalog_applies_own_tariffs_without_crossing_units(
    monkeypatch, tmp_path, concept, unit
):
    monkeypatch.setenv("OBRACOST_LOCAL_WORKSPACE", "1")
    monkeypatch.setenv("OBRACOST_LOCAL_DB", str(tmp_path / "workspace.sqlite"))
    client = TestClient(app, base_url="http://127.0.0.1", client=("127.0.0.1", 50000))
    rule = {
        "concept": concept,
        "unit": unit,
        "scope": "Completo",
        "specification": "Especificación A",
    }
    response = client.post(BASE + "/rules", json={**rule, "tiers": [{"rate": "25.25"}]})
    assert response.status_code == 201
    matched = client.post(BASE + "/suggestions", json={**rule, "quantity": "3"})
    assert matched.json()["amount"] == "75.75"
    assert (
        client.post(
            BASE + "/suggestions", json={**rule, "quantity": "3", "unit": "jornal"}
        ).status_code
        == 422
    )


def test_local_workspace_requires_opt_in_and_loopback(monkeypatch, tmp_path):
    monkeypatch.delenv("OBRACOST_LOCAL_WORKSPACE", raising=False)
    monkeypatch.setenv("OBRACOST_LOCAL_DB", str(tmp_path / "workspace.sqlite"))
    local = TestClient(app, base_url="http://127.0.0.1", client=("127.0.0.1", 50000))
    assert local.get(BASE + "/workspace").status_code == 404
    monkeypatch.setenv("OBRACOST_LOCAL_WORKSPACE", "1")
    remote = TestClient(
        app, base_url="http://127.0.0.1", client=("192.168.0.20", 50000)
    )
    assert remote.get(BASE + "/workspace").status_code == 404
    assert (
        local.get(
            BASE + "/workspace", headers={"origin": "https://other.test"}
        ).status_code
        == 403
    )
    assert (
        local.get(BASE + "/workspace", headers={"host": "other.test"}).status_code
        == 403
    )


def test_quote_is_frozen_and_progressive_total_is_exact(monkeypatch, tmp_path):
    monkeypatch.setenv("OBRACOST_LOCAL_WORKSPACE", "1")
    monkeypatch.setenv("OBRACOST_LOCAL_DB", str(tmp_path / "workspace.sqlite"))
    client = TestClient(app, base_url="http://127.0.0.1", client=("127.0.0.1", 50000))

    def create(path, body):
        response = client.post(BASE + path, json=body)
        assert response.status_code == 201, response.text
        return response.json()

    customer = create("/clients", {"name": "Cliente de prueba"})
    project = create(
        "/projects", {"name": "Obra de prueba", "client_id": customer["id"]}
    )
    estimate = create("/estimates", {"name": "Muros", "project_id": project["id"]})
    path = f"/estimates/{estimate['id']}"
    selection = {"concept": "Muro de block", "unit": "m²", "scope": "Completo"}
    create(
        "/rules",
        {**selection, "tiers": [{"upper": "20", "rate": "580"}, {"rate": "520"}]},
    )
    assert (
        client.post(
            BASE + "/suggestions",
            json={
                **selection,
                "quantity": "32",
                "scope": "Material",
            },
        ).status_code
        == 404
    )
    suggestion = client.post(
        BASE + "/suggestions", json={**selection, "quantity": "32"}
    )
    assert suggestion.status_code == 200
    assert suggestion.json()["amount"] == "17840.00"
    create(
        path + "/items",
        {
            "name": "Muro de block",
            "unit": "m²",
            "quantity": "32",
            "suggestion": selection,
        },
    )
    first = create(path + "/quotes", {})
    pdf_path = f"{BASE}/quotes/{first['id']}/pdf"
    first_pdf = client.get(pdf_path).content
    assert first_pdf.startswith(b"%PDF")
    assert first["total"] == "17840.00"
    assert create(path + "/quotes", {}) == first
    item = client.get(BASE + path).json()["items"][0]
    changed = client.post(
        BASE + path + f"/items/{item['id']}/quantity", json={"quantity": "50"}
    )
    assert changed.json()["total"] == "27200.00"
    assert client.get(pdf_path).content == first_pdf
    client.post(BASE + path + f"/items/{item['id']}/quantity", json={"quantity": "32"})
    create(
        path + "/items",
        {"name": "Preparación", "unit": "pieza", "quantity": "1", "unit_price": "200"},
    )
    second = create(path + "/quotes", {})
    assert second["version"] == 2
    assert second["total"] == "18040.00"
    assert client.get(pdf_path).content == first_pdf
    reopened = TestClient(app, base_url="http://127.0.0.1", client=("127.0.0.1", 50000))
    assert reopened.get(BASE + path).json()["total"] == "18040.00"
    adjusted = client.post(
        BASE + path + "/adjustments",
        json={"discount": "10", "overhead": "5", "tax": "16"},
    )
    assert adjusted.status_code == 200
    assert adjusted.json()["subtotal"] == "18040.00"
    assert adjusted.json()["total"] == "19775.45"
    assert create(path + "/quotes", {})["total"] == adjusted.json()["total"]
    measurement = client.post(
        BASE + "/measurements", json={"length": "10", "width": "2", "depth": "0.3"}
    )
    assert measurement.json() == {"quantity": "6", "unit": "m³"}
