import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, Sparkles, Code2, Trophy, Layers3 } from 'lucide-react';
import { courseService } from '../services/courseService';
import { CourseCard } from '../components/course/CourseCard';
import { Loader, EmptyState, Breadcrumbs, Tabs } from '../components/common/CommonUI';

export function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    courseService.getAllCourses().then((data) => {
      setCourses(data);
      setLoading(false);
    });
  }, []);

  const tabs = [
    { id: 'all', label: 'All Courses' },
    { id: 'programming', label: 'Programming' },
    { id: 'cse', label: 'CSE Core' },
    { id: 'ece', label: 'ECE Core' },
    { id: 'gate', label: 'GATE Prep' },
    { id: 'class-11-12', label: '11th & 12th' }
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      const categoryMatch = category === 'all' || course.category === category;
      const searchMatch = !q || [course.title, course.shortDesc, course.categoryLabel, ...(course.tags || [])].join(' ').toLowerCase().includes(q);
      return categoryMatch && searchMatch;
    });
  }, [courses, query, category]);

  return (
    <div className="page-container">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Courses' }]} />

        <section style={{ padding: '1rem 0 2.5rem' }}>
          <div style={{ maxWidth: 850 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '0.4rem 0.7rem', borderRadius: 999, background: 'rgba(37,99,235,.1)', color: 'var(--primary-blue)', fontWeight: 700, fontSize: '.8rem', marginBottom: '1rem' }}>
              <Sparkles size={14} /> NextGen Learning Hub
            </div>
            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 850, lineHeight: 1.08, marginBottom: '.85rem' }}>
              Learn. Practice. <span className="text-gradient-cyan">Build.</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 760 }}>
              Explore every NextGen Academy course in one place. Open any course for its overview and roadmap, then start a guided journey from theory to MCQs, coding practice and projects.
            </p>
          </div>
        </section>

        <div className="card-theme" style={{ padding: '1rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '.8rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Tabs tabs={tabs} activeTab={category} onChange={setCategory} />
            <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
              <Search size={17} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input className="input-field" style={{ paddingLeft: 40 }} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search HTML, DSA, Python, GATE..." />
            </div>
          </div>
        </div>

        {loading ? <Loader text="Loading NextGen course catalog..." /> : filtered.length === 0 ? (
          <EmptyState icon={BookOpen} title="No courses found" description="Try another search or category." actionText="Show all courses" onAction={() => { setQuery(''); setCategory('all'); }} />
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
              {[
                [Code2, `${courses.length}`, 'Courses'],
                [Layers3, 'Theory + MCQ', 'Learning Flow'],
                [Trophy, 'Projects', 'Practical Work'],
                [Sparkles, 'NextGen', 'Curriculum']
              ].map(([Icon, value, label]) => (
                <div key={label} className="card-theme" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                  <Icon size={21} color="var(--primary-blue)" />
                  <div><strong>{value}</strong><div style={{ fontSize: '.75rem', color: 'var(--text-muted)' }}>{label}</div></div>
                </div>
              ))}
            </div>
            <div className="grid-3">
              {filtered.map((course) => <CourseCard key={course.id} course={course} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
