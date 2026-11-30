import { formatDate } from '../data/date.js';

export default function TimeSlots({ selectedDay, slots, selectedTime, onSelectTime }) {
  const hasAvailableSlots = slots.some(slot => slot.available);
  return (
    <section className="time-picker" aria-labelledby="time-title">
      <h2 className="section-title" id="time-title">Свободное время</h2>
      <p className="selected-date-caption" id="selected-date-caption">{formatDate(selectedDay)}</p>
      <div className="slots" id="time-slots" role="group" aria-label="Время визита">
        {slots.map(slot => (
          <button
            className={`time-slot${slot.available ? '' : ' busy-slot'}`}
            type="button"
            key={slot.time}
            disabled={!slot.available}
            aria-label={`${slot.time}${slot.available ? '' : ' — занято'}`}
            aria-pressed={selectedTime === slot.time}
            onClick={() => onSelectTime(slot.time)}
          >
            {slot.time}
          </button>
        ))}
      </div>
      {!hasAvailableSlots && (
        <div className="empty-state" id="empty-state">
          <h3 className="empty-title">На этот день мест нет</h3>
          <p className="empty-description">Выберите другую дату.</p>
        </div>
      )}
      {hasAvailableSlots && <p className="hint" id="time-hint">Серым отмечено занятое время</p>}
    </section>
  );
}
