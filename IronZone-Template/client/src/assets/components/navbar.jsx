import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar1() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/classes', label: 'Classes' },
    { to: '/schedule', label: 'Schedule' },
    { to: '/plans', label: 'Plans' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header>
      <div className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        {/* Logo */}
        <Link to="/" className="navbar-logo" id="navbar-logo">
          Iron<span>Zone</span>
        </Link>

        {/* Desktop Nav */}
        <nav id="nn1" className={menuOpen ? 'open' : ''}>
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={location.pathname === to ? 'active' : ''}
            >
              {label}
            </Link>
          ))}
          <Link to="/login" className="navbar-cta" id="navbar-login-btn">
            Join Now
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggle"
          id="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
        </button>
      </div>
    </header>
  );
}

export default Navbar1;