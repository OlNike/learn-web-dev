# Backend. Задание 2

HTTP-сервер со списком категорий услуг. Используется стандартная библиотека Python.

## Запуск

```bash
python3 solution.py
```

Сервер откроется на `http://127.0.0.1:8000`.
Другой порт: `python3 solution.py --port 8001`. Остановка - Ctrl+C.

## Запросы

- `GET /categories` - все категории, ответ JSON и статус 200.
- `GET /categories/1` - одна категория со статусом 200.
- `GET /categories/999` - статус 404 и текст `Category not found`.

У категории три поля: `id`, `name`, `servicesCount`.
Данные хранятся в списке внутри `solution.py`, базы данных пока нет.
