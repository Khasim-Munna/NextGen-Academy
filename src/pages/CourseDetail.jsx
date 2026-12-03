import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock3, Code2, Layers3, PlayCircle, Sparkles, Trophy, Target, MonitorPlay } from 'lucide-react';
import { courseService } from '../services/courseService';
import { frontendCourse } from '../data/frontendCourseData';
import { Loader, Breadcrumbs, Badge } from '../components/common/CommonUI';
import { Button } from '../components/common/Button';

const progressKey = (courseId) => `nextgen-progress-${courseId}`;

export function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    if (courseId === frontendCourse.id) setCourse(frontendCourse);
    else courseService.getCourseById(courseId).then(setCourse);
    try {
      if (courseId === 'frontend-complete') {
        const merged = ['html', 'css', 'javascript'].flatMap(track => JSON.parse(localStorage.getItem(`nextgen-progress-${courseId}-${track}`) || '[]').map(key => `${track}:${key}`));
        setCompleted(merged);
      } else {
        setCompleted(JSON.parse(localStorage.getItem(progressKey(courseId)) || '[]'));
      }
    } catch { setCompleted([]); }
  }, [courseId]);

  if (!course) return <Loader text="Loading course overview..." />;

  const isFrontend = course.id === 'frontend-complete';
  const tracks = isFrontend ? [
    { id: 'html', title: 'HTML', subtitle: 'Structure & Semantics', icon: 'HTML', modules: course.modules, color: 'var(--primary-blue)', desc: 'Build accessible, semantic and SEO-ready web pages from the ground up.' },
    { id: 'css', title: 'CSS', subtitle: 'Styling & Responsive UI', icon: 'CSS', modules: course.cssModules, color: '#7c3aed', desc: 'Create polished interfaces with layout systems, responsive design and motion.' },
    { id: 'javascript', title: 'JavaScript', subtitle: 'Logic & Interactivity', icon: 'JS', modules: course.jsModules, color: '#ca8a04', desc: 'Make interfaces interactive with modern JavaScript, DOM, APIs and async code.' }
  ] : [];

  const allModules = isFrontend ? [...course.modules, ...course.cssModules, ...course.jsModules] : course.modules || [];
  const totalLessons = allModules.reduce((n, m) => n + (m.lessons?.length || 0), 0);
  const doneLessons = isFrontend ? ['html', 'css', 'javascript'].reduce((sum, t) => sum + new Set(completed.filter(k => k.startsWith(`${t}:`)).map(k => k.slice(t.length + 1))).size, 0) : completed.length;
  const percentage = totalLessons ? Math.min(100, Math.round((doneLessons / totalLessons) * 100)) : 0;
  const totalProblems = totalLessons * 7; // 5 MCQs + 2 coding builds per lesson
  const solvedProblems = isFrontend ? ['html', 'css', 'javascript'].reduce((sum, trackId) => {
    const trackModules = trackId === 'html' ? course.modules : trackId === 'css' ? course.cssModules : course.jsModules;
    return sum + trackModules.reduce((trackSum, mod, mi) => trackSum + (mod.lessons || []).reduce((lessonSum, _lesson, li) => {
      const stat = readLessonActivity(courseId, trackId, mi, li);
      return lessonSum + stat.mcqCount + stat.codingCount;
    }, 0), 0);
  }, 0) : Math.min(totalProblems, doneLessons * 7);

  return (
    <div className="page-container">
      <div className="container" style={{ maxWidth: 1220 }}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Courses', to: '/courses' }, { label: course.title }]} />

        <section className="card-theme" style={{ padding: 'clamp(1.25rem, 3.5vw, 2.5rem)', marginBottom: '1rem', background: 'linear-gradient(135deg, var(--bg-surface), rgba(37,99,235,.09))', overflow: 'hidden' }}>
          <div className="course-hero-grid">
            <div>
              <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '.9rem' }}>
                <Badge variant="blue">{course.categoryLabel}</Badge>
                <Badge variant="cyan">{course.difficulty}</Badge>
                <Badge variant="purple">{course.level}</Badge>
              </div>
              <div style={{ display: 'inline-flex', gap: '.4rem', alignItems: 'center', color: 'var(--primary-blue)', fontWeight: 800, fontSize: '.75rem', letterSpacing: '.06em', textTransform: 'uppercase' }}><Sparkles size={14} /> NextGen Learning Path</div>
              <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.55rem)', lineHeight: 1.05, margin: '.55rem 0 .9rem' }}>{course.title}</h1>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '1rem', maxWidth: 800 }}>{course.overview}</p>
              <div style={{ display: 'flex', gap: '.65rem', flexWrap: 'wrap', marginTop: '1.15rem' }}>
                <Button variant="primary" size="md" icon={PlayCircle} onClick={() => navigate(`/courses/${course.id}/learn?track=${isFrontend ? 'html' : 'course'}`)}>{percentage ? 'Resume Learning' : 'Start Learning'}</Button>
                <Button variant="outline-dark" size="md" to="/courses">Back to Courses</Button>
              </div>
            </div>

            <div className="card-dark" style={{ padding: '1rem', alignSelf: 'stretch' }}>
              <div style={{ fontSize: '.75rem', color: 'var(--text-dark-muted)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 800 }}>Your progress</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginTop: '.35rem' }}><strong style={{ fontSize: '2.1rem' }}>{percentage}%</strong><span style={{ fontSize: '.75rem', color: 'var(--text-dark-muted)' }}>{doneLessons}/{totalLessons} lessons</span></div>
              <div className="course-progress-bar" style={{ margin: '.65rem 0 1rem' }}><span style={{ width: `${percentage}%` }} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.55rem' }}>
                <MiniStat icon={Layers3} value={allModules.length} label="Modules" />
                <MiniStat icon={BookOpen} value={totalLessons} label="Lessons" />
                <MiniStat icon={Target} value={totalProblems} label="Problems" />
                <MiniStat icon={Code2} value="IDE" label="Built in" />
              </div>
            </div>
          </div>
        </section>

        {isFrontend && <section style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'end', marginBottom: '.8rem' }}>
            <div><div style={{ color: 'var(--primary-blue)', fontSize: '.72rem', fontWeight: 850, letterSpacing: '.1em' }}>CHOOSE YOUR PATH</div><h2 style={{ margin: '.2rem 0 0' }}>Start any track — no prerequisites</h2></div>
            <span className="activity-chip"><CheckCircle2 size={13} /> {solvedProblems}/{totalProblems} activities completed</span>
          </div>
          <div className="track-grid">{tracks.map((track) => <TrackCard key={track.id} track={track} courseId={course.id} />)}</div>
        </section>}

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.65fr) minmax(280px,.65fr)', gap: '1rem', alignItems: 'start' }}>
          <section className="card-theme" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 12, marginBottom: '1rem' }}>
              <div><div style={{ color: 'var(--primary-blue)', fontSize: '.72rem', fontWeight: 850, letterSpacing: '.1em' }}>CURRICULUM</div><h2 style={{ margin: '.2rem 0 0' }}>{isFrontend ? 'NextGen Frontend Roadmap' : 'Course Curriculum'}</h2></div>
              <span className="activity-chip">{allModules.length} modules</span>
            </div>
            {isFrontend ? tracks.map((track) => <RoadmapSection key={track.id} track={track} courseId={course.id} />) : allModules.map((mod, i) => <ModuleCard key={mod.title} module={mod} index={i} />)}
          </section>

          <aside className="card-dark" style={{ padding: '1.2rem', position: 'sticky', top: 82 }}>
            <div style={{ display: 'inline-flex', padding: '.5rem', borderRadius: 11, background: 'rgba(6,182,212,.12)', color: 'var(--accent-cyan)' }}><MonitorPlay size={19} /></div>
            <h3 style={{ margin: '.7rem 0 .3rem' }}>Built for doing, not just watching</h3>
            <p style={{ color: 'var(--text-dark-secondary)', fontSize: '.83rem', lineHeight: 1.65, marginBottom: '.75rem' }}>Every lesson uses a consistent NextGen loop.</p>
            {['Learn the theory', 'Pass a 5-question MCQ', 'Solve a coding challenge', 'See your result & progress', 'Apply it in a project'].map((item, i) => <div key={item} style={{ display: 'flex', gap: '.65rem', alignItems: 'center', padding: '.6rem 0', borderBottom: '1px solid var(--border-dark)' }}><span style={{ width: 24, height: 24, display: 'grid', placeItems: 'center', borderRadius: '50%', background: 'rgba(37,99,235,.15)', color: 'var(--primary-blue)', fontWeight: 850, fontSize: '.7rem' }}>{i + 1}</span><span style={{ fontSize: '.82rem' }}>{item}</span></div>)}
            <div style={{ marginTop: '1rem', padding: '.75rem', borderRadius: 11, background: 'rgba(255,255,255,.04)' }}><div style={{ fontSize: '.72rem', color: 'var(--text-dark-muted)' }}>Problems solved</div><strong style={{ fontSize: '1.25rem' }}>{solvedProblems}</strong><span style={{ color: 'var(--text-dark-muted)', fontSize: '.75rem' }}> / {totalProblems}</span></div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ icon: Icon, value, label }) { return <div style={{ padding: '.65rem', borderRadius: 10, background: 'rgba(255,255,255,.04)', display: 'flex', gap: '.5rem', alignItems: 'center' }}><Icon size={15} color="var(--accent-cyan)" /><div><div style={{ fontWeight: 800, fontSize: '.86rem' }}>{value}</div><div style={{ color: 'var(--text-dark-muted)', fontSize: '.65rem' }}>{label}</div></div></div>; }

