# [Backend] Задание 3: SQLAlchemy и Alembic

Автор: Олеся (Olesya).

Оба пункта PDF «Задания-3» выполнены: SQLAlchemy-модель `Master`, таблица `masters` в SQLite и API на FastAPI. Данные читаются из базы при каждом запросе, а не из Python-списка.

## Запуск

Нужен **Python 3.11 или новее**. Откройте терминал в папке `backend-3-practice`.

Создайте виртуальное окружение:

```bash
python3 -m venv .venv
```

Активируйте его:

```bash
# macOS / Linux
source .venv/bin/activate
```

```powershell
# Windows PowerShell
.venv\Scripts\Activate.ps1
```

На Windows при создании окружения вместо `python3` можно использовать `python`.

После активации выполните:

```bash
python -m pip install -r requirements.txt
python -m alembic upgrade head
python seed.py
python -m uvicorn main:app --reload
```

`alembic upgrade head` создаёт таблицу. `seed.py` добавляет Анну и Марию только в пустую таблицу; повторный запуск не создаёт дубликатов и не перезаписывает имеющиеся данные.

Откройте http://127.0.0.1:8000/docs — здесь можно проверить все запросы через Swagger UI. Для остановки сервера нажмите Ctrl+C.

## API

### GET /masters

Все мастера из базы, HTTP 200:

```json
[
  {"id": 1, "name": "Анна", "specialization": "Парикмахер"},
  {"id": 2, "name": "Мария", "specialization": "Визажист"}
]
```

### GET /masters?specialization=Парикмахер

Мастера указанной специализации, HTTP 200:

```json
[{"id": 1, "name": "Анна", "specialization": "Парикмахер"}]
```

Фильтрация выполняется SQL-запросом через SQLAlchemy. Совпадение точное; если подходящих мастеров нет, возвращается `[]`. Пустая таблица тоже возвращает `[]`.

### GET /masters/1

Один мастер по первичному ключу, HTTP 200:

```json
{"id": 1, "name": "Анна", "specialization": "Парикмахер"}
```

Если ID отсутствует, например `/masters/999`, возвращается HTTP **404 Not Found**:

```json
{"detail": "Master not found"}
```

Нечисловой ID обрабатывается стандартной валидацией FastAPI с кодом 422.

## База данных и миграции

- По умолчанию используется файл `salon.db` рядом с исходниками.
- Поля таблицы `masters`: `id` (целочисленный первичный ключ), `name`, `specialization`. Все поля обязательны.
- Данные сохраняются после перезапуска приложения.
- Для каждой операции API создаётся отдельная сессия, которая закрывается после запроса.
- Таблица создаётся миграцией Alembic, без автоматического `create_all` при запуске приложения.
- `DATABASE_URL` позволяет указать другой файл SQLite, например для тестирования. Приложение и Alembic используют одно подключение из `database.py`.

Проверка соответствия моделей миграции:

```bash
python -m alembic check
```

Для **пустой тестовой базы**, если требуется проверить откат, можно выполнить `python -m alembic downgrade base`, затем `python -m alembic upgrade head`. Откат удаляет таблицу вместе с её данными.

## Файлы

- `main.py` — FastAPI и GET-обработчики.
- `database.py` — SQLite, SQLAlchemy Engine, Base и сессии.
- `models.py` — модель `Master`.
- `schemas.py` — схема JSON-ответа.
- `seed.py` — начальные данные из примера задания.
- `alembic.ini`, `migrations/` — конфигурация и миграция таблицы.
- `requirements.txt` — зафиксированные версии зависимостей.

В архив не включены виртуальное окружение, файл базы и временные файлы. Другие учебные задания не изменены. Для сдачи подойдёт ссылка на папку или ZIP-архив со всеми её файлами.

Справка: [SQLAlchemy](https://docs.sqlalchemy.org/en/20/orm/quickstart.html), [FastAPI](https://fastapi.tiangolo.com/tutorial/sql-databases/), [Alembic](https://alembic.sqlalchemy.org/en/latest/tutorial.html).
