import { today, getSlotsForDate } from './database.js';

export const DELAY_MS = 600;

function sendJSON(response, status, body) {
  if (response.destroyed || response.writableEnded) return;
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.end(JSON.stringify(body));
}

function parseDate(params) {
  const values = ['day', 'month', 'year'].map(key => params.get(key));
  if (values.some(value => value === null || !/^\d+$/.test(value))) return null;
  const [day, month, year] = values.map(Number);
  if (year < 1000 || year > 9999 || month > 11 || day < 1 || day > 31) return null;
  const date = new Date(year, month, day);
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;
  return { day, month, year };
}

// Подключается и к npm run dev, и к npm run preview.
export default function mockBookingServer() {
  async function middleware(request, response, next) {
    const url = new URL(request.url, 'http://localhost');
    if (!url.pathname.startsWith('/api/')) return next();
    if (request.method !== 'GET') return sendJSON(response, 405, { error: 'Разрешены только GET-запросы.' });
    await new Promise(resolve => setTimeout(resolve, DELAY_MS));
    if (response.destroyed) return;
    try {
      const forcedError = process.env.MOCK_API_ERROR;
      if ((forcedError === 'today' && url.pathname === '/api/booking/today') ||
          (forcedError === 'slots' && url.pathname === '/api/slots')) {
        return sendJSON(response, 500, { error: 'Временная ошибка сервера.' });
      }
      if (url.pathname === '/api/booking/today') return sendJSON(response, 200, today);
      if (url.pathname === '/api/slots') {
        const date = parseDate(url.searchParams);
        if (!date) return sendJSON(response, 400, { error: 'Укажите корректные day, month (0–11) и year.' });
        return sendJSON(response, 200, { date, slots: getSlotsForDate(date) });
      }
      return sendJSON(response, 404, { error: 'Неизвестный адрес API.' });
    } catch {
      return sendJSON(response, 500, { error: 'Не удалось получить данные.' });
    }
  }
  return {
    name: 'mock-booking-server',
    configureServer(server) { server.middlewares.use(middleware); },
    configurePreviewServer(server) { server.middlewares.use(middleware); }
  };
}