function TrackCard({ track, courseId }) {
  const navigate = useNavigate();
  const lessonCount = track.modules.reduce((n, m) => n + (m.lessons?.length || 0), 0);
  return <article className="track-card">
    <div className="track-icon" style={{ color: track.color }}>{track.icon}</div>
    <div style={{ fontSize: '.7rem', fontWeight: 850, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.08em' }}>{track.subtitle}</div>
    <h3 style={{ margin: '.2rem 0 .4rem' }}>{track.title}</h3>
    <p style={{ color: 'var(--text-secondary)', fontSize: '.82rem', lineHeight: 1.6, minHeight: 54 }}>{track.desc}</p>
    <div className="track-start"><span style={{ fontSize: '.74rem', color: 'var(--text-muted)' }}>{track.modules.length} modules · {lessonCount} lessons</span><Button variant="primary" size="sm" icon={ArrowRight} onClick={() => navigate(`/courses/${courseId}/learn?track=${track.id}`)}>Start {track.title}</Button></div>
  </article>;
}

function RoadmapSection({ track, courseId }) { return <div style={{ marginBottom: '1.25rem' }}><div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center', marginBottom: '.55rem' }}><h3 style={{ fontSize: '1rem', margin: 0 }}>{track.title} <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>— {track.subtitle}</span></h3><Button variant="ghost-dark" size="sm" onClick={() => window.location.href = `/courses/${courseId}/learn?track=${track.id}&module=0&lesson=0`}>Start</Button></div>{track.modules.map((m, i) => <ModuleCard key={m.title} module={m} index={i} trackId={track.id} courseId={courseId} />)}</div>; }

function readLessonActivity(courseId, trackId, moduleIndex, lessonIndex) {
  const lessonKey = `${moduleIndex}-${lessonIndex}`;
  let mcq = { completed: [] };
  let coding = { completed: {} };
  try {
    mcq = JSON.parse(localStorage.getItem(`nextgen-mcq-v6-${courseId}-${trackId}-${lessonKey}`) || '{"completed":[]}');
    coding = JSON.parse(localStorage.getItem(`nextgen-coding-v1-${courseId}-${trackId}-${lessonKey}`) || '{"completed":{}}');
  } catch { /* use empty state */ }
  return { mcqCount: Array.isArray(mcq.completed) ? mcq.completed.filter(Boolean).length : 0, codingCount: coding?.completed ? Object.values(coding.completed).filter(Boolean).length : 0 };
}

function roadmapLessonName(module, index, lesson, lessonIndex) {
  const title = typeof lesson === 'string' ? lesson : lesson?.title || 'Lesson';
  return `L${String(lessonIndex + 1).padStart(2, '0')} · ${title}`;
}

function ModuleCard({ module, index, trackId = 'html', courseId }) {
  const navigate = useNavigate();
  const firstLesson = module.lessons?.[0];
  const firstTitle = typeof firstLesson === 'string' ? firstLesson : firstLesson?.title || 'Start lesson';
  const lessonStats = (module.lessons || []).map((_, i) => readLessonActivity(courseId, trackId, index, i));
  const completedActivities = lessonStats.reduce((sum, item) => sum + item.mcqCount + item.codingCount, 0);
  const totalActivities = (module.lessons?.length || 0) * 7;
  return <article className="course-module-card">
    <div className="course-module-card-head">
      <div className="course-module-card-info"><span className="course-module-number">{index + 1}</span><div><strong>{module.title}</strong><small>{module.lessons?.length || 0} lessons · {completedActivities}/{totalActivities} activities completed</small></div></div>
      <Button variant="primary" size="sm" icon={ArrowRight} onClick={() => navigate(`/courses/${courseId}/learn?track=${trackId}&module=${index}&lesson=0`)}>Open Module</Button>
    </div>
    <div className="course-module-lessons">{(module.lessons || []).map((item, i) => { const title = typeof item === 'string' ? item : item.title; const stat = lessonStats[i]; const lessonDone = stat.mcqCount === 5 && stat.codingCount >= 1; return <button key={i} type="button" onClick={() => navigate(`/courses/${courseId}/learn?track=${trackId}&module=${index}&lesson=${i}`)}><span className={lessonDone ? 'lesson-progress-dot done' : 'lesson-progress-dot'}>{lessonDone ? '✓' : i + 1}</span><span className="module-lesson-name">{roadmapLessonName(module, index, item, i)}</span><span className="module-lesson-progress">{stat.mcqCount > 0 && <b>MCQ {stat.mcqCount}/5</b>}{stat.codingCount > 0 && <b>Code {stat.codingCount}/2</b>}</span></button>; })}</div>
    <div className="course-module-card-foot"><span>First lesson: {firstTitle}</span><span>Green ✓ = lesson activities completed · Opens in dedicated Learning Lab →</span></div>
  </article>; }
