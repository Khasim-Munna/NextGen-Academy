import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Code2,
  CheckCircle2,
  LineChart,
  FileText,
  Sparkles,
  Cpu,
  Radio,
  Award,
  Terminal,
  Building,
  ArrowRight
} from 'lucide-react';
import { statsData } from '../data/statsData';

export function WhyNextGenSection() {
  const iconMap = {
    Layers,
    Code2,
    CheckCircle2,
    LineChart,
    FileText,
    Sparkles
  };

  return (
    <section className="section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge section-badge-light">
            <Sparkles size={14} />
            <span>Why Choose NextGen</span>
          </div>
          <h2 className="section-title">
            Engineered Specifically for Modern Technical Scholars
          </h2>
          <p className="section-subtitle">
            Say goodbye to fragmented video playlists and outdated textbook theory.
            Experience a clean, distraction-free environment optimized for high retention.
          </p>
        </div>

        <div className="grid-3">
          {statsData.whyNextGenCards.map((card) => {
            const Icon = iconMap[card.icon] || Sparkles;
            return (
              <div
                key={card.id}
                className="card-white"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderTop: '3px solid var(--primary-blue)'
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'rgba(37, 99, 235, 0.08)',
                    color: 'var(--primary-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem'
                  }}
                >
                  <Icon size={24} />
                </div>
                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: '#0F172A',
                    marginBottom: '0.5rem'
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.925rem',
                    color: '#334155',
                    lineHeight: 1.6
                  }}
                >
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LearningDomainsSection() {
  const branchTracks = [
    {
      id: 'cse',
      title: 'CSE',
      subtitle: 'Computer Science & Engineering',
      desc: 'Data Structures, Operating Systems, Database Systems, Computer Architecture, and Algorithms.',
      route: '/branches/cse',
      tag: 'Software & Systems',
      icon: Cpu
    },
    {
      id: 'ece',
      title: 'ECE',
      subtitle: 'Electronics & Communication',
      desc: 'Digital Logic Design, Verilog HDL, Signals & Systems, Microprocessors, and VLSI Systems.',
      route: '/branches/ece',
      tag: 'Hardware & AIOT',
      icon: Radio
    },
    {
      id: 'mechanical',
      title: 'Mechanical',
      subtitle: 'Mechanical Engineering',
      desc: 'Thermodynamics, Kinematics, Solid Mechanics, CAD Design, and Robotics Mechanisms.',
      route: '/branches/mechanical',
      tag: 'Robotics & Thermal',
      icon: Terminal
    },
    {
      id: 'civil',
      title: 'Civil',
      subtitle: 'Civil Engineering',
      desc: 'Structural Analysis, Concrete Tech, Geotechnics, Surveying, and Smart Infrastructure.',
      route: '/branches/civil',
      tag: 'Infrastructure',
      icon: Building
    },
    {
      id: 'gate',
      title: 'GATE 2026',
      subtitle: 'All-India Competitive Portal',
      desc: 'Subject weightage trends, raw score rank estimator, and solved PYQ database (2000-2025).',
      route: '/gate',
      tag: 'Exam Strategy',
      icon: Award
    }
  ];

  return (
    <section className="section-dark">
      <div className="glow-ambient-blue" style={{ bottom: '10%', right: '5%' }} />
      <div className="container">
        <div className="section-header">
          <div className="section-badge section-badge-dark">
            <Layers size={14} />
            <span>Engineering Tracks</span>
          </div>
          <h2 className="section-title">
            Explore Standardized Branch Roadmaps
          </h2>
          <p className="section-subtitle">
            Curated semester-by-semester roadmaps, core skill sets, and capstone project blueprints.
          </p>
        </div>

        <div className="grid-auto-fit">
          {branchTracks.map((domain) => {
            const Icon = domain.icon;
            return (
              <Link
                key={domain.id}
                to={domain.route}
                className="card-dark"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  minHeight: 250,
                  background: '#0B132B',
                  borderColor: 'rgba(255,255,255,0.1)'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.25rem'
                    }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 14,
                        background: 'rgba(6, 182, 212, 0.1)',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        color: '#22D3EE',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Icon size={26} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 999,
                        background: 'rgba(37, 99, 235, 0.15)',
                        color: '#60A5FA',
                        border: '1px solid rgba(59, 130, 246, 0.3)'
                      }}
                    >
                      {domain.tag}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: '1.35rem',
                      fontWeight: 800,
                      color: '#F8FAFC',
                      marginBottom: '0.25rem'
                    }}
                  >
                    {domain.title}
                  </h3>

                  <div
                    style={{
                      fontSize: '0.875rem',
                      color: '#22D3EE',
                      fontWeight: 600,
                      marginBottom: '0.75rem'
                    }}
                  >
                    {domain.subtitle}
                  </div>

                  <p
                    style={{
                      fontSize: '0.875rem',
                      color: '#94A3B8',
                      lineHeight: 1.55
                    }}
                  >
                    {domain.desc}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: '#22D3EE',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    marginTop: '1.5rem',
                    borderTop: '1px solid rgba(255,255,255,0.08)',
                    paddingTop: '0.75rem'
                  }}
                >
                  <span>Explore Curriculum Blueprint</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
