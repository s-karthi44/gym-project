import React, { useEffect, useState } from 'react';
import '../../styles/schedule.css';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const FALLBACK_SCHEDULE = [
  { _id: '1', day: 'Mon', className: 'HIIT Boxing', time: '06:00 AM', trainer: 'Marcus', level: 'Intermediate' },
  { _id: '2', day: 'Mon', className: 'Vinyasa Flow', time: '08:00 AM', trainer: 'Priya', level: 'Beginner' },
  { _id: '3', day: 'Mon', className: 'Strength & Cond.', time: '06:00 PM', trainer: 'Dev', level: 'Advanced' },
  { _id: '4', day: 'Tue', className: 'Spin Core', time: '07:00 AM', trainer: 'Asha', level: 'All Levels' },
  { _id: '5', day: 'Tue', className: 'CrossFit Basics', time: '05:30 PM', trainer: 'Marcus', level: 'Intermediate' }
];

function Schedule() {
  const [schedule, setSchedule] = useState([]);
  const [activeDay, setActiveDay] = useState('Mon');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/schedule')
      .then((res) => res.json())
      .then((data) => {
        setSchedule(data.length ? data : FALLBACK_SCHEDULE);
        setLoading(false);
      })
      .catch(() => {
        setSchedule(FALLBACK_SCHEDULE);
        setLoading(false);
      });
  }, []);

  const getLevelClass = (lvl) => {
    if (!lvl) return '';
    const l = lvl.toLowerCase();
    if (l.includes('beginner')) return 'level-beginner';
    if (l.includes('intermediate')) return 'level-intermediate';
    if (l.includes('advanced')) return 'level-advanced';
    return '';
  };

  const daySchedule = schedule.filter(s => s.day.substring(0, 3) === activeDay);

  return (
    <div className="schedule-page" id="schedule-page">
      <div className="page-header">
        <span className="section-badge"><i className="fas fa-calendar" /> Class Timetable</span>
        <h1 className="section-title">Weekly <span className="gradient-text">Schedule</span></h1>
        <p>Book your spot in advance. Classes fill up fast.</p>
      </div>

      <section className="schedule-section">
        <div className="container">
          <div className="schedule-days">
            {DAYS.map(day => (
              <button
                key={day}
                className={`day-btn ${activeDay === day ? 'active' : ''}`}
                onClick={() => setActiveDay(day)}
              >
                {day}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              <i className="fas fa-circle-notch fa-spin" style={{ fontSize: '2rem', color: 'var(--primary)' }} />
            </div>
          ) : (
            <div className="schedule-table-wrap fade-in">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Class Name</th>
                    <th>Trainer</th>
                    <th>Difficulty</th>
                  </tr>
                </thead>
                <tbody>
                  {daySchedule.length === 0 ? (
                    <tr>
                      <td colSpan="4">
                        <div className="schedule-empty">No classes scheduled for {activeDay}.</div>
                      </td>
                    </tr>
                  ) : (
                    daySchedule.map((entry) => (
                      <tr key={entry._id}>
                        <td>{entry.time}</td>
                        <td>{entry.className}</td>
                        <td>{entry.trainer || 'TBA'}</td>
                        <td>
                          {entry.level ? (
                            <span className={`schedule-level ${getLevelClass(entry.level)}`}>
                              {entry.level}
                            </span>
                          ) : '-'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Schedule;
