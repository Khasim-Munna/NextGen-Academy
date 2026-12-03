import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { Badge } from '../common/CommonUI';

export function ProblemCard({ problem }) {
  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case 'Easy':
        return <Badge variant="green">Easy</Badge>;
      case 'Medium':
        return <Badge variant="amber">Medium</Badge>;
      case 'Hard':
        return <Badge variant="purple">Hard</Badge>;
      default:
        return <Badge variant="blue">{diff}</Badge>;
    }
  };

  return (
    <Link
      to={`/practice/coding/${problem.id}`}
      className="card-theme"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.25rem 1.75rem',
        textDecoration: 'none',
        gap: '1.5rem',
        borderLeft: problem.solved ? '4px solid #10B981' : '1px solid var(--border-color)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: 1 }}>
        {/* Solved status icon */}
        <div style={{ flexShrink: 0 }}>
          {problem.solved ? (
            <CheckCircle2 size={20} color="#10B981" />
          ) : (
            <Circle size={20} color="var(--text-muted)" />
          )}
        </div>

        {/* Problem Title & Tags */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {problem.title}
            </h4>
            {getDifficultyBadge(problem.difficulty)}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {problem.tags.map((t, idx) => (
              <span key={idx} style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Acceptance rate & Action */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div style={{ textAlign: 'right', minWidth: 80 }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {problem.acceptanceRate}
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Acceptance</div>
        </div>

        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: 'var(--bg-card-subtle)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary-blue)'
          }}
        >
          <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
}
