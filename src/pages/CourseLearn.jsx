import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Code2, Eye, FileCode2, Lightbulb, Menu, Moon, Play, RotateCcw, Send, Sparkles, Square, Sun, Target, Trophy, Zap, X, XCircle } from 'lucide-react';
import { frontendCourse } from '../data/frontendCourseData';
import { getFrontendLessonPack } from '../data/frontendLearningPack';
import { lessonTheoryCatalog } from '../data/lessonTheoryCatalog';
import { Button } from '../components/common/Button';
import { Badge, Loader } from '../components/common/CommonUI';

const TRACKS = ['html', 'css', 'javascript'];
const LABELS = { html: 'HTML', css: 'CSS', javascript: 'JavaScript' };
const progressKey = (courseId, track) => `nextgen-progress-${courseId}-${track}`;
const quizProgressKey = (courseId, track, lessonKey) => `nextgen-mcq-v6-${courseId}-${track}-${lessonKey}`;
const codingProgressKey = (courseId, track, lessonKey) => `nextgen-coding-v1-${courseId}-${track}-${lessonKey}`;
const SUCCESS_MESSAGES = ['Done! 🎉', 'Hooray! 🥳', 'Well done! 👏', 'Great job! 🔥', 'Excellent work! ✨', 'You got it! 🚀', 'Awesome! 💪'];
const LEARNING_THEME_KEY = 'nextgen_learning_theme';

function readCodingProgress(courseId, track, lessonKey) {
  try {
    const raw = localStorage.getItem(codingProgressKey(courseId, track, lessonKey));
    const value = raw ? JSON.parse(raw) : {};
    return {
      completed: value?.completed && typeof value.completed === 'object' ? value.completed : {},
      code: value?.code && typeof value.code === 'object' ? value.code : {}
    };
  } catch { return { completed: {}, code: {} }; }
}

function saveCodingProgress(courseId, track, lessonKey, progress) {
  try { localStorage.setItem(codingProgressKey(courseId, track, lessonKey), JSON.stringify({ ...progress, savedAt: Date.now() })); } catch { /* keep UI usable */ }
}

function nextSuccessMessage(previous) {
  const choices = SUCCESS_MESSAGES.filter(item => item !== previous);
  return choices[Math.floor(Math.random() * choices.length)] || SUCCESS_MESSAGES[0];
}

