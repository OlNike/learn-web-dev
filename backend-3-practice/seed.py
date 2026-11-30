"""Добавить примеры из задания, только если таблица masters пуста."""

from sqlalchemy import select

from database import SessionLocal
from models import Master


def seed_masters() -> bool:
    with SessionLocal.begin() as session:
        if session.scalar(select(Master.id).limit(1)) is not None:
            return False
        session.add_all([
            Master(id=1, name="Анна", specialization="Парикмахер"),
            Master(id=2, name="Мария", specialization="Визажист"),
        ])
    return True


if __name__ == "__main__":
    if seed_masters():
        print("Добавлены мастера: Анна и Мария.")
    else:
        print("Таблица уже содержит мастеров; данные не изменены.")
