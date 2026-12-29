import { Card } from '../shared/Card.jsx';
import { Ring } from '../shared/Ring.jsx';
/** Size follows question count, so bigger sections take more room. @param {{s:import('../../types').PracticeSection}} p */
export function SectionCard({ s }) {
  const size = s.count >= 4 ? 'is-lg' : 'is-sm';
  return (
    <Card href={`#practice-${s.chapter}-${s.section}`} class={`scard ${size}`}>
      <span class="scard-h"><Ring value={s.done / s.count} size={22} /><b>{s.title}</b></span>
      <span class="muted">{s.done} of {s.count} tried</span>
      {s.review > 0 && <span class="rv">{s.review} to review</span>}
      <span class="scard-n" aria-hidden="true">{s.count}</span>
    </Card>
  );
}
