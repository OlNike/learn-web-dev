// Учебное расписание, не связанное с API салона.
const STANDARD_TIMES = ['11:00', '12:00', '13:30', '15:00', '17:30', '19:00'];
const SUNDAY_TIMES = ['10:30', '12:00', '14:00', '16:30', '18:00', '19:30'];

export function getSlotsForDate(date) {
  // По субботам свободных мест нет. Состояние совпадает с макетом 5 декабря.
  if (date.getDay() === 6) return [];
  const isSunday = date.getDay() === 0;
  const times = isSunday ? SUNDAY_TIMES : STANDARD_TIMES;
  return times.map((time, index) => ({
    time,
    available: isSunday ? index === 0 || index === 2 : index === 0 || index === 1
  }));
}

