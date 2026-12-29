import { Icon } from '../shared/Icon.jsx';
const KIND = { idea: ['Idea', 'bulb'], formula: ['Formula', 'sigma'], mistake: ['Mistake', 'alert'] };
/** A note in the learner's own words. @param {{note:import('../../types').Note}} p */
export function NoteCard({ note }) {
  const [label, icon] = KIND[note.kind];
  return (
    <article class={`ncard is-${note.kind}`}>
      <span class="ncard-k"><Icon name={icon} size={16} />{label}</span>
      <p class={note.kind === 'formula' ? 'ncard-f' : ''}>{note.text}</p>
      <span class="ncard-m">{note.where} · {note.date}</span>
    </article>
  );
}
