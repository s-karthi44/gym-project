import React, { useEffect, useState } from 'react';
import '../../styles/schedule.css';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const FULL_SCHEDULE = [
  // Monday
  { _id: '1', day: 'Mon', className: 'HIIT Boxing', time: '06:00 AM', trainer: 'Coach Marcus', level: 'Intermediate', duration: '45 min', spots: 12 },
  { _id: '2', day: 'Mon', className: 'Vinyasa Flow Yoga', time: '08:00 AM', trainer: 'Priya Nair', level: 'Beginner', duration: '60 min', spots: 16 },
  { _id: '3', day: 'Mon', className: 'Strength & Conditioning', time: '12:00 PM', trainer: 'Dev Kapoor', level: 'Advanced', duration: '60 min', spots: 8 },
  { _id: '4', day: 'Mon', className: 'Spin Core Blast', time: '05:30 PM', trainer: 'Asha Rao', level: 'All Levels', duration: '45 min', spots: 20 },
  { _id: '5', day: 'Mon', className: 'Evening Stretch', time: '08:00 PM', trainer: 'Priya Nair', level: 'Beginner', duration: '30 min', spots: 15 },
  // Tuesday
  { _id: '6', day: 'Tue', className: 'CrossFit Basics', time: '06:30 AM', trainer: 'Coach Marcus', level: 'Intermediate', duration: '60 min', spots: 10 },
  { _id: '7', day: 'Tue', className: 'Spin Core Blast', time: '07:00 AM', trainer: 'Asha Rao', level: 'All Levels', duration: '45 min', spots: 18 },
  { _id: '8', day: 'Tue', className: 'Pilates Fundamentals', time: '10:00 AM', trainer: 'Priya Nair', level: 'Beginner', duration: '50 min', spots: 12 },
  { _id: '9', day: 'Tue', className: 'Muay Thai Kickboxing', time: '06:00 PM', trainer: 'Dev Kapoor', level: 'Intermediate', duration: '60 min', spots: 14 },
  { _id: '10', day: 'Tue', className: 'Open Gym PT', time: '08:00 PM', trainer: 'Coach Marcus', level: 'All Levels', duration: '60 min', spots: 8 },
  // Wednesday
  { _id: '11', day: 'Wed', className: 'HIIT Boxing', time: '06:00 AM', trainer: 'Dev Kapoor', level: 'Intermediate', duration: '45 min', spots: 12 },
  { _id: '12', day: 'Wed', className: 'Vinyasa Flow Yoga', time: '09:00 AM', trainer: 'Priya Nair', level: 'All Levels', duration: '60 min', spots: 16 },
  { _id: '13', day: 'Wed', className: 'Power Lifting', time: '12:00 PM', trainer: 'Coach Marcus', level: 'Advanced', duration: '75 min', spots: 6 },
  { _id: '14', day: 'Wed', className: 'Barre & Core', time: '05:00 PM', trainer: 'Asha Rao', level: 'Beginner', duration: '45 min', spots: 14 },
  { _id: '15', day: 'Wed', className: 'Strength & Conditioning', time: '07:00 PM', trainer: 'Dev Kapoor', level: 'Advanced', duration: '60 min', spots: 10 },
  // Thursday
  { _id: '16', day: 'Thu', className: 'Morning Cycle', time: '06:00 AM', trainer: 'Asha Rao', level: 'All Levels', duration: '45 min', spots: 20 },
  { _id: '17', day: 'Thu', className: 'CrossFit WOD', time: '07:30 AM', trainer: 'Coach Marcus', level: 'Advanced', duration: '60 min', spots: 8 },
  { _id: '18', day: 'Thu', className: 'Yoga Foundations', time: '11:00 AM', trainer: 'Priya Nair', level: 'Beginner', duration: '60 min', spots: 16 },
  { _id: '19', day: 'Thu', className: 'HIIT & Abs', time: '05:30 PM', trainer: 'Dev Kapoor', level: 'Intermediate', duration: '45 min', spots: 12 },
  { _id: '20', day: 'Thu', className: 'Muay Thai Kickboxing', time: '07:30 PM', trainer: 'Coach Marcus', level: 'Intermediate', duration: '60 min', spots: 14 },
  // Friday
  { _id: '21', day: 'Fri', className: 'HIIT Boxing', time: '06:00 AM', trainer: 'Dev Kapoor', level: 'Intermediate', duration: '45 min', spots: 12 },
  { _id: '22', day: 'Fri', className: 'Power Flow Yoga', time: '08:00 AM', trainer: 'Priya Nair', level: 'Intermediate', duration: '60 min', spots: 16 },
  { _id: '23', day: 'Fri', className: 'Strength & Conditioning', time: '12:00 PM', trainer: 'Coach Marcus', level: 'Advanced', duration: '60 min', spots: 8 },
  { _id: '24', day: 'Fri', className: 'Spin Endurance', time: '05:30 PM', trainer: 'Asha Rao', level: 'All Levels', duration: '60 min', spots: 18 },
  { _id: '25', day: 'Fri', className: 'TGIF HIIT Party', time: '07:00 PM', trainer: 'Dev Kapoor', level: 'All Levels', duration: '45 min', spots: 20 },
  // Saturday
  { _id: '26', day: 'Sat', className: 'Weekend Warriors HIIT', time: '07:00 AM', trainer: 'Coach Marcus', level: 'Intermediate', duration: '60 min', spots: 16 },
  { _id: '27', day: 'Sat', className: 'CrossFit Open', time: '09:00 AM', trainer: 'Dev Kapoor', level: 'All Levels', duration: '75 min', spots: 12 },
  { _id: '28', day: 'Sat', className: 'Yin Yoga & Mobility', time: '11:00 AM', trainer: 'Priya Nair', level: 'All Levels', duration: '75 min', spots: 18 },
  { _id: '29', day: 'Sat', className: 'Olympic Lifting Clinic', time: '01:00 PM', trainer: 'Coach Marcus', level: 'Advanced', duration: '90 min', spots: 6 },
  { _id: '30', day: 'Sat', className: 'Spin Core Blast', time: '03:00 PM', trainer: 'Asha Rao', level: 'All Levels', duration: '45 min', spots: 20 },
  // Sunday
  { _id: '31', day: 'Sun', className: 'Sunday Strong', time: '08:00 AM', trainer: 'Dev Kapoor', level: 'All Levels', duration: '60 min', spots: 14 },
  { _id: '32', day: 'Sun', className: 'Restorative Yoga', time: '10:00 AM', trainer: 'Priya Nair', level: 'Beginner', duration: '75 min', spots: 16 },
  { _id: '33', day: 'Sun', className: 'Mobility & Recovery', time: '12:00 PM', trainer: 'Asha Rao', level: 'All Levels', duration: '60 min', spots: 12 },
  { _id: '34', day: 'Sun', className: 'Family Fitness Fun', time: '03:00 PM', trainer: 'Coach Marcus', level: 'Beginner', duration: '45 min', spots: 20 },
];

