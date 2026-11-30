# Backend. Задание 3

API мастеров на FastAPI. Данные хранятся в SQLite, таблица создаётся миграцией Alembic.

## Запуск

Нужен Python 3.11 или новее. Из папки `backend-3-practice`:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m alembic upgrade head
python seed.py
python -m uvicorn main:app --reload
```

На Windows окружение можно создать командой `python -m venv .venv`,
а активировать в PowerShell: `.venv\Scripts\Activate.ps1`.
Остальные команды выполняются после активации.

Открыть `http://127.0.0.1:8000/docs` для проверки запросов.

## Запросы

- `GET /masters` - список мастеров.
- `GET /masters?specialization=Парикмахер` - фильтр по точному названию специализации.
- `GET /masters/1` - мастер по ID; если его нет, возвращается 404.

В модели `Master` поля `id`, `name` и `specialization`.
`seed.py` добавляет Анну и Марию, если таблица пустая.
База по умолчанию - `salon.db`. Другой путь можно задать в `DATABASE_URL`.
Проверка моделей и миграций: `python -m alembic check`.
