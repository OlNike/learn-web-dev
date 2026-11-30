// Учебные данные находятся на сервере, а не в React-компонентах.
// «Сегодня» определяется по Москве при запуске сервера.
const dateParts = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Moscow', day: 'numeric', month: 'numeric', year: 'numeric'
}).formatToParts(new Date());
const part = type => Number(dateParts.find(item => item.type === type).value);
export const today = { day: part('day'), month: part('month') - 1, year: part('year') };

export const weekdaySlots = [
  { time: '11:00', available: true },
  { time: '12:00', available: true },
  { time: '13:30', available: false },
  { time: '15:00', available: false },
  { time: '17:30', available: false },
  { time: '19:00', available: false }
];

export const sundaySlots = [
  { time: '10:30', available: true },
  { time: '12:00', available: false },
  { time: '14:00', available: true },
  { time: '16:30', available: false },
  { time: '18:00', available: false },
  { time: '19:30', available: false }
];

export function getSlotsForDate({ day, month, year }) {
  const weekDay = new Date(year, month, day).getDay();
  if (weekDay === 6) return [];
  return weekDay === 0 ? sundaySlots : weekdaySlots;
}
