import { ContinueCard } from './ContinueCard.jsx';
import { PracticeSummaryCard } from './PracticeSummaryCard.jsx';
import { ChapterCard } from './ChapterCard.jsx';
import { EmptyState } from '../shared/EmptyState.jsx';

const count = (ch, done) => {
  const all = ch.sections.flatMap((s) => s.slides);
  return { total: all.length, done: all.filter((x) => done.has(`${ch.id}-${x.id}`)).length };
};

/** @param {{course:import('../../types').Course, done:Set<string>, resume:{ch:string, slide:string}|null, practice:{review:number,done:number,total:number}}} p */
export function CoursePage({ course, done, resume: r0, practice }) {
  if (!course.chapters.length) return <main class="page"><h1>{course.title}</h1><EmptyState title="No chapters yet" text="Chapters appear here once they are added." /></main>;
  const rc = course.chapters.find((c) => c.id === r0?.ch);
  const resume = rc && rc.sections.some((s) => s.slides.some((x) => x.id === r0.slide)) ? r0 : null;
  const ch = rc && resume ? rc : course.chapters[0];
  const slideId = resume?.slide || ch.sections[0].slides[0].id;
  const slide = ch.sections.flatMap((s) => s.slides).find((x) => x.id === slideId);
  const segs = ch.sections.map((s) => ({ value: s.slides.filter((x) => done.has(`${ch.id}-${x.id}`)).length / s.slides.length }));
  return (
    <main class="page">
      <h1 tabIndex={-1}>{course.title}</h1>
      <div class="cp-top">
        <ContinueCard first={!resume} where={`Chapter ${ch.num}, ${ch.title}`} title={slide?.title || ''} href={`#${ch.id}-${slideId}`} segs={segs} />
        <PracticeSummaryCard href="#practice" {...practice} />
      </div>
      <h2 class="h2">Chapters</h2>
      <div class="chs">
        {course.chapters.map((c) => <ChapterCard key={c.id} chapter={c} current={c.id === ch.id} review={practice.byCh?.[c.id] || 0} {...count(c, done)} />)}
      </div>
    </main>
  );
}
