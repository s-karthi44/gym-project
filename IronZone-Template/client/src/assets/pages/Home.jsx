import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: 'fa-dumbbell',
    title: 'Modern Equipment',
    desc: 'Train with the latest machines, free weights and cardio tech — all maintained to perfection.',
  },
  {
    icon: 'fa-user-tie',
    title: 'Expert Trainers',
    desc: 'Certified fitness professionals who build personalized programs and push you to new heights.',
  },
  {
    icon: 'fa-fire-flame-curved',
    title: '50+ Classes Weekly',
    desc: 'From HIIT and CrossFit to Yoga and Spin — a class for every goal, every day.',
  },
  {
    icon: 'fa-users',
    title: 'Powerful Community',
    desc: 'Join thousands of members who motivate, celebrate, and push each other to the next level.',
  },
  {
    icon: 'fa-clock',
    title: 'Open Early to Late',
    desc: 'Doors open at 5 AM and close at 11 PM so your schedule never gets in the way.',
  },
  {
    icon: 'fa-chart-line',
    title: 'Progress Tracking',
    desc: "Monitor your gains with body composition scans, performance metrics and goal milestones.",
  },
];

const testimonials = [
  {
    stars: 5,
    text: "IronZone completely changed my life. In 6 months I lost 22 kg and gained more confidence than I've ever had. The trainers here are unmatched.",
    name: 'Ravi Kumar',
    role: 'Member since 2023',
    initials: 'RK',
  },
  {
    stars: 5,
    text: "The facilities are stunning — top-tier equipment, always clean, and the atmosphere feels electric. Worth every rupee of the membership.",
    name: 'Priya Sharma',
    role: 'Member since 2022',
    initials: 'PS',
  },
  {
    stars: 5,
    text: "Best gym I've been to across Mumbai. The community classes especially are exceptional. It doesn't feel like a chore — it's the highlight of my day.",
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
        {/* Background — falls back gracefully if image is missing */}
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
            unstoppable community collide. Your transformation starts today.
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
              We've built a fitness ecosystem where world-class facilities meet
              personalized coaching and community energy.
            </p>
          </div>

          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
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
              Don't take our word for it — hear from the hundreds of members who
              transformed their bodies and lives at IronZone.
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div className="testimonial-card" key={t.name}>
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
            Limited Offer
          </span>
          <h2>
            Ready to <span className="gradient-text">Transform</span>?
          </h2>
          <p>
            Get your first week completely free. No commitment, no credit card required.
            Just show up and we'll take care of the rest.
          </p>
          <div className="cta-banner-actions">
            <Link to="/login" className="btn-primary" id="cta-start-btn">
              <i className="fas fa-rocket" />
              Claim Free Week
            </Link>
            <Link to="/contact" className="btn-secondary" id="cta-contact-btn">
              Talk to Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;