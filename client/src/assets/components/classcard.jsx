import React, { useEffect, useState } from 'react';
import BookingModal from '../components/bookingModel';
import '../../styles/classcard.css';

// Fallback data
const FALLBACK_CLASSES = [
  { _id: '1', title: 'HIIT Boxing', description: 'High intensity interval training mixed with boxing combos. Burn up to 800 calories.', image: '/images/gym1.jpg', category: 'Cardio', duration: '45 min', intensity: 'High' },
  { _id: '2', title: 'Strength & Conditioning', description: 'Build functional strength using barbells, kettlebells and bodyweight. Focus on form.', image: '/images/gym2.jpg', category: 'Strength', duration: '60 min', intensity: 'High' },
  { _id: '3', title: 'Vinyasa Flow Yoga', description: 'Connect breath with movement. Improve flexibility, core strength and mental clarity.', image: '/images/gym3.jpg', category: 'Flexibility', duration: '60 min', intensity: 'Low' },
  { _id: '4', title: 'Spin Core', description: 'Intense hill climbs and sprints on the bike, followed by an aggressive core finisher.', image: '/images/gym4.jpg', category: 'Cardio', duration: '45 min', intensity: 'Medium' }
];

const FILTERS = ['All', 'Strength', 'Cardio', 'Flexibility'];

function ClassCard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [classes, setClasses] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/classes')
      .then((res) => res.json())
      .then((data) => {
        setClasses(data.length ? data : FALLBACK_CLASSES);
        setLoading(false);
      })
      .catch(() => {
        setClasses(FALLBACK_CLASSES);
        setLoading(false);
      });
  }, []);

  const handleOpenModal = (title) => {
    setSelectedClass(title);
    setModalOpen(true);
  };

  const filteredClasses = classes.filter(c =>
    activeFilter === 'All' ? true : c.category === activeFilter
  );

  return (
    <div className="class-card-page" id="classes-page">
      <div className="page-header">
        <span className="section-badge"><i className="fas fa-fire" /> Discover Classes</span>
        <h1 className="section-title">Push Your <span className="gradient-text">Limits</span></h1>
        <p>Over 50+ classes weekly. Find the perfect session for your goals.</p>
      </div>

      <section className="classes-section">
        <div className="container">
          <div className="class-filters">
            {FILTERS.map(f => (
              <button
                key={f}
                className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              <i className="fas fa-circle-notch fa-spin" style={{ fontSize: '2rem', color: 'var(--primary)' }} />
            </div>
          ) : filteredClasses.length === 0 ? (
            <div className="classes-empty">
              <i className="fas fa-dumbbell" />
              <p>No classes found for this category.</p>
            </div>
          ) : (
            <div className="class-card-container">
              {filteredClasses.map((cls) => (
                <div key={cls._id} className="class-card fade-in">
                  <div className="class-card-img">
                    <img src={cls.image || '/images/gym1.jpg'} alt={cls.title} />
                    <div className="class-card-img-overlay" />
                    <div className="class-card-category">{cls.category || 'Fitness'}</div>
                  </div>
                  <div className="class-card-body">
                    <h3>{cls.title}</h3>
                    <p>{cls.description}</p>
                    <div className="class-card-meta">
                      <span><i className="fas fa-clock" /> {cls.duration || '45 min'}</span>
                      <span><i className="fas fa-fire-flame-curved" /> {cls.intensity || 'Varies'}</span>
                    </div>
                    <button className="class-join-btn" onClick={() => handleOpenModal(cls.title)}>
                      <span>Book Class</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        className={selectedClass}
      />
    </div>
  );
}

export default ClassCard;
