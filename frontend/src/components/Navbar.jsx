import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import KodoxLogo from './KodoxLogo';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/projects', label: 'Projects' },
    { to: '/enquiry', label: 'Contact Us' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <div className="logo-icon kx-logo-wrap">
            <KodoxLogo size={36} />
          </div>
          <span className="logo-text">KODOX</span>
          <span className="logo-sub">TECHNOLOGIES</span>
        </Link>

        {/* Desktop Links */}
        <ul className="nav-links">
          {navLinks.map(link => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          {isAuthenticated && (
            <li>
              <Link to="/admin/dashboard" className={`nav-link ${location.pathname === '/admin/dashboard' ? 'active' : ''}`}>
                Dashboard
              </Link>
            </li>
          )}
        </ul>

        {/* CTA */}
        <div className="nav-actions">
          {isAuthenticated ? (
            <button className="btn btn-outline" onClick={logout} style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
              Logout
            </button>
          ) : (
            <Link to="/admin/login" className="nav-admin-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Admin
            </Link>
          )}
        </div>

        {/* Hamburger */}
        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <Link key={link.to} to={link.to} className={`mobile-link ${location.pathname === link.to ? 'active' : ''}`}>
            {link.label}
          </Link>
        ))}
        {isAuthenticated && (
          <Link to="/admin/dashboard" className="mobile-link">Dashboard</Link>
        )}
        <div style={{ borderTop: '1px solid var(--border-card)', marginTop: 8, paddingTop: 8 }}>
          {isAuthenticated ? (
            <button onClick={logout} className="mobile-link" style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
              Logout
            </button>
          ) : (
            <Link to="/admin/login" className="mobile-link">Admin Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