function Schedule() {
  const [schedule, setSchedule] = useState([]);
  const [activeDay, setActiveDay] = useState('Mon');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/schedule')
      .then((res) => res.json())
      .then((data) => {
        setSchedule(data.length ? data : FULL_SCHEDULE);
        setLoading(false);
      })
      .catch(() => {
        setSchedule(FULL_SCHEDULE);
        setLoading(false);
      });
  }, []);

  const getLevelClass = (lvl) => {
    if (!lvl) return '';
    const l = lvl.toLowerCase();
    if (l.includes('beginner')) return 'level-beginner';
    if (l.includes('intermediate')) return 'level-intermediate';
    if (l.includes('advanced')) return 'level-advanced';
    return 'level-all';
  };

  const daySchedule = schedule.filter(s => s.day.substring(0, 3) === activeDay);

  const DAY_FULL = {
    Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday',
    Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday'
  };

  return (
    <div className="schedule-page" id="schedule-page">
      <div className="page-header">
        <span className="section-badge"><i className="fas fa-calendar-days" /> Class Timetable</span>
        <h1 className="section-title">Weekly <span className="gradient-text">Schedule</span></h1>
        <p>Book your spot in advance — classes fill up fast. New sessions added every month.</p>
      </div>

      <section className="schedule-section">
        <div className="container">
          {/* Day Tabs */}
          <div className="schedule-days">
            {DAYS.map(day => (
              <button
                key={day}
                className={`day-btn ${activeDay === day ? 'active' : ''}`}
                onClick={() => setActiveDay(day)}
                id={`day-btn-${day.toLowerCase()}`}
              >
                <span className="day-short">{day}</span>
                <span className="day-full">{DAY_FULL[day]}</span>
              </button>
            ))}
          </div>

          {/* Active day header */}
          <div className="schedule-day-header">
            <h3>{DAY_FULL[activeDay]}</h3>
            <span className="schedule-count">
              <i className="fas fa-list" /> {daySchedule.length} Classes
            </span>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
              <i className="fas fa-circle-notch fa-spin" style={{ fontSize: '2.5rem', color: 'var(--primary)' }} />
            </div>
          ) : (
            <div className="schedule-table-wrap fade-in">
              {daySchedule.length === 0 ? (
                <div className="schedule-empty">
                  <i className="fas fa-calendar-xmark" />
                  <p>No classes scheduled for {DAY_FULL[activeDay]}.</p>
                  <span>Try selecting a different day.</span>
                </div>
              ) : (
                <table className="schedule-table">
                  <thead>
                    <tr>
                      <th><i className="fas fa-clock" /> Time</th>
                      <th><i className="fas fa-dumbbell" /> Class</th>
                      <th><i className="fas fa-user-tie" /> Trainer</th>
                      <th><i className="fas fa-fire" /> Level</th>
                      <th><i className="fas fa-stopwatch" /> Duration</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {daySchedule.map((entry) => (
                      <tr key={entry._id}>
                        <td className="time-cell">{entry.time}</td>
                        <td className="class-name-cell">{entry.className}</td>
                        <td>{entry.trainer || 'TBA'}</td>
                        <td>
                          {entry.level ? (
                            <span className={`schedule-level ${getLevelClass(entry.level)}`}>
                              {entry.level}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="duration-cell">{entry.duration || '–'}</td>
                        <td>
                          <button className="schedule-book-btn" id={`book-${entry._id}`}>
                            Book
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Schedule;
