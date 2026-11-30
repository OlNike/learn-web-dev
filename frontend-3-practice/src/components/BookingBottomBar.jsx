import { formatDate } from '../data/date.js';

export default function BookingBottomBar({ selectedDay, selectedTime }) {
  return (
    <footer className="selection-panel" aria-label="Выбранные дата и время">
      <p className="selection-label">ВАШ ВИЗИТ</p>
      <p className="selection-value" id="selection-summary" role="status" aria-live="polite" aria-atomic="true">
        {`${formatDate(selectedDay)} • ${selectedTime || 'Время не выбрано'}`}
      </p>
    </footer>
  );
}
