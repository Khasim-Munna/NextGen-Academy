import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Terminal, Menu, X, ArrowRight, User, LogOut, Sun, Moon, Monitor, ChevronDown } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../common/Button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, setTheme, isDark } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Courses', to: '/courses' },
    { label: 'Practice Hub', to: '/practice' },
    { label: 'Branch Roadmaps', to: '/branches' },
    { label: 'GATE 2026', to: '/gate' },
    { label: 'Resource Vault', to: '/resources' },
    { label: 'About', to: '/about' }
  ];

  return (
    <header className={`site-navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" aria-label="NextGen Academy Home">
          <div className="brand-symbol">
            <Terminal size={22} strokeWidth={2.5} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span>NextGen</span>
              <span style={{ color: 'var(--primary-blue)', marginLeft: 4 }}>Academy</span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="nav-links-desktop" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Action Buttons, Theme Switch & Auth State */}
        <div className="nav-actions">
          {/* Light / Dark Mode Toggle */}
          <div className="theme-picker" title="Choose appearance">
            {theme === 'light' ? <Sun size={17} /> : theme === 'dark' ? <Moon size={17} /> : <Monitor size={17} />}
            <select value={theme} onChange={(e) => setTheme(e.target.value)} aria-label="Choose theme">
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
            <ChevronDown size={13} />
          </div>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Link
                to="/dashboard"
                className="btn btn-outline-dark btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <User size={15} color="var(--primary-blue)" />
                <span style={{ maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user.name.split(' ')[0]}
                </span>
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="btn btn-ghost-dark btn-sm"
                title="Log Out"
                aria-label="Log Out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Button to="/login" variant="ghost-dark" size="sm">
                Log In
              </Button>
              <Button to="/signup" variant="primary" size="sm" icon={ArrowRight}>
                Get Started
              </Button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-nav-drawer animate-fade-in">
          <div className="mobile-nav-links">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <span>{link.label}</span>
                <ArrowRight size={16} style={{ opacity: 0.6 }} />
              </NavLink>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light')}
              className="btn btn-outline-dark btn-md"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              {theme === 'light' ? <Sun size={18} /> : theme === 'dark' ? <Moon size={18} /> : <Monitor size={18} />}
              <span>{theme === 'light' ? 'Light Theme' : theme === 'dark' ? 'Dark Theme' : 'System Theme'}</span>
            </button>

            {user ? (
              <>
                <Button to="/dashboard" variant="primary" size="md" onClick={() => setMobileOpen(false)}>
                  Go to Dashboard
                </Button>
                <Button
                  variant="outline-dark"
                  size="md"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                >
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Button to="/signup" variant="primary" size="md" onClick={() => setMobileOpen(false)}>
                  Get Started Free
                </Button>
                <Button to="/login" variant="outline-dark" size="md" onClick={() => setMobileOpen(false)}>
                  Log In
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
