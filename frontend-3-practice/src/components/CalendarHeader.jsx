import { MONTHS_NOMINATIVE } from '../data/date.js';

export default function CalendarHeader({ month, year, onChangeMonth }) {
  return (
    <div className="calendar-heading">
      <h2 className="month-title" id="month-title" aria-live="polite">
        {MONTHS_NOMINATIVE[month]} {year}
      </h2>
      <div className="month-controls">
        <button className="month-button" id="previous-month" type="button" aria-label="Предыдущий месяц" onClick={() => onChangeMonth(-1)}>‹</button>
        <button className="month-button" id="next-month" type="button" aria-label="Следующий месяц" onClick={() => onChangeMonth(1)}>›</button>
      </div>
    </div>
  );
}
