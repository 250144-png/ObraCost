import os
from collections.abc import AsyncIterator, Mapping
from dataclasses import dataclass
from typing import Annotated, Literal
from urllib.parse import urlencode
from uuid import UUID

import httpx
from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, StringConstraints

router = APIRouter(prefix="/api/v1", tags=["Espacios de trabajo"])
bearer = HTTPBearer(auto_error=False)
Name = Annotated[
    str, StringConstraints(strip_whitespace=True, min_length=1, max_length=160)
]


class NamedInput(BaseModel):
    name: Name


class ProjectInput(NamedInput):
    client_id: UUID


class NamedRecord(NamedInput):
    id: UUID


class OrganizationRecord(NamedRecord):
    role: Literal["owner", "member"]


class ProjectRecord(NamedRecord):
    client_id: UUID


@dataclass
class FetchResponse:
    status_code: int
    payload: object

    @property
    def is_success(self) -> bool:
        return 200 <= self.status_code < 300

    def json(self):
        return self.payload


class CloudflareFetchError(Exception):
    pass


class CloudflareRestClient:
    """Supabase REST client backed by the Workers Fetch API, not sockets."""

    def __init__(self, base_url: str, headers: dict[str, str]):
        self.base_url = base_url.rstrip("/")
        self.headers = headers

    async def request(
        self,
        method: str,
        path: str,
        *,
        params: dict[str, str] | None = None,
        headers: dict[str, str] | None = None,
        json: object = None,
    ) -> FetchResponse:
        from workers import fetch as worker_fetch

        url = f"{self.base_url}/{path.lstrip('/')}"
        if params:
            url += "?" + urlencode(params)
        request_headers = {**self.headers, **(headers or {})}
        body = None
        if json is not None:
            import json as json_module

            body = json_module.dumps(json, separators=(",", ":"))
            request_headers.setdefault("Content-Type", "application/json")
        try:
            response = await worker_fetch(
                url, method=method, headers=request_headers, body=body
            )
            response_text = await response.text()
        except Exception as exc:
            raise CloudflareFetchError from exc
        try:
            import json as json_module

            payload = json_module.loads(response_text)
        except ValueError:
            payload = None
        return FetchResponse(status_code=response.status, payload=payload)


async def supabase(
    request: Request,
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
) -> AsyncIterator[httpx.AsyncClient | CloudflareRestClient]:
    if credentials is None:
        raise HTTPException(
            401, "Inicia sesión para continuar.", headers={"WWW-Authenticate": "Bearer"}
        )
    worker_env = request.scope.get("env")
    if isinstance(worker_env, Mapping):
        worker_url = worker_env.get("SUPABASE_URL")
        worker_key = worker_env.get("SUPABASE_PUBLISHABLE_KEY")
    else:
        worker_url = getattr(worker_env, "SUPABASE_URL", None)
        worker_key = getattr(worker_env, "SUPABASE_PUBLISHABLE_KEY", None)
    url = worker_url or os.environ.get("SUPABASE_URL")
    key = worker_key or os.environ.get("SUPABASE_PUBLISHABLE_KEY")
    if not url or not key:
        raise HTTPException(503, "La base de datos aún no está configurada.")
    headers = {
        "apikey": key,
        "Authorization": f"Bearer {credentials.credentials}",
    }
    if os.environ.get("OBRACOST_CLOUDFLARE") == "1":
        yield CloudflareRestClient(url, headers)
        return
    async with httpx.AsyncClient(base_url=url, headers=headers, timeout=10) as client:
        yield client


Database = Annotated[httpx.AsyncClient | CloudflareRestClient, Depends(supabase)]


async def request(
    client: httpx.AsyncClient | CloudflareRestClient,
    method: str,
    path: str,
    **kwargs,
):
    try:
        response = await client.request(method, path, **kwargs)
    except (httpx.RequestError, CloudflareFetchError) as exc:
        raise HTTPException(
            503, "No fue posible conectar con la base de datos."
        ) from exc
    if response.status_code == 401:
        raise HTTPException(
            401, "La sesión no es válida.", headers={"WWW-Authenticate": "Bearer"}
        )
    if response.status_code == 403:
        raise HTTPException(403, "No tienes permiso para esta operación.")
    if response.status_code == 409:
        raise HTTPException(
            409, "No se pudo guardar. Comprueba los registros relacionados."
        )
    if not response.is_success:
        raise HTTPException(502, "La base de datos no pudo procesar la operación.")
    return response.json()


async def require_membership(
    database: httpx.AsyncClient, organization_id: UUID
) -> None:
    members = await request(
        database,
        "GET",
        "/rest/v1/organization_members",
        params={
            "select": "organization_id",
            "organization_id": f"eq.{organization_id}",
            "limit": "1",
        },
    )
    if not members:
        raise HTTPException(404, "No se encontró el espacio de trabajo.")


@router.get("/organizations", response_model=list[OrganizationRecord])
async def list_organizations(database: Database):
    organizations = await request(
        database,
        "GET",
        "/rest/v1/organizations",
        params={
            "select": "id,name",
            "order": "name.asc,id.asc",
        },
    )
    memberships = await request(
        database,
        "GET",
        "/rest/v1/organization_members",
        params={"select": "organization_id,role"},
    )
    roles = {item["organization_id"]: item["role"] for item in memberships}
    return [
        OrganizationRecord(
            **organization,
            # Default to the least-privileged role if data is inconsistent.
            role=roles.get(organization["id"], "member"),
        )
        for organization in organizations
    ]


@router.post(
    "/organizations", response_model=OrganizationRecord, status_code=status.HTTP_201_CREATED
)
async def create_organization(payload: NamedInput, database: Database):
    organization_id = await request(
        database,
        "POST",
        "/rest/v1/rpc/create_organization",
        json={
            "organization_name": payload.name,
        },
    )
    return OrganizationRecord(id=organization_id, name=payload.name, role="owner")


@router.get(
    "/organizations/{organization_id}/clients", response_model=list[NamedRecord]
)
async def list_clients(organization_id: UUID, database: Database):
    await require_membership(database, organization_id)
    return await request(
        database,
        "GET",
        "/rest/v1/clients",
        params={
            "select": "id,name",
            "organization_id": f"eq.{organization_id}",
            "order": "name.asc,id.asc",
        },
    )


@router.post(
    "/organizations/{organization_id}/clients",
    response_model=NamedRecord,
    status_code=201,
)
async def create_client(organization_id: UUID, payload: NamedInput, database: Database):
    await require_membership(database, organization_id)
    rows = await request(
        database,
        "POST",
        "/rest/v1/clients",
        headers={"Prefer": "return=representation"},
        json={"organization_id": str(organization_id), "name": payload.name},
    )
    return rows[0]


@router.get(
    "/organizations/{organization_id}/projects", response_model=list[ProjectRecord]
)
async def list_projects(organization_id: UUID, database: Database):
    await require_membership(database, organization_id)
    return await request(
        database,
        "GET",
        "/rest/v1/projects",
        params={
            "select": "id,name,client_id",
            "organization_id": f"eq.{organization_id}",
            "order": "name.asc,id.asc",
        },
    )


@router.post(
    "/organizations/{organization_id}/projects",
    response_model=ProjectRecord,
    status_code=201,
)
async def create_project(
    organization_id: UUID, payload: ProjectInput, database: Database
):
    await require_membership(database, organization_id)
    rows = await request(
        database,
        "POST",
        "/rest/v1/projects",
        headers={"Prefer": "return=representation"},
        json={
            "organization_id": str(organization_id),
            **payload.model_dump(mode="json"),
        },
    )
    return rows[0]
