"""[Backend] Задание 3: чтение мастеров из SQLite через SQLAlchemy."""

from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from database import get_db
from models import Master
from schemas import MasterRead


app = FastAPI(title="Салон: API мастеров")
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
