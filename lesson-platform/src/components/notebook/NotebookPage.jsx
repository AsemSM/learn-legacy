import { useState } from 'react';
import { NoteCard } from './NoteCard.jsx';
import { Composer } from './Composer.jsx';
import { TestMeCard } from './TestMeCard.jsx';
import { Chip } from '../shared/Chip.jsx';
import { EmptyState } from '../shared/EmptyState.jsx';
/** @param {{notes:import('../../types').Note[]}} p */
export function NotebookPage({ notes: initial }) {
  const [notes, setNotes] = useState(initial);
  const [filter, setFilter] = useState('all');
  const shown = notes.filter((n) => filter === 'all' || n.kind === filter);
  const add = (n) => setNotes([{ id: `n${Date.now()}`, where: 'This page', date: 'Now', ...n }, ...notes]);
  return (
    <main class="page page-narrow">
      <h1 tabIndex={-1}>Notebook</h1>
      <TestMeCard count={notes.length} href="#notebook-test" />
      <Composer onSave={add} />
      <div class="picker" role="group" aria-label="Show">
        {[['all', 'All'], ['idea', 'Ideas'], ['formula', 'Formulas'], ['mistake', 'Mistakes']].map(([k, l]) => <Chip key={k} pressed={filter === k} onClick={() => setFilter(k)}>{l}</Chip>)}
      </div>
      {shown.length ? <div class="nlist">{shown.map((n) => <NoteCard key={n.id} note={n} />)}</div>
        : <EmptyState icon="book" title="No notes here yet" text="Notes you write while learning show up here." />}
    </main>
  );
}
