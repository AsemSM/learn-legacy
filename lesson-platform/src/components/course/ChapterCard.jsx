import { Icon } from '../shared/Icon.jsx';
/** @param {{chapter:import('../../types').Chapter, done:number, total:number, current?:boolean, review?:number}} p */
export function ChapterCard({ chapter, done, total, current, review = 0 }) {
  return (
    <article class={`chc card${current ? ' is-cur' : ''}`}>
      <a class="chc-main" href={`#${chapter.id}`}>
        <span class="chc-num">{chapter.num}</span>
        <span class="chc-x"><b>{chapter.title}</b><span class="muted">{chapter.sections.length} sections, {done} of {total} slides done</span></span>
        <span class="chc-bar"><i style={{ width: `${Math.round((done / total) * 100)}%` }} /></span>
        <span class="chc-chev"><Icon name="next" /></span>
      </a>
      <a class="chc-prac" href="#practice">
        <span>Practice this chapter</span>{review > 0 && <span class="rv">{review} to review</span>}
      </a>
    </article>
  );
}
