"""Pydantic-модели входных данных и ответов API."""

from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, StringConstraints


ServiceText = Annotated[str, StringConstraints(
    strict=True, strip_whitespace=True, min_length=1, max_length=100
)]


class MasterRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    specialization: str


class ServiceCreate(BaseModel):
    categoryId: int = Field(gt=0, strict=True)
    title: ServiceText
    desc: ServiceText
    duration: int = Field(ge=30, le=180, strict=True)
    price: float = Field(gt=0, allow_inf_nan=False, strict=True)

    model_config = ConfigDict(json_schema_extra={
        "examples": [{
            "categoryId": 3,
            "title": "Наращивание ресниц",
            "desc": "Огромные ресницы уже через 30 минут",
            "duration": 30,
            "price": 1500.00,
        }]
    })


class ServiceRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    categoryId: int = Field(validation_alias="category_id")
    title: str
    desc: str
    duration: int
    price: float
