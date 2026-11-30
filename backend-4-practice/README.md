# Backend. Задание 4

Добавление услуг через FastAPI с проверкой данных в Pydantic.

## Запуск

Нужен Python 3.11 или новее. Из папки `backend-4-practice`:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m alembic upgrade head
python seed.py
python -m uvicorn main:app --reload
```

На Windows: `python -m venv .venv`, затем в PowerShell
`.venv\Scripts\Activate.ps1`. Остальные команды - после активации.

Проверить API можно на `http://127.0.0.1:8000/docs`.

## Добавление услуги

`POST /services` принимает:

```json
{
  "categoryId": 3,
  "title": "Наращивание ресниц",
  "desc": "Огромные ресницы уже через 30 минут",
  "duration": 30,
  "price": 1500
}
```

Название и описание - от 1 до 100 символов, длительность - от 30 до 180 минут,
цена больше 0. Категория должна существовать.
Корректный запрос сохраняет услугу и возвращает 201.
Ошибки данных дают 422, неизвестная категория - 404.

Таблицы создаются миграциями. `seed.py` добавляет начальных мастеров
и категории. База по умолчанию - `salon.db`.
Методы чтения мастеров из третьего задания тоже доступны.
