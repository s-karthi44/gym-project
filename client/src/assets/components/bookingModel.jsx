import React, { useState } from 'react';
import '../../styles/bookingModel.css';

const BookingModal = ({ isOpen, onClose, className }) => {
  const [formData, setFormData] = useState({ name: '', email: '', slot: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate booking
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1200);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', slot: '' });
    }, 300);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <i className="fas fa-check-circle" style={{ fontSize: '3.5rem', color: '#22c55e', marginBottom: 20 }} />
            <h2 style={{ fontSize: '1.6rem', marginBottom: 10 }}>Booking Confirmed!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
              You are booked for <span className="modal-class-name">{className}</span> at {formData.slot}. We've sent the details to {formData.email}.
            </p>
            <button className="modal-confirm-btn" style={{ width: '100%' }} onClick={handleClose}>
              Got It
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <h2>Secure Your Spot</h2>
              <button className="modal-close-btn" onClick={handleClose}><i className="fas fa-times" /></button>
            </div>

            <p className="modal-subtitle">
              Booking for <span className="modal-class-name" style={{ fontWeight: 700 }}>{className}</span>. Limited spots available!
            </p>

            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="modal-name">Full Name</label>
                <input type="text" id="modal-name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="modal-email">Email Address</label>
                <input type="email" id="modal-email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="modal-slot">Select Time Slot</label>
                <div style={{ position: 'relative' }}>
                  <select id="modal-slot" name="slot" value={formData.slot} onChange={handleChange} required>
                    <option value="" disabled>Choose a time</option>
                    <option value="6:00 AM - 7:00 AM">06:00 AM - 07:00 AM</option>
                    <option value="7:30 AM - 8:30 AM">07:30 AM - 08:30 AM</option>
                    <option value="5:00 PM - 6:00 PM">05:00 PM - 06:00 PM</option>
                    <option value="6:30 PM - 7:30 PM">06:30 PM - 07:30 PM</option>
                  </select>
                  <i className="fas fa-chevron-down" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="modal-cancel-btn" onClick={handleClose}>Cancel</button>
                <button type="submit" className="modal-confirm-btn" disabled={loading}>
                  {loading ? <i className="fas fa-circle-notch fa-spin" /> : 'Confirm Booking'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
