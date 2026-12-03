import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Search, BookOpen, SlidersHorizontal } from 'lucide-react';
import { courseService } from '../services/courseService';
import { CourseCard } from '../components/course/CourseCard';
import { Tabs, Loader, EmptyState, Breadcrumbs } from '../components/common/CommonUI';
import { authService } from '../services/authService';

export function Learn() {
  const { category: categoryParam } = useParams();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const selectedCategory = categoryParam || 'all';
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [enrolledIds, setEnrolledIds] = useState([]);

  useEffect(() => {
    async function loadCourses() {
      setLoading(true);
      let data = await courseService.getCoursesByCategory(selectedCategory);
      if (searchQuery.trim()) {
        data = await courseService.searchCourses(searchQuery);
        if (selectedCategory !== 'all') {
          data = data.filter((c) => c.category === selectedCategory);
        }
      }
      if (selectedDifficulty !== 'all') {
        data = data.filter((c) => c.difficulty.toLowerCase().includes(selectedDifficulty.toLowerCase()));
      }
      setCourses(data);
      setEnrolledIds(authService.getEnrolledCourseIds());
      setLoading(false);
    }
    loadCourses();
  }, [selectedCategory, searchQuery, selectedDifficulty]);

  const tabs = [
    { id: 'all', label: 'All Courses' },
    { id: 'cse', label: 'CSE Core' },
    { id: 'ece', label: 'ECE Core' },
    { id: 'programming', label: 'Programming' },
    { id: 'gate', label: 'GATE Prep' },
    { id: 'class-11-12', label: '11th & 12th' }
  ];

  const handleTabChange = (tabId) => {
    if (tabId === 'all') {
      navigate('/learn');
    } else {
      navigate(`/learn/${tabId}`);
    }
  };

  return (
    <div className="section-dark" style={{ minHeight: '80vh', paddingTop: '2.5rem' }}>
      <div className="container">
        {/* Breadcrumb */}
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Learn Catalog', to: '/learn' },
            ...(selectedCategory !== 'all' ? [{ label: selectedCategory.toUpperCase() }] : [])
          ]}
        />

        {/* Page Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
            Structured <span className="text-gradient-cyan">Engineering Curriculum</span>
          </h1>
          <p style={{ color: 'var(--text-dark-secondary)', fontSize: '1.05rem', maxWidth: 700 }}>
            Master core subjects, high-yield competitive exam topics, and modern software skills with zero guesswork.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            marginBottom: '2.5rem',
            background: 'var(--bg-navy-surface)',
            padding: '1.25rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-dark)'
          }}
        >
          {/* Tabs */}
          <div style={{ overflowX: 'auto', paddingBottom: '0.25rem' }}>
            <Tabs
              tabs={tabs}
              activeTab={selectedCategory}
              onChange={handleTabChange}
            />
          </div>

          {/* Search + Difficulty Filter */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search
                size={18}
                color="var(--text-dark-muted)"
                style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, topics (e.g. Trees, Verilog, Python, GATE OS)..."
                className="input-field input-dark"
                style={{ paddingLeft: '2.75rem' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <SlidersHorizontal size={16} color="var(--text-dark-muted)" />
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                style={{
                  background: 'rgba(15, 23, 42, 0.8)',
                  color: 'var(--text-dark-primary)',
                  border: '1px solid var(--border-dark)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.85rem 1rem',
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                <option value="all">All Difficulties</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results grid */}
        {loading ? (
          <Loader text="Loading curated curriculum..." />
        ) : courses.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No courses matched your query"
            description="Try changing the domain filter or search keywords to find what you need."
            actionText="Reset All Filters"
            onAction={() => {
              setSearchQuery('');
              setSelectedDifficulty('all');
              navigate('/learn');
            }}
          />
        ) : (
          <div className="grid-3">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                isEnrolled={enrolledIds.includes(course.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
