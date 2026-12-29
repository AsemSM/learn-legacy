import { useState } from 'react';
import { Icon } from '../shared/Icon.jsx';
import { SectionCard } from './SectionCard.jsx';
import { ClassActivitiesCard } from './ClassActivitiesCard.jsx';
/** Folding group: chapter header with totals, then its section cards. */
export function ChapterGroup({ chapter, sections, open: open0 = true, activities = 0 }) {
  const [open, setOpen] = useState(open0);
  const total = sections.reduce((n, s) => n + s.count, 0), done = sections.reduce((n, s) => n + s.done, 0);
  const id = `cg-${chapter.id}`;
  return (
    <section class={`cgroup${open ? ' is-open' : ''}`}>
      <button type="button" class="cgroup-h" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span class="cgroup-n">{chapter.num}</span><b>{chapter.title}</b>
        <span class="muted">{done} of {total}</span><Icon name="down" />
      </button>
      <div class="cgroup-body" id={id}><div class="cgroup-in">
        <div class="sgrid">
          {sections.map((s) => <SectionCard key={s.section} s={s} />)}
          {activities > 0 && <ClassActivitiesCard count={activities} href={`#practice-${chapter.id}-class`} />}
        </div>
      </div></div>
    </section>
  );
}
