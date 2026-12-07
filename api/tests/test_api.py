import pytest
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    assert client.get("/health").json() == {"status": "ok"}


def test_preview_rounds_each_line_before_adding_and_preserves_decimal_strings():
    response = client.post(
        "/api/v1/estimates/preview",
        json={
            "lines": [
                {"quantity": "1", "unit_price": "0.005"},
                {"quantity": "1", "unit_price": "0.005"},
                {"quantity": "32", "unit_price": "520"},
            ]
        },
    )
    assert response.status_code == 200
    assert response.json() == {
        "line_amounts": ["0.01", "0.01", "16640.00"],
        "subtotal": "16640.02",
        "currency": "MXN",
    }


@pytest.mark.parametrize("quantity", ["0", "-1", "NaN", "1.00001", 1])
def test_preview_rejects_invalid_quantities(quantity):
    response = client.post(
        "/api/v1/estimates/preview",
        json={"lines": [{"quantity": quantity, "unit_price": "100"}]},
    )
    assert response.status_code == 422
