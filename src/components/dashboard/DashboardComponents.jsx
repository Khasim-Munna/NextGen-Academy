import React from 'react';
import { BookOpen, Award, Code } from 'lucide-react';

export function StatCard({ title, value, subtitle, icon: Icon, color = 'cyan' }) {
  const colorMap = {
    cyan: { bg: 'rgba(6, 182, 212, 0.12)', border: 'rgba(6, 182, 212, 0.3)', text: '#0891B2' },
    blue: { bg: 'rgba(37, 99, 235, 0.12)', border: 'rgba(37, 99, 235, 0.3)', text: '#2563EB' },
    amber: { bg: 'rgba(245, 158, 11, 0.12)', border: 'rgba(245, 158, 11, 0.3)', text: '#D97706' },
    green: { bg: 'rgba(16, 185, 129, 0.12)', border: 'rgba(16, 185, 129, 0.3)', text: '#059669' }
  };

  const currentTheme = colorMap[color] || colorMap.cyan;

  return (
    <div
      className="card-theme"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
        padding: '1.5rem',
        borderLeft: `4px solid ${currentTheme.text}`
      }}
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 12,
          background: currentTheme.bg,
          border: `1px solid ${currentTheme.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: currentTheme.text,
          flexShrink: 0
        }}
      >
        {Icon && <Icon size={24} />}
      </div>
      <div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1, margin: '0.25rem 0' }}>
          {value}
        </div>
        {subtitle && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{subtitle}</div>}
      </div>
    </div>
  );
}

export function SkillRadarChart({ skills }) {
  const size = 300;
  const center = size / 2;
  const radius = 105;
  const total = skills.length;

  const getCoordinates = (index, value) => {
    const angle = (Math.PI * 2 / total) * index - Math.PI / 2;
    const r = (value / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  const pointsString = skills
    .map((s, idx) => {
      const { x, y } = getCoordinates(idx, s.score);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="card-theme" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', alignSelf: 'flex-start', color: 'var(--text-primary)' }}>
        Domain Mastery Radar
      </h3>

      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Background Concentric Circles */}
          {[0.25, 0.5, 0.75, 1].map((scale, i) => (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={radius * scale}
              fill="none"
              stroke="var(--border-color)"
              strokeDasharray={scale === 1 ? 'none' : '3,3'}
            />
          ))}

          {/* Radial Spokes */}
          {skills.map((_, idx) => {
            const { x, y } = getCoordinates(idx, 100);
            return (
              <line
                key={idx}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="var(--border-color)"
              />
            );
          })}

          {/* Polygon Area */}
          <polygon
            points={pointsString}
            fill="rgba(37, 99, 235, 0.25)"
            stroke="#2563EB"
            strokeWidth="2.5"
          />

          {/* Data Points */}
          {skills.map((s, idx) => {
            const { x, y } = getCoordinates(idx, s.score);
            return (
              <circle
                key={idx}
                cx={x}
                cy={y}
                r="4.5"
                fill="#2563EB"
                stroke="var(--bg-surface)"
                strokeWidth="2"
              />
            );
          })}
        </svg>

        {/* Axis Labels */}
        {skills.map((s, idx) => {
          const { x, y } = getCoordinates(idx, 125);
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: `${x}px`,
                top: `${y}px`,
                transform: 'translate(-50%, -50%)',
                fontSize: '0.725rem',
                fontWeight: 700,
                color: 'var(--text-secondary)',
                whiteSpace: 'nowrap',
                pointerEvents: 'none'
              }}
            >
              {s.subject}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ActivityTimeline({ activities }) {
  const getIcon = (type) => {
    switch (type) {
      case 'problem_solved':
        return <Code size={16} color="#059669" />;
      case 'course_completed':
      case 'course_progress':
        return <BookOpen size={16} color="var(--primary-blue)" />;
      case 'quiz_completed':
        return <Award size={16} color="#D97706" />;
      default:
        return <Code size={16} color="var(--primary-blue)" />;
    }
  };

  return (
    <div className="card-theme" style={{ padding: '1.75rem' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
        Recent Milestones
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 16, top: 10, bottom: 10, width: 2, background: 'var(--border-color)' }} />

        {activities.map((act) => (
          <div key={act.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', position: 'relative', zIndex: 1 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'var(--bg-card-subtle)',
                border: '2px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              {getIcon(act.type)}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{act.title}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{act.timeAgo}</span>
              </div>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>{act.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
