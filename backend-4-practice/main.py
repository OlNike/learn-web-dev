"""[Backend] Задание 4: валидация и создание услуг через API."""

from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from database import get_db
from models import Category, Master, Service
from schemas import MasterRead, ServiceCreate, ServiceRead


app = FastAPI(title="Салон: мастера и услуги")
DatabaseSession = Annotated[Session, Depends(get_db)]


@app.get("/masters", response_model=list[MasterRead])
def get_masters(db: DatabaseSession, specialization: str | None = None):
    statement = select(Master).order_by(Master.id)
    if specialization is not None:
        statement = statement.where(Master.specialization == specialization)
    return db.scalars(statement).all()


@app.get("/masters/{master_id}", response_model=MasterRead)
def get_master(master_id: int, db: DatabaseSession):
    master = db.get(Master, master_id)
    if master is None:
        raise HTTPException(status_code=404, detail="Master not found")
    return master


@app.post("/services", response_model=ServiceRead, status_code=201)
def create_service(payload: ServiceCreate, db: DatabaseSession):
    category = db.get(Category, payload.categoryId)
    if category is None:
        raise HTTPException(status_code=404, detail="Category not found")

    service = Service(
        category_id=payload.categoryId,
        title=payload.title,
        desc=payload.desc,
        duration=payload.duration,
        price=payload.price,
    )
    db.add(service)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Service could not be saved") from None
    db.refresh(service)
    return service