function readProgress(courseId, track) {
  try {
    const raw = localStorage.getItem(progressKey(courseId, track));
    const value = raw ? JSON.parse(raw) : [];
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}

function modulesFor(track) {
  if (track === 'css') return Array.isArray(frontendCourse.cssModules) ? frontendCourse.cssModules : [];
  if (track === 'javascript') return Array.isArray(frontendCourse.jsModules) ? frontendCourse.jsModules : [];
  return Array.isArray(frontendCourse.modules) ? frontendCourse.modules : [];
}

function normalizeQuiz(items) {
  if (!Array.isArray(items)) return [];
  return items.slice(0, 5).filter(q => q && Array.isArray(q.options) && q.options.length >= 2).map(q => ({
    ...q,
    answer: Number.isInteger(q.answer) ? q.answer : 0,
    explanation: q.explanation || 'Review the lesson and try again.'
  }));
}


const basePreview = `<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui,sans-serif;margin:0;padding:24px;background:#f8fafc;color:#0f172a}.wrap{max-width:860px;margin:auto}.hero{padding:28px;border-radius:18px;background:#dbeafe}.card{margin-top:16px;padding:18px;border:1px solid #cbd5e1;border-radius:14px;background:white}</style></head><body><main class="wrap"><section class="hero"><strong>NextGen Academy</strong><h1>Frontend Learning Lab</h1><p>Edit the code to build your project.</p></section><article class="card"><h2>Portfolio Project</h2><p>Your live result appears here.</p></article></main></body></html>`;

function lessonDisplayName(module, moduleIndex, lesson, lessonIndex) {
  const raw = typeof lesson === 'string' ? lesson : lesson?.title || 'Lesson';
  return `L${String(lessonIndex + 1).padStart(2, '0')} — ${raw}`;
}

export function CourseLearn() {
  const { courseId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search);
  const requestedTrack = query.get('track');
  const requestedModule = Number.parseInt(query.get('module') || '0', 10);
  const requestedLesson = Number.parseInt(query.get('lesson') || '0', 10);
  const requestedBuild = Number.parseInt(query.get('build') || '-1', 10);
  const safeTrack = TRACKS.includes(requestedTrack) ? requestedTrack : 'html';

  const [track, setTrack] = useState(safeTrack);
  const [moduleIndex, setModuleIndex] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [stage, setStage] = useState('theory');
  const [completed, setCompleted] = useState(() => readProgress(courseId, safeTrack));
  const [lessonDrawerOpen, setLessonDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState('lessons');
  const [learningTheme, setLearningTheme] = useState(() => {
    try { return localStorage.getItem(LEARNING_THEME_KEY) === 'light' ? 'light' : 'dark'; } catch { return 'dark'; }
  });

  useEffect(() => {
    const root = document.documentElement;
    const previousTheme = root.getAttribute('data-theme') || 'light';
    root.setAttribute('data-theme', learningTheme);
    root.setAttribute('data-theme-preference', learningTheme);
    try { localStorage.setItem(LEARNING_THEME_KEY, learningTheme); } catch {}
    return () => {
      root.setAttribute('data-theme', previousTheme);
      root.setAttribute('data-theme-preference', previousTheme);
    };
  }, [learningTheme]);

  useEffect(() => {
    const nextTrack = TRACKS.includes(requestedTrack) ? requestedTrack : 'html';
    setTrack(nextTrack);
    const trackModules = modulesFor(nextTrack);
    const safeModule = Number.isFinite(requestedModule) && requestedModule >= 0 && requestedModule < trackModules.length ? requestedModule : 0;
    const lessonCount = trackModules[safeModule]?.lessons?.length || 1;
    const safeLesson = Number.isFinite(requestedLesson) && requestedLesson >= 0 && requestedLesson < lessonCount ? requestedLesson : 0;
    setModuleIndex(safeModule);
    setLessonIndex(safeLesson);
    setStage(Number.isFinite(requestedBuild) && requestedBuild >= 0 ? 'coding' : 'theory');
    setLessonDrawerOpen(false);
    setDrawerMode('lessons');
    setCompleted(readProgress(courseId, nextTrack));
  }, [courseId, requestedTrack, requestedModule, requestedLesson, requestedBuild]);

  if (courseId !== frontendCourse.id) {
    return <Unavailable onBack={() => navigate('/courses')} />;
  }

  const modules = modulesFor(track);
  const totalLessons = modules.reduce((sum, module) => sum + (Array.isArray(module?.lessons) ? module.lessons.length : 0), 0);
  const currentModule = modules[moduleIndex] || null;
  const currentLesson = currentModule?.lessons?.[lessonIndex] || null;
  const title = typeof currentLesson === 'string' ? currentLesson : currentLesson?.title || 'Getting Started';
  const detail = typeof currentLesson === 'object' && currentLesson ? currentLesson : { title, summary: '', code: '' };
  const pack = getFrontendLessonPack(track, title, detail, currentModule?.title || '') || {};
  const quiz = normalizeQuiz(pack.quiz);
  const lessonKey = `${moduleIndex}-${lessonIndex}`;
  const percentage = totalLessons ? Math.min(100, Math.round((completed.length / totalLessons) * 100)) : 0;

  if (!currentModule || !currentLesson) {
    return <div className="page-container"><div className="container" style={{ maxWidth: 900, paddingTop: 40 }}><section className="card-theme" style={{ padding: 28, textAlign: 'center' }}><Loader text={`Preparing ${LABELS[track]} learning workspace...`} /></section></div></div>;
  }

  const lessonNumber = modules.slice(0, moduleIndex).reduce((sum, m) => sum + (m.lessons?.length || 0), 0) + lessonIndex + 1;
  const done = completed.includes(lessonKey);
  const isLast = moduleIndex === modules.length - 1 && lessonIndex === (currentModule.lessons?.length || 1) - 1;

  function saveDone() {
    const next = Array.from(new Set([...completed, lessonKey]));
    setCompleted(next);
    try { localStorage.setItem(progressKey(courseId, track), JSON.stringify(next)); } catch { /* keep UI usable */ }
  }

  function openLesson(mi, li = 0) {
    navigate(`/courses/${courseId}/learn?track=${track}&module=${mi}&lesson=${li}`);
    setModuleIndex(mi);
    setLessonIndex(li);
    setStage('theory');
    setLessonDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function nextLesson() {
    saveDone();
    if (lessonIndex < currentModule.lessons.length - 1) {
      openLesson(moduleIndex, lessonIndex + 1);
    } else if (moduleIndex < modules.length - 1) {
      openLesson(moduleIndex + 1, 0);
    } else {
      setStage('complete');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTrack(nextTrack) {
    if (TRACKS.includes(nextTrack)) { setLessonDrawerOpen(false); navigate(`/courses/${courseId}/learn?track=${nextTrack}&module=0&lesson=0`); }
  }

  function openDrawer() { setDrawerMode('lessons'); setLessonDrawerOpen(true); }
  function openModuleDrawer() { setDrawerMode('modules'); setLessonDrawerOpen(true); }
  function closeDrawer() { setLessonDrawerOpen(false); }

  return (
    <div className={`page-container nextgen-learning-page ${stage === 'mcq' ? 'mcq-full-page' : ''} ${stage === 'theory' || stage === 'mcq' ? 'learning-focus-page' : ''}`}>
      <div className="nextgen-learning-shell">
        <header className="learning-topbar">
          <div className="learning-topbar-left">
            <button type="button" className="learning-back" onClick={() => navigate(`/courses/${courseId}`)} aria-label="Back to course"><ArrowLeft size={17}/><span>Course</span></button>
            <div className="learning-brand"><span className="learning-brand-mark">N</span><div><strong>NextGen Academy</strong><small>{LABELS[track]} Learning Lab</small></div></div>
          </div>
          <div className="learning-track-switch learning-track-switch-hidden">{TRACKS.map(t => <button key={t} type="button" className={track === t ? 'active' : ''} onClick={() => switchTrack(t)}>{LABELS[t]}</button>)}</div>
          <div className="learning-topbar-tools">
            <button type="button" className="learning-theme-toggle" onClick={() => setLearningTheme(prev => prev === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${learningTheme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${learningTheme === 'dark' ? 'light' : 'dark'} mode`}>
              {learningTheme === 'dark' ? <Sun size={15}/> : <Moon size={15}/>}<span>{learningTheme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <div className="learning-top-progress"><span>Lesson {lessonNumber}/{totalLessons}</span><div><i style={{width:`${percentage}%`}} /></div><strong>{percentage}%</strong></div>
          </div>
        </header>

        {lessonDrawerOpen && <LearningLessonDrawer
          modules={modules}
          moduleIndex={moduleIndex}
          lessonIndex={lessonIndex}
          track={track}
          stage={stage}
          activeBuild={requestedBuild}
          drawerMode={drawerMode}
          onClose={closeDrawer}
          onOpenLesson={openLesson}
          onOpenBuild={(buildIndex) => {
            navigate(`/courses/${courseId}/learn?track=${track}&module=${moduleIndex}&lesson=${lessonIndex}&build=${buildIndex}`);
            setStage('coding');
            setLessonDrawerOpen(false);
          }}
        />}

        {stage !== 'coding' && <section className="learning-lesson-strip">
          <div className="learning-lesson-title"><span>{LABELS[track]} · Module {moduleIndex + 1}</span><strong>{currentModule.title}</strong><small>{title}</small></div>
          <div className="learning-module-actions">
            <select aria-label="Choose module" value={moduleIndex} onChange={e => openLesson(Number(e.target.value), 0)}>
              {modules.map((m, mi) => <option key={m.title} value={mi}>Module {mi + 1}: {m.title}</option>)}
            </select>
            <select aria-label="Choose lesson" value={lessonIndex} onChange={e => openLesson(moduleIndex, Number(e.target.value))}>
              {(currentModule.lessons || []).map((lesson, li) => <option key={li} value={li}>{lessonDisplayName(currentModule, moduleIndex, lesson, li)}</option>)}
            </select>
          </div>
        </section>}

        <main className="learning-main">
            {stage !== 'complete' && stage !== 'mcq' && stage !== 'coding' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6, marginBottom: 12 }}>{[['theory','Theory',BookOpen],['mcq','MCQ · 5 Qs',Target],['coding','Coding Lab · 2 Builds',Code2],['review','Review',CheckCircle2]].map(([id,label,Icon]) => <button key={id} type="button" onClick={() => setStage(id)} style={{ border: '1px solid var(--border-color)', borderRadius: 10, padding: '.65rem .5rem', background: stage === id ? 'var(--primary-blue)' : 'var(--bg-card)', color: stage === id ? '#fff' : 'var(--text-primary)', cursor: 'pointer', fontWeight: 800, fontSize: '.72rem' }}><Icon size={14} style={{ verticalAlign: '-2px', marginRight: 4 }} />{label}</button>)}</div>}
            {stage === 'theory' && <TheoryStage title={title} track={track} pack={pack} moduleTitle={currentModule.title} moduleIndex={moduleIndex} onContinue={() => setStage('mcq')} onOpenLessons={openDrawer} onBackToCourse={() => navigate(`/courses/${courseId}`)} />}
            {stage === 'mcq' && <QuizStage quiz={quiz} storageKey={quizProgressKey(courseId, track, lessonKey)} onContinue={() => setStage('coding')} onOpenLessons={openDrawer} onBackToCourse={() => navigate(`/courses/${courseId}`)} />}
            {stage === 'coding' && <CodingStage courseId={courseId} track={track} title={title} lessonKey={lessonKey} pack={pack} initialBuild={requestedBuild === 1 ? 1 : 0} onContinue={() => setStage('review')} onOpenLessons={openDrawer} onBackToCourse={() => navigate(`/courses/${courseId}`)} onNextLesson={nextLesson} onPreviousLesson={() => { if (lessonIndex > 0) openLesson(moduleIndex, lessonIndex - 1); else if (moduleIndex > 0) openLesson(moduleIndex - 1, modules[moduleIndex - 1].lessons.length - 1); }} />}
            {stage === 'review' && <ReviewStage title={title} done={done} onDone={saveDone} onNext={nextLesson} last={isLast} />}
            {stage === 'complete' && <Completion track={track} percentage={percentage} navigate={navigate} courseId={courseId} />}
        </main>
      </div>
    </div>
  );
}


function LearningLessonDrawer({ modules, moduleIndex, lessonIndex, track, stage, activeBuild, drawerMode = 'lessons', onClose, onOpenLesson, onOpenBuild }) {
  return <div className="learning-drawer-layer" role="presentation" onMouseDown={onClose}>
    <aside className="learning-lesson-drawer" role="dialog" aria-modal="true" aria-label="Module lessons" onMouseDown={e => e.stopPropagation()}>
      <div className="learning-drawer-head">
        <div><span>NextGen Frontend Roadmap</span><strong>{LABELS[track]} · Module {moduleIndex + 1}</strong></div>
        <button type="button" onClick={onClose} aria-label="Close lessons"><X size={19}/></button>
      </div>
      <div className="learning-drawer-module-picker">
        <label htmlFor="drawer-module">Module</label>
        <select id="drawer-module" value={moduleIndex} onChange={e => onOpenLesson(Number(e.target.value), 0)}>
          {modules.map((m, i) => <option value={i} key={m.title}>Module {i + 1}: {m.title.replace(/^Module\s+\d+:\s*/i,'')}</option>)}
        </select>
      </div>
      {drawerMode === 'modules' ? <div className="learning-drawer-list learning-drawer-module-list">
        <div className="learning-drawer-list-title">All {LABELS[track]} modules</div>
        {modules.map((m, i) => <button type="button" key={`${i}-${m.title}`} className={`learning-drawer-lesson ${i === moduleIndex ? 'active' : ''}`} onClick={() => onOpenLesson(i, 0)}>
          <span className="learning-drawer-number">{i + 1}</span>
          <span><strong>Module {i + 1} · {m.title.replace(/^Module\s+\d+:\s*/i,'')}</strong><small>{m.lessons?.length || 0} lessons · Open module →</small></span>
          {i === moduleIndex && <CheckCircle2 size={16}/>}
        </button>)}
      </div> : <div className="learning-drawer-list">
        <div className="learning-drawer-list-title">4 lessons in this module</div>
        {(modules[moduleIndex]?.lessons || []).map((lesson, li) => {
          const lessonTitle = typeof lesson === 'string' ? lesson : lesson.title;
          return <button type="button" key={`${moduleIndex}-${li}`} className={`learning-drawer-lesson ${li === lessonIndex ? 'active' : ''}`} onClick={() => onOpenLesson(moduleIndex, li)}>
            <span className="learning-drawer-number">{li + 1}</span>
            <span><strong>{lessonDisplayName(modules[moduleIndex], moduleIndex, lesson, li)}</strong><small>{lessonTitle} · Learn → MCQ → Coding</small></span>
            {li === lessonIndex && <CheckCircle2 size={16}/>} 
          </button>;
        })}
      </div>}
      {stage === 'coding' && <div className="learning-drawer-builds">
        <div className="learning-drawer-list-title">2 coding builds in this lesson</div>
        <button type="button" className={`learning-drawer-build ${activeBuild === 0 ? 'active' : ''}`} onClick={() => onOpenBuild(0)}><span className="learning-drawer-build-icon"><FileCode2 size={15}/></span><span><strong>Build 1 · Guided Example</strong><small>Read → run → change one part → understand</small></span><ArrowRight size={15}/></button>
        <button type="button" className={`learning-drawer-build ${activeBuild === 1 ? 'active' : ''}`} onClick={() => onOpenBuild(1)}><span className="learning-drawer-build-icon"><Code2 size={15}/></span><span><strong>Build 2 · Independent Challenge</strong><small>Use the starter code and solve the task</small></span><ArrowRight size={15}/></button>
      </div>}
      <div className="learning-drawer-tip"><Lightbulb size={16}/><span>Jump to any lesson or coding build without leaving this Learning Lab. Your MCQ, code and typed code stay saved.</span></div>
    </aside>
  </div>;
}

function Unavailable({ onBack }) { return <div className="page-container"><div className="container" style={{ maxWidth: 760, paddingTop: '4rem' }}><section className="card-theme" style={{ padding: '2rem', textAlign: 'center' }}><h2>Course learning is unavailable</h2><p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>This workspace currently supports the bundled Frontend Development course.</p><Button variant="primary" onClick={onBack}>Back to Courses</Button></section></div></div>; }


function syntaxBreakdown(track, syntax, example = '') {
  const text = [String(syntax || ''), String(example || '')].join('\n');
  const items = [];
  const seen = new Set();
  const add = (token, explanation) => {
    const key = String(token).toLowerCase().trim();
    if (!key || seen.has(key)) return;
    seen.add(key);
    items.push({ token, text: explanation });
  };

  if (track === 'html') {
    const tagMeaning = {
      html:'Use the <html> tag as the root container for the complete HTML document.',
      head:'Use the <head> tag to hold document information and resources that are not the page’s main visible content.',
      body:'Use the <body> tag to contain the content that the browser displays on the page.',
      title:'Use the <title> tag to set the page title shown in the browser tab.',
      meta:'Use the <meta> tag to provide document metadata such as character encoding and responsive viewport information.',
      link:'Use the <link> tag to connect the HTML document to an external resource, commonly a CSS file.',
      style:'Use the <style> tag to write CSS directly inside an HTML document.',
      script:'Use the <script> tag to load or write JavaScript for the page.',
      h1:'Use the <h1> tag for the main heading of the page or section.',
      h2:'Use the <h2> tag for a heading below the main heading level.',
      h3:'Use the <h3> tag for a heading below <h2>.',
      p:'Use the <p> tag to create a paragraph of text.',
      br:'Use the <br> tag to insert a line break without starting a new paragraph.',
      hr:'Use the <hr> tag to represent a thematic break between sections of content.',
      div:'Use the <div> tag as a generic block container when no more meaningful semantic element fits.',
      span:'Use the <span> tag as a generic inline container for a small piece of content.',
      a:'Use the <a> tag to create a link to another page, resource, URL, or location in the current page.',
      img:'Use the <img> tag to embed an image in the page.',
      picture:'Use the <picture> tag to provide responsive or alternative image sources.',
      source:'Use the <source> tag to provide a media or picture source that the browser can choose from.',
      audio:'Use the <audio> tag to embed playable audio in the page.',
      video:'Use the <video> tag to embed playable video in the page.',
      track:'Use the <track> tag to attach timed text such as captions or subtitles to media.',
      iframe:'Use the <iframe> tag to embed another HTML page or supported external document inside the current page.',
      form:'Use the <form> tag to group controls and define how form data is submitted.',
      label:'Use the <label> tag to give a form control a human-readable label and connect the label to that control.',
      input:'Use the <input> tag to create a form control such as text, email, password, checkbox, radio, or number input.',
      textarea:'Use the <textarea> tag to create a multi-line text input.',
      select:'Use the <select> tag to create a drop-down selection control.',
      option:'Use the <option> tag to define one selectable choice inside a <select> element.',
      button:'Use the <button> tag to create a clickable button for actions or form submission.',
      fieldset:'Use the <fieldset> tag to group related form controls.',
      legend:'Use the <legend> tag to give a <fieldset> group a caption.',
      ul:'Use the <ul> tag to create an unordered list when item order is not important.',
      ol:'Use the <ol> tag to create an ordered list when sequence or ranking matters.',
      li:'Use the <li> tag to create one list item inside a <ul> or <ol>.',
      dl:'Use the <dl> tag to create a description list made from terms and their descriptions.',
      dt:'Use the <dt> tag to define a term inside a description list.',
      dd:'Use the <dd> tag to provide the description or value for a <dt> term.',
      table:'Use the <table> tag to create a table for structured tabular data arranged in rows and columns.',
      caption:'Use the <caption> tag to give a table a visible title or description.',
      thead:'Use the <thead> tag to group the table’s header rows.',
      tbody:'Use the <tbody> tag to group the table’s main data rows.',
      tfoot:'Use the <tfoot> tag to group summary or footer rows of a table.',
      tr:'Use the <tr> tag to create one table row.',
      th:'Use the <th> tag to create a header cell that labels a table row or column.',
      td:'Use the <td> tag to create one ordinary data cell in a table row.',
      colgroup:'Use the <colgroup> tag to group columns so shared column-level settings can be applied.',
      col:'Use the <col> tag to define column-level information inside a <colgroup>.',
      header:'Use the <header> tag for introductory content or navigation associated with a page or section.',
      nav:'Use the <nav> tag to mark a section containing major navigation links.',
      main:'Use the <main> tag for the document’s primary content.',
      section:'Use the <section> tag to group a thematically related part of a page.',
      article:'Use the <article> tag for self-contained content that could stand on its own, such as a post or news item.',
      aside:'Use the <aside> tag for related secondary content such as a sidebar or note.',
      footer:'Use the <footer> tag for footer information associated with a page or section.',
      details:'Use the <details> tag to create a disclosure section that can be opened and closed.',
      summary:'Use the <summary> tag as the visible heading that opens or closes a <details> section.',
      dialog:'Use the <dialog> tag to represent a dialog or modal-style interactive box.',
      figure:'Use the <figure> tag to group self-contained media or content that is referenced as a unit.',
      figcaption:'Use the <figcaption> tag to provide a caption for a <figure>.',
      mark:'Use the <mark> tag to highlight text because it is relevant in the current context.',
      time:'Use the <time> tag to represent a date or time in machine-readable HTML.',
      progress:'Use the <progress> tag to display progress toward a task’s completion.',
      meter:'Use the <meter> tag to display a scalar measurement within a known range.',
      strong:'Use the <strong> tag to indicate strong importance.',
      em:'Use the <em> tag to add emphasis to text.',
      code:'Use the <code> tag to mark a short piece of computer code.',
      pre:'Use the <pre> tag to preserve whitespace and line breaks, commonly for preformatted code or text.',
      blockquote:'Use the <blockquote> tag for a longer quotation taken from another source.',
      q:'Use the <q> tag for a short inline quotation.',
      abbr:'Use the <abbr> tag to mark an abbreviation and optionally provide its full form.',
      address:'Use the <address> tag for contact information associated with a person, organization, or document.',
      canvas:'Use the <canvas> tag to provide a drawing surface that JavaScript can render into.',
      svg:'Use the <svg> element to define scalable vector graphics.',
      template:'Use the <template> tag to hold inert HTML that can later be cloned and inserted with JavaScript.'
    };
    const attrMeaning = {
      href:'The href attribute gives an <a> element the destination URL or page location it should link to.',
      src:'The src attribute tells the browser the URL or file path of the resource to load.',
      alt:'The alt attribute supplies alternative text that describes an image when it cannot be displayed or seen.',
      title:'The title attribute supplies additional advisory text, often shown as a tooltip when the user points at an element.',
      id:'The id attribute gives one element a unique identifier that CSS, JavaScript, and URL fragments can target.',
      class:'The class attribute assigns one or more reusable class names so CSS and JavaScript can select the element.',
      style:'The style attribute contains inline CSS declarations that directly style that element.',
      lang:'The lang attribute declares the human language of the element’s text, such as en or ur.',
      dir:'The dir attribute declares text direction, such as ltr for left-to-right or rtl for right-to-left.',
      target:'The target attribute tells a link where to open its destination, such as a new browsing context with _blank.',
      rel:'The rel attribute describes the relationship between the current document and the linked resource.',
      type:'The type attribute identifies the kind or format of a resource or input control.',
      controls:'The controls attribute tells the browser to display the built-in playback controls for audio or video.',
      autoplay:'The autoplay attribute asks the browser to begin media playback automatically when allowed.',
      loop:'The loop attribute tells media to start again after it reaches the end.',
      muted:'The muted attribute starts audio/video without audible sound.',
      poster:'The poster attribute provides the image displayed before a video starts playing.',
      width:'The width attribute gives a width hint or dimension for supported elements such as images, videos, and iframes.',
      height:'The height attribute gives a height hint or dimension for supported elements such as images, videos, and iframes.',
      loading:'The loading attribute can tell the browser when to load supported resources, such as lazy-loading an image.',
      name:'The name attribute gives a form control or other element a name used for form submission or grouping.',
      value:'The value attribute supplies the value associated with a form control or option.',
      placeholder:'The placeholder attribute shows a short hint inside an empty form control.',
      required:'The required attribute makes a supported form control need a value before the form can be submitted.',
      disabled:'The disabled attribute prevents a supported form control from being interactive.',
      checked:'The checked attribute marks a checkbox or radio control as selected initially.',
      selected:'The selected attribute marks an option as initially selected.',
      min:'The min attribute sets the minimum allowed value for supported numeric/date controls.',
      max:'The max attribute sets the maximum allowed value for supported numeric/date controls.',
      step:'The step attribute defines the permitted interval between values for supported numeric/date controls.',
      minlength:'The minlength attribute sets the minimum number of characters accepted by a text control.',
      maxlength:'The maxlength attribute sets the maximum number of characters accepted by a text control.',
      rows:'The rows attribute suggests the visible number of text rows for a <textarea>.',
      cols:'The cols attribute suggests the visible width of a <textarea> in character columns.',
      action:'The action attribute on a form gives the URL where the submitted form data should be sent.',
      method:'The method attribute on a form chooses the HTTP method used to submit the form, commonly GET or POST.',
      for:'The for attribute on a <label> connects that label to the form control whose id matches it.',
      colspan:'The colspan attribute makes a table cell span across multiple columns.',
      rowspan:'The rowspan attribute makes a table cell span across multiple rows.',
      scope:'The scope attribute tells assistive technology what cells a table header applies to, such as a row or column.',
      charset:'The charset attribute on a <meta> element declares the character encoding used by the document.',
      content:'The content attribute supplies the value for certain <meta> declarations.',
      'http-equiv':'The http-equiv attribute lets a <meta> element provide an HTTP-header-like instruction.',
      media:'The media attribute describes which media condition a linked or source resource is intended for.',
      open:'The open attribute makes a <details> element initially expanded.',
      poster:'The poster attribute supplies the preview image shown before video playback begins.'
    };
    const tags = [];
    const attrs = [];
    for (const m of text.matchAll(/<\/?\s*([a-zA-Z][\w-]*)([^>]*)>/g)) {
      tags.push(m[1].toLowerCase());
      for (const a of m[2].matchAll(/(?:^|\s)([a-zA-Z_:][\w:.-]*)(?:\s*=|\s|$)/g)) attrs.push(a[1].toLowerCase());
    }
    [...new Set(tags)].forEach(tag => add(`<${tag}>`, tagMeaning[tag] || `Use the <${tag}> tag to create or mark this specific kind of HTML content in the page.`));
    [...new Set(attrs)].filter(a => a !== 'doctype').forEach(attr => add(attr, attrMeaning[attr] || `Use the ${attr} attribute to provide extra information or control for the HTML element where it appears.`));
    if (/<!doctype\s+html/i.test(text)) add('<!DOCTYPE html>', 'Use <!DOCTYPE html> at the start of an HTML document to tell the browser to use the modern standards-based HTML parsing mode.');
  } else if (track === 'css') {
    const propertyMeaning = {
      display:'display decides how an element participates in layout, such as block, inline, flex, or grid.',
      position:'position chooses the positioning scheme, such as static, relative, absolute, fixed, or sticky.',
      top:'top offsets a positioned element from the top edge of its containing reference.',
      right:'right offsets a positioned element from the right edge of its containing reference.',
      bottom:'bottom offsets a positioned element from the bottom edge of its containing reference.',
      left:'left offsets a positioned element from the left edge of its containing reference.',
      inset:'inset is a shorthand for the four positioning offsets top, right, bottom, and left.',
      width:'width sets the horizontal size of an element.',
      'min-width':'min-width prevents an element from becoming narrower than the specified minimum.',
      'max-width':'max-width prevents an element from becoming wider than the specified maximum.',
      height:'height sets the vertical size of an element.',
      'min-height':'min-height prevents an element from becoming shorter than the specified minimum.',
      'max-height':'max-height prevents an element from becoming taller than the specified maximum.',
      margin:'margin controls the space outside an element’s border.',
      padding:'padding controls the space between an element’s content and its border.',
      border:'border draws a border around an element.',
      'border-width':'border-width sets the thickness of the border.',
      'border-style':'border-style chooses how the border line is drawn.',
      'border-color':'border-color sets the border’s color.',
      'border-radius':'border-radius rounds the corners of an element’s border box.',
      'box-sizing':'box-sizing controls whether declared width/height include padding and border.',
      color:'color sets the foreground/text color.',
      background:'background sets one or more background properties for an element.',
      'background-color':'background-color sets the background fill color.',
      'background-image':'background-image places an image or gradient behind the content.',
      opacity:'opacity controls how transparent an element is.',
      'font-family':'font-family chooses the typeface or fallback font list.',
      'font-size':'font-size sets the size of text.',
      'font-weight':'font-weight controls how thick or bold text appears.',
      'font-style':'font-style controls whether text is normal, italic, or oblique.',
      'line-height':'line-height controls the vertical distance between lines of text.',
      'letter-spacing':'letter-spacing adjusts the horizontal space between characters.',
      'text-align':'text-align controls horizontal alignment of inline content such as text.',
      'text-decoration':'text-decoration adds or removes decorations such as underlines.',
      'text-transform':'text-transform changes text casing such as uppercase or lowercase.',
      'white-space':'white-space controls how spaces and line breaks are handled.',
      overflow:'overflow controls what happens when content extends beyond an element’s box.',
      'overflow-x':'overflow-x controls overflow along the horizontal axis.',
      'overflow-y':'overflow-y controls overflow along the vertical axis.',
      'z-index':'z-index controls the stacking order of positioned elements.',
      'flex-direction':'flex-direction chooses whether flex items run in a row or column and its reverse.',
      'flex-wrap':'flex-wrap controls whether flex items stay on one line or wrap onto multiple lines.',
      'justify-content':'justify-content distributes flex/grid items along the relevant main axis.',
      'align-items':'align-items aligns items across the relevant cross axis.',
      'align-content':'align-content distributes multiple flex/grid lines when extra space is available.',
      'align-self':'align-self overrides the cross-axis alignment for one flex/grid item.',
      flex:'flex is a shorthand controlling a flex item’s growth, shrinkage, and basis.',
      'flex-grow':'flex-grow controls how much a flex item can grow when extra space is available.',
      'flex-shrink':'flex-shrink controls how much a flex item can shrink when space is limited.',
      'flex-basis':'flex-basis sets the initial main-size of a flex item before free space is distributed.',
      gap:'gap sets the space between rows and columns in flex/grid layouts.',
      'row-gap':'row-gap sets the vertical gap between layout rows.',
      'column-gap':'column-gap sets the horizontal gap between layout columns.',
      'grid-template-columns':'grid-template-columns defines the number and sizes of grid columns.',
      'grid-template-rows':'grid-template-rows defines the number and sizes of grid rows.',
      'grid-column':'grid-column controls which grid columns an item starts and ends across.',
      'grid-row':'grid-row controls which grid rows an item starts and ends across.',
      'grid-template-areas':'grid-template-areas names regions of a CSS grid so items can be placed into those named areas.',
      'grid-area':'grid-area assigns an item to a named grid area or specifies its grid row/column lines.',
      'justify-items':'justify-items aligns grid items along the inline axis inside their grid areas.',
      'justify-self':'justify-self overrides inline-axis alignment for one grid item.',
      transition:'transition tells CSS to animate changes to selected properties over time instead of changing instantly.',
      'transition-property':'transition-property selects which CSS properties should transition.',
      'transition-duration':'transition-duration sets how long a transition takes.',
      'transition-timing-function':'transition-timing-function controls the speed curve of a transition.',
      'transition-delay':'transition-delay sets how long CSS waits before starting a transition.',
      transform:'transform changes an element’s geometry, such as moving, rotating, scaling, or skewing it.',
      animation:'animation connects an element to a named @keyframes animation and controls how it runs.',
      'animation-name':'animation-name chooses the @keyframes animation to run.',
      'animation-duration':'animation-duration sets how long one animation cycle takes.',
      'animation-delay':'animation-delay sets the wait before an animation starts.',
      'animation-iteration-count':'animation-iteration-count sets how many times an animation repeats.',
      'animation-timing-function':'animation-timing-function controls the animation’s speed curve.',
      'animation-fill-mode':'animation-fill-mode controls which styles apply before and/or after animation playback.',
      'box-shadow':'box-shadow draws one or more shadows around an element’s box.',
      'text-shadow':'text-shadow draws a shadow behind text.',
      'object-fit':'object-fit controls how replaced content such as an image fits inside its box.',
      'object-position':'object-position controls the alignment of replaced content inside its box.',
      'cursor':'cursor chooses the mouse pointer appearance when it is over an element.',
      'visibility':'visibility controls whether an element is visible while preserving its layout space.',
      'content':'content generates replacement content for pseudo-elements such as ::before and ::after.'
    };
    const propMatches = [...text.matchAll(/([a-zA-Z][a-zA-Z0-9-]*)\s*:/g)].map(m => m[1].toLowerCase());
    [...new Set(propMatches)].forEach(prop => add(prop, propertyMeaning[prop] || `The ${prop} CSS property controls a specific visual, sizing, spacing, positioning, or layout behaviour.`));
    const selectors = [...text.matchAll(/([^{}]+)\{/g)].map(m => m[1].trim()).filter(x => x && !x.startsWith('@keyframes') && !x.startsWith('@media'));
    [...new Set(selectors)].forEach(sel => add(sel, `The ${sel} selector chooses the HTML element(s) that receive the CSS declarations inside this rule.`));
    const units = [...new Set((text.match(/\b(?:px|rem|em|vh|vw|vmin|vmax|%|ch|fr|s|ms|deg)\b/g) || []).map(x=>x.toLowerCase()))];
    const unitMeaning={px:'px means pixel and is commonly used for fixed-size CSS measurements.',rem:'rem means root em and is relative to the root element’s font size.',em:'em is a relative length based on the relevant element’s font size.',vh:'vh means viewport height; 1vh equals 1% of the viewport height.',vw:'vw means viewport width; 1vw equals 1% of the viewport width.',fr:'fr is a grid fraction unit that represents a share of available grid space.',s:'s means seconds and is commonly used for CSS animation/transition duration.',ms:'ms means milliseconds and is commonly used for shorter animation/transition durations.',deg:'deg means degrees and is used for rotation/angle values.', '%':'% expresses a value relative to the relevant containing/reference dimension.'};
    units.forEach(u => add(u, unitMeaning[u] || `${u} is a CSS unit used to express the value of a measurement in this lesson.`));
  } else {
    const jsMeaning = {
      const:'const declares a block-scoped variable binding that cannot be reassigned after initialization.',
      let:'let declares a block-scoped variable binding whose value can be reassigned.',
      var:'var declares a function-scoped variable; it is an older declaration form and behaves differently from let/const.',
      function:'function defines a reusable block of JavaScript statements that can accept parameters and return a result.',
      return:'return sends a value back to the code that called the current function and stops that function execution.',
      if:'if checks a condition and runs its block only when that condition evaluates to true.',
      else:'else provides the alternative block that runs when the preceding if condition is false.',
      for:'for creates a loop with initialization, condition, and update steps to repeat code.',
      while:'while repeats a block as long as its condition remains true.',
      do:'do starts a loop whose body runs once before its condition is checked.',
      switch:'switch compares one expression against multiple case values and runs the matching branch.',
      case:'case defines one possible matching branch inside a switch statement.',
      break:'break immediately exits the current loop or switch statement.',
      continue:'continue skips the rest of the current loop iteration and moves to the next iteration.',
      new:'new creates a new object instance from a constructor or class.',
      class:'class defines a blueprint for creating objects with properties and methods.',
      this:'this refers to the current execution context/object according to JavaScript’s calling rules.',
      try:'try starts a block whose runtime errors can be handled by a following catch block.',
      catch:'catch receives an error thrown while executing the associated try block.',
      finally:'finally contains code that runs after try/catch processing whether or not an error occurred.',
      throw:'throw deliberately creates and sends an error or other exception value.',
      async:'async marks a function as asynchronous; it returns a Promise and allows await inside it.',
      await:'await pauses an async function until a Promise settles and then gives its fulfilled value or throws its rejection.',
      import:'import brings exported JavaScript bindings from another module into the current module.',
      export:'export makes selected variables, functions, or classes available to other modules.',
      from:'from identifies the module path from which an import is loaded.',
      true:'true is the Boolean value representing a true condition.',
      false:'false is the Boolean value representing a false condition.',
      null:'null explicitly represents the intentional absence of an object/value.',
      undefined:'undefined is the value of an unassigned or missing JavaScript value in common situations.',
      typeof:'typeof returns a string describing the type category of a value.',
      instanceof:'instanceof checks whether an object is linked to a constructor’s prototype chain.',
      console:'console is the browser developer-tools object used to print debugging information.',
      log:'console.log() prints values or messages to the browser developer console.',
      document:'document represents the current HTML document through the DOM.',
      queryselector:'querySelector() returns the first DOM element matching a CSS selector.',
      queryselectorall:'querySelectorAll() returns a collection of all DOM elements matching a CSS selector.',
      getelementbyid:'getElementById() finds the element whose id exactly matches the supplied string.',
      addeventlistener:'addEventListener() registers a function to run when a specified event occurs on a target.',
      removeeventlistener:'removeEventListener() removes a previously registered event listener when the same function reference is supplied.',
      fetch:'fetch() starts an HTTP request and returns a Promise that resolves to a Response object.',
      promise:'Promise represents the eventual success or failure of an asynchronous operation.',
      then:'then() registers callbacks for the fulfilled result of a Promise and returns another Promise.',
      catch:'catch() registers a callback for a rejected Promise.',
      finally:'finally() registers a callback that runs after a Promise settles regardless of success or failure.',
      json:'response.json() reads a response body and parses it as JSON asynchronously.',
      array:'Array is JavaScript’s ordered collection type for storing multiple values.',
      object:'An object groups related values in named properties and can also contain methods.',
      map:'map() creates a new array by transforming each item with a callback function.',
      filter:'filter() creates a new array containing only items that pass a callback condition.',
      reduce:'reduce() processes array items to produce one accumulated result.',
      foreach:'forEach() runs a callback once for each item in an array or compatible collection.',
      length:'length gives the number of items in an array or the number of characters in a string.',
      localstorage:'localStorage stores string key/value data in the browser so it can persist across page reloads.',
      sessionstorage:'sessionStorage stores string key/value data for the current browser tab/session.',
      jsonparse:'JSON.parse() converts a JSON-formatted string into a JavaScript value.',
      jsonstringify:'JSON.stringify() converts a JavaScript value into a JSON-formatted string.'
    };
    const tokenPatterns = [
      'querySelectorAll','getElementById','addEventListener','removeEventListener','localStorage','sessionStorage','JSON.parse','JSON.stringify','Promise','console.log','forEach','typeof','instanceof','const','let','var','function','return','if','else','for','while','do','switch','case','break','continue','new','class','this','try','catch','finally','throw','async','await','import','export','from','true','false','null','undefined','console','document','fetch','then','map','filter','reduce','length','Array','Object'
    ];
    const escaped = tokenPatterns.map(x => x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
    const found = [...text.matchAll(new RegExp(`\\b(?:${escaped})\\b`, 'gi'))].map(m => m[0]);
    [...new Set(found.map(x=>x.toLowerCase()))].forEach(lower => {
      const original = found.find(x=>x.toLowerCase()===lower) || lower;
      const key = lower.replace(/[().]/g,'');
      const lookup = {
        'queryselector':'queryselector','queryselectorall':'queryselectorall','getelementbyid':'getelementbyid','addeventlistener':'addeventlistener','removeeventlistener':'removeeventlistener','localstorage':'localstorage','sessionstorage':'sessionstorage','jsonparse':'jsonparse','jsonstringify':'jsonstringify','consolelog':'log'
      }[key] || key;
      add(original, jsMeaning[lookup] || `Use ${original} here as a JavaScript language feature or API shown by this lesson.`);
    });
  }
  return items.slice(0, 20);
}

function getKeyTerms(track, title, theory = {}) {
  // Key Terms are lesson-specific. We collect the actual tags, attributes,
  // CSS properties, JS keywords/APIs and important terminology used by the
  // lesson instead of showing the same generic words on every lesson.
  const source = [title, theory.what, theory.use, theory.syntax, theory.example, theory.conclusion].filter(Boolean).join('\n');
  const terms = [];
  const seen = new Set();
  const add = (term, meaning) => {
    const key = String(term).toLowerCase().trim();
    if (!key || seen.has(key)) return;
    seen.add(key);
    terms.push({ term, meaning });
  };

  const fullForms = {
    html: ['HTML', 'HyperText Markup Language — the standard markup language used to structure web content.'],
    css: ['CSS', 'Cascading Style Sheets — the language used to control presentation, layout and responsive styling.'],
    javascript: ['JavaScript', 'A programming language used to add logic, interaction, data handling and browser behaviour.'],
    js: ['JS', 'Short for JavaScript — the programming language used for web-page behaviour and application logic.'],
    dom: ['DOM', 'Document Object Model — the browser’s object representation of the HTML document.'],
    url: ['URL', 'Uniform Resource Locator — the address used to identify and locate a resource.'],
    http: ['HTTP', 'HyperText Transfer Protocol — the request/response protocol used to transfer web resources.'],
    https: ['HTTPS', 'HyperText Transfer Protocol Secure — HTTP protected with encryption through TLS.'],
    dns: ['DNS', 'Domain Name System — translates domain names into network addresses used to reach servers.'],
    api: ['API', 'Application Programming Interface — a defined way for software components to communicate.'],
    json: ['JSON', 'JavaScript Object Notation — a lightweight text format commonly used for structured data.'],
    ui: ['UI', 'User Interface — the visible controls and interface through which a user interacts with software.'],
    ux: ['UX', 'User Experience — how a user experiences and completes tasks in a product.'],
    seo: ['SEO', 'Search Engine Optimization — practices that help content be understood and discovered by search engines.'],
    aria: ['ARIA', 'Accessible Rich Internet Applications — attributes that communicate UI roles and states to assistive technologies.'],
    rgb: ['RGB', 'Red, Green, Blue — a color model commonly used to represent screen colors.'],
    rgba: ['RGBA', 'Red, Green, Blue, Alpha — RGB color with an additional transparency channel.'],
    px: ['px', 'Pixel — a CSS length unit commonly used for fixed-size measurements.'],
    rem: ['rem', 'Root em — a CSS length unit relative to the root element’s font size.'],
    em: ['em', 'A relative CSS length unit based on the current element’s font size.'],
    vh: ['vh', 'Viewport Height — 1vh represents 1% of the viewport height.'],
    vw: ['vw', 'Viewport Width — 1vw represents 1% of the viewport width.'],
    id: ['id', 'A unique identifier attribute used to identify one HTML element and create specific CSS/JS hooks.'],
    class: ['class', 'An HTML attribute used to group elements so reusable CSS or JavaScript selectors can target them.'],
    ul: ['<ul>', 'Unordered List — groups list items when their order is not the meaning.'],
    ol: ['<ol>', 'Ordered List — groups list items when sequence or ranking matters.'],
    li: ['<li>', 'List Item — represents one item inside an ordered or unordered list.'],
    a: ['<a>', 'Anchor element — creates navigation to another URL, file, page section or resource.'],
    href: ['href', 'Hypertext Reference — the destination URL or resource referenced by an anchor.'],
    src: ['src', 'Source — the URL/path from which an embedded resource such as an image, audio or script is loaded.'],
    alt: ['alt', 'Alternative text — text that describes an image when it cannot be seen or loaded.'],
    doctype: ['<!DOCTYPE html>', 'Document type declaration — tells the browser to use standards-mode HTML parsing.'],
    lang: ['lang', 'Language attribute — declares the language of the document or element content.'],
    dir: ['dir', 'Direction attribute — declares text direction such as left-to-right or right-to-left.'],
    meta: ['<meta>', 'Metadata element — provides document information used by browsers, search systems and other tools.'],
    viewport: ['viewport', 'The browser’s visible layout area; the viewport meta setting helps pages size correctly on mobile devices.'],
    flex: ['flex', 'A CSS layout mode that arranges items along a main axis and cross axis.'],
    grid: ['grid', 'A CSS two-dimensional layout system using rows and columns.'],
    selector: ['selector', 'The part of a CSS rule that chooses which elements receive the declarations.'],
    property: ['property', 'The named CSS feature being changed, such as color, display or margin.'],
    value: ['value', 'The setting supplied to a CSS property, such as red, 16px or flex.'],
    function: ['function', 'A reusable JavaScript block of instructions that can receive inputs and produce a result.'],
    variable: ['variable', 'A named binding used by JavaScript to store or reference a value.'],
    array: ['array', 'An ordered JavaScript collection of values accessed by numeric index.'],
    object: ['object', 'A JavaScript value that groups related data and behaviour through properties and methods.'],
    event: ['event', 'A browser notification that something happened, such as a click, input or key press.'],
    promise: ['Promise', 'A JavaScript object representing the eventual completion or failure of an asynchronous operation.'],
    async: ['async', 'A JavaScript keyword that makes a function return a Promise and enables await inside it.'],
    await: ['await', 'A JavaScript keyword that pauses an async function until a Promise settles.'],
    fetch: ['fetch()', 'A browser API used to make HTTP requests and work with the returned Promise.'],
    queryselector: ['querySelector()', 'A DOM method that returns the first element matching a CSS selector.'],
    addeventlistener: ['addEventListener()', 'A DOM method used to register a function that runs when a specified event occurs.'],
    localstorage: ['localStorage', 'A browser storage API for saving string data that persists across page reloads.'],
    console: ['console', 'A browser developer tool object used to inspect values and messages while debugging.'],
    return: ['return', 'A JavaScript statement that sends a value back from a function and ends that function call.'],
    const: ['const', 'A JavaScript declaration for a binding that cannot be reassigned.'],
    let: ['let', 'A JavaScript block-scoped declaration for a binding whose value can be reassigned.']
  };

  const addFull = key => {
    const entry = fullForms[String(key).toLowerCase()];
    if (entry) add(entry[0], entry[1]);
  };

  // Always start with the lesson’s actual concept.
  add(title, theory.what || `The main concept being learned in this lesson: ${title}.`);

  // HTML: collect every actual tag and attribute used anywhere in the lesson.
  if (track === 'html') {
    const tagMatches = [...source.matchAll(/<\/?\s*([a-zA-Z][\w-]*)([^>]*)>/g)];
    const tags = [...new Set(tagMatches.map(m => m[1].toLowerCase()))];
    tags.forEach(tag => addFull(tag));
    tagMatches.flatMap(m => [...m[2].matchAll(/(?:^|\s)([a-zA-Z_:][\w:.-]*)(?:\s*=|\s|$)/g)].map(x => x[1].toLowerCase()))
      .filter(a => !['doctype'].includes(a))
      .forEach(attr => addFull(attr));
    const htmlTerms = ['html','doctype','lang','id','class','meta','viewport','url','http','https','dom','aria','seo'];
    htmlTerms.forEach(addFull);
  }

  // CSS: collect selectors, properties, units and common layout terms from the actual syntax.
  if (track === 'css') {
    [...source.matchAll(/([a-zA-Z-]+)\s*:/g)].map(m => m[1].toLowerCase()).forEach(prop => {
      const propertyMeanings = {
        color:'sets the text/foreground color', background:'sets the background', display:'controls how an element participates in layout', position:'controls the positioning mode', margin:'controls outer spacing', padding:'controls inner spacing', width:'sets horizontal size', height:'sets vertical size', gap:'sets spacing between layout items', border:'adds a border around an element', 'font-size':'sets text size', 'font-weight':'sets text weight', 'line-height':'sets line spacing', 'text-align':'controls horizontal text alignment', 'justify-content':'aligns flex/grid items along the relevant axis', 'align-items':'aligns flex items across the cross axis', 'grid-template-columns':'defines the grid’s columns', 'grid-template-rows':'defines the grid’s rows', 'border-radius':'rounds element corners', transform:'changes an element’s geometry', transition:'smoothly animates property changes', animation:'applies a named CSS animation'
      };
      add(prop, `${propertyMeanings[prop] || 'A CSS property used by this lesson to control a specific visual or layout behaviour.'}.`);
    });
    ['css','selector','property','value','flex','grid','px','rem','em','vh','vw','rgb','rgba','responsive'].forEach(k => {
      if (k === 'responsive') add('responsive design','A design approach that adapts layout and content to different screen sizes and devices.');
      else addFull(k);
    });
  }

  // JavaScript: collect real language/API terms from the lesson source.
  if (track === 'javascript') {
    const jsWords = [...source.matchAll(/\b(const|let|var|function|return|if|else|for|while|new|async|await|try|catch|throw|class|import|export|from|true|false|null|undefined|console|document|querySelector|addEventListener|fetch|localStorage|Promise|Array|Object)\b/g)].map(m => m[1]);
    [...new Set(jsWords)].forEach(word => addFull(word));
    ['javascript','js','dom','api','json','event','function','variable','array','object','promise','async','await','fetch','queryselector','addeventlistener','localstorage'].forEach(addFull);
  }

  // Extract important acronyms/full-form terms even when the syntax block is short.
  const acronymMap = ['HTML','CSS','DOM','URL','HTTP','HTTPS','DNS','API','JSON','UI','UX','SEO','ARIA','RGB','RGBA'];
  acronymMap.forEach(k => {
    if (new RegExp(`\\b${k.replace('+','\\+')}\\b`, 'i').test(source)) addFull(k);
  });

  // Keep the panel focused while still giving every lesson several concrete terms.
  return terms.slice(0, 10);
}

function lessonWhereUsed(track, title) {
  const t = String(title || '').toLowerCase();
  if (track === 'html') {
    const rules = [
      [/how the web works/, 'Use this concept when you want to understand how a browser requests a page, receives HTML/CSS/JavaScript/assets, and turns them into the page a student sees.'],
      [/what is html/, 'Use HTML when you need to give a web page its structure and meaning: headings, paragraphs, links, forms, media, sections and other content.'],
      [/elements & tags/, 'Use HTML elements and tags whenever you are turning content into a structured document, such as a heading, paragraph, list item, image or form control.'],
      [/create your first page|doctype, html, head and body/, 'Use the document structure when starting a new HTML page so the browser knows where metadata belongs and where visible content belongs.'],
      [/title and metadata/, 'Use metadata in the <head> to describe the page to browsers, responsive devices and search-related systems; it is not the place for visible page content.'],
      [/comments and formatting/, 'Use comments to leave useful developer notes and consistent indentation to make nested HTML easier to read, debug and maintain.'],
      [/paths and file organization|broken paths/, 'Use relative paths when one file needs to reach another page, image, stylesheet or asset inside your project folders.'],
      [/headings and paragraphs|heading hierarchy/, 'Use headings for the document hierarchy and paragraphs for normal blocks of text, especially in lessons, articles and course pages.'],
      [/text semantics/, 'Use semantic text tags such as <strong>, <em>, <mark>, <del> and <ins> when the meaning of the text matters, not just its visual appearance.'],
      [/line breaks and rules/, 'Use <br> for a meaningful line break inside content and <hr> when the topic changes or a thematic division is needed; use CSS for ordinary spacing.'],
      [/quotes, code and preformatted/, 'Use quotation elements for quoted material and <code>/<pre> when displaying code or preformatted text that students must read exactly.'],
      [/attribute syntax/, 'Use attributes when an element needs extra information such as a destination, identifier, source, language, validation rule or accessibility label.'],
      [/id and class/, 'Use id for a unique hook and class for reusable hooks when CSS or JavaScript needs to target page elements.'],
      [/title, lang and dir/, 'Use these global attributes when an element needs language, direction or supplementary context that should travel with the element.'],
      [/boolean and data attributes/, 'Use boolean attributes when a native feature is simply on/off, and data-* when application code needs to store small custom metadata on an element.'],
      [/anchor element and href/, 'Use <a href> whenever a user should navigate to another page, resource or document location.'],
      [/relative and absolute urls/, 'Use relative URLs for resources in your own project and absolute URLs when pointing to a complete external web address.'],
      [/page sections and anchors/, 'Use fragment links when a long page should let students jump directly to a specific section identified by an id.'],
      [/navigation menus/, 'Use <nav> with meaningful links when building primary, secondary or course navigation that helps users move around the site.'],
      [/images with img/, 'Use <img> when a page needs to display an image; provide src for the resource and alt when the image conveys meaningful information.'],
      [/figure and figcaption/, 'Use <figure> and <figcaption> when an image, diagram, screenshot or other media has a caption that belongs to that content.'],
      [/picture and source/, 'Use <picture> and <source> when the same image needs different files or crops for different viewport or media conditions.'],
      [/image best practices/, 'Use image best practices whenever adding course screenshots, profile images, diagrams or other media so the page stays accessible and efficient.'],
      [/unordered lists/, 'Use <ul> when a group of items has no meaningful sequence, such as course features, navigation choices or a list of technologies.'],
      [/ordered lists/, 'Use <ol> when the order carries meaning, such as learning steps, instructions, rankings or a step-by-step process.'],
      [/description lists/, 'Use <dl>, <dt> and <dd> when content is naturally a set of terms paired with their descriptions, such as a glossary.'],
      [/nested lists/, 'Use nested lists when one list item contains a meaningful sub-list, such as Frontend → HTML/CSS/JavaScript in a course roadmap.'],
      [/table basics/, 'Use <table> when information has row-and-column relationships, such as marks, schedules, course progress or comparison data.'],
      [/table headers and caption/, 'Use <th> and <caption> to make tabular data understandable: headers identify what a row/column means and the caption names the table.'],
      [/thead, tbody and tfoot/, 'Use these table sections when a table is large enough that header rows, data rows and summary rows need clear semantic grouping.'],
      [/colspan and rowspan/, 'Use colspan or rowspan only when a real data relationship requires one table cell to cover multiple columns or rows.'],
      [/audio/, 'Use <audio> when a page needs playable sound such as a lesson narration, pronunciation example or recorded explanation; add controls for user control.'],
      [/video/, 'Use <video> for instructional recordings, demonstrations and course videos where students need playback controls and a useful preview.'],
      [/iframes/, 'Use <iframe> when you intentionally embed another trusted browsing context, such as a map, approved demo or external learning resource.'],
      [/container|content grouping/, 'Use grouping elements such as <div>, <span> and semantic containers when several pieces of content need a shared structural or styling boundary.'],
      [/semantic/, 'Use semantic elements such as <header>, <nav>, <main>, <section>, <article>, <aside> and <footer> when the purpose of a page region is meaningful.'],
      [/form|text inputs|select|checkbox|radio|textarea|button|validation/, 'Use form controls when collecting information or an action from the user; choose the native control that matches the data and add labels and validation where needed.'],
      [/details and summary/, 'Use <details> and <summary> for native expandable content such as FAQs, hints and optional explanations without needing JavaScript for the basic open/close behavior.'],
      [/dialog/, 'Use <dialog> when the interface needs a semantic dialog for confirmations, focused tasks or modal-style interactions.'],
      [/progress and meter/, 'Use <progress> for completion of a known task and <meter> for a scalar measurement such as score, capacity or level.'],
      [/time, abbr and data/, 'Use these semantic elements when visible values need machine-readable meaning, such as dates, abbreviations or application data.'],
      [/accessib/, 'Use these HTML patterns whenever students need keyboard access, understandable labels, meaningful alternatives or semantic information that assistive technology can use.'],
      [/seo|canonical|robots|social metadata/, 'Use these metadata and semantic practices when preparing a page to be discoverable, accurately described and correctly represented when shared.'],
      [/performance|loading|resource hints/, 'Use these practices when a real page needs faster loading, smaller assets and deliberate resource priorities.'],
      [/debugging|broken nesting|final html checklist/, 'Use these debugging checks before shipping a page to find malformed structure, broken paths, missing labels, invalid assumptions and other browser-visible issues.'],
      [/project|mastery|website/, 'Use the complete HTML toolkit here when building a real page where structure, navigation, content, media, forms and accessibility must work together.']
    ];
    for (const [re, text] of rules) if (re.test(t)) return text;
    return `Use this HTML lesson when the page needs the specific structure or behavior described by “${title}”. Identify the element or attribute that represents that meaning, then use it in the correct part of the document.`;
  }
  if (track === 'css') {
    const rules = [
      [/syntax|selectors/, 'Use this CSS concept when you need to target the correct elements and apply a controlled visual rule to a page or component.'],
      [/inline|internal|external/, 'Use these CSS placement methods when deciding where styles should live; reusable production styles normally belong in a maintainable stylesheet.'],
      [/cascade|inheritance|specificity/, 'Use these concepts when multiple CSS rules affect the same element and you need to understand which value wins.'],
      [/attribute|pseudo|combinator/, 'Use these selectors when a simple class selector is not specific enough to describe the UI state or relationship you need.'],
      [/color|gradient/, 'Use color and gradients when communicating hierarchy, state and visual emphasis while keeping text and controls readable.'],
      [/unit|rem|em|vw|vh|clamp/, 'Use these units when a value needs to scale with the root font size, parent context, viewport or a controlled responsive range.'],
      [/font|typography|type scale/, 'Use typography rules when setting readable text hierarchy, font families, sizes, weights and line-height for lessons and interfaces.'],
      [/box model|box-sizing|margin|padding|border|shadow/, 'Use the box-model properties when controlling the space inside a component, its border, outside spacing and visual depth.'],
      [/display|position|z-index/, 'Use display and positioning when controlling how elements participate in layout or need to be anchored relative to another element.'],
      [/flex/, 'Use Flexbox when items need one-dimensional row/column alignment, spacing, wrapping or navigation/card layout.'],
      [/grid/, 'Use CSS Grid when a component needs two-dimensional rows and columns, such as dashboards, galleries or course-card layouts.'],
      [/responsive|media query|mobile-first/, 'Use responsive CSS when the same interface must adapt to different screen sizes without creating separate pages.'],
      [/transition|transform|animation|keyframes|motion/, 'Use motion properties when a visual state should change smoothly or communicate interaction; keep motion short, purposeful and accessible.'],
      [/custom properties|design systems|tokens/, 'Use custom properties and design tokens when multiple components should share consistent colors, spacing, radii or other design values.'],
      [/component|button|card|state/, 'Use reusable component styles when the same UI pattern appears in multiple places or has defined states such as hover, focus, disabled or error.'],
      [/container queries/, 'Use container queries when a component should respond to the width of its own container instead of the entire viewport.'],
      [/advanced|functions|pseudo-elements|selectors/, 'Use these advanced CSS features when a component needs precise generated content, calculations or modern targeting beyond basic selectors.'],
      [/project|portfolio|landing|pricing/, 'Use these CSS skills together when turning a real page design into a responsive, reusable and maintainable interface.']
    ];
    for (const [re, text] of rules) if (re.test(t)) return text;
    return `Use this CSS lesson when you need to apply the specific visual or layout behavior described by “${title}”. Target the intended component first, then change only the property that controls that behavior.`;
  }
  const rules = [
    [/runtime|execution/, 'Use this concept when you need to understand how JavaScript code is parsed, executed and connected to the browser runtime.'],
    [/variable|let|const/, 'Use variables when a program needs to store and reuse values such as a student name, score, course or UI state.'],
    [/primitive|strings|numbers|booleans|null|undefined|type conversion/, 'Use these value concepts when JavaScript needs to represent data, check its type or safely convert input into the form your logic requires.'],
    [/expression|statement|operator|if|else|switch|guard/, 'Use control-flow and operator concepts when a program must calculate a result or choose different behavior based on data.'],
    [/function|arrow|scope|closure/, 'Use functions when a piece of logic should be reusable, isolated behind an interface, or called in response to an event.'],
    [/array|object|destructuring|spread|rest|map|set/, 'Use these collection patterns when JavaScript needs to store, transform, access or combine structured course/application data.'],
    [/module|import|export|vite|build/, 'Use modules and tooling when a frontend project grows beyond one file and needs clear boundaries, reusable code and a repeatable build process.'],
    [/dom|selecting elements|changing text|creating elements|ui from data/, 'Use DOM APIs when JavaScript needs to read, create or update real elements that students see in the browser.'],
    [/event|form validation/, 'Use events when code must react to a user action such as clicking a button, typing, submitting a form or changing a control.'],
    [/call stack|promise|async|await|error handling/, 'Use asynchronous JavaScript when work may finish later, such as timers, network requests or other Promise-based operations.'],
    [/http|fetch|api|json/, 'Use these API concepts when a frontend needs to request remote data, inspect the response, parse JSON and update the UI.'],
    [/debug|console|breakpoint/, 'Use debugging tools when the program does not behave as expected and you need to inspect values and execution instead of guessing.'],
    [/localstorage|sessionstorage|storage/, 'Use browser storage when small client-side state needs to survive a reload or remain available for the current tab session; do not treat it as a secret store.'],
    [/project|portfolio|quiz|dashboard|capstone/, 'Use these JavaScript skills together when building a real interactive frontend feature with state, events, data and error handling.']
  ];
  for (const [re, text] of rules) if (re.test(t)) return text;
  return `Use this JavaScript lesson when the program needs the specific behavior described by “${title}”. Identify the input data, choose the matching JavaScript construct, and verify the result in the browser.`;
}

function fullReferenceSolution(track, title, solution, pack) {
  const raw = String(solution || '').trim();
  if (!raw) return '';
  if (track === 'html') {
    if (/^\s*<!doctype html/i.test(raw) || /<html[\s>]/i.test(raw)) return raw;
    return `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${title}</title>\n</head>\n<body>\n${raw.split('\n').map(line => `  ${line}`).join('\n')}\n</body>\n</html>`;
  }
  if (track === 'css') {
    return `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${title}</title>\n  <style>\n${raw.split('\n').map(line => `    ${line}`).join('\n')}\n  </style>\n</head>\n<body>\n  <main class="course-demo">\n    <h1>NextGen Academy</h1>\n    <p>${title} — live CSS example</p>\n    <div class="course-card">\n      <strong>Frontend Learning</strong>\n      <button type="button">Start Lesson</button>\n    </div>\n  </main>\n</body>\n</html>`;
  }
  return `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${title}</title>\n</head>\n<body>\n  <main id="app">\n    <h1>NextGen Academy</h1>\n    <p>${title} — JavaScript reference example</p>\n    <output id="output">Open the browser console for program output.</output>\n  </main>\n  <script>\n${raw.split('\n').map(line => `    ${line}`).join('\n')}\n  </script>\n</body>\n</html>`;
}

function TheoryStage({ title, track, pack, moduleTitle, moduleIndex, onContinue, onOpenLessons, onBackToCourse }) {
  const theory = lessonTheoryCatalog[`${track}::${title}`] || pack.lessonTheory || {
    what: pack.coreIdea || pack.why,
    use: pack.workflow || pack.how,
    syntax: pack.example || 'Review the standard syntax shown in the worked example.',
    example: pack.example || 'No worked example available yet.',
    conclusion: pack.interview || `You should be able to explain ${title}, choose it for the right problem, and apply it in a small feature.`
  };
  const whereUsed = lessonWhereUsed(track, title) || theory.where || pack.where || (track === 'html'
    ? `You will use ${title} inside HTML documents when building page structure, content, forms or media.`
    : track === 'css'
      ? `You will use ${title} in stylesheets when controlling the appearance, layout or responsive behaviour of frontend elements.`
      : `You will use ${title} in JavaScript when adding logic, interaction, data handling or browser behaviour.`);
  return <section className="codechef-theory-page">
    <div className="codechef-theory-toolbar">
      <div className="codechef-theory-toolbar-left">
        <button type="button" className="theory-toolbar-icon" onClick={onBackToCourse} aria-label="Back to frontend course" title="Back to frontend course"><ArrowLeft size={16}/></button>
        <button type="button" className="theory-toolbar-menu-btn" onClick={onOpenLessons} aria-label="Open module lessons"><Menu size={17}/></button>
        <span className="theory-toolbar-status"><CheckCircle2 size={16}/> Learn</span>
        <span className="theory-toolbar-divider" />
        <strong>THEORY · {pack.estimatedMinutes || 15} MIN</strong>
      </div>
      <div className="theory-toolbar-progress"><span>Lesson theory</span><div><i style={{width:'100%'}} /></div><span>Ready</span></div>
    </div>
    <div className="codechef-theory-subbar">
      <button type="button" className="theory-subtab active">Statement</button>
      <span className="theory-subtab muted">NextGen Help</span>
      <span className="theory-subbar-title">{pack.concept || title}</span>
    </div>

    <div className="theory-reading-wrap">
      <article className="theory-reading">
        <div className="theory-reading-kicker">{pack.concept || title}</div>
        <h1>{title}</h1>
        <p className="theory-lead">{pack.summary || `Master ${title} through meaning, usage, syntax, a practical example, and a final mental model.`}</p>
        <div className="theory-module-objective"><Target size={16}/><div><strong>Module objective</strong><span>{pack.moduleObjective}</span></div></div>
        <div className={`theory-lesson-context ${shouldShowVisual(track, moduleIndex, title) ? 'has-visual' : ''}`}><div className="theory-where-card"><span className="theory-card-kicker">WHERE IS IT USED?</span><p>{whereUsed}</p></div>{shouldShowVisual(track, moduleIndex, title) && <LessonVisual track={track} title={title} moduleTitle={moduleTitle} moduleIndex={moduleIndex} />}</div>

        <section className="theory-key-terms"><span className="theory-card-kicker">KEY TERMS</span><div className="theory-term-pills">{getKeyTerms(track, title, theory).map((item,i)=><span key={i}><b>{item.term}</b> — {item.meaning}</span>)}</div></section>

        <section className="theory-reading-section theory-numbered-section">
          <div className="theory-section-number">01</div>
          <div><h2>What is it?</h2><p>{theory.what}</p></div>
        </section>

        <section className="theory-reading-section theory-numbered-section">
          <div className="theory-section-number">02</div>
          <div><h2>When and why is it used?</h2><p>{theory.use}</p></div>
        </section>

        <section className="theory-syntax-section">
          <div className="theory-section-heading"><div className="theory-section-number">03</div><div><span className="theory-card-kicker">CORE SYNTAX</span><h2>How do you write it?</h2><p>Learn the syntax pattern first. Then understand what each important part controls.</p></div></div>
          <pre className="theory-syntax-block"><code>{theory.syntax}</code></pre>
        </section>

        {syntaxBreakdown(track, theory.syntax, theory.example).length > 0 && <section className="theory-syntax-breakdown">
          <div className="theory-section-heading"><div className="theory-section-number">+</div><div><span className="theory-card-kicker">SYNTAX BREAKDOWN</span><h2>What does each important part mean?</h2><p>No unexplained tag, attribute, property or keyword is left behind. Learn the role of each important piece before coding.</p></div></div>
          <div className="theory-glossary-grid">{syntaxBreakdown(track, theory.syntax, theory.example).map((item,i)=><div className="theory-glossary-item" key={`${item.token}-${i}`}><code>{item.token}</code><span>{item.text}</span></div>)}</div>
        </section>}

        <section className="theory-example-section theory-practical-example">
          <div className="theory-section-heading"><div className="theory-section-number">04</div><div><span className="theory-card-kicker">PRACTICAL EXAMPLE</span><h2>See it in a real frontend task</h2><p>{pack.scenario || 'Study the example, predict the result, then change one part in the Coding Lab.'}</p></div></div>
          <pre className="theory-code-block"><code>{theory.example}</code></pre>
        </section>

        <div className="theory-two-column">
          <section className="theory-reading-card">
            <span className="theory-card-kicker">NEXTGEN CHECKLIST</span>
            <h3>Before you move on</h3>
            {(pack.checklist || pack.points || []).map((item,i)=><div className="theory-check-row" key={i}><CheckCircle2 size={16}/><span>{item}</span></div>)}
          </section>
          <section className="theory-reading-card warning">
            <span className="theory-card-kicker">COMMON MISTAKES</span>
            <h3>Watch out for these</h3>
            {(pack.mistakes || []).map((item,i)=><div className="theory-mistake-row" key={i}><span>!</span><span>{item}</span></div>)}
          </section>
        </div>

        <section className="theory-conclusion-section">
          <div className="theory-section-number">05</div>
          <div><span className="theory-card-kicker">CONCLUSION</span><h2>What should stay in your mind?</h2><p>{theory.conclusion}</p></div>
        </section>

        <aside className="theory-nextgen-note-large"><div><Sparkles size={17}/><strong>NextGen Note</strong></div><p>{pack.nextGenNote || `Don't memorize ${title}. Understand the problem it solves, write the basic syntax, and verify it with a small example.`}</p></aside>
        <div className="theory-interview"><Lightbulb size={16}/><div><strong>Think like a developer</strong><p>{pack.interview || `Explain why ${title} is the right tool for the problem, not just how to type it.`}</p></div></div>
      </article>
    </div>

    <div className="codechef-theory-bottom"><span><BookOpen size={15}/> Understand the concept, syntax and example first. Then test yourself with 5 MCQs.</span><Button variant="primary" icon={ArrowRight} onClick={onContinue}>Continue to MCQ</Button></div>
  </section>;
}

function shouldShowVisual(track, moduleIndex, title) {
  const lower = String(title || '').toLowerCase();
  const keywordHit = /web|browser|http|server|dom|semantic|form|media|audio|video|image|link|table|box|flex|grid|responsive|animation|transition|selector|specificity|function|array|object|event|async|fetch|api|storage|error/.test(lower);
  if (track === 'html') return moduleIndex % 2 === 0 || keywordHit;
  if (track === 'css') return moduleIndex % 2 === 0 || keywordHit;
  return moduleIndex % 2 === 0 || keywordHit;
}

function LessonVisual({ track, title, moduleTitle, moduleIndex }) {
  const lower = `${moduleTitle || ''} ${title || ''}`.toLowerCase();
  let kind = track === 'html' ? 'document' : track === 'css' ? 'layout' : 'logic';
  if (/web|browser|http|server/.test(lower)) kind = 'browser';
  else if (/audio|video|media/.test(lower)) kind = 'media';
  else if (/form|input|button|validation/.test(lower)) kind = 'form';
  else if (/image|responsive media|picture/.test(lower)) kind = 'image';
  else if (/semantic|layout|container|content grouping/.test(lower)) kind = 'semantic';
  else if (/unordered|ordered|description|nested|lists?/.test(lower)) kind = 'list';
  else if (/table/.test(lower)) kind = 'table';
  else if (/box model/.test(lower)) kind = 'box';
  else if (/flexbox|flex/.test(lower)) kind = 'flex';
  else if (/grid/.test(lower)) kind = 'grid';
  else if (/responsive/.test(lower)) kind = 'responsive';
  else if (/transition|animation/.test(lower)) kind = 'animation';
  else if (/selector|specificity|cascade/.test(lower)) kind = 'selector';
  else if (/function/.test(lower)) kind = 'function';
  else if (/array/.test(lower)) kind = 'array';
  else if (/object/.test(lower)) kind = 'object';
  else if (/dom|event/.test(lower)) kind = 'dom';
  else if (/async|fetch|api/.test(lower)) kind = 'async';
  else if (/error|storage/.test(lower)) kind = 'storage';
  else if (track === 'javascript') kind = moduleIndex % 4 === 0 ? 'function' : moduleIndex % 4 === 1 ? 'array' : moduleIndex % 4 === 2 ? 'dom' : 'async';
  else if (track === 'css') kind = moduleIndex % 4 === 0 ? 'selector' : moduleIndex % 4 === 1 ? 'box' : moduleIndex % 4 === 2 ? 'flex' : 'responsive';

  const titleMap = {
    browser: 'Browser + Web Request', document: 'HTML Document Structure', list: 'List → Items → Browser Output', media: 'HTML Media Player', form: 'Form Interaction', image: 'Responsive Image', semantic: 'Semantic Page Layout', table: 'Table Structure',
    box: 'CSS Box Model', flex: 'Flexbox Layout', grid: 'CSS Grid', responsive: 'Responsive Layout', animation: 'CSS Motion', selector: 'Selector → Style Rule',
    function: 'JavaScript Function Flow', array: 'Array Data Flow', object: 'Object Data', dom: 'DOM + Event Flow', async: 'Async Request Flow', storage: 'Data + Error Flow'
  };

  return <aside className={`theory-lesson-visual visual-${kind}`} aria-label={`Visual explanation for ${title}`}>
    <div className="theory-visual-head"><span>VISUAL EXPLANATION</span><strong>{titleMap[kind] || title}</strong></div>
    <div className="theory-visual-art">
      {kind === 'browser' && <><div className="browser-frame"><div className="browser-top"><span className="browser-dot"/><span className="browser-dot"/><span className="browser-dot"/><div className="browser-address">https://nextgen.academy</div></div><div className="browser-page"><div className="browser-page-nav"/><div className="browser-hero"/><div className="browser-lines"><i/><i/><i/></div><div className="browser-card-row"><b/><b/><b/></div></div></div><div className="visual-caption">Browser → request → server → HTML/CSS/JS → rendered page</div></>}
      {kind === 'document' && <><div className="html-document-art"><div className="html-window-bar"><span/> <span/> <span/></div><div className="html-code-lines"><b>&lt;html&gt;</b><span>↳ &lt;head&gt; ... &lt;/head&gt;</span><span>↳ &lt;body&gt;</span><strong>　↳ &lt;h1&gt;Hello Student&lt;/h1&gt;</strong><strong>　↳ &lt;p&gt;Learn → Practice → Build&lt;/p&gt;</strong><span>↳ &lt;/body&gt;</span><b>&lt;/html&gt;</b></div></div><div className="visual-caption">Document structure: root → head → body → content elements</div></>}
      {kind === 'list' && <><div className="list-lesson-art"><div className="list-code-mini"><span>&lt;ul&gt;</span><b>  &lt;li&gt;KTM&lt;/li&gt;</b><b>  &lt;li&gt;BMW&lt;/li&gt;</b><b>  &lt;li&gt;Ducati&lt;/li&gt;</b><span>&lt;/ul&gt;</span></div><div className="list-output-mini"><strong>Popular Bikes</strong><div>• KTM</div><div>• BMW</div><div>• Ducati</div></div></div><div className="visual-caption"><code>&lt;ul&gt;</code> = unordered list · <code>&lt;li&gt;</code> = list item · each item becomes a bullet</div></>}
      {kind === 'media' && <><div className="media-player"><div className="media-screen"><span>▶</span><small>MEDIA</small></div><div className="media-controls"><i/><span>0:00</span><div/><span>0:12</span><b>🔊</b></div></div><div className="visual-caption"><code>&lt;audio&gt;</code> / <code>&lt;video&gt;</code> → <code>&lt;source&gt;</code> → <code>src</code></div></>}
      {kind === 'form' && <><div className="mini-form"><div className="mini-label">Name</div><div className="mini-input">Student name</div><div className="mini-label">Email</div><div className="mini-input">student@example.com</div><div className="mini-button">Submit</div></div><div className="visual-caption">User input → form control → submit → browser validation</div></>}
      {kind === 'image' && <><div className="mini-image-frame"><div className="mountain-sky"/><div className="mountain"/><div className="mountain small"/></div><div className="visual-caption">Image source + alt text + responsive sizing</div></>}
      {kind === 'semantic' && <><div className="semantic-layout"><b>HEADER</b><nav>NAV</nav><main>MAIN <span>ARTICLE</span><span>ASIDE</span></main><footer>FOOTER</footer></div><div className="visual-caption">Meaningful regions help browsers, users and assistive technology</div></>}
      {kind === 'table' && <><div className="mini-table"><b>NAME</b><b>MARKS</b><b>GRADE</b><span>Ali</span><span>92</span><span>A</span><span>Sara</span><span>84</span><span>B</span></div><div className="visual-caption">Rows + columns → structured tabular data</div></>}
      {kind === 'box' && <><div className="box-model"><div><span>CONTENT</span><div><span>PADDING</span><div><span>BORDER</span><div><span>MARGIN</span></div></div></div></div></div><div className="visual-caption">Content → padding → border → margin</div></>}
      {kind === 'flex' && <><div className="flex-art"><i/><i/><i/><i/></div><div className="axis-label">MAIN AXIS ↔ &nbsp; CROSS AXIS ↕</div><div className="visual-caption">One-dimensional layout for arranging items</div></>}
      {kind === 'grid' && <><div className="grid-art">{Array.from({length:9},(_,i)=><i key={i}/>)}</div><div className="visual-caption">Rows + columns create a two-dimensional layout</div></>}
      {kind === 'responsive' && <><div className="devices"><div className="device desktop"><i/><i/><i/><i/></div><div className="device tablet"><i/><i/><i/></div><div className="device phone"><i/><i/></div></div><div className="visual-caption">One layout → adapts to different screen sizes</div></>}
      {kind === 'animation' && <><div className="motion-track"><i/><span>→</span><b/></div><div className="visual-caption">Property change → transition/animation → new state</div></>}
      {kind === 'selector' && <><div className="selector-flow"><span>.card</span><b>→</b><span>color: blue;</span><b>→</b><i>Styled card</i></div><div className="visual-caption">Selector chooses elements; declarations control appearance</div></>}
      {kind === 'function' && <><div className="js-flow"><span>Input</span><b>→</b><strong>function()</strong><b>→</b><span>return</span><b>→</b><i>Output</i></div><div className="visual-caption">Values enter a reusable block of logic and produce a result</div></>}
      {kind === 'array' && <><div className="array-art"><i>0</i><i>1</i><i>2</i><i>3</i></div><div className="array-values"><span>HTML</span><span>CSS</span><span>JS</span><span>React</span></div><div className="visual-caption">One variable can hold an ordered collection of values</div></>}
      {kind === 'object' && <><div className="object-art"><b>student</b><span>name: Munna</span><span>course: Frontend</span><span>level: Beginner</span></div><div className="visual-caption">Key → value pairs describe one thing</div></>}
      {kind === 'dom' && <><div className="dom-art"><b>document</b><span>└─ body</span><span>　 ├─ button</span><span>　 └─ heading</span><em>click → handler → update</em></div><div className="visual-caption">JavaScript can find page elements, listen and update them</div></>}
      {kind === 'async' && <><div className="async-art"><span>APP</span><b>→</b><i>REQUEST</i><b>→</b><strong>API</strong><b>→</b><i>DATA</i><b>→</b><span>UI</span></div><div className="visual-caption">Start work → wait → receive data → continue</div></>}
      {kind === 'storage' && <><div className="storage-art"><span>Try</span><b>→</b><i>error?</i><b>→</b><strong>handle</strong><b>→</b><i>recover</i></div><div className="visual-caption">Detect problems and keep useful state safely</div></>}
    </div>
  </aside>;
}

function QuizStage({ quiz, onContinue, storageKey, onOpenLessons, onBackToCourse }) {
  const readSaved = () => {
    try {
      const raw = localStorage.getItem(storageKey);
      const saved = raw ? JSON.parse(raw) : null;
      if (!saved || !Array.isArray(saved.completed)) return null;
      return {
        completed: Array.from({ length: quiz.length }, (_, i) => Boolean(saved.completed[i])),
        attempts: Array.from({ length: quiz.length }, (_, i) => Number(saved.attempts?.[i] || 0)),
        answers: Array.from({ length: quiz.length }, (_, i) => Number.isInteger(saved.answers?.[i]) ? saved.answers[i] : null)
      };
    } catch { return null; }
  };
  const saved = readSaved();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(saved?.answers?.[0] ?? null);
  const [status, setStatus] = useState(saved?.completed?.[0] ? 'correct' : 'idle');
  const [completed, setCompleted] = useState(saved?.completed || Array(quiz.length).fill(false));
  const [attempts, setAttempts] = useState(saved?.attempts || Array(quiz.length).fill(0));
  const [answers, setAnswers] = useState(saved?.answers || Array(quiz.length).fill(null));
  const [showResult, setShowResult] = useState(false);
  const [successHeadline, setSuccessHeadline] = useState(SUCCESS_MESSAGES[0]);

  if (!quiz.length) return <section className="card-theme" style={{ padding: '1.5rem' }}><h2>Knowledge Check</h2><p>No quiz data is available for this lesson yet.</p><Button variant="primary" onClick={onContinue}>Continue to Coding</Button></section>;

  const q = quiz[current];
  const completedCount = completed.filter(Boolean).length;

  function persist(nextCompleted, nextAttempts, nextAnswers) {
    try { localStorage.setItem(storageKey, JSON.stringify({ completed: nextCompleted, attempts: nextAttempts, answers: nextAnswers, savedAt: Date.now() })); } catch { /* keep UI usable */ }
  }

  function choose(option) {
    if (status === 'correct') return;
    const nextAnswers = [...answers];
    nextAnswers[current] = option;
    setAnswers(nextAnswers);
    setSelected(option);
    setStatus('idle');
  }

  function submit() {
    if (selected === null || status === 'correct') return;
    const nextAttempts = [...attempts];
    nextAttempts[current] += 1;
    setAttempts(nextAttempts);
    const nextAnswers = [...answers];
    nextAnswers[current] = selected;
    setAnswers(nextAnswers);
    if (selected === q.answer) {
      const nextCompleted = [...completed];
      nextCompleted[current] = true;
      setCompleted(nextCompleted);
      setStatus('correct');
      setSuccessHeadline(prev => nextSuccessMessage(prev));
      persist(nextCompleted, nextAttempts, nextAnswers);
    } else {
      setStatus('wrong');
      persist(completed, nextAttempts, nextAnswers);
    }
  }

  function openQuestion(index) {
    setCurrent(index);
    const answer = answers[index];
    setSelected(answer ?? null);
    setStatus(completed[index] ? 'correct' : 'idle');
    setShowResult(false);
  }

  function goNext() {
    if (current < quiz.length - 1) {
      openQuestion(current + 1);
    } else {
      setShowResult(true);
    }
  }

  function goPrevious() {
    if (current === 0) return;
    openQuestion(current - 1);
  }

  const feedback = status === 'correct'
    ? { type: 'success', icon: <CheckCircle2 size={18} />, title: `${successHeadline}`, text: q.explanation || 'Correct answer. Great work—keep going!' }
    : status === 'wrong'
      ? { type: 'error', icon: <XCircle size={18} />, title: 'Not quite — try again.', text: 'That answer is not correct. Read the theory clue again, choose another option, and submit once more.' }
      : null;

  return <section className="codechef-mcq-page">
    <div className="codechef-mcq-toolbar">
      <div className="codechef-toolbar-left">
        <button type="button" className="mcq-toolbar-icon" onClick={onBackToCourse} aria-label="Back to frontend course" title="Back to frontend course"><ArrowLeft size={16}/></button>
        <button type="button" className="mcq-toolbar-menu-btn" onClick={onOpenLessons} aria-label="Open module lessons"><Menu size={17}/></button>
        <span className="mcq-toolbar-status"><CheckCircle2 size={16}/> {completedCount}/{quiz.length}</span>
        <span className="mcq-toolbar-divider" />
        <strong>MCQ · {quiz.length} Questions</strong>
      </div>
      <div className="codechef-toolbar-progress">
        <button type="button" className="mcq-nav-label" onClick={goPrevious} disabled={current === 0}>Prev</button>
        <div className="mcq-top-track"><i style={{ width: `${Math.round((completedCount / quiz.length) * 100)}%` }} /></div>
        <button type="button" className="mcq-nav-label" onClick={goNext}>Next <ArrowRight size={15}/></button>
      </div>
    </div>

    <div className="codechef-mcq-subbar">
      <button type="button" className="mcq-subtab active">Statement</button>
      <span className="mcq-subtab muted">NextGen Help</span>
      <span className="mcq-subbar-title">Learn → Think → Submit → Understand</span>
    </div>

    {!showResult ? <div className="codechef-mcq-body">
      <aside className="mcq-question-panel">
        <div className="mcq-question-heading"><span>MCQ</span><small>Question {current + 1} of {quiz.length}</small></div>
        <h1>{q.q}</h1>
        <p className="mcq-encouragement">You just learned this concept. Think about the real frontend situation, choose confidently, then submit to see instant feedback.</p>
        <div className="mcq-topic-pill">{q.topic || 'Lesson concept'}</div>
        <div className="mcq-question-footer"><span>Attempts: {attempts[current]}</span><span>{completed[current] ? '✓ Correct · Saved' : 'Not completed yet'}</span></div>
      </aside>

      <section className="mcq-options-panel">
        <div className="mcq-options-inner">
          <h2>Choose the correct option:</h2>
          <div className="mcq-option-stack">
            {q.options.map((option, oi) => {
              const chosen = selected === oi;
              const correct = status === 'correct' && oi === q.answer;
              const wrong = status === 'wrong' && chosen;
              return <button key={`${current}-${oi}`} type="button" className={`codechef-option ${chosen ? 'selected' : ''} ${correct ? 'correct' : ''} ${wrong ? 'wrong' : ''}`} onClick={() => choose(oi)}>
                <span className="codechef-radio">{correct ? <CheckCircle2 size={17}/> : wrong ? <XCircle size={17}/> : <span />}</span>
                <span className="codechef-option-text">{option}</span>
              </button>;
            })}
          </div>
          {feedback && <div className={`mcq-feedback ${feedback.type}`}>{feedback.icon}<div><strong>{feedback.title}</strong><span>{feedback.text}</span></div></div>}
        </div>

        <div className="mcq-action-bar">
          <div className="mcq-question-rail" aria-label="Question progress">
            {quiz.map((_, i) => <button key={i} type="button" className={`${i === current ? 'current' : ''} ${completed[i] ? 'done' : ''}`} onClick={() => openQuestion(i)} aria-label={`Question ${i + 1}${completed[i] ? ', completed' : ''}`}>
              {completed[i] ? <CheckCircle2 size={15}/> : i + 1}
            </button>)}
          </div>
          <div className="mcq-action-buttons">
            <Button variant="outline-dark" size="sm" onClick={submit} disabled={selected === null || status === 'correct'}>{status === 'wrong' ? 'Try Again · Submit' : 'Submit'}</Button>
            <Button variant="primary" size="sm" onClick={goNext}>{current === quiz.length - 1 ? 'Finish MCQ' : 'Next'} <ArrowRight size={15}/></Button>
          </div>
        </div>
      </section>
    </div> : <div className="codechef-mcq-result">
      <div className="mcq-result-icon"><Trophy size={34}/></div>
      <div className="mcq-result-kicker">MCQ COMPLETE</div>
      <h1>{completedCount}/{quiz.length} completed</h1>
      <p>{completedCount === quiz.length ? 'MashaAllah! Every question is correct and permanently saved on this device. Keep the concept with you in the coding challenge.' : 'Good progress. Review any unfinished question and continue learning.'}</p>
      <div className="mcq-result-grid">{quiz.map((item, i) => <button type="button" key={i} className={`mcq-result-item ${completed[i] ? 'done' : ''}`} onClick={() => openQuestion(i)}><span>{completed[i] ? <CheckCircle2 size={17}/> : i + 1}</span><strong>Question {i + 1}</strong><small>{completed[i] ? 'Correct · Saved' : 'Review'}</small></button>)}</div>
      <Button variant="primary" icon={ArrowRight} onClick={onContinue}>Continue to Coding Lab</Button>
    </div>}
  </section>;
}

function buildCodingSpec(track, title, pack) {
  const specs = Array.isArray(pack.codingChallenges) && pack.codingChallenges.length ? pack.codingChallenges : [];
  if (specs.length) return specs;
  const challenge = pack.challenge || `Complete the ${title} coding task.`;
  const lower = `${title} ${challenge}`.toLowerCase();
  if (track === 'html') {
    const checks = [];
    const add = (id, label, test) => checks.push({ id, label, test });
    if (/heading|h1|h2/.test(lower)) add('heading', 'Required heading structure', doc => !!doc.querySelector('h1,h2,h3'));
    if (/paragraph|text/.test(lower)) add('paragraph', 'At least one paragraph', doc => !!doc.querySelector('p'));
    if (/link|anchor|navigation/.test(lower)) add('link', 'A working link/anchor', doc => !!doc.querySelector('a[href]'));
    if (/image|img|figure/.test(lower)) add('image', 'Accessible image', doc => { const img=doc.querySelector('img'); return !!img && img.hasAttribute('alt'); });
    if (/form|input|label/.test(lower)) add('form', 'Form control with label', doc => !!doc.querySelector('form') && !!doc.querySelector('input,textarea,select') && !!doc.querySelector('label'));
    if (/table/.test(lower)) add('table', 'Table with header', doc => !!doc.querySelector('table') && !!doc.querySelector('th'));
    if (/semantic|header|main|section|article|footer|nav/.test(lower)) add('semantic', 'Semantic page structure', doc => !!doc.querySelector('main') || !!doc.querySelector('section,article,header,footer,nav'));
    if (/list|roadmap/.test(lower)) add('list', 'Semantic list', doc => !!doc.querySelector('ul,ol,dl'));
    if (/audio/.test(lower)) add('audio', 'Audio element with controls', doc => !!doc.querySelector('audio[controls]'));
    if (/video/.test(lower)) add('video', 'Video element with controls', doc => !!doc.querySelector('video[controls]'));
    if (/iframe/.test(lower)) add('iframe', 'Accessible iframe', doc => { const frame=doc.querySelector('iframe'); return !!frame && !!frame.getAttribute('title'); });
    if (/metadata|meta description|viewport/.test(lower)) add('metadata', 'Essential metadata', doc => !!doc.querySelector('title') && !!doc.querySelector('meta[name=viewport], meta[name=description]'));
    if (/details|summary/.test(lower)) add('details', 'Native details/summary UI', doc => !!doc.querySelector('details > summary'));
    if (/dialog/.test(lower)) add('dialog', 'Dialog element', doc => !!doc.querySelector('dialog'));
    if (/progress/.test(lower)) add('progress', 'Progress element', doc => !!doc.querySelector('progress'));
    if (/meter/.test(lower)) add('meter', 'Meter element', doc => !!doc.querySelector('meter'));
    if (/time|abbr|data/.test(lower)) add('semantic-data', 'Machine-readable semantic data', doc => !!doc.querySelector('time,abbr,data'));
    if (/label|accessibility|keyboard|aria/.test(lower)) add('label', 'Accessible control labeling', doc => !!doc.querySelector('label') || !!doc.querySelector('[aria-label]'));
    if (!checks.length) add('content', 'Non-empty HTML content', doc => !!doc.body?.textContent?.trim() || !!doc.querySelector('body > *'));
    const challengeTests = checks.slice(0,5);
    return [{ id:'guided', mode:'guided', kind:'html', title:`Guided Build: ${title}`, statement:pack.guidedStatement || `Study the complete working example for ${title}. Run it, change one part, and watch the Live Preview update.`, input:'Complete solution is already provided', expected:'Explore the rendered result and identify how the lesson concept is used', constraints:['Run the example before changing it','Change one small part and observe the result','Use the lesson concept deliberately'], tests:[{id:'guided',label:'Complete example renders',test:doc=>!!doc.body}], hint:'This first task is a confidence-building guided build. You are not starting from a blank page.' }, { id:'challenge', mode:'challenge', kind:'html', title:`Challenge: ${title}`, statement:challenge, input:'Your HTML source code', expected:`${challengeTests.length} requirement(s) satisfied in the rendered document`, constraints:['Use valid HTML elements for the task','Keep the solution focused on the current lesson','Do not remove the required semantic/content structure'], tests:challengeTests, hint:pack.challengeHint || 'Keep the provided page shell. Complete only the part marked TODO, then check the Live Preview.' }];
  }
  if (track === 'css') {
    const properties = ['display','position','color','background','margin','padding','width','height','font-size','border','gap','grid-template-columns','justify-content','align-items','flex-direction','transition','transform','animation'];
    const wanted = properties.filter(prop => lower.includes(prop) || lower.includes(prop.replace('-', ' ')));
    const tests = (wanted.length ? wanted : ['display']).slice(0, 5).map(prop => ({ id: prop, label: `Uses CSS property: ${prop}`, test: (_doc, css) => new RegExp(`(?:^|[;{\\s])${prop.replace('-', '\\-')}\\s*:`, 'i').test(css) }));
    return [{ id:'guided', mode:'guided', kind:'css', title:`Guided Build: ${title}`, statement:pack.guidedStatement || `Study the finished CSS example for ${title}, then tweak one value and observe the preview.`, input:'Complete stylesheet is already provided', expected:'Observe the visual effect in Live Preview', constraints:['Run the example first','Change one value at a time','Keep styles scoped to the component'], tests:[{id:'guided',label:'Example stylesheet is loaded',test:(_doc,css)=>css.trim().length>20}], hint:'The first task is a guided visual build so the student can gain confidence before solving independently.' }, { id:'challenge', mode:'challenge', kind:'css', title:`Challenge: ${title}`, statement:challenge, input:'Your CSS stylesheet', expected:`${tests.length} CSS requirement(s) detected`, constraints:['Use valid CSS declarations','Use the current lesson property/pattern','Keep the solution readable'], tests, hint:pack.challengeHint || 'Use the provided selector scaffold. Complete the TODO declarations and check the Live Preview.' }];
  }
  let expected='A successful execution with no uncaught errors.';
  if (/square|power|multiply/.test(lower)) expected='25'; else if (/sum|add|total/.test(lower)) expected='5'; else if (/even|odd/.test(lower)) expected='even'; else if (/reverse/.test(lower)) expected='olleh'; else if (/factorial/.test(lower)) expected='120'; else if (/length|count/.test(lower)) expected='5';
  const tests=[{input:'lesson sample',expected}];
  return [{ id:'guided', mode:'guided', kind:'javascript', title:`Guided Build: ${title}`, statement:pack.guidedStatement || `Run the complete example for ${title}, inspect the output, and change one value to understand the behaviour.`, input:'Complete JavaScript example is already provided', expected:'Program runs without an uncaught error', constraints:['Run before editing','Inspect the console output','Change one small part at a time'], tests:[{...tests[0],expected:''}], hint:'Use this first task to understand the flow. The second task is where you write the solution.' }, { id:'challenge', mode:'challenge', kind:'javascript', title:`Challenge: ${title}`, statement:challenge, input:'Lesson sample input', expected:`Expected output contains: ${expected || 'the correct lesson result'}`, constraints:['Use JavaScript covered in this lesson','Produce the required result','Keep the solution readable'], tests, hint:pack.challengeHint || 'Use the provided setup and replace only the TODO section. Print the required result with console.log(...).' }];
}


function escapeCodeHtml(value) {
  return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function highlightCode(value, language) {
  const source = String(value || '');
  const esc = escapeCodeHtml(source);
  if (language === 'html') {
    return esc
      .replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="tok-comment">$1</span>')
      .replace(/(&lt;\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?>)/g, (_, a, tag, attrs, z) => {
        const attrHtml = attrs.replace(/([a-zA-Z_:][\w:.-]*)(=)(&quot;.*?&quot;|&#39;.*?&#39;)/g, '<span class="tok-attr">$1</span>$2<span class="tok-string">$3</span>');
        return `<span class="tok-punc">${a}</span><span class="tok-tag">${tag}</span>${attrHtml}<span class="tok-punc">${z}</span>`;
      });
  }
  if (language === 'css') {
    return esc
      .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="tok-comment">$1</span>')
      .replace(/([.#]?[a-zA-Z][\w-]*)(\s*\{)/g, '<span class="tok-selector">$1</span>$2')
      .replace(/([a-zA-Z-]+)(\s*:)/g, '<span class="tok-property">$1</span>$2')
      .replace(/(&quot;.*?&quot;|&#39;.*?&#39;)/g, '<span class="tok-string">$1</span>')
      .replace(/\b(\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?)\b/g, '<span class="tok-number">$1</span>');
  }
  return esc
    .replace(/(\/\/.*|\/\*[\s\S]*?\*\/)/g, '<span class="tok-comment">$1</span>')
    .replace(/(&quot;.*?&quot;|&#39;.*?&#39;|`.*?`)/g, '<span class="tok-string">$1</span>')
    .replace(/\b(const|let|var|function|return|if|else|for|while|new|async|await|try|catch|throw|class|import|export|from|true|false|null|undefined)\b/g, '<span class="tok-keyword">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-number">$1</span>')
    .replace(/\b([A-Za-z_$][\w$]*)(?=\()/g, '<span class="tok-function">$1</span>');
}

function codingInstructions(track, title, pack, activeSpec) {
  const problem = activeSpec.statement || `Complete the ${title} task.`;
  const sampleInput = activeSpec.input || 'Provided starter';
  const sampleOutput = activeSpec.expected || 'Expected result in the preview/console';
  const t = String(title || '').toLowerCase();
  if (activeSpec.mode === 'guided') {
    if (track === 'html') {
      if (/table/.test(t)) return ['Read the task and identify the table data you need to show.', 'Keep the page shell. Inside <table>, add the structure in order: <caption> → header <tr> → <th> cells → data <tr> rows → <td> cells.', 'Run the complete example first and look at the rendered rows and columns.', 'Change one value, such as a course name or percentage, then run again and explain which <td> changed.'];
      if (/list/.test(t)) return ['Decide whether the items have an order. Use <ol> when sequence matters and <ul> when it does not.', 'Open the provided <main> or content area and add the list element: <ol> or <ul>.', 'Create one <li> for each requested item. Do not put plain text directly inside the list.', 'Run the page, count the visible items, then change one item and run again.'];
      if (/audio/.test(t)) return ['Start with the <audio> element because it creates the audio player container.', 'Add the controls attribute so the browser shows play, pause and volume controls.', 'Inside <audio>, add <source src="..." type="..."> so the browser knows where the audio file is and what format it uses.', 'Keep the fallback text after <source>, then Run & Check and inspect the Live Preview.'];
      if (/video/.test(t)) return ['Open the provided media area and create a <video> element.', 'Add controls so the learner can play, pause and change volume.', 'Add <source> with src and type. If the task asks for a poster, add poster to <video>.', 'Run the page and verify the video controls appear in the Live Preview.'];
      if (/form|input|label|validation/.test(t)) return ['Start with <form> because the controls belong to one form.', 'Create a <label> and connect it to the input with matching for and id values.', 'Create the correct <input> type, add name when the value must be submitted, and add required/min/max/length only when the task asks for validation.', 'Add the submit button, run the page, and test both a valid and invalid value.'];
      if (/image|figure|picture/.test(t)) return ['Choose the image structure requested by the lesson: <img>, or <figure>/<picture> when the task needs that relationship.', 'Add src to identify the image resource and alt to describe meaningful image content.', 'If using <figure>, add <figcaption> for the visible caption.', 'Run the page and inspect the image and its accessible text.'];
      if (/link|anchor|navigation/.test(t)) return ['Decide where each link should go before writing the tag.', 'Open the navigation area and create an <a> element for each destination.', 'Put the destination in href and write clear link text between the opening and closing <a> tags.', 'Run the page and click each link or inspect its destination in the preview.'];
      return [`Read the task carefully: ${problem}`, `Identify the main HTML tag or attribute that solves it, then place it inside the provided document structure.`, 'Run the complete example first and inspect what the browser renders.', 'Change one small value, run again, and explain why the browser output changed.'];
    }
    if (track === 'css') {
      if (/flex/.test(t)) return ['Find the container that should control the row/column layout.', 'Add display: flex to that container. Then choose flex-direction if the direction matters.', 'Use justify-content for the main axis, align-items for the cross axis, and gap for spacing.', 'Run the preview, change one property, and explain exactly which axis or spacing changed.'];
      if (/grid/.test(t)) return ['Find the element that should become the grid container.', 'Add display: grid, then define grid-template-columns for the tracks.', 'Add gap for space between rows/columns. Add a media query only when the lesson requires responsive changes.', 'Run the preview at wide and narrow widths and explain how the tracks change.'];
      if (/box/.test(t)) return ['Identify the element whose total size and spacing you need to control.', 'Add box-sizing when the lesson requires predictable sizing.', 'Separate padding (inside the border) from margin (outside the border), then add border if requested.', 'Run the preview and change one spacing value to see which part of the box moves or grows.'];
      if (/responsive|media query|mobile/.test(t)) return ['Start with the base/mobile rule before adding a breakpoint.', 'Write the simplest layout that works in the narrow viewport.', 'Add @media only where the content needs more columns/space, then change the layout property inside it.', 'Run the preview at two widths and describe what changes at the breakpoint.'];
      if (/motion|transition|transform|animation/.test(t)) return ['Identify the normal state and the state that should change.', 'Add the transition/animation declaration to control how the change happens.', 'Use transform for movement/scale when appropriate and keep the effect short and purposeful.', 'Run the preview, trigger the state, and verify the result without changing unrelated layout rules.'];
      return [`Read the task carefully: ${problem}`, 'Find the correct selector first. The selector decides which element receives the rule.', 'Add the lesson property and a meaningful value inside that rule. Do not change unrelated declarations.', 'Run the preview, change one value, and explain the visual difference.'];
    }
    if (/array/.test(t)) return ['Identify the array and what the task wants from its items.', 'Choose the operation that matches the goal: map changes every item, filter selects items, find locates one item, and length counts items.', 'Run the complete example and read the console output.', 'Change one item or condition and run again to verify your prediction.'];
    if (/function/.test(t)) return ['Find the function declaration and identify its input parameter.', 'Write the small piece of logic inside the function instead of changing unrelated code.', 'Return the value if the task asks for a reusable result, then call the function with the sample value.', 'Run the program and compare the console output with the expected result.'];
    if (/dom|creating elements|ui from data/.test(t)) return ['Identify the DOM element you need to select or create.', 'Use the correct DOM method, then set text/attributes/classes before appending or updating the element.', 'Run the code and inspect the Live Preview for the DOM change.', 'Change one data value and run again to confirm the UI is driven by the data.'];
    if (/event/.test(t)) return ['Identify the user action that should trigger the code.', 'Attach the event listener to the correct element and place the required logic inside the callback.', 'Run the page and perform the event in the Live Preview.', 'Change one output value and trigger the event again.'];
    if (/async|promise|fetch|api/.test(t)) return ['Identify the asynchronous operation and the value it should eventually produce.', 'Start the operation, then handle the resolved value in the correct order.', 'Add error handling when the lesson requires it.', 'Run the code and compare the final console output with the expected result.'];
    return [`Read the task carefully: ${problem}`, 'Identify the input/value first, then the JavaScript construct that transforms it.', 'Run the complete example before editing so you know what correct output looks like.', 'Change one small value, run again, and explain the output.'];
  }

  if (track === 'html') {
    if (/table/.test(t)) return ['Read the requested columns and rows and decide which cells are headers.', 'Inside <table>, add <caption> if requested, then create a header <tr> using <th> cells.', 'Create one <tr> for each data row and put normal values inside <td> cells.', 'Run & Check and inspect the table. Fix the structure before submitting.'];
    if (/list/.test(t)) return ['Decide whether the problem needs <ul> or <ol>.', 'Find the TODO area and open the chosen list tag.', 'Add one <li> for every requested item and keep all items inside the list.', 'Run & Check to inspect the rendered result. When it is correct, press Submit to see the individual test cases.'];
    if (/audio/.test(t)) return ['Open the TODO media area and write <audio controls>.', 'Inside it, add <source src="..." type="..."> with the requested resource and format.', 'Add fallback text after <source> for browsers that cannot play the media.', 'Run & Check first. If the preview is correct, press Submit and read each test case.'];
    if (/video/.test(t)) return ['Create <video> in the TODO area.', 'Add controls and any requested poster attribute.', 'Add <source> with src and type, followed by fallback text.', 'Run & Check, inspect the preview, then Submit for the test cases.'];
    if (/form|input|label|validation/.test(t)) return ['Start with the <form> element.', 'Add a <label> and connect it to the correct control using for/id.', 'Add the requested input type and native validation attributes.', 'Run & Check with a valid and invalid value, then Submit to see the tests.'];
    return [`Read the exact goal: ${problem}`, 'Find the TODO location and write the main tag/attribute required by the problem.', 'Add the required attributes and content, keeping the provided page shell.', 'Run & Check first. If the preview is correct, press Submit to see pass/fail test cases.'];
  }
  if (track === 'css') {
    if (/flex/.test(t)) return ['Find the layout container.', 'Add display: flex, then set the required direction/alignment properties.', 'Add gap or wrapping only when the problem asks for it.', 'Run & Check and inspect the preview. Submit only after the visual result matches the task.'];
    if (/grid/.test(t)) return ['Find the grid container.', 'Add display: grid and the requested grid-template-columns.', 'Add gap and responsive rules if required.', 'Run & Check at the relevant widths, then Submit to see each property test.'];
    if (/responsive|media query|mobile/.test(t)) return ['Write the base/mobile layout first.', 'Add the requested @media breakpoint.', 'Change only the properties that need to respond at that breakpoint.', 'Run & Check at two widths, then Submit.'];
    return [`Read the exact visual goal: ${problem}`, 'Find the TODO selector and identify which property controls the requested effect.', 'Write the property and value inside the correct CSS rule.', 'Run & Check and inspect the preview. Submit after the result matches the requirement.'];
  }
  if (/array/.test(t)) return ['Read the input collection and identify exactly what the output must contain.', 'Choose the array operation that matches the task.', 'Write the smallest expression/logic needed and print the result.', 'Run & Check first. Fix any syntax/runtime error, then Submit for test cases.'];
  if (/function/.test(t)) return ['Identify the function name, parameter, and required return value.', 'Write the logic inside the function and return the required result.', 'Call the function with the sample input.', 'Run & Check to see the output. Submit only after the sample result is correct.'];
  if (/async|promise|fetch|api/.test(t)) return ['Identify what value should arrive asynchronously.', 'Write the request/Promise logic and handle the resolved value.', 'Add error handling when requested.', 'Run & Check for syntax/runtime problems, then Submit for the test case.'];
  return [`Read the exact goal: ${problem}`, 'Identify the input, the required logic, and the expected output before writing code.', 'Replace only the TODO logic; keep the starter structure.', `Run & Check. Expected sample result: ${sampleOutput}.`, 'If it works, press Submit to see the individual test case result.'];
}

function testDetail(track, result, pack, activeSpec) {
  if (result.passed) return track === 'javascript' && result.detail ? `Received: ${result.detail}` : 'This requirement is satisfied.';
  if (result.detail) return result.detail;
  const expected = activeSpec.expected;
  const label = String(result.label || '').toLowerCase();
  let where = '';
  if (track === 'html') {
    if (label.includes('heading')) where = 'Check the TODO area for the required <h1>/<h2> hierarchy.';
    else if (label.includes('image')) where = 'Check the <img> inside the figure and make sure src and alt are present.';
    else if (label.includes('link')) where = 'Check the <a> element and its href attribute.';
    else if (label.includes('audio')) where = 'Check the <audio> element and make sure controls is present.';
    else if (label.includes('video')) where = 'Check the <video> element and its controls attribute.';
    else if (label.includes('semantic')) where = 'Check the TODO semantic region such as main, section, article, header, nav or footer.';
    else if (label.includes('metadata')) where = 'Check the <title> and required <meta> elements inside <head>.';
    else where = 'Check the TODO area first; the test is looking for the HTML element/attribute named by this requirement.';
  } else if (track === 'css') {
    const property = result.label?.match(/property:\s*(.+)$/i)?.[1];
    where = property ? `Check the selector containing ${property}: and make sure the declaration is inside the correct rule.` : 'Check the TODO selector and the CSS declaration required by this test.';
  } else {
    where = 'Check the TODO logic, then compare the value printed by console.log with the expected result.';
  }
  return `${where}${expected ? ` Expected: ${expected}.` : ''}`;
}

function buildRichCodingStatement(track, title, pack, spec, index) {
  const base = spec.statement || pack.codingProblem?.problem || `Complete the ${title} task.`;
  const requirements = Array.isArray(spec.constraints) ? spec.constraints.slice(0, 4) : [];
  const concept = pack.concept || title;
  if (spec.mode === 'guided') {
    return `Scenario: You are building a real NextGen Academy learning page and this build demonstrates “${title}”.\n\nGoal: Study the complete working example, understand why each important line is present, and then make one controlled change.\n\nWhat to do:\n1. Read the starter/reference code from top to bottom.\n2. Identify the part that demonstrates ${concept}.\n3. Run it and compare the rendered result with the expected result.\n4. Change one small, meaningful value related to ${title}.\n5. Run again and explain what changed before moving to Challenge 2.\n\nBuild brief: ${base}${requirements.length ? `\n\nKeep in mind:\n• ${requirements.join('\n• ')}` : ''}`;
  }
  return `Scenario: A NextGen Academy student needs a small feature that uses “${title}” correctly instead of copying a generic example.\n\nGoal: ${base}\n\nYour task:\n1. Read the required result and identify the exact element/property/JavaScript construct the lesson is testing.\n2. Start from the provided project shell and change the TODO area only where appropriate.\n3. Include the important syntax from this lesson and reuse earlier concepts when they help the feature work.\n4. Check the Live Preview or console and correct every syntax/runtime issue before submitting.\n5. Submit only after the sample result matches the requirement; then inspect each test case and its explanation.\n\nRequirements:\n• ${requirements.join('\n• ') || `Use ${concept} in a meaningful way.`}\n\nExpected result: ${spec.expected || pack.codingProblem?.sampleOutput || 'A correct, visible result that matches the task.'}`;
}

function htmlSyntaxDiagnostics(source) {
  const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
  const stack = [];
  const errors = [];
  const lineAt = index => String(source.slice(0, index).split('\n').length);
  const tokenRe = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/?([a-zA-Z][\w:-]*)\b[^>]*>/gi;
  let match;
  while ((match = tokenRe.exec(source))) {
    const token = match[0];
    if (/^<!--|^<!doctype/i.test(token)) continue;
    const name = String(match[1]).toLowerCase();
    const closing = /^<\//.test(token);
    const selfClosing = /\/\s*>$/.test(token) || voidTags.has(name);
    const line = lineAt(match.index);
    if (closing) {
      if (!stack.length) { errors.push({line,message:`Unexpected closing tag </${name}>. There is no matching opening tag.`}); continue; }
      const top = stack[stack.length - 1];
      if (top.name !== name) errors.push({line,message:`Closing tag </${name}> does not match the open <${top.name}> from line ${top.line}. Close <${top.name}> before closing </${name}>.`});
      const idx = stack.findIndex(item => item.name === name);
      if (idx >= 0) stack.splice(idx); else stack.pop();
    } else if (!selfClosing) {
      stack.push({name,line});
    }
  }
  for (let i=stack.length-1;i>=0;i--) errors.push({line:stack[i].line,message:`Missing closing tag </${stack[i].name}>. The browser may recover automatically, but the source is incomplete.`});
  return errors;
}

function CodingStage({ courseId, track, title, lessonKey, pack, initialBuild = 0, onContinue, onOpenLessons, onBackToCourse, onNextLesson, onPreviousLesson }) {
  const language = track === 'html' ? 'html' : track === 'css' ? 'css' : 'javascript';
  const specs = useMemo(() => buildCodingSpec(track, title, pack).map((spec, index) => ({ ...spec, richStatement: buildRichCodingStatement(track, title, pack, spec, index), solutionFull: fullReferenceSolution(track, title, spec.solution || pack.guidedCode || pack.code || '', pack) })), [track, title, pack]);
  const savedProgress = useMemo(() => readCodingProgress(courseId, track, lessonKey), [courseId, track, lessonKey]);
  const [challengeIndex, setChallengeIndex] = useState(initialBuild === 1 ? 1 : 0);
  const activeSpec = specs[challengeIndex] || specs[0];
  const initialCode = savedProgress.code?.[specs[0]?.id] ?? (specs[0]?.mode === 'challenge' ? (specs[0]?.starter || pack.challengeStarter || pack.code || '') : (specs[0]?.solution || pack.guidedCode || pack.code || ''));
  const [code, setCode] = useState(initialCode);
  const [codingCompleted, setCodingCompleted] = useState(savedProgress.completed || {});
  const [message, setMessage] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [results, setResults] = useState([]);
  const [runDiagnostics, setRunDiagnostics] = useState(null);
  const [running, setRunning] = useState(false);
  const [lastSuccess, setLastSuccess] = useState('');
  const [solutionOpen, setSolutionOpen] = useState(false);
  const resultsRef = useRef(null);
  const workerRef = useRef(null);
  const runTimerRef = useRef(null);
  const codeScrollRef = useRef(null);
  const [previewZoom, setPreviewZoom] = useState(1);
  const [previewKey, setPreviewKey] = useState(0);
  const [caret, setCaret] = useState({ x: 18, y: 16, visible: false });
  const caretTimerRef = useRef(null);

  const updateCaret = (eventOrElement) => {
    const area = eventOrElement?.currentTarget || eventOrElement || codeScrollRef.current;
    if (!area) return;
    const start = area.selectionStart ?? 0;
    const end = area.selectionEnd ?? start;
    if (document.activeElement !== area || start !== end) { setCaret(prev => ({ ...prev, visible: false })); return; }
    const before = String(area.value || '').slice(0, start);
    const lines = before.split('\n');
    const line = lines.length - 1;
    const column = lines[line].length;
    const style = window.getComputedStyle(area);
    const lineHeight = parseFloat(style.lineHeight) || 23.8;
    const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const canvas = updateCaret.canvas || (updateCaret.canvas = document.createElement('canvas'));
    const ctx = canvas.getContext('2d');
    ctx.font = font;
    const charWidth = ctx.measureText('M').width + (parseFloat(style.letterSpacing) || 0);
    const paddingLeft = parseFloat(style.paddingLeft) || 18;
    const paddingTop = parseFloat(style.paddingTop) || 16;
    setCaret({ x: paddingLeft + (column * charWidth) - area.scrollLeft, y: paddingTop + (line * lineHeight) - area.scrollTop, visible: true });
  };

  const blinkCaret = (area) => {
    updateCaret(area);
    clearTimeout(caretTimerRef.current);
    caretTimerRef.current = setTimeout(() => updateCaret(area), 520);
  };

  useEffect(() => () => clearTimeout(caretTimerRef.current), []);

  useEffect(() => {
    const progress = readCodingProgress(courseId, track, lessonKey);
    setChallengeIndex(initialBuild === 1 ? 1 : 0);
    setCodingCompleted(progress.completed || {});
    const selectedSpec = specs[initialBuild === 1 ? 1 : 0] || specs[0];
    setCode(progress.code?.[selectedSpec?.id] ?? (selectedSpec?.mode === 'challenge' ? (selectedSpec?.starter || pack.challengeStarter || pack.code || '') : (selectedSpec?.solution || pack.guidedCode || pack.code || '')));
    setMessage(null); setResults([]); setRunDiagnostics(null); setSuggestions([]); setLastSuccess(''); setSolutionOpen(false);
  }, [courseId, track, lessonKey, pack.guidedCode, pack.challengeStarter, pack.code, specs, initialBuild]);

  useEffect(() => {
    if (!activeSpec?.id) return;
    const progress = readCodingProgress(courseId, track, lessonKey);
    saveCodingProgress(courseId, track, lessonKey, { completed: progress.completed, code: { ...progress.code, [activeSpec.id]: code } });
  }, [code]);

  const persistCodingSuccess = (specId, currentCode) => {
    const progress = readCodingProgress(courseId, track, lessonKey);
    const next = { completed: { ...progress.completed, [specId]: true }, code: { ...progress.code, [specId]: currentCode } };
    setCodingCompleted(next.completed);
    saveCodingProgress(courseId, track, lessonKey, next);
  };

  const switchBuild = (index) => {
    const target = specs[index] || specs[0];
    const progress = readCodingProgress(courseId, track, lessonKey);
    const starter = target?.mode === 'challenge' ? (target?.starter || pack.challengeStarter || pack.code || '') : (target?.solution || pack.guidedCode || pack.code || '');
    setChallengeIndex(index);
    setCode(progress.code?.[target?.id] ?? starter);
    setSuggestions([]);
    setResults([]);
    setRunDiagnostics(null);
    setMessage(null);
    setSolutionOpen(false);
  };

  const showSuccess = (text) => {
    const headline = nextSuccessMessage(lastSuccess);
    setLastSuccess(headline);
    setMessage({ ok: true, text: `${headline} ${text}` });
  };

  useEffect(() => {
    if (!results.length) return;
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  }, [results.length]);

  const suggestionSets = {
    html: [['<h1></h1>','Heading 1'],['<h2></h2>','Heading 2'],['<p></p>','Paragraph'],['<section></section>','Section'],['<article></article>','Article'],['<header></header>','Header'],['<footer></footer>','Footer'],['<nav></nav>','Navigation'],['<main></main>','Main'],['<a href=""></a>','Link'],['<img src="" alt="">','Image'],['<button type="button"></button>','Button'],['<form></form>','Form'],['<input type="text">','Text input']],
    css: [['display: flex;','display flex'],['display: grid;','display grid'],['position: relative;','position relative'],['position: absolute;','position absolute'],['position: sticky;','position sticky'],['color: ;','color'],['background: ;','background'],['margin: ;','margin'],['padding: ;','padding'],['width: ;','width'],['font-size: ;','font size'],['border: ;','border'],['gap: ;','gap'],['justify-content: ;','justify content'],['align-items: ;','align items'],['transition: ;','transition'],['transform: ;','transform']],
    javascript: [['const ','const'],['let ','let'],['function ','function'],['return ','return'],['if () {\n  \n}','if statement'],['for (let i = 0; i < ; i++) {\n  \n}','for loop'],['console.log();','console.log'],["document.querySelector('');",'querySelector'],["addEventListener('click', () => {\n  \n});",'event listener'],['async function () {\n  \n}','async function'],["fetch('');",'fetch']]
  };

  const updateSuggestions = (value, cursor) => {
    const before = value.slice(0, cursor);
    const htmlMatch = before.match(/<([A-Za-z][A-Za-z0-9-]*)?$/);
    const cssMatch = before.match(/(?:^|[;{\s])([A-Za-z-]+)$/);
    const jsMatch = before.match(/[A-Za-z][A-Za-z0-9]*$/);
    let token = '', mode = language;
    if (language === 'html' && htmlMatch) token = (htmlMatch[1] || '').toLowerCase();
    else if (language === 'css' && cssMatch) token = cssMatch[1].toLowerCase();
    else if (language === 'javascript' && jsMatch) token = jsMatch[0].toLowerCase();
    else return setSuggestions([]);
    if (!token && language !== 'html') return setSuggestions([]);
    setSuggestions((suggestionSets[mode] || []).filter(([insert,label]) => { const key = language === 'html' ? insert.slice(1).split(/[ >]/)[0].toLowerCase() : insert.split(/[:(\s]/)[0].toLowerCase(); return key.startsWith(token) || label.toLowerCase().startsWith(token); }).slice(0, 7));
  };

  const accept = (item, textarea) => {
    const insert = item[0]; const pos = textarea.selectionStart; const before = code.slice(0, pos);
    const match = language === 'html' ? before.match(/<([A-Za-z][A-Za-z0-9-]*)?$/) : before.match(/[A-Za-z-][A-Za-z0-9-]*$/);
    const start = match ? pos - match[0].length : pos;
    const next = code.slice(0, start) + insert + code.slice(pos);
    setCode(next); setSuggestions([]);
    requestAnimationFrame(() => { textarea.focus(); textarea.setSelectionRange(start + insert.length, start + insert.length); });
  };

  const stopExecution = () => {
    if (runTimerRef.current) { clearTimeout(runTimerRef.current); runTimerRef.current = null; }
    if (workerRef.current) { workerRef.current.terminate(); workerRef.current = null; }
    setRunning(false);
    setMessage({ ok: false, text: 'Execution stopped. You can edit the code and run it again.' });
  };

  const runCheck = () => {
    setRunning(true); setRunDiagnostics(null); setMessage(null);
    runTimerRef.current = setTimeout(() => {
      if (activeSpec.kind === 'html') {
        const syntaxErrors = htmlSyntaxDiagnostics(code);
        const parser = new DOMParser();
        const doc = parser.parseFromString(code, 'text/html');
        if (syntaxErrors.length) {
          const first = syntaxErrors[0];
          setRunDiagnostics({ok:false,type:'HTML Syntax Error',message:`Line ${first.line}: ${first.message}`,output:`Found ${syntaxErrors.length} HTML structure error${syntaxErrors.length === 1 ? '' : 's'}. Fix the first error, then run again.`,line:first.line});
          setRunning(false); return;
        }
        const basicOk = !!doc.body;
        const checks = activeSpec.tests?.length ? activeSpec.tests.map(t => Boolean(t.test(doc, code))) : [basicOk];
        const correct = basicOk && checks.every(Boolean);
        setRunDiagnostics({ok:correct,type:'HTML Run & Check',message:correct ? 'No HTML syntax/structure error was found, and the sample task requirements are satisfied.' : 'No HTML syntax error was found, but the task requirements are not all satisfied yet.',output:correct ? (activeSpec.expected || 'Correct sample output is visible in the Live Preview.') : 'The HTML is valid enough to run. Compare the missing requirement with the Live Preview, fix it, and run again.'});
        setRunning(false); return;
      }
      if (activeSpec.kind === 'css') {
        try {
          const sheet = new CSSStyleSheet();
          sheet.replaceSync(code);
          const usable = code.trim().length > 0;
          const checks = activeSpec.tests?.length ? activeSpec.tests.map(t => Boolean(t.test(null, code))) : [usable];
          const correct = usable && checks.every(Boolean);
          setRunDiagnostics({ok:correct,type:'CSS Run & Check',message:correct ? 'The stylesheet parsed and the required CSS declarations are present.' : 'The stylesheet parsed, but the current task requirements are not all satisfied yet.',output:correct ? (activeSpec.expected || 'Correct visual output is visible in the Live Preview.') : 'Inspect the preview and add the missing property/value, then run again.'});
        } catch (err) {
          const cssMessage = String(err?.message || err); const cssLine = Math.max(1, (code.slice(0, Math.max(0, Number(err?.lineNumber || 0) - 1)).split('\n').length)); setRunDiagnostics({ok:false,type:'CSS Syntax Error',message:`${cssLine > 1 ? `Around line ${cssLine}: ` : ''}${cssMessage}`,output:'Fix the invalid CSS syntax, then run again.'});
        }
        setRunning(false); return;
      }
      const workerCode = `self.onmessage=function(e){try{new Function(e.data); const out=[]; const log=(...a)=>out.push(a.join(' ')); const fn=new Function('console', e.data); fn({log}); self.postMessage({ok:true,out});}catch(err){self.postMessage({ok:false,name:err&&err.name||'Error',error:String(err&&err.message||err),stack:String(err&&err.stack||'')});}};`;
      const blob = new Blob([workerCode], {type:'text/javascript'});
      const workerUrl = URL.createObjectURL(blob); const worker = new Worker(workerUrl); workerRef.current = worker;
      worker.onmessage = e => {
        const r=e.data; worker.terminate(); workerRef.current=null; URL.revokeObjectURL(workerUrl);
        if(!r.ok){
          const syntax = /SyntaxError|Unexpected token|Unexpected identifier|missing/i.test(`${r.name} ${r.error}`);
          const stackLine = String(r.stack || '').match(/<anonymous>:(\d+):(?:\d+)/); const lineText = stackLine ? `Line ${stackLine[1]}: ` : ''; setRunDiagnostics({ok:false,type:syntax?'Compile / Syntax Error':'Runtime Error',message:`${lineText}${r.error}`,output:'Fix the error shown above, then run the program again.'});
          setRunning(false); return;
        }
        const output=(r.out||[]).join(' ').trim();
        const expected = String(activeSpec.tests?.[0]?.expected ?? activeSpec.expected ?? '').trim();
        const correct = expected ? output.toLowerCase().includes(expected.toLowerCase()) : true;
        setRunDiagnostics({ok:correct,type:correct?'Run successful':'Run completed — output needs correction',message:correct ? 'The program executed without a syntax or runtime error and produced the expected sample result.' : 'The program ran, but its output does not match the expected sample result yet.',output:output||'(no console output)'});
        setRunning(false);
      };
      worker.postMessage(code);
    }, 160);
  };

  const submitTests = () => {
    setRunning(true); setResults([]); setRunDiagnostics(null); setMessage(null);
    runTimerRef.current = setTimeout(() => {
      if (activeSpec.kind === 'html') {
        const parser = new DOMParser(); const doc = parser.parseFromString(code, 'text/html');
        const out = activeSpec.tests.map(t => ({ ...t, passed: Boolean(t.test(doc, code)) }));
        setResults(out); setRunning(false);
        if (out.every(x => x.passed)) { persistCodingSuccess(activeSpec.id, code); showSuccess('All test cases passed.'); }
        else setMessage({ok:false,text:`${out.filter(x=>x.passed).length}/${out.length} test cases passed. Read the failed case explanation and try again.`});
      } else if (activeSpec.kind === 'css') {
        const out = activeSpec.tests.map(t => ({ ...t, passed: Boolean(t.test(null, code)) }));
        setResults(out); setRunning(false);
        if (out.every(x => x.passed)) { persistCodingSuccess(activeSpec.id, code); showSuccess('All test cases passed.'); }
        else setMessage({ok:false,text:`${out.filter(x=>x.passed).length}/${out.length} test cases passed. Check the required CSS properties.`});
      } else {
        const workerCode = `self.onmessage=function(e){let out=[];const log=(...a)=>out.push(a.join(' '));try{const fn=new Function('console',e.data);fn({log});self.postMessage({ok:true,out});}catch(err){self.postMessage({ok:false,name:err&&err.name||'Error',error:String(err&&err.message||err)})}};`;
        const blob = new Blob([workerCode], {type:'text/javascript'}); const workerUrl = URL.createObjectURL(blob); const worker = new Worker(workerUrl); workerRef.current = worker;
        worker.onmessage = e => {
          const r=e.data; worker.terminate(); workerRef.current=null; URL.revokeObjectURL(workerUrl);
          if(!r.ok){setResults([{label:`${r.name || 'Execution'} error`,passed:false,detail:r.error}]);setMessage({ok:false,text:'Submission could not run. Fix the error shown in the test case and submit again.'});setRunning(false);return;}
          const output=(r.out||[]).join(' ').trim();
          const testResults = activeSpec.tests.map(t=>{ const expected=String(t.expected ?? activeSpec.expected ?? '').trim(); const passed=expected ? output.toLowerCase().includes(expected.toLowerCase()) : true; return {...t,passed,detail:`Expected: ${expected || 'successful execution'} · Received: ${output || '(empty)'}`}; });
          setResults(testResults); setRunning(false);
          if(testResults.every(x=>x.passed)){persistCodingSuccess(activeSpec.id,code);showSuccess('All test cases passed.');} else setMessage({ok:false,text:`${testResults.filter(x=>x.passed).length}/${testResults.length} test cases passed. Check the failed case and submit again.`});
        };
        worker.postMessage(code);
      }
    }, 180);
  };

  const makePreview = () => {
    const previewRuntime = `<script>(function(){document.addEventListener('click',function(e){const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const href=a.getAttribute('href')||'';e.preventDefault();let box=document.getElementById('__nextgen_preview_notice');if(!box){box=document.createElement('div');box.id='__nextgen_preview_notice';box.style='position:fixed;right:14px;bottom:14px;z-index:99999;max-width:300px;padding:12px 14px;border-radius:12px;background:#0f172a;color:#fff;font:600 13px system-ui;box-shadow:0 10px 30px rgba(0,0,0,.25)';document.body.append(box)}box.textContent=href.startsWith('#')?'Preview navigation → '+href:'Preview link → '+href+' (navigation is simulated safely inside Live Preview)';setTimeout(function(){box.remove()},2200);});})();<\/script>`;
    const finish = html => html.replace('</body>', `${previewRuntime}</body>`);
    if (track === 'html') return finish(/^\s*<!doctype html/i.test(code) ? code : `<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;padding:24px;color:#0f172a}img{max-width:100%}button{padding:8px 12px;border-radius:8px;border:1px solid #94a3b8;background:white}nav{display:flex;gap:14px;margin-bottom:20px}nav a{color:#2563eb;font-weight:700}</style></head><body>${code}</body></html>`);
    if (track === 'css') return finish(basePreview.replace('</head>', `<style>${code}</style></head>`));
    return finish(basePreview.replace('</body>', `<script>${code.replace(/<\/script>/gi,'<\/script>')}</script></body>`));
  };

  const moduleName = title;
  return <section className="coding-stage codechef-coding-page">
    <div className="codechef-coding-toolbar">
      <div className="codechef-coding-left">
        <button type="button" className="coding-toolbar-back" onClick={onBackToCourse} aria-label="Back to frontend course" title="Back to frontend course"><ArrowLeft size={17}/></button>
        <button type="button" className="coding-toolbar-menu" onClick={onOpenLessons} aria-label="Open module lessons"><Menu size={18}/></button>
        <span className="coding-toolbar-status"><Code2 size={15}/> Coding Workspace</span>
        <span className="coding-toolbar-divider" />
        <strong>{LABELS[track]} · {moduleName}</strong>
      </div>
      <div className="codechef-coding-nav">
        <button type="button" onClick={onPreviousLesson}><ArrowLeft size={15}/> Prev</button>
        <div className="coding-progress-track"><i style={{width:`${codingCompleted.guided && codingCompleted.challenge ? 100 : codingCompleted.guided || codingCompleted.challenge ? 50 : 0}%`}} /></div>
        <button type="button" onClick={onNextLesson}>Next <ArrowRight size={15}/></button>
      </div>
    </div>

    <div className="codechef-coding-subbar">
      <button type="button" className={`coding-subtab ${!solutionOpen ? 'active' : ''}`} onClick={()=>setSolutionOpen(false)}>Problem</button>
      <button type="button" className={`coding-subtab ${solutionOpen ? 'active' : ''}`} onClick={()=>setSolutionOpen(true)}>Solution</button>
      <span className="coding-subbar-title">{activeSpec.mode === 'guided' ? 'Worked Example' : 'Independent Challenge'} · {activeSpec.title}</span>
    </div>

    <div className="coding-workspace-grid">
      <aside className="coding-problem-panel">
        <div className="coding-panel-kicker">{activeSpec.mode === 'guided' ? 'WORKED EXAMPLE' : 'YOUR CHALLENGE'}</div>
        <div className="coding-panel-title-row"><h2>{activeSpec.title}</h2>{codingCompleted[activeSpec.id] && <span className="coding-saved-pill"><CheckCircle2 size={13}/> Saved</span>}</div>
        <p className="coding-panel-intro">{activeSpec.richStatement || pack.codingProblem?.problem || activeSpec.statement}</p>
        <div className="coding-step-box"><strong>How to solve this step by step</strong><ol>{codingInstructions(track, title, pack, activeSpec).map((step,i)=><li key={i}>{step}</li>)}</ol></div>
        <div className="coding-what-box"><strong>{activeSpec.mode === 'guided' ? 'When you run the code, you will see:' : 'What you need to build:'}</strong><ul>
          {(activeSpec.mode === 'guided' ? ['A complete working example for this lesson','A live result you can inspect','A safe place to make one small change'] : (pack.codingProblem?.constraints || activeSpec.constraints || ['Use the current lesson concept','Keep the solution focused','Check the result before submitting'])).map((x,i)=><li key={i}>{x}</li>)}
        </ul></div>
        <div className="coding-panel-section"><strong>Problem — What you must build</strong><p className="coding-problem-rich">{activeSpec.richStatement || activeSpec.statement}</p></div>
        <div className="coding-panel-section"><strong>Constraints</strong>{(pack.codingProblem?.constraints || activeSpec.constraints || []).map((x,i)=><p key={i}>• {x}</p>)}</div>
        <div className="coding-samples"><div><strong>Sample Input / Starting Point</strong><pre>{activeSpec.input || 'Provided starter'}</pre></div><div><strong>Sample Output / Expected Result</strong><pre>{activeSpec.expected || 'Expected result'}</pre></div></div>
        <div className="coding-try-box"><strong>Try it yourself</strong><p>{activeSpec.mode === 'guided' ? 'Run the solution, then change one small part and run it again.' : activeSpec.hint}</p></div>
      </aside>

      <div className="coding-editor-panel">
        {!solutionOpen && <>
        <div className="coding-editor-tabs"><button type="button" className="coding-file-solution-btn" onClick={()=>setSolutionOpen(true)} title="Open the complete reference solution"><FileCode2 size={16}/> <span>index.{track === 'javascript' ? 'js' : track === 'css' ? 'css' : 'html'}</span></button><span>{language.toUpperCase()} · click file for solution</span></div>
        <div className="project-editor coding-editor-surface"><div className="ide-toolbar"><span>NextGen Editor</span><span>Tab indent · Ctrl+Space suggestions</span></div><div className="ide-code-area-local"><div className="ide-line-numbers-local" aria-hidden="true">{code.split('\n').map((_, i) => <span key={i}>{i + 1}</span>)}</div><div className="ide-input-wrap"><pre className="ide-highlight" aria-hidden="true" dangerouslySetInnerHTML={{__html: highlightCode(code, language) + '\n'}} /><textarea ref={codeScrollRef} value={code} onChange={e=>{setCode(e.target.value);updateSuggestions(e.target.value,e.target.selectionStart);requestAnimationFrame(()=>blinkCaret(e.currentTarget));}} onFocus={e=>blinkCaret(e.currentTarget)} onBlur={()=>setCaret(prev=>({...prev,visible:false}))} onClick={e=>blinkCaret(e.currentTarget)} onSelect={e=>updateCaret(e.currentTarget)} onScroll={e=>{const pre=e.currentTarget.parentElement.querySelector('.ide-highlight'); if(pre){pre.scrollTop=e.currentTarget.scrollTop; pre.scrollLeft=e.currentTarget.scrollLeft;} updateCaret(e.currentTarget);}} onKeyDown={e=>{if((e.key==='Tab'||e.key==='Enter')&&suggestions.length){e.preventDefault();accept(suggestions[0],e.currentTarget);requestAnimationFrame(()=>blinkCaret(e.currentTarget));}else if(e.key==='Tab'){e.preventDefault();const pos=e.currentTarget.selectionStart;setCode(code.slice(0,pos)+'  '+code.slice(e.currentTarget.selectionEnd));requestAnimationFrame(()=>{e.currentTarget.selectionStart=e.currentTarget.selectionEnd=pos+2;blinkCaret(e.currentTarget);});}else if((e.ctrlKey||e.metaKey)&&e.key===' '){e.preventDefault();updateSuggestions(code,e.currentTarget.selectionStart);}}} onKeyUp={e=>{updateSuggestions(e.currentTarget.value,e.currentTarget.selectionStart);blinkCaret(e.currentTarget);}} spellCheck="false" className="ide-textarea" />{suggestions.length>0 && <div className="ide-suggestions">{suggestions.map((item,i)=><button type="button" key={`${item[0]}-${i}`} onMouseDown={e=>{e.preventDefault();accept(item,e.currentTarget.parentElement.previousElementSibling);}}><code>{item[0]}</code><span>{item[1]}</span></button>)}</div>}</div></div></div>
        <div className="coding-action-bar"><div className="coding-reset-group"><button type="button" className="coding-reset-btn" onClick={()=>{setCode(challengeIndex===0?(activeSpec?.solution || pack.guidedCode||pack.code||''):(activeSpec?.starter || pack.challengeStarter||pack.code||''));setSuggestions([]);setResults([]);setRunDiagnostics(null);setMessage(null);}}><RotateCcw size={14}/> Reset Code</button><button type="button" className="coding-preview-reset-btn" onClick={()=>setPreviewKey(k=>k+1)} title="Reload only the Live Preview"><RotateCcw size={14}/> Reset Preview</button></div><div><button type="button" className="coding-stop-btn" onClick={stopExecution} disabled={!running}><Square size={13}/> Stop</button><button type="button" className="coding-run-btn" onClick={runCheck} disabled={running}><Play size={13}/> {running?'Running…':'Run & Check'}</button>{activeSpec.mode==='challenge' && <button type="button" className="coding-submit-btn" onClick={submitTests}><Send size={13}/> Submit</button>}{activeSpec.mode==='guided' && <button type="button" className="coding-next-build-btn" onClick={()=>switchBuild(1)}>Next Build <ArrowRight size={14}/></button>}</div></div>
        </>}
        {solutionOpen && <div className="coding-solution-panel">
          <div className="coding-solution-kicker">REFERENCE SOLUTION</div>
          <h3>{activeSpec.mode === 'guided' ? 'Worked solution' : 'How this lesson can be solved'}</h3>
          <p>{activeSpec.mode === 'guided' ? 'Run this complete example first. Then change one small part so the syntax becomes something you can use yourself.' : 'Use the worked build below as a reference after you have attempted the challenge.'}</p>
          <div className="solution-complete-label">Complete reference — includes the full document/page shell</div><pre><code>{activeSpec.solutionFull || fullReferenceSolution(track, title, activeSpec.solution || pack.guidedCode || pack.code || '', pack) || 'No reference solution is available for this lesson yet.'}</code></pre>
          <div className="coding-solution-note"><Lightbulb size={15}/><span>{pack.challengeHint || 'Understand why each line is present before copying it into your own solution.'}</span></div>
        </div>}
      </div>

      <section className="coding-preview-panel"><div className="preview-toolbar"><span><Eye size={14}/> Live Preview</span><div className="preview-zoom-controls"><button type="button" onClick={()=>setPreviewZoom(z=>Math.max(.5,Number((z-.1).toFixed(1))))} aria-label="Zoom out preview">−</button><button type="button" onClick={()=>setPreviewZoom(1)}>{Math.round(previewZoom*100)}%</button><button type="button" onClick={()=>setPreviewZoom(z=>Math.min(1.8,Number((z+.1).toFixed(1))))} aria-label="Zoom in preview">+</button></div><span className="preview-live-dot">● Live</span></div><div className="preview-viewport"><iframe key={previewKey} title="NextGen live coding preview" srcDoc={makePreview()} sandbox="allow-scripts allow-forms" style={{width:`${100/previewZoom}%`,height:`${100/previewZoom}%`,transform:`scale(${previewZoom})`,transformOrigin:'top left'}} /></div></section>
    </div>

    {message && <div className={`coding-message ${message.ok?'success':'error'}`}>{message.text}</div>}
    {runDiagnostics && <div className={`coding-run-diagnostics ${runDiagnostics.ok?'ok':'error'}`}><div className="coding-diagnostic-head"><strong>{runDiagnostics.type}</strong><span>{runDiagnostics.ok ? '✓' : '!'}</span></div><p>{runDiagnostics.message}</p><pre>{runDiagnostics.output}</pre><small>{runDiagnostics.ok ? 'Run & Check does not submit this task. When you are satisfied, press Submit to see test cases.' : 'Fix the problem above, then Run & Check again.'}</small></div>}
    <div className="coding-persistence-summary"><div><strong>Coding progress</strong><small>Saved automatically on this device</small></div><div className="coding-persistence-items">{specs.map((sp,i)=><button type="button" key={sp.id} className={codingCompleted[sp.id]?'done':''} onClick={()=>switchBuild(i)}>{codingCompleted[sp.id]?<CheckCircle2 size={14}/>:i+1} {i===0?'Guided Build':'Challenge'}</button>)}</div></div>
    {results.length>0 && <div ref={resultsRef} className="card-theme coding-results"><div className="coding-results-head"><strong>Test Cases · {activeSpec.mode==='guided'?'Guided Build':'Submission'}</strong><span className="activity-chip">{results.filter(r=>r.passed).length}/{results.length} passed</span></div>{results.map((r,i)=><div key={`${r.label}-${i}`} className={`coding-result-row ${r.passed?'passed':'failed'}`}><span><strong>{i+1}. {r.label}</strong><small>{testDetail(track, r, pack, activeSpec)}</small></span><b>{r.passed?'✓ Passed':'✕ Failed'}</b></div>)}{activeSpec.mode==='guided' && message?.ok && <Button variant="primary" icon={ArrowRight} onClick={()=>switchBuild(1)}>Continue to Challenge 2</Button>}{activeSpec.mode==='challenge' && message?.ok && <Button variant="primary" icon={ArrowRight} onClick={onContinue}>Continue to Review</Button>}</div>}
  </section>;
}

function ReviewStage({ title, done, onDone, onNext, last }) { return <section className="card-theme" style={{padding:'2.3rem 1.2rem',textAlign:'center'}}><div style={{width:62,height:62,borderRadius:18,display:'grid',placeItems:'center',margin:'0 auto 1rem',background:'rgba(37,99,235,.1)',color:'var(--primary-blue)'}}><CheckCircle2 size={32}/></div><Badge variant="blue">READY FOR REVIEW</Badge><h2 style={{margin:'.65rem 0 .35rem'}}>{title} complete?</h2><p style={{color:'var(--text-secondary)',maxWidth:620,margin:'0 auto',lineHeight:1.7}}>Save this lesson to your progress, then continue to the next topic.</p><div style={{display:'flex',justifyContent:'center',gap:8,marginTop:18,flexWrap:'wrap'}}><Button variant={done?'outline-dark':'primary'} icon={CheckCircle2} onClick={onDone}>{done?'Lesson Completed':'Mark Lesson Complete'}</Button><Button variant="cyan" icon={ArrowRight} onClick={onNext}>{last?'Finish Track':'Next Lesson'}</Button></div></section>; }

function Completion({ track, percentage, navigate, courseId }) { return <div className="card-theme" style={{padding:'2.8rem 1.5rem',textAlign:'center'}}><div style={{width:72,height:72,borderRadius:22,display:'grid',placeItems:'center',margin:'0 auto 1rem',background:'rgba(37,99,235,.1)',color:'var(--primary-blue)'}}><Trophy size={38}/></div><Badge variant="blue">{LABELS[track]} TRACK</Badge><h1 style={{margin:'.7rem 0 .4rem'}}>Track complete 🎉</h1><p style={{color:'var(--text-secondary)',lineHeight:1.7}}>You finished the current NextGen {LABELS[track]} path. Your progress is saved on this device.</p><div className="course-stat-grid" style={{margin:'1.3rem 0',textAlign:'left'}}><div className="course-stat"><strong>{percentage}%</strong><div style={{fontSize:'.7rem'}}>Track progress</div></div><div className="course-stat"><strong>5</strong><div style={{fontSize:'.7rem'}}>MCQs / lesson</div></div><div className="course-stat"><strong>2</strong><div style={{fontSize:'.7rem'}}>Builds / lesson</div></div></div><Button variant="primary" onClick={()=>navigate(`/courses/${courseId}`)}>Back to Roadmap</Button></div>; }
