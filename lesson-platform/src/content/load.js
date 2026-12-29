// Loads per-slide content files (content/<course>/<chapter>/<N-section>/<NN-slug>.md) at build time.
import { marked } from 'marked';

const files = import.meta.glob('../../content/*/*/*/*.md', { query: '?raw', import: 'default', eager: true });
const chapters = import.meta.glob('../../content/*/*/chapter.json', { import: 'default', eager: true });

/** Front-matter: one `key: <json>` per line between --- lines. */
export function parseFile(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { fm: {}, body: raw };
  const fm = {};
  for (const ln of m[1].split('\n')) {
    const k = ln.indexOf(': ');
    if (k > 0) { const v = ln.slice(k + 2); try { fm[ln.slice(0, k)] = JSON.parse(v); } catch { fm[ln.slice(0, k)] = v; } }
  }
  return { fm, body: m[2].trim() };
}

const FORMULA = /^([A-Z][A-Za-z0-9 ()/_-]{1,34}): (.*[=−+×÷≥/].*)$/;

/** A paragraph that is one `Name: expression` line becomes a formula row (name left, expression right). */
function formulas(src) {
  return src.split(/\n{2,}/).map((para) => {
    const m = !para.includes('\n') && para.length < 160 && para.match(FORMULA);
    return m ? `<div class="formula"><span class="formula-n">${m[1]}</span><span class="formula-e">${marked.parseInline(m[2])}</span></div>` : para;
  }).join('\n\n');
}

export const md = (s) => marked.parse(formulas(s || ''), { async: false });

/** Body sections: text before the first `## ` heading is the lead; the rest by heading name. */
function sections(body) {
  const out = { lead: '' };
  const parts = body.split(/^## /m);
  out.lead = parts[0];
  for (const p of parts.slice(1)) { const [h, ...rest] = p.split('\n'); out[h.trim()] = rest.join('\n'); }
  return out;
}

/** Content file -> Slide with typed blocks for Block.jsx. */
export function toSlide({ fm, body }) {
  const s = sections(body), blocks = [];
  if (s.lead.trim()) blocks.push({ type: 'prose', html: md(s.lead) });
  const steps = s['Step through'] && s['Step through'].split('\n').filter((l) => /^\d+\. /.test(l)).map((l) => marked.parseInline(l.replace(/^\d+\. /, '')));
  const fig = fm.figure && !(steps && /^step-through/i.test(fm.figure.desc || '')) ? { type: 'figure', name: fm.figure.name, desc: fm.figure.desc, labels: fm.figure.labels } : null;
  if (s['On the board']) blocks.push({ type: 'board', html: md(s['On the board']) });
  if (fig) blocks.push(fig);
  if (steps) blocks.push({ type: 'steps', steps, html: true, figure: fm.figure && fm.figure.name });
  if (s['Worked example']) blocks.push({ type: 'example', html: md(s['Worked example']) });
  if (fm.remember) blocks.push({ type: 'remember', md: fm.remember });
  (fm.checks || []).forEach((c, i) => blocks.push({ type: 'check', q: {
    id: `${fm.id}-${i}`, prompt: c.q, hint: c.hint, source: fm.src && `Source: ${fm.src}`,
    options: c.options.map((t, j) => ({ letter: 'ABCD'[j], text: t, correct: j === c.answer, why: j === c.answer ? c.why : (c.whyNot || [])[j] })),
  } }));
  if (fm.type === 'practice') blocks.push({ type: 'link', href: '#practice', text: 'Open Practice' });
  if (fm.type === 'finish') blocks.push({ type: 'link', href: '#home', text: 'Back to the course page' });
  return { id: fm.id.split(':')[1], label: fm.label || fm.section, title: fm.title, kind: fm.type, blocks };
}

/** Builds the course outline and a slide lookup from the content folder. */
export function loadCourse(courseId = 'ics343') {
  const bySlide = {}, chs = [];
  for (const [path, meta] of Object.entries(chapters)) {
    if (!path.includes(`/content/${courseId}/`)) continue;
    const dir = path.replace(/chapter\.json$/, '');
    const secs = meta.sections.map((sec) => {
      const slides = Object.keys(files).filter((f) => f.startsWith(dir + sec.folder + '/')).sort().map((f) => {
        const file = parseFile(files[f].replace(/\r\n/g, '\n'));
        const id = file.fm.id.split(':')[1];
        bySlide[`${meta.id}-${id}`] = file;
        return { id, title: file.fm.title };
      });
      return { id: sec.id, title: sec.title, slides };
    });
    chs.push({ id: meta.id, num: meta.num, title: meta.title, sections: secs });
  }
  chs.sort((a, b) => a.num - b.num);
  return {
    course: { id: courseId, title: 'ICS 343 Fundamentals of Computer Networks', short: 'ICS 343', chapters: chs },
    slide: (ch, id) => bySlide[`${ch}-${id}`] && toSlide(bySlide[`${ch}-${id}`]),
  };
}

const practiceFiles = import.meta.glob('../../content/*/*/practice/*.json', { import: 'default', eager: true });

/** Book questions of one course, grouped by chapter section. Returns { all, bySection(ch, sec), sections } */
export function loadPractice(course) {
  const all = Object.keys(practiceFiles).sort().map((f) => {
    const ch = f.split('/').slice(-3)[0];
    return { ...practiceFiles[f], chapter: ch };
  }).filter((q) => course.chapters.some((c) => c.id === q.chapter));
  const sections = course.chapters.flatMap((c) => c.sections
    .map((s) => ({ chapter: c.id, section: s.id, title: s.title, questions: all.filter((q) => q.chapter === c.id && q.section === s.id) }))
    .filter((s) => s.questions.length));
  return { all, sections };
}
