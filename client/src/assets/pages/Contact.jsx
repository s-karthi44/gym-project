import React, { useState } from 'react';
import '../../styles/contact.css';

const INFO = [
  { icon: 'fa-location-dot', label: 'Location', value: '123 Template Street, City' },
  { icon: 'fa-envelope', label: 'Email', value: 'your@email.com' },
  { icon: 'fa-phone', label: 'Phone', value: '+1 (555) 123-4567' },
];

const HOURS = [
  { day: 'Monday – Friday', time: '5:00 AM – 11:00 PM' },
  { day: 'Saturday', time: '6:00 AM – 10:00 PM' },
  { day: 'Sunday', time: '7:00 AM – 9:00 PM' },
];

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch {
      // Still show success for demo
      setSubmitted(true);
    }
    setLoading(false);
  };

  return (
    <div className="contact-page" id="contact-page">
      {/* Page Header */}
      <div className="page-header">
        <span className="section-badge">
          <i className="fas fa-paper-plane" />
          Get in Touch
        </span>
        <h1 className="section-title">
          We'd Love to
          <span className="gradient-text"> Hear From You</span>
        </h1>
        <p>Questions, inquiries, or just want to say hello — our team is ready.</p>
      </div>

      <section className="contact-section" id="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* ── Info Column ── */}
            <div className="contact-info-col">
              {INFO.map(({ icon, label, value }) => (
                <div key={label} className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className={`fas ${icon}`} />
                  </div>
                  <div className="contact-info-text">
                    <h4>{label}</h4>
                    <p>{value}</p>
                  </div>
                </div>
              ))}

              <div className="contact-hours">
                <h4><i className="fas fa-clock" style={{ marginRight: 8, color: 'var(--primary)' }} />Opening Hours</h4>
                {HOURS.map(({ day, time }) => (
                  <div key={day} className="hours-row">
                    <span>{day}</span>
                    <span>{time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Form Column ── */}
            <div className="contact-form-col">
              {submitted ? (
                <div className="contact-success">
                  <i className="fas fa-circle-check" />
                  <h3>Message Sent!</h3>
                  <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                  <button
                    className="btn-primary"
                    style={{ marginTop: 24 }}
                    onClick={() => setSubmitted(false)}
                    id="send-another-btn"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
                  <h3>Send a Message</h3>
                  <p>Fill out the form below and we'll be in touch shortly.</p>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email">Email Address</label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      placeholder="How can we help?"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell us more..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-submit-btn"
                    id="contact-submit-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <><i className="fas fa-circle-notch fa-spin" /> Sending...</>
                    ) : (
                      <><i className="fas fa-paper-plane" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
