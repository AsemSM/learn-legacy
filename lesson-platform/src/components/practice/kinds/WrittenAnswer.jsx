import { useState } from 'react';
import { Md } from '../../shared/Md.jsx';
import { Feedback } from './Feedback.jsx';
/** Write it in your own words, then compare with the model points and tick the ones you had. All ticked counts as right. */
export function WrittenAnswer({ q, onGraded }) {
  const [v, setV] = useState('');
  const [shown, setShown] = useState(false);
  const [had, setHad] = useState(q.points.map(() => false));
  const [done, setDone] = useState(false);
  return (
    <>
      <textarea class="qa-text" rows={4} value={v} disabled={shown} onInput={(e) => setV(e.currentTarget.value)} placeholder="Answer in your own words first" aria-label="Your answer" />
      {!shown && <button type="button" class="btn btn-primary qa-check" onClick={() => setShown(true)}>Compare with the model answer</button>}
      {shown && (
        <Feedback ok={done ? had.every(Boolean) : null} title={done ? (had.every(Boolean) ? 'All points covered' : `${had.filter(Boolean).length} of ${q.points.length} points`) : 'Tick the points your answer has'} explanation={done ? q.explanation : ''}>
          <ul class="pts">{q.points.map((p, i) => (
            <li key={i}><label><input type="checkbox" checked={had[i]} disabled={done} onChange={() => setHad(had.map((h, j) => (j === i ? !h : h)))} /><span><Md text={p} /></span></label></li>
          ))}</ul>
          {!done && <button type="button" class="btn btn-secondary qa-check" onClick={() => { setDone(true); onGraded(had.every(Boolean)); }}>Done</button>}
          {done && q.model && <div class="fb-o"><b>Model answer</b><Md text={q.model} /></div>}
        </Feedback>
      )}
    </>
  );
}
