import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, ArrowRight, Heart } from 'lucide-react';
import { InstagramIcon, GithubIcon, LinkedinIcon, YoutubeIcon } from '../common/SocialIcons';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Col */}
          <div className="footer-brand-col">
            <Link to="/" className="brand-logo" aria-label="NextGen Academy">
              <div className="brand-symbol">
                <Terminal size={20} strokeWidth={2.5} />
              </div>
              <div style={{ color: '#F8FAFC' }}>
                <span>NextGen</span>
                <span style={{ color: '#38BDF8', marginLeft: 4 }}>Academy</span>
              </div>
            </Link>
            <p style={{ color: '#64748B', marginTop: '1rem', fontStyle: 'italic', fontWeight: 500 }}>
              "Learn. Practice. Build. Grow."
            </p>
            <p style={{ color: '#94A3B8', fontSize: '0.875rem', marginTop: '0.75rem' }}>
              The premium EdTech ecosystem for engineering scholars, programming learners, and competitive exam aspirants.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{ padding: '0.5rem', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', color: '#38BDF8' }}
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{ padding: '0.5rem', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', color: '#94A3B8' }}
              >
                <GithubIcon size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{ padding: '0.5rem', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', color: '#94A3B8' }}
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                style={{ padding: '0.5rem', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', color: '#94A3B8' }}
              >
                <YoutubeIcon size={18} />
              </a>
            </div>
          </div>

          {/* Col 1: Engineering Branches */}
          <div>
            <h4 className="footer-heading">Branch Roadmaps</h4>
            <div className="footer-links">
              <Link to="/branches/cse" className="footer-link">Computer Science (CSE)</Link>
              <Link to="/branches/ece" className="footer-link">Electronics & Comm (ECE)</Link>
              <Link to="/branches/mechanical" className="footer-link">Mechanical Engineering</Link>
              <Link to="/branches/civil" className="footer-link">Civil Engineering</Link>
              <Link to="/branches" className="footer-link">All Branch Blueprints</Link>
            </div>
          </div>

          {/* Col 2: Practice & Tools */}
          <div>
            <h4 className="footer-heading">Practice & Arena</h4>
            <div className="footer-links">
              <Link to="/practice/coding" className="footer-link">Online Code IDE</Link>
              <Link to="/practice/quiz" className="footer-link">Timed MCQ Arena</Link>
              <Link to="/gate" className="footer-link">GATE Rank Estimator</Link>
              <Link to="/practice" className="footer-link">Algorithmic Problem Hub</Link>
              <Link to="/resources" className="footer-link">Lecture Notes & Cheatsheets</Link>
            </div>
          </div>

          {/* Col 3: Community & About */}
          <div>
            <h4 className="footer-heading">Platform</h4>
            <div className="footer-links">
              <Link to="/about" className="footer-link">About NextGen</Link>
              <Link to="/waitlist" className="footer-link">VIP Early Access</Link>
              <Link to="/get-started" className="footer-link">Student Onboarding</Link>
              <Link to="/dashboard" className="footer-link">Student Dashboard</Link>
              <Link to="/signup" className="footer-link">Create Free Account</Link>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="footer-heading">Stay Connected</h4>
            <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '1rem' }}>
              Join 30,000+ engineering students receiving weekly curated problems, notes & roadmaps.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field"
                style={{ padding: '0.6rem 0.85rem', fontSize: '0.85rem', background: '#0B132B', borderColor: 'rgba(255,255,255,0.1)', color: '#F8FAFC' }}
              />
              <Link to="/signup" className="btn btn-primary btn-sm" aria-label="Subscribe">
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} NextGen Academy. All rights reserved.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#64748B' }}>
            <span>Built with</span>
            <Heart size={14} color="#EF4444" fill="#EF4444" />
            <span>for Future Engineers.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
