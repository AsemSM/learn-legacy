import { useState, useEffect } from 'react';
import { useRoute, go } from './router.js';
import * as stub from './stubs.js';
import { TopBar } from './components/shell/TopBar.jsx';
import { Rail } from './components/shell/Rail.jsx';
import { ContentsSheet } from './components/shell/ContentsSheet.jsx';
import { ProgressBar } from './components/shell/ProgressBar.jsx';
import { BottomBar } from './components/shell/BottomBar.jsx';
import { ResumeToast } from './components/shell/ResumeToast.jsx';
import { CoursePage } from './components/course/CoursePage.jsx';
import { SlideView } from './components/slide/SlideView.jsx';
import { PracticeHome } from './components/practice/PracticeHome.jsx';
import { SectionPage } from './components/practice/SectionPage.jsx';
import { QuestionPage } from './components/practice/QuestionPage.jsx';
import { NotebookPage } from './components/notebook/NotebookPage.jsx';
import { Gallery } from './components/gallery/Gallery.jsx';
import { EmptyState } from './components/shared/EmptyState.jsx';
import { loadCourse, loadPractice } from './content/load.js';
import { usePracticeStore } from './practice/store.js';

const LAST = 'lp-last', RAIL = 'lp-rail', DONE = 'lp-done';
const { course, slide: getSlide } = loadCourse('ics343');
const practice = loadPractice(course);
const LISTS = { review: 'To review', key: 'Key questions', marked: 'Marked' };
const readDone = () => { try { return new Set(JSON.parse(localStorage.getItem(DONE)) || []); } catch { return new Set(); } };
const flat = (ch) => ch.sections.flatMap((s) => s.slides.map((x) => ({ ...x, section: s.title })));

export function App() {
  const r = useRoute();
  const [rail, setRail] = useState(() => localStorage.getItem(RAIL) !== 'closed');
  const [sheet, setSheet] = useState(false);
  const [done, setDone] = useState(readDone);
  const store = usePracticeStore();
  const [resume] = useState(() => { try { return JSON.parse(localStorage.getItem(LAST)); } catch { return null; } });
  useEffect(() => { localStorage.setItem(RAIL, rail ? 'open' : 'closed'); }, [rail]);

  const ch = course.chapters.find((c) => c.id === r.ch);
  const slides = ch ? flat(ch) : [];
  const idx = slides.findIndex((x) => x.id === (r.slide || slides[0]?.id));
  useEffect(() => {
    if (r.view !== 'slide' || idx < 0) return;
    localStorage.setItem(LAST, JSON.stringify({ ch: r.ch, slide: r.slide }));
    const key = `${r.ch}-${r.slide}`;
    if (!done.has(key)) { const n = new Set(done).add(key); localStorage.setItem(DONE, JSON.stringify([...n])); setDone(n); }
    const k = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,select,[role=slider],[contenteditable]')) return;
      if (e.key === 'ArrowRight' && slides[idx + 1]) go(`${r.ch}-${slides[idx + 1].id}`);
      if (e.key === 'ArrowLeft' && slides[idx - 1]) go(`${r.ch}-${slides[idx - 1].id}`);
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [r.view, r.ch, r.slide]);

  if (r.view === 'gallery') return <Gallery />;

  const mode = r.view === 'slide' || r.view === 'home' ? 'learn' : r.view === 'notebook' ? 'notebook' : 'practice';
  const modeHrefs = { learn: resume ? `#${resume.ch}-${resume.slide}` : '#home', practice: '#practice', notebook: '#notebook' };
  const crumbs = [{ label: course.short, href: '#home' }];
  let body;

  if (r.view === 'home') {
    body = <CoursePage course={course} done={done} resume={resume} practice={{ review: practice.all.filter((q) => store.res[q.id] === 'wrong').length, done: practice.all.filter((q) => store.res[q.id]).length, total: practice.all.length, byCh: Object.fromEntries(course.chapters.map((c) => [c.id, practice.all.filter((q) => q.chapter === c.id && store.res[q.id] === 'wrong').length])) }} />;
  } else if (r.view === 'slide') {
    if (!ch || idx < 0) body = <main class="page"><EmptyState title="That slide does not exist" action={<a class="btn btn-secondary" href="#home">Go to the course page</a>} /></main>;
    else {
      crumbs.push({ label: `Chapter ${ch.num}`, href: `#${ch.id}-${slides[0].id}` }, { label: slides[idx].section });
      const cur = slides[idx], next = slides[idx + 1], prev = slides[idx - 1];
      const slide = getSlide(ch.id, cur.id);
      const outline = { chapter: ch, done, current: cur.id };
      return (
        <div class="shell">
          <TopBar crumbs={crumbs} mode={mode} modeHrefs={modeHrefs} onRail={() => setRail(!rail)} railOpen={rail} onContents={() => setSheet(true)} />
          <ProgressBar {...outline} />
          <div class={`layout${rail ? '' : ' rail-closed'}`}>
            <Rail open={rail} {...outline} />
            <div class="main"><SlideView slide={slide} /></div>
          </div>
          <BottomBar backHref={prev && `#${ch.id}-${prev.id}`} nextHref={next && `#${ch.id}-${next.id}`} nextTitle={next?.title} pos={`${idx + 1} of ${slides.length}`} />
          <ContentsSheet open={sheet} onClose={() => setSheet(false)} {...outline} />
        </div>
      );
    }
  } else if (r.view === 'practice' || r.view === 'psection' || r.view === 'question') {
    const sum = (sec) => ({ ...sec, count: sec.questions.length, done: sec.questions.filter((q) => store.res[q.id]).length, review: sec.questions.filter((q) => store.res[q.id] === 'wrong').length });
    const sections = practice.sections.map(sum);
    const pick = { review: (q) => store.res[q.id] === 'wrong', key: (q) => q.key, marked: (q) => store.mark.has(q.id) };
    const lists = Object.fromEntries(Object.keys(LISTS).map((k) => [k, practice.all.filter(pick[k]).length]));
    if (r.view === 'practice') {
      crumbs.push({ label: 'Practice' });
      body = <PracticeHome course={course} sections={sections} lists={lists} />;
    } else {
      const s = r.ch === 'list' && LISTS[r.sec]
        ? { chapter: 'list', section: r.sec, title: LISTS[r.sec], questions: practice.all.filter(pick[r.sec]), empty: 'Questions you get wrong, key questions and ones you mark show up in these lists.' }
        : sections.find((x) => x.chapter === r.ch && x.section === r.sec);
      crumbs.push({ label: 'Practice', href: '#practice' }, { label: s ? s.title : 'Section' });
      body = r.view === 'question' && s && s.questions.length ? <QuestionPage s={s} at={Math.max(1, Math.min(r.q, s.questions.length))} store={store} /> : <SectionPage s={s} store={store} />;
    }
  } else {
    crumbs.push({ label: 'Notebook' });
    body = <NotebookPage notes={stub.notes} />;
  }

  return (
    <div class="shell">
      <TopBar crumbs={crumbs} mode={mode} modeHrefs={modeHrefs} />
      {body}
      {r.view === 'home' && resume && getSlide(resume.ch, resume.slide) && <ResumeToast title={course.chapters.find((c) => c.id === resume.ch) ? flat(course.chapters.find((c) => c.id === resume.ch)).find((x) => x.id === resume.slide)?.title || 'Last slide' : 'Last slide'} href={`#${resume.ch}-${resume.slide}`} />}
    </div>
  );
}
