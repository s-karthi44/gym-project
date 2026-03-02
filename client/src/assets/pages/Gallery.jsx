import React, { useState } from 'react';
import '../../styles/gallery.css';

const CATEGORIES = ['All', 'Equipment', 'Classes', 'Community', 'Facilities'];

const galleryItems = [
  { src: '/images/gym1.jpg', cat: 'Equipment', title: 'Olympic Lifting Platform', desc: 'Competition-grade barbells & bumper plates' },
  { src: '/images/gym2.jpg', cat: 'Classes', title: 'Strength & Conditioning', desc: 'Expert-led group training sessions' },
  { src: '/images/gym3.jpg', cat: 'Classes', title: 'Vinyasa Flow Yoga', desc: 'Mindful movement and breath work' },
  { src: '/images/gym4.jpg', cat: 'Facilities', title: 'Cardio Zone', desc: 'State-of-the-art cardio equipment' },
  { src: '/images/gymhome.jpg', cat: 'Equipment', title: 'Free Weights Area', desc: 'Dumbbells from 2.5 kg to 80 kg' },
  { src: '/images/gym1.jpg', cat: 'Community', title: 'IronZone Community', desc: 'Train together, grow together' },
  { src: '/images/gym2.jpg', cat: 'Facilities', title: 'Recovery Zone', desc: 'Foam rollers, massage guns & stretching area' },
  { src: '/images/gym3.jpg', cat: 'Classes', title: 'HIIT Boxing', desc: 'Punch bags and speed balls' },
  { src: '/images/gym4.jpg', cat: 'Community', title: 'Achievement Wall', desc: 'Celebrating members who hit their milestones' },
];

function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = galleryItems.filter(item =>
    activeFilter === 'All' ? true : item.cat === activeFilter
  );

  const openLightbox = (idx) => {
    setLightboxIdx(idx);
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    setLightboxIdx(null);
    document.body.style.overflow = '';
  };
  const prev = (e) => { e.stopPropagation(); setLightboxIdx(i => (i - 1 + filtered.length) % filtered.length); };
  const next = (e) => { e.stopPropagation(); setLightboxIdx(i => (i + 1) % filtered.length); };

  return (
    <div className="gallery-page" id="gallery-page">
      <div className="page-header">
        <span className="section-badge"><i className="fas fa-camera" /> Look Inside</span>
        <h1 className="section-title">The IronZone <span className="gradient-text">Experience</span></h1>
        <p>Tour our elite facilities, see our community in action, and get inspired.</p>
      </div>

      <section className="gallery-section">
        <div className="container">
          {/* Filters */}
          <div className="gallery-filters">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`gallery-filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
                id={`gallery-filter-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="gallery-grid">
            {filtered.map((item, idx) => (
              <div
                key={idx}
                className={`gallery-item fade-in ${idx === 0 ? 'featured' : ''}`}
                onClick={() => openLightbox(idx)}
                style={{ animationDelay: `${idx * 0.07}s` }}
                id={`gallery-item-${idx}`}
              >
                <img src={item.src} alt={item.title} loading="lazy" />
                <div className="gallery-item-overlay">
                  <div className="gallery-item-cat">{item.cat}</div>
                  <div className="gallery-item-title">{item.title}</div>
                  <div className="gallery-item-desc">{item.desc}</div>
                </div>
                <div className="gallery-zoom-icon">
                  <i className="fas fa-expand" />
                </div>
              </div>
            ))}
          </div>

          {/* Stats strip */}
          <div className="gallery-stats-strip">
            {[
              { icon: 'fa-image', num: '500+', label: 'Facility Photos' },
              { icon: 'fa-film', num: '50+', label: 'Class Videos' },
              { icon: 'fa-trophy', num: '200+', label: 'Transformation Stories' },
            ].map(s => (
              <div key={s.label} className="gallery-stat">
                <i className={`fas ${s.icon}`} />
                <div className="gallery-stat-num">{s.num}</div>
                <div className="gallery-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div className="lightbox-overlay" onClick={closeLightbox} id="lightbox-overlay">
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close lightbox" id="lightbox-close">
            <i className="fas fa-times" />
          </button>
          <button className="lightbox-prev" onClick={prev} aria-label="Previous" id="lightbox-prev">
            <i className="fas fa-chevron-left" />
          </button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img src={filtered[lightboxIdx].src} alt={filtered[lightboxIdx].title} className="lightbox-img" />
            <div className="lightbox-caption">
              <div className="lightbox-cat">{filtered[lightboxIdx].cat}</div>
              <div className="lightbox-title">{filtered[lightboxIdx].title}</div>
              <div className="lightbox-desc">{filtered[lightboxIdx].desc}</div>
            </div>
          </div>
          <button className="lightbox-next" onClick={next} aria-label="Next" id="lightbox-next">
            <i className="fas fa-chevron-right" />
          </button>
          <div className="lightbox-counter">{lightboxIdx + 1} / {filtered.length}</div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
