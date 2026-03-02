import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: 'fa-dumbbell',
    title: 'State-of-the-Art Equipment',
    desc: 'Train with the latest Technogym machines, Olympic plates and premium cardio tech — all maintained to perfection.',
  },
  {
    icon: 'fa-user-tie',
    title: 'Certified Expert Trainers',
    desc: 'Our roster of certified professionals build laser-focused programs to push you beyond your perceived limits.',
  },
  {
    icon: 'fa-fire-flame-curved',
    title: '50+ Classes Every Week',
    desc: 'HIIT, CrossFit, Yoga, Muay Thai, Spin and more — a class for every goal, every single day.',
  },
  {
    icon: 'fa-users',
    title: 'Unbreakable Community',
    desc: "Join a tribe of motivated members who celebrate each other's wins and push boundaries together.",
  },
  {
    icon: 'fa-clock',
    title: 'Open Early to Late',
    desc: 'Doors open at 5 AM and close at 11 PM. Your schedule never has to get in the way again.',
  },
  {
    icon: 'fa-chart-line',
    title: 'Smart Progress Tracking',
    desc: 'InBody scans, performance metrics and milestone tracking — see your gains in real numbers.',
  },
];

const classesPreview = [
  {
    title: 'HIIT Boxing',
    category: 'Cardio',
    duration: '45 min',
    intensity: 'High',
    image: '/images/gym1.jpg',
  },
  {
    title: 'Strength & Conditioning',
    category: 'Strength',
    duration: '60 min',
    intensity: 'Advanced',
    image: '/images/gym2.jpg',
  },
  {
    title: 'Vinyasa Flow Yoga',
    category: 'Flexibility',
    duration: '60 min',
    intensity: 'All Levels',
    image: '/images/gym3.jpg',
  },
  {
    title: 'Spin Core Blast',
    category: 'Cardio',
    duration: '45 min',
    intensity: 'Medium',
    image: '/images/gym4.jpg',
  },
];

const testimonials = [
  {
    stars: 5,
    text: 'IronZone completely changed my life. In 6 months I lost 22 kg and gained more confidence than I\'ve ever had. The trainers here are unmatched.',
    name: 'Ravi Kumar',
    role: 'Member since 2023',
    initials: 'RK',
  },
  {
    stars: 5,
    text: 'The facilities are stunning — top-tier equipment, always immaculate, and the atmosphere is electric. Worth every bit of the membership.',
    name: 'Priya Sharma',
    role: 'Member since 2022',
    initials: 'PS',
  },
  {
    stars: 5,
    text: 'Best gym I\'ve ever trained at. The community classes especially are exceptional — it doesn\'t feel like a chore, it\'s the highlight of my day.',
    name: 'Arjun Mehta',
    role: 'Member since 2024',
    initials: 'AM',
  },
];

function Home() {
  return (
    <div id="home-page">
      {/* ── HERO ── */}
      <section className="hero-section" id="hero">
        <div className="hero-bg-fallback" />
        <div className="hero-bg" aria-hidden="true" />

        <div className="hero-content">
          <div className="hero-eyebrow">
            <i className="fas fa-bolt" />
            #1 Rated Gym in the City
          </div>

          <h1 className="hero-title">
            Push Your
            <span className="highlight">Limits</span>
          </h1>

          <p className="hero-subtitle">
            Join IronZone — where world-class trainers, elite equipment and an
            unstoppable community collide. Your transformation starts here.
          </p>

          <div className="hero-actions">
            <Link to="/login" className="btn-primary" id="hero-join-btn">
              <i className="fas fa-bolt" />
              Start Free Trial
            </Link>
            <Link to="/plans" className="btn-secondary" id="hero-plans-btn">
              View Plans
              <i className="fas fa-arrow-right" />
            </Link>
          </div>

          <div className="hero-stats">
            {[
              { num: '2K+', label: 'Active Members' },
              { num: '50+', label: 'Weekly Classes' },
              { num: '15+', label: 'Expert Trainers' },
              { num: '98%', label: 'Satisfaction Rate' },
            ].map(({ num, label }) => (
              <div className="hero-stat" key={label}>
                <div className="hero-stat-num">{num}</div>
                <div className="hero-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-scroll" aria-hidden="true">
          <div className="scroll-line" />
          Scroll
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section" id="features">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-badge">
              <i className="fas fa-star" />
              Why IronZone
            </span>
            <h2 className="section-title">
              Everything You Need to
              <span className="gradient-text"> Dominate</span>
            </h2>
            <p className="section-subtitle">
              We've built a complete fitness ecosystem where world-class facilities meet
              personalized coaching and community energy that keeps you coming back.
            </p>
          </div>

          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card fade-in" key={f.title} style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="feature-icon">
                  <i className={`fas ${f.icon}`} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLASSES PREVIEW ── */}
      <section className="classes-preview-section" id="classes-preview">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="section-badge">
                <i className="fas fa-fire" />
                Featured Classes
              </span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Train Hard,<span className="gradient-text"> Train Smart</span>
              </h2>
            </div>
            <Link to="/classes" className="btn-secondary" id="view-all-classes-btn" style={{ marginBottom: 4 }}>
              All Classes <i className="fas fa-arrow-right" />
            </Link>
          </div>

          <div className="classes-preview-grid" style={{ marginTop: 48 }}>
            {classesPreview.map((cls, idx) => (
              <div key={cls.title} className={`preview-class-card fade-in`} style={{ animationDelay: `${idx * 0.1}s` }}>
                <img src={cls.image} alt={cls.title} loading="lazy" />
                <div className="card-overlay">
                  <div className="preview-card-cat">{cls.category}</div>
                  <div className="preview-card-title">{cls.title}</div>
                  <div className="preview-card-meta">
                    <span><i className="fas fa-clock" /> {cls.duration}</span>
                    <span><i className="fas fa-fire-flame-curved" /> {cls.intensity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="testimonials-section" id="testimonials">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-badge">
              <i className="fas fa-quote-left" />
              Member Stories
            </span>
            <h2 className="section-title">
              Real People,
              <span className="gradient-text"> Real Results</span>
            </h2>
            <p className="section-subtitle">
              Don't take our word for it — hear from hundreds of members who
              transformed their bodies and lives at IronZone.
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card fade-in" key={t.name} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.initials}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner" id="cta">
        <div className="container">
          <span className="section-badge" style={{ marginBottom: 24 }}>
            <i className="fas fa-rocket" />
            Limited Offer
          </span>
          <h2>
            Ready to <span className="gradient-text">Transform</span>?
          </h2>
          <p>
            Get your first week completely free. No commitment, no credit card required.
            Just show up — we'll handle the rest.
          </p>
          <div className="cta-banner-actions">
            <Link to="/login" className="btn-primary" id="cta-start-btn">
              <i className="fas fa-rocket" />
              Claim Free Week
            </Link>
            <Link to="/contact" className="btn-secondary" id="cta-contact-btn">
              <i className="fas fa-phone" />
              Talk to Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;