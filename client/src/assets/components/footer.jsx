import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo-text">Iron<span>Zone</span></div>
            <p>
              Your premier destination for fitness excellence — combining elite equipment,
              expert coaching, and an unstoppable community to transform your body and mindset.
            </p>

            {/* Newsletter */}
            <div className="footer-newsletter">
              <div className="footer-newsletter-label">
                <i className="fas fa-envelope" style={{ marginRight: 6, color: 'var(--primary)' }} />
                Get workout tips & offers
              </div>
              {subscribed ? (
                <p style={{ fontSize: '0.88rem', color: 'var(--primary)', marginTop: 8 }}>
                  <i className="fas fa-check-circle" style={{ marginRight: 6 }} />
                  You're in! Check your inbox.
                </p>
              ) : (
                <form className="footer-newsletter-form" onSubmit={handleSubscribe} id="footer-newsletter-form">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Email for newsletter"
                  />
                  <button type="submit" id="footer-subscribe-btn">
                    <i className="fas fa-arrow-right" />
                  </button>
                </form>
              )}
            </div>

            <div className="footer-socials">
              <a href="#" className="footer-social-link" aria-label="Instagram" id="footer-instagram">
                <i className="fab fa-instagram" />
              </a>
              <a href="#" className="footer-social-link" aria-label="Facebook" id="footer-facebook">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="#" className="footer-social-link" aria-label="Twitter / X" id="footer-twitter">
                <i className="fab fa-twitter" />
              </a>
              <a href="#" className="footer-social-link" aria-label="YouTube" id="footer-youtube">
                <i className="fab fa-youtube" />
              </a>
              <a href="#" className="footer-social-link" aria-label="TikTok" id="footer-tiktok">
                <i className="fab fa-tiktok" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/classes">Classes</Link></li>
              <li><Link to="/schedule">Schedule</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
            </ul>
          </div>

          {/* Membership */}
          <div className="footer-col">
            <h4>Membership</h4>
            <ul>
              <li><Link to="/plans">View Plans</Link></li>
              <li><Link to="/login">Register Now</Link></li>
              <li><Link to="/contact">Free Trial</Link></li>
              <li><a href="#">Gift Cards</a></li>
              <li><a href="#">Corporate Plans</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul>
              <li><a href="tel:+15551234567"><i className="fas fa-phone" /> +1 (555) 123-4567</a></li>
              <li><a href="mailto:your@email.com"><i className="fas fa-envelope" /> your@email.com</a></li>
              <li><a href="#"><i className="fas fa-location-dot" /> 123 Template Street</a></li>
              <li><a href="#"><i className="fas fa-clock" /> Mon–Fri: 5AM – 11PM</a></li>
              <li><a href="#"><i className="fas fa-clock" /> Sat–Sun: 6AM – 10PM</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} IronZone Fitness Club. All rights reserved.</p>
          <p>
            <a href="#" style={{ marginRight: 20 }}>Privacy Policy</a>
            <a href="#" style={{ marginRight: 20 }}>Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;