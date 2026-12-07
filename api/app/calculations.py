import re
from decimal import ROUND_HALF_UP, Decimal
from typing import Annotated

from pydantic import BaseModel, BeforeValidator, Field
from pydantic_core import PydanticCustomError


def require_decimal_string(value: object) -> object:
    if (
        not isinstance(value, str)
        or re.fullmatch(r"[+-]?(?:\d+(?:\.\d*)?|\.\d+)", value) is None
    ):
        raise PydanticCustomError("decimal_string", "Envía los decimales como texto.")
    return value


Quantity = Annotated[
    Decimal,
    Field(gt=0, max_digits=12, decimal_places=4),
    BeforeValidator(require_decimal_string),
]
UnitPrice = Annotated[
    Decimal,
    Field(ge=0, max_digits=14, decimal_places=4),
    BeforeValidator(require_decimal_string),
]
CENT = Decimal("0.01")


class EstimateLine(BaseModel):
    quantity: Quantity
    unit_price: UnitPrice


class PreviewRequest(BaseModel):
    lines: Annotated[list[EstimateLine], Field(min_length=1, max_length=250)]


class PreviewResponse(BaseModel):
    line_amounts: list[Decimal]
    subtotal: Decimal
    currency: str = "MXN"


def preview_estimate(request: PreviewRequest) -> PreviewResponse:
    amounts = [
        (line.quantity * line.unit_price).quantize(CENT, rounding=ROUND_HALF_UP)
        for line in request.lines
    ]
    return PreviewResponse(line_amounts=amounts, subtotal=sum(amounts, Decimal("0.00")))
