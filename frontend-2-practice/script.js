'use strict';

// Данные демонстрационного расписания. Настоящего API салона в задании нет.
const MONTHS_NOMINATIVE = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];
const MONTHS_GENITIVE = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];
const DAYS_OF_WEEK = [
  'Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'
];
const STANDARD_TIMES = ['11:00', '12:00', '13:30', '15:00', '17:30', '19:00'];
const SUNDAY_TIMES = ['10:30', '12:00', '14:00', '16:30', '18:00', '19:30'];

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function compareDates(first, second) {
  return Math.sign(startOfDay(first).getTime() - startOfDay(second).getTime());
}

function isDateSelectable(day, month, year, today) {
  const date = new Date(year, month, day);
  return date.getFullYear() === year && date.getMonth() === month &&
    date.getDate() === day && compareDates(date, today) >= 0;
}

// Неделя начинается с понедельника; null обозначает пустую ячейку.
function buildCalendarGrid(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array(offset).fill(null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function getSlotsForDate(date) {
  // По субботам свободных мест нет. Состояние совпадает с макетом 5 декабря.
  if (date.getDay() === 6) return [];
  const isSunday = date.getDay() === 0;
  const times = isSunday ? SUNDAY_TIMES : STANDARD_TIMES;
  return times.map((time, index) => ({
    time,
    available: isSunday ? index === 0 || index === 2 : index === 0 || index === 1
  }));
}

function formatDate(date) {
  return `${DAYS_OF_WEEK[date.getDay()]}, ${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]} ${date.getFullYear()}`;
}

const today = startOfDay(new Date());
const state = {
  currentMonth: today.getMonth(),
  currentYear: today.getFullYear(),
  selectedDay: today,
  selectedTime: null,
  slots: getSlotsForDate(today)
};

let elements;

function renderCalendar() {
  elements.monthTitle.textContent = `${MONTHS_NOMINATIVE[state.currentMonth]} ${state.currentYear}`;
  const fragment = document.createDocumentFragment();
  for (const day of buildCalendarGrid(state.currentYear, state.currentMonth)) {
    if (day === null) {
      const spacer = document.createElement('span');
      spacer.className = 'calendar-spacer';
      spacer.setAttribute('aria-hidden', 'true');
      fragment.append(spacer);
      continue;
    }
    const date = new Date(state.currentYear, state.currentMonth, day);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'calendar-day';
    button.textContent = String(day);
    button.dataset.day = String(day);
    button.disabled = !isDateSelectable(day, state.currentMonth, state.currentYear, today);
    button.setAttribute('aria-label', formatDate(date));
    button.setAttribute('aria-pressed', String(compareDates(date, state.selectedDay) === 0));
    if (compareDates(date, today) === 0) button.setAttribute('aria-current', 'date');
    button.addEventListener('click', onDayClick);
    fragment.append(button);
  }
  elements.calendar.replaceChildren(fragment);
}

function renderTimeSlots() {
  const fragment = document.createDocumentFragment();
  for (const slot of state.slots) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = slot.available ? 'time-slot' : 'time-slot busy-slot';
    button.textContent = slot.time;
    button.dataset.time = slot.time;
    button.disabled = !slot.available;
    button.setAttribute('aria-label', `${slot.time}${slot.available ? '' : ' — занято'}`);
    button.setAttribute('aria-pressed', String(state.selectedTime === slot.time));
    if (slot.available) button.addEventListener('click', onTimeSlotClick);
    fragment.append(button);
  }
  elements.slots.replaceChildren(fragment);
  elements.caption.textContent = formatDate(state.selectedDay);
  elements.empty.hidden = state.slots.some(slot => slot.available);
  elements.hint.hidden = !elements.empty.hidden;
}

function updateBottomBar() {
  elements.summary.textContent = `${formatDate(state.selectedDay)} • ${state.selectedTime || 'Время не выбрано'}`;
}

function onDayClick(event) {
  // Защита сохраняется и при программном вызове обработчика.
  const day = Number(event.currentTarget.dataset.day);
  if (!isDateSelectable(day, state.currentMonth, state.currentYear, today)) return;
  const date = new Date(state.currentYear, state.currentMonth, day);
  // Повторное нажатие на выбранный день не сбрасывает его время.
  if (compareDates(date, state.selectedDay) === 0) return;
  state.selectedDay = date;
  state.selectedTime = null;
  state.slots = getSlotsForDate(date);
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
  elements.calendar.querySelector(`[data-day="${day}"]`).focus();
}

function onTimeSlotClick(event) {
  const time = event.currentTarget.dataset.time;
  if (!state.slots.some(slot => slot.time === time && slot.available)) return;
  state.selectedTime = time;
  renderTimeSlots();
  updateBottomBar();
  elements.slots.querySelector(`[data-time="${time}"]`).focus();
}

function changeMonth(direction) {
  const nextMonth = new Date(state.currentYear, state.currentMonth + direction, 1);
  state.currentMonth = nextMonth.getMonth();
  state.currentYear = nextMonth.getFullYear();
  // При просмотре других месяцев сохраняем выбранный визит.
  // Под слотами явно указана дата, к которой они относятся.
  renderCalendar();
}

function init() {
  elements = {
    monthTitle: document.querySelector('#month-title'),
    calendar: document.querySelector('#calendar-grid'),
    slots: document.querySelector('#time-slots'),
    caption: document.querySelector('#selected-date-caption'),
    empty: document.querySelector('#empty-state'),
    hint: document.querySelector('#time-hint'),
    summary: document.querySelector('#selection-summary')
  };
  document.querySelector('#previous-month').addEventListener('click', () => changeMonth(-1));
  document.querySelector('#next-month').addEventListener('click', () => changeMonth(1));
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

document.addEventListener('DOMContentLoaded', init);
