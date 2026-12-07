from uuid import UUID

import httpx
from fastapi.testclient import TestClient

from app.main import app
from app.workspaces import supabase

ORGANIZATION = UUID("10000000-0000-0000-0000-000000000001")
CLIENT = UUID("20000000-0000-0000-0000-000000000001")


def test_anonymous_request_is_rejected():
    assert TestClient(app).get("/api/v1/organizations").status_code == 401


def test_list_organizations_includes_current_user_role():
    def gateway(request):
        if request.url.path == "/rest/v1/organizations":
            return httpx.Response(
                200,
                json=[{"id": str(ORGANIZATION), "name": "UrbanoTech"}],
            )
        assert request.url.path == "/rest/v1/organization_members"
        return httpx.Response(
            200,
            json=[{"organization_id": str(ORGANIZATION), "role": "owner"}],
        )

    async def database():
        async with httpx.AsyncClient(
            base_url="https://example.test", transport=httpx.MockTransport(gateway)
        ) as connection:
            yield connection

    app.dependency_overrides[supabase] = database
    try:
        response = TestClient(app).get(
            "/api/v1/organizations",
            headers={"Authorization": "Bearer test-session"},
        )
    finally:
        app.dependency_overrides.clear()
    assert response.status_code == 200
    assert response.json() == [
        {"id": str(ORGANIZATION), "name": "UrbanoTech", "role": "owner"}
    ]


def test_cross_organization_request_never_reaches_clients_resource():
    calls = []

    def gateway(request):
        calls.append(request.url.path)
        return httpx.Response(200, json=[])

    async def database():
        async with httpx.AsyncClient(
            base_url="https://example.test", transport=httpx.MockTransport(gateway)
        ) as connection:
            yield connection

    app.dependency_overrides[supabase] = database
    try:
        response = TestClient(app).post(
            f"/api/v1/organizations/{ORGANIZATION}/clients", json={"name": "Cliente"}
        )
    finally:
        app.dependency_overrides.clear()
    assert response.status_code == 404
    assert calls == ["/rest/v1/organization_members"]


def test_create_client_preserves_organization_and_confirmed_name():
    def gateway(request):
        if request.url.path == "/rest/v1/organization_members":
            return httpx.Response(200, json=[{"organization_id": str(ORGANIZATION)}])
        assert request.url.path == "/rest/v1/clients"
        assert request.method == "POST"
        assert request.headers["Prefer"] == "return=representation"
        return httpx.Response(201, json=[{"id": str(CLIENT), "name": "Cliente A"}])

    async def database():
        async with httpx.AsyncClient(
            base_url="https://example.test", transport=httpx.MockTransport(gateway)
        ) as connection:
            yield connection

    app.dependency_overrides[supabase] = database
    try:
        response = TestClient(app).post(
            f"/api/v1/organizations/{ORGANIZATION}/clients",
            json={"name": " Cliente A "},
        )
    finally:
        app.dependency_overrides.clear()
    assert response.status_code == 201
    assert response.json() == {"id": str(CLIENT), "name": "Cliente A"}
