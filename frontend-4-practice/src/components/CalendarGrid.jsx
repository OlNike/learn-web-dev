import { buildCalendarGrid, compareDates, formatDate, isDateSelectable } from '../data/date.js';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export default function CalendarGrid({ month, year, today, selectedDay, onSelectDay }) {
  return (
    <>
      <div className="weekdays" aria-hidden="true">
        {WEEKDAYS.map(day => <span className="weekday" key={day}>{day}</span>)}
      </div>
      <div className="calendar-grid" id="calendar-grid" role="group" aria-label="Дни месяца">
        {buildCalendarGrid(year, month).map((day, index) => {
          if (day === null) return <span className="calendar-spacer" aria-hidden="true" key={`empty-${index}`} />;
          const date = new Date(year, month, day);
          return (
            <button
              className="calendar-day"
              type="button"
              key={day}
              disabled={!isDateSelectable(day, month, year, today)}
              aria-label={formatDate(date)}
              aria-pressed={compareDates(date, selectedDay) === 0}
              aria-current={compareDates(date, today) === 0 ? 'date' : undefined}
              onClick={() => onSelectDay(date)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </>
  );
}
