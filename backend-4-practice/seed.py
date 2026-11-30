"""Добавить начальные категории и мастеров, не перезаписывая существующие записи."""

from database import SessionLocal
from models import Category, Master


def seed_data() -> tuple[int, int]:
    added_masters = 0
    added_categories = 0
    with SessionLocal.begin() as session:
        for master_id, name, specialization in [
            (1, "Анна", "Парикмахер"),
            (2, "Мария", "Визажист"),
        ]:
            if session.get(Master, master_id) is None:
                session.add(Master(id=master_id, name=name, specialization=specialization))
                added_masters += 1
        for category_id, name in [
            (1, "Стрижки и укладки"),
            (2, "Маникюр и педикюр"),
            (3, "Брови и ресницы"),
            (4, "Спа-процедуры"),
        ]:
            if session.get(Category, category_id) is None:
                session.add(Category(id=category_id, name=name))
                added_categories += 1
    return added_masters, added_categories


if __name__ == "__main__":
    masters, categories = seed_data()
    print(f"Добавлено мастеров: {masters}; категорий: {categories}.")
