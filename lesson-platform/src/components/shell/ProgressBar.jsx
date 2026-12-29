import { SegBar } from '../shared/SegBar.jsx';
/** Thin bar under the top bar: one segment per section of the chapter. */
export function ProgressBar({ chapter, done, current }) {
  const segs = chapter.sections.map((s) => ({
    label: s.title, current: s.slides.some((x) => x.id === current),
    value: s.slides.filter((x) => done.has(`${chapter.id}-${x.id}`)).length / s.slides.length,
  }));
  return <SegBar segs={segs} class="progress" />;
}
