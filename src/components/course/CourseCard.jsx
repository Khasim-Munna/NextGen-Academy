import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Clock, BookOpen } from 'lucide-react';
import { Badge } from '../common/CommonUI';
import { Button } from '../common/Button';
import { useAuth } from '../../hooks/useAuth';

export function CourseCard({ course, isEnrolled = false }) {
  const navigate = useNavigate();
  const { enrollInCourse } = useAuth();

  const handleEnroll = (e) => {
    if (e) e.stopPropagation();
    enrollInCourse(course.id, course.title);
    navigate(`/courses/${course.id}/learn`);
  };

  const getDifficultyBadgeVariant = (diff) => {
    if (diff.includes('Beginner')) return 'green';
    if (diff.includes('Intermediate')) return 'cyan';
    return 'purple';
  };

  return (
      <div
        className="card-dark"
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          cursor: 'pointer'
        }}
        onClick={() => navigate(`/courses/${course.id}`)}
      >
        <div>
          {/* Top Meta Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <Badge variant="blue">{course.categoryLabel}</Badge>
            <Badge variant={getDifficultyBadgeVariant(course.difficulty)}>
              {course.difficulty}
            </Badge>
          </div>

          {/* Course Title */}
          <h3
            style={{
              fontSize: '1.2rem',
              fontWeight: 700,
              lineHeight: 1.4,
              color: 'var(--text-dark-primary)',
              marginBottom: '0.75rem'
            }}
          >
            {course.title}
          </h3>

          {/* Short description */}
          <p
            style={{
              fontSize: '0.875rem',
              color: 'var(--text-dark-secondary)',
              lineHeight: 1.6,
              marginBottom: '1.25rem'
            }}
          >
            {course.shortDesc}
          </p>
        </div>

        <div>
          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
            {course.tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: 4,
                  color: 'var(--text-dark-muted)'
                }}
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Footer Stats Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border-dark)',
              fontSize: '0.825rem',
              color: 'var(--text-dark-muted)',
              marginBottom: '1rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Star size={14} color="#FBBF24" fill="#FBBF24" />
              <span style={{ fontWeight: 700, color: 'var(--text-dark-primary)' }}>{course.rating}</span>
              <span>({(course.enrolledCount / 1000).toFixed(1)}k)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={14} />
              <span>{course.duration}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <BookOpen size={14} />
              <span>{course.lessonsCount} lessons</span>
            </div>
          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Button
              variant="outline-dark"
              size="sm"
              style={{ flex: 1 }}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/courses/${course.id}`);
              }}
            >
              View Course
            </Button>
            {isEnrolled ? (
              <Button
                to="/dashboard"
                variant="primary"
                size="sm"
                style={{ flex: 1.2 }}
                onClick={(e) => e.stopPropagation()}
              >
                Resume
              </Button>
            ) : (
              <Button
                variant="cyan"
                size="sm"
                style={{ flex: 1.2 }}
                onClick={handleEnroll}
              >
                Enroll Free
              </Button>
            )}
          </div>
        </div>
      </div>

  );
}
