import { useState } from 'react';
import Header from './components/Header.jsx';
import Progress from './components/Progress.jsx';
import CalendarHeader from './components/CalendarHeader.jsx';
import CalendarGrid from './components/CalendarGrid.jsx';
import TimeSlots from './components/TimeSlots.jsx';
import BookingBottomBar from './components/BookingBottomBar.jsx';
import { compareDates, startOfDay } from './data/date.js';
import { getSlotsForDate } from './data/schedule.js';
import './App.css';

export default function App() {
  // Сегодня фиксируется при открытии страницы, как и в предыдущей практике.
  const [today] = useState(() => startOfDay(new Date()));
  const [currentMonth, setCurrentMonth] = useState(() => today.getMonth());
  const [currentYear, setCurrentYear] = useState(() => today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(() => today);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(() => getSlotsForDate(today));

  function handleDayClick(date) {
    if (compareDates(date, today) < 0 || compareDates(date, selectedDay) === 0) return;
    setSelectedDay(date);
    setSelectedTime(null);
    setSlots(getSlotsForDate(date));
  }

  function handleTimeClick(time) {
    if (slots.some(slot => slot.time === time && slot.available)) setSelectedTime(time);
  }

  function handleMonthChange(direction) {
    const date = new Date(currentYear, currentMonth + direction, 1);
    setCurrentMonth(date.getMonth());
    setCurrentYear(date.getFullYear());
    // Просмотр месяца не меняет выбранный визит; дата указана над слотами.
  }

  return (
    <div className="page">
      <div className="booking">
        <Header />
        <main className="content">
          <Progress currentStep={3} totalSteps={5} />
          <h1 className="title">Дата и время</h1>
          <p className="intro">Выберите удобный день и свободное время.</p>
          <section className="calendar" aria-labelledby="month-title">
            <CalendarHeader month={currentMonth} year={currentYear} onChangeMonth={handleMonthChange} />
            <CalendarGrid month={currentMonth} year={currentYear} today={today} selectedDay={selectedDay} onSelectDay={handleDayClick} />
          </section>
          <TimeSlots selectedDay={selectedDay} slots={slots} selectedTime={selectedTime} onSelectTime={handleTimeClick} />
        </main>
        <BookingBottomBar selectedDay={selectedDay} selectedTime={selectedTime} />
      </div>
    </div>
  );
}
