import { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';
export default function AvailabilityCalendar({ onSelect, selected }) {
  const [month, setMonth] = useState(() => new Date());
  const [booked, setBooked] = useState([]);
  useEffect(() => {
    const key = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`;
    api
      .get(`/availability?month=${key}`)
      .then((d) => setBooked(d.bookedDates))
      .catch(() => setBooked([]));
  }, [month]);
  const days = useMemo(() => {
    const year = month.getFullYear(),
      m = month.getMonth(),
      count = new Date(year, m + 1, 0).getDate(),
      offset = new Date(year, m, 1).getDay();
    return [
      ...Array(offset).fill(null),
      ...Array.from({ length: count }, (_, i) => new Date(year, m, i + 1)),
    ];
  }, [month]);
  const move = (n) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));
  return (
    <div id="availability" className="calendar" aria-label="Availability calendar">
      <div className="calendar-head">
        <button className="chip" aria-label="Previous month" onClick={() => move(-1)}>
          ‹
        </button>
        <strong>{month.toLocaleString('en', { month: 'long', year: 'numeric' })}</strong>
        <button className="chip" aria-label="Next month" onClick={() => move(1)}>
          ›
        </button>
      </div>
      <div className="calendar-grid" style={{ marginTop: 12 }}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <span className="weekday" key={i}>
            {d}
          </span>
        ))}
        {days.map((d, i) => {
          if (!d) return <span key={`blank-${i}`} />;
          const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          const isBooked = booked.includes(iso);
          return (
            <button
              key={iso}
              className={isBooked ? 'booked' : selected === iso ? 'selected' : 'open'}
              disabled={isBooked}
              aria-label={`${iso}${isBooked ? ', booked' : ', open'}`}
              aria-pressed={selected === iso}
              onClick={() => onSelect(iso)}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <p>
        <span aria-label="Open date">● Open</span> &nbsp;{' '}
        <span aria-label="Booked date">● Booked</span>
      </p>
    </div>
  );
}
