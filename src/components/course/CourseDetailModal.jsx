import React from 'react';
import { Modal, Badge } from '../common/CommonUI';
import { Button } from '../common/Button';
import { Sparkles } from 'lucide-react';

export function CourseDetailModal({ course, isOpen, onClose, onEnroll }) {
  if (!course) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={course.title}
      subtitle={`Instructor: ${course.instructor}`}
      maxWidth="720px"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Meta badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <Badge variant="blue">{course.categoryLabel}</Badge>
          <Badge variant="cyan">{course.difficulty}</Badge>
          <Badge variant="purple">{course.level}</Badge>
          <Badge variant="green">⭐ {course.rating} / 5.0</Badge>
          <Badge variant="amber">{course.duration}</Badge>
        </div>

        {/* Overview */}
        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-dark-primary)', marginBottom: '0.5rem' }}>
            Course Overview
          </h4>
          <p style={{ fontSize: '0.925rem', color: 'var(--text-dark-secondary)', lineHeight: 1.6 }}>
            {course.overview}
          </p>
        </div>

        {/* Modules Accordion/List */}
        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-dark-primary)', marginBottom: '0.75rem' }}>
            Curriculum Roadmap ({course.modules.length} Modules · {course.lessonsCount} Lessons)
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {course.modules.map((mod, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid var(--border-dark)',
                  borderRadius: 10,
                  padding: '1rem'
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--accent-cyan-light)', marginBottom: '0.5rem' }}>
                  {mod.title}
                </div>
                <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.4rem', paddingLeft: '1rem' }}>
                  {mod.lessons.map((lesson, lIdx) => (
                    <li
                      key={lIdx}
                      style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-dark-secondary)',
                        listStyleType: 'disc'
                      }}
                    >
                      {lesson}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '1rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-dark)'
          }}
        >
          <Button variant="outline-dark" size="md" onClick={onClose}>
            Close
          </Button>
          <Button
            variant="cyan"
            size="md"
            icon={Sparkles}
            onClick={() => {
              onEnroll();
              onClose();
            }}
          >
            Enroll in Course Now
          </Button>
        </div>
      </div>
    </Modal>
  );
}
