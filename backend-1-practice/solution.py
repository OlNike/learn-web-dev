"""[Backend] Лекция 1: класс записи клиента и проверка часов работы салона."""

from typing import List, Optional


class Master:
    """Мастер из учебного справочника."""

    def __init__(self, master_id: int, name: str):
        self.master_id = master_id
        self.name = name


class Service:
    """Услуга из учебного справочника."""

    def __init__(self, service_id: int, name: str):
        self.service_id = service_id
        self.name = name


class Appoinment:
    """Запись клиента. Название класса сохранено из условия задания."""

    def __init__(
        self,
        appointment_id: int,
        client_name: str,
        master_id: int,
        service_id: int,
        time: str,
    ):
        self.id = appointment_id
        self.client_name = client_name
        self.master_id = master_id
        self.service_id = service_id
        self.time = time


# Минимальные справочники, чтобы файл можно было запустить отдельно.
masters = [Master(1, "Артём Смирнов")]
services = [Service(1, "Мужская стрижка")]
appointments: List[Appoinment] = []


def get_master(master_id: int) -> Optional[Master]:
    for master in masters:
        if master.master_id == master_id:
            return master
    return None


def get_service(service_id: int) -> Optional[Service]:
    for service in services:
        if service.service_id == service_id:
            return service
    return None


def is_working_time(time: str) -> bool:
    """Проверить формат HH:MM и диапазон 08:00–20:00 включительно."""
    if not isinstance(time, str):
        return False
    if len(time) != 5 or time[2] != ":":
        return False
    hours, minutes = time.split(":")
    if not all("0" <= char <= "9" for char in hours + minutes):
        return False
    hour, minute = int(hours), int(minutes)
    if not (0 <= hour <= 23 and 0 <= minute <= 59):
        return False
    total_minutes = hour * 60 + minute
    return 8 * 60 <= total_minutes <= 20 * 60


def create_appointment(
    client_name: str,
    master_id: int,
    service_id: int,
    time: str,
) -> Optional[Appoinment]:
    """Создать запись, если поля заполнены, справочники найдены и салон работает."""
    if not isinstance(client_name, str) or not client_name.strip():
        return None
    if not is_working_time(time):
        return None
    if type(master_id) is not int or type(service_id) is not int:
        return None
    if master_id <= 0 or service_id <= 0:
        return None

    master = get_master(master_id)
    service = get_service(service_id)
    if master is None or service is None:
        return None

    appointment = Appoinment(
        appointment_id=len(appointments) + 1,
        client_name=client_name,
        master_id=master.master_id,
        service_id=service.service_id,
        time=time,
    )
    appointments.append(appointment)
    return appointment


def main() -> None:
    """Проверки обоих пунктов домашней работы к первой лекции."""
    appointments.clear()
    first_appointment = create_appointment("Иванова А.А.", 1, 1, "10:00")
    second_appointment = create_appointment("Петрова А.А.", 1, 1, "11:00")

    print("Список записей:")
    for appointment in appointments:
        print(appointment.client_name, appointment.time)

    # Вторую проверку начинаем с пустого списка: ожидаемый результат — 0.
    appointments.clear()
    no_correct_appointment = create_appointment("", 1, 1, "12:00")
    print("\nКоличество записей после попытки с пустым именем:")
    print(len(appointments))

    appointments.clear()
    no_correct_time = create_appointment("Сидорова А.А.", 1, 1, "00:00")
    print("\nКоличество записей после попытки записаться в 00:00:")
    print(len(appointments))


if __name__ == "__main__":
    main()
