"""[Backend] Задание 2: список категорий услуг и информация о категории."""

import argparse
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Dict, List, Optional
from urllib.parse import urlsplit


# Учебные данные из примера задания. servicesCount — количество услуг.
categories = [
    {"id": 1, "name": "Стрижки и укладки", "servicesCount": 5},
    {"id": 2, "name": "Маникюр и педикюр", "servicesCount": 5},
    {"id": 3, "name": "Брови и ресницы", "servicesCount": 4},
    {"id": 4, "name": "Спа-процедуры", "servicesCount": 4},
]


def get_categories() -> List[Dict]:
    """Вернуть все категории, не раскрывая изменяемые объекты справочника."""
    return [category.copy() for category in categories]


def get_category(category_id: int) -> Optional[Dict]:
    """Найти категорию по идентификатору."""
    for category in categories:
        if category["id"] == category_id:
            return category.copy()
    return None


class CategoriesHandler(BaseHTTPRequestHandler):
    """HTTP-слой: маршрутизация запросов и формирование ответов."""

    def send_body(self, status: int, body: bytes, content_type: str) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def send_json(self, status: int, data) -> None:
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_body(status, body, "application/json; charset=utf-8")

    def send_text(self, status: int, text: str) -> None:
        self.send_body(status, text.encode("utf-8"), "text/plain; charset=utf-8")

    def do_GET(self) -> None:
        path = urlsplit(self.path).path.rstrip("/")

        if path == "/categories":
            self.send_json(200, get_categories())
            return

        prefix = "/categories/"
        if path.startswith(prefix):
            try:
                category_id = int(path[len(prefix):])
            except ValueError:
                self.send_text(404, "Category not found")
                return

            category = get_category(category_id)
            if category is None:
                self.send_text(404, "Category not found")
                return

            self.send_json(200, category)
            return

        self.send_text(404, "Not found")


def main() -> None:
    parser = argparse.ArgumentParser(description="Учебный API категорий услуг")
    parser.add_argument("--port", type=int, default=8000, help="Порт сервера (по умолчанию 8000)")
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error("Порт должен быть от 1 до 65535")

    with ThreadingHTTPServer(("127.0.0.1", args.port), CategoriesHandler) as server:
        print(f"Сервер запущен: http://127.0.0.1:{args.port}/categories", flush=True)
        print("Для остановки нажмите Ctrl+C", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
