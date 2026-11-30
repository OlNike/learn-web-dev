import { compareDates } from './data/date.js';

function dateFromParts(parts) {
  if (!parts || ![parts.day, parts.month, parts.year].every(Number.isInteger)) {
    throw new Error('Сервер вернул некорректную дату.');
  }
  const { day, month, year } = parts;
  const date = new Date(year, month, day);
  if (year < 1000 || year > 9999 || date.getDate() !== day ||
      date.getMonth() !== month || date.getFullYear() !== year) {
    throw new Error('Сервер вернул некорректную дату.');
  }
  return date;
}

async function requestJSON(url, signal) {
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Ошибка запроса: ${response.status}`);
  return response.json();
}

export async function fetchToday(signal) {
  const data = await requestJSON('/api/booking/today', signal);
  return dateFromParts(data);
}

export async function fetchSlots(date, signal) {
  const params = new URLSearchParams({
    day: String(date.getDate()), month: String(date.getMonth()), year: String(date.getFullYear())
  });
  const data = await requestJSON(`/api/slots?${params}`, signal);
  const responseDate = dateFromParts(data.date);
  if (compareDates(responseDate, date) !== 0) throw new Error('Расписание пришло для другой даты.');
  if (!Array.isArray(data.slots) || data.slots.some(slot =>
    !slot || typeof slot.available !== 'boolean' || typeof slot.time !== 'string' ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(slot.time)
  ) || new Set(data.slots.map(slot => slot.time)).size !== data.slots.length) {
    throw new Error('Сервер вернул некорректное расписание.');
  }
  return { date: responseDate, slots: data.slots };
}
