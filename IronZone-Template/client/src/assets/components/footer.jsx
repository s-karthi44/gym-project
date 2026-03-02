import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo-text">Iron<span>Zone</span></div>
            <p>
              Your premier destination for fitness excellence. We combine cutting-edge equipment,
              expert coaching, and an unstoppable community to transform your body and mindset.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social-link" aria-label="Instagram" id="footer-instagram">
                <i className="fab fa-instagram" />
              </a>
              <a href="#" className="footer-social-link" aria-label="Facebook" id="footer-facebook">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="#" className="footer-social-link" aria-label="Twitter" id="footer-twitter">
                <i className="fab fa-twitter" />
              </a>
              <a href="#" className="footer-social-link" aria-label="YouTube" id="footer-youtube">
                <i className="fab fa-youtube" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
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
              <li><Link to="/login">Register</Link></li>
              <li><Link to="/contact">Free Trial</Link></li>
              <li><a href="#">Gift Cards</a></li>
              <li><a href="#">Corporate Plans</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+15551234567">+1 (555) 123-4567</a></li>
              <li><a href="mailto:your@email.com">your@email.com</a></li>
              <li><a href="#">123 Template Street, City</a></li>
              <li><a href="#"><i className="fas fa-clock" style={{ marginRight: 6 }} />Mon–Fri: 5 AM – 11 PM</a></li>
              <li><a href="#"><i className="fas fa-clock" style={{ marginRight: 6 }} />Sat–Sun: 6 AM – 10 PM</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} IronZone Fitness Club. All rights reserved.</p>
          <p>
            <a href="#" style={{ color: 'var(--text-muted)', marginRight: 16 }}>Privacy Policy</a>
            <a href="#" style={{ color: 'var(--text-muted)' }}>Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;