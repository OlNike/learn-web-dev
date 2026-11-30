import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Progress from './components/Progress.jsx';
import CalendarHeader from './components/CalendarHeader.jsx';
import CalendarGrid from './components/CalendarGrid.jsx';
import TimeSlots from './components/TimeSlots.jsx';
import BookingBottomBar from './components/BookingBottomBar.jsx';
import RequestState from './components/RequestState.jsx';
import { compareDates } from './data/date.js';
import { fetchToday, fetchSlots } from './api.js';
import './App.css';

export default function App() {
  const [today, setToday] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(null);
  const [currentYear, setCurrentYear] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [todayStatus, setTodayStatus] = useState('loading');
  const [todayError, setTodayError] = useState('');
  const [todayAttempt, setTodayAttempt] = useState(0);
  const [slotsAttempt, setSlotsAttempt] = useState(0);
  const [slotsState, setSlotsState] = useState({ status: 'loading', date: null, slots: [], error: '' });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setTodayStatus('loading');
    setTodayError('');
    async function loadToday() {
      try {
        const date = await fetchToday(controller.signal);
        if (!active) return;
        setToday(date);
        setCurrentMonth(date.getMonth());
        setCurrentYear(date.getFullYear());
        setSelectedDay(date);
        setSelectedTime(null);
        setTodayStatus('success');
      } catch {
        if (!active) return;
        setTodayStatus('error');
        setTodayError('Не удалось загрузить календарь. Проверьте соединение и попробуйте ещё раз.');
      }
    }
    loadToday();
    return () => { active = false; controller.abort(); };
  }, [todayAttempt]);

  useEffect(() => {
    if (!selectedDay) return;
    const controller = new AbortController();
    let active = true;
    setSlotsState({ status: 'loading', date: selectedDay, slots: [], error: '' });
    async function loadSlots() {
      try {
        const result = await fetchSlots(selectedDay, controller.signal);
        if (!active || compareDates(result.date, selectedDay) !== 0) return;
        setSlotsState({ status: 'success', date: result.date, slots: result.slots, error: '' });
      } catch {
        if (!active) return;
        setSlotsState({ status: 'error', date: selectedDay, slots: [], error: 'Не удалось загрузить расписание. Попробуйте ещё раз.' });
      }
    }
    loadSlots();
    return () => { active = false; controller.abort(); };
  }, [selectedDay, slotsAttempt]);

  // Не показываем слоты предыдущей даты даже до запуска нового эффекта.
  const slotsMatchDate = selectedDay && slotsState.date && compareDates(slotsState.date, selectedDay) === 0;
  const slotsLoading = !slotsMatchDate || slotsState.status === 'loading';
  const slots = slotsMatchDate && slotsState.status === 'success' ? slotsState.slots : [];

  function handleDayClick(date) {
    if (!today || compareDates(date, today) < 0 || compareDates(date, selectedDay) === 0) return;
    setSelectedDay(date);
    setSelectedTime(null);
  }

  function handleTimeClick(time) {
    if (!slotsLoading && slots.some(slot => slot.time === time && slot.available)) setSelectedTime(time);
  }

  function handleMonthChange(direction) {
    const date = new Date(currentYear, currentMonth + direction, 1);
    setCurrentMonth(date.getMonth());
    setCurrentYear(date.getFullYear());
  }

  return (
    <div className="page">
      <div className="booking">
        <Header />
        <main className="content">
          <Progress currentStep={3} totalSteps={5} />
          <h1 className="title">Дата и время</h1>
          <p className="intro">Выберите удобный день и свободное время.</p>
          <RequestState loading={todayStatus === 'loading'} error={todayError} loadingText="Загрузка…" onRetry={() => setTodayAttempt(value => value + 1)} />
          {todayStatus === 'success' && (
            <>
              <section className="calendar" aria-labelledby="month-title">
                <CalendarHeader month={currentMonth} year={currentYear} onChangeMonth={handleMonthChange} />
                <CalendarGrid month={currentMonth} year={currentYear} today={today} selectedDay={selectedDay} onSelectDay={handleDayClick} />
              </section>
              <TimeSlots
                selectedDay={selectedDay}
                slots={slots}
                selectedTime={selectedTime}
                loading={slotsLoading}
                error={slotsMatchDate ? slotsState.error : ''}
                onRetry={() => setSlotsAttempt(value => value + 1)}
                onSelectTime={handleTimeClick}
              />
            </>
          )}
        </main>
        {todayStatus === 'success' && <BookingBottomBar selectedDay={selectedDay} selectedTime={selectedTime} />}
      </div>
    </div>
  );
}
