import React from 'react';
import { Link } from 'react-router-dom';

const team = [
    { name: 'Coach Marcus', role: 'Head Strength Trainer', initials: 'CM', exp: '12 yrs' },
    { name: 'Priya Nair', role: 'Yoga & Wellness Expert', initials: 'PN', exp: '8 yrs' },
    { name: 'Dev Kapoor', role: 'HIIT & Cardio Specialist', initials: 'DK', exp: '10 yrs' },
    { name: 'Asha Rao', role: 'Nutrition Coach', initials: 'AR', exp: '6 yrs' },
];

const milestones = [
    { year: '2015', event: 'IronZone opens its first location in the heart of the city.' },
    { year: '2018', event: 'Expanded to a 20,000 sq ft facility with Olympic lifting platforms.' },
    { year: '2021', event: 'Launched our online training program and mobile app.' },
    { year: '2024', event: 'Reached 2,000+ active members and 50+ weekly classes.' },
];

function About() {
    return (
        <div id="about-page" style={{ paddingTop: 80 }}>

            {/* ── Page Header ── */}
            <div className="page-header">
                <span className="section-badge">
                    <i className="fas fa-dumbbell" />
                    Our Story
                </span>
                <h1 className="section-title">
                    Built by Athletes,
                    <span className="gradient-text"> For Athletes</span>
                </h1>
                <p>We started IronZone with one belief: everyone deserves access to elite fitness.</p>
            </div>

            {/* ── Mission ── */}
            <section className="page-section" id="mission">
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 56,
                        alignItems: 'center',
                    }}>
                        <div>
                            <span className="section-badge"><i className="fas fa-bullseye" /> Our Mission</span>
                            <h2 className="section-title" style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)' }}>
                                Fuel Every Rep. <br />Celebrate Every Win.
                            </h2>
                            <p style={{ lineHeight: 1.8, marginBottom: 20 }}>
                                IronZone was founded in 2015 with a single mission: to create a gym that
                                genuinely changes lives. Not just physically — but mentally and emotionally too.
                            </p>
                            <p style={{ lineHeight: 1.8, marginBottom: 32 }}>
                                We believe fitness is for everyone. From absolute beginners to competitive
                                athletes, our doors are open and our coaches are ready to meet you exactly
                                where you are.
                            </p>
                            <Link to="/contact" className="btn-primary" id="about-cta-btn">
                                <i className="fas fa-handshake" />
                                Get in Touch
                            </Link>
                        </div>

                        {/* Stats cards */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                            {[
                                { num: '2,000+', label: 'Active Members', icon: 'fa-users' },
                                { num: '15+', label: 'Expert Coaches', icon: 'fa-user-tie' },
                                { num: '50+', label: 'Weekly Classes', icon: 'fa-fire' },
                                { num: '9', label: 'Years of Excellence', icon: 'fa-trophy' },
                            ].map(({ num, label, icon }) => (
                                <div key={label} className="card" style={{ padding: '28px 20px', textAlign: 'center' }}>
                                    <i className={`fas ${icon}`} style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: 12, display: 'block' }} />
                                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{num}</div>
                                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Timeline ── */}
            <section className="page-section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: 60 }}>
                        <span className="section-badge"><i className="fas fa-timeline" /> Our Journey</span>
                        <h2 className="section-title">How We Got Here</h2>
                    </div>
                    <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative' }}>
                        <div style={{ position: 'absolute', left: 60, top: 0, bottom: 0, width: 2, background: 'var(--border)' }} />
                        {milestones.map((m) => (
                            <div key={m.year} style={{ display: 'flex', gap: 28, marginBottom: 36, alignItems: 'flex-start' }}>
                                <div style={{
                                    minWidth: 60, textAlign: 'right',
                                    fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.4rem',
                                    color: 'var(--primary)', letterSpacing: '0.04em', lineHeight: 1.2, paddingTop: 3
                                }}>{m.year}</div>
                                <div style={{
                                    width: 14, height: 14, borderRadius: '50%',
                                    background: 'var(--primary)', border: '3px solid var(--bg-surface)',
                                    flexShrink: 0, marginTop: 5, position: 'relative', zIndex: 1
                                }} />
                                <p style={{ fontSize: '0.97rem', lineHeight: 1.7, paddingTop: 2 }}>{m.event}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Team ── */}
            <section className="page-section">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: 60 }}>
                        <span className="section-badge"><i className="fas fa-users" /> The Team</span>
                        <h2 className="section-title">Meet Your Coaches</h2>
                        <p className="section-subtitle">
                            Our certified professionals bring passion, expertise and genuine care to every session.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: 24 }}>
                        {team.map((member) => (
                            <div key={member.name} className="card" style={{ padding: '32px 24px', textAlign: 'center' }}>
                                <div style={{
                                    width: 72, height: 72, borderRadius: '50%',
                                    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.4rem', fontWeight: 800, color: '#000',
                                    margin: '0 auto 16px',
                                }}>
                                    {member.initials}
                                </div>
                                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{member.name}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600, marginBottom: 4 }}>{member.role}</p>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{member.exp} experience</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;
