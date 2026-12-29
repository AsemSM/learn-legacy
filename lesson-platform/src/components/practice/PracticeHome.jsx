import { useState } from 'react';
import { ChapterPicker } from './ChapterPicker.jsx';
import { PracticeContinueCard } from './PracticeContinueCard.jsx';
import { ListCards } from './ListCards.jsx';
import { ChapterGroup } from './ChapterGroup.jsx';
import { EmptyState } from '../shared/EmptyState.jsx';

/** @param {{course:import('../../types').Course, sections:import('../../types').PracticeSection[], lists:{review:number,key:number,marked:number}}} p */
export function PracticeHome({ course, sections, lists }) {
  const [pick, setPick] = useState('all');
  const chs = course.chapters.filter((c) => pick === 'all' || c.id === pick);
  const next = sections.find((s) => s.done > 0 && s.done < s.count) || sections.find((s) => s.done < s.count) || sections[0];
  return (
    <main class="page">
      <h1 tabIndex={-1}>Practice</h1>
      {course.chapters.length > 1 && <ChapterPicker chapters={course.chapters} value={pick} onChange={setPick} />}
      {next ? <>
        <div class="pr-top">
          <PracticeContinueCard title={next.title} where={`Chapter ${course.chapters.find((c) => c.id === next.chapter)?.num ?? ''}`} href={`#practice-${next.chapter}-${next.section}-${Math.min(next.count, next.done + 1)}`} left={next.count - next.done} />
        </div>
        <ListCards counts={lists} />
        <h2 class="h2">By chapter</h2>
        {chs.map((c, i) => <ChapterGroup key={c.id} chapter={c} open={i === 0} sections={sections.filter((s) => s.chapter === c.id)} />)}
      </> : <EmptyState title="No practice questions yet" text="Questions appear here once a chapter has them." />}
    </main>
  );
}
