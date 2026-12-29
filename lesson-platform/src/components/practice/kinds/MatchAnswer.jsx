import { useState } from 'react';
import { Feedback } from './Feedback.jsx';
/** Choose an answer for each part from one shared list. */
export function MatchAnswer({ q, onGraded }) {
  const [vals, setVals] = useState(q.parts.map(() => ''));
  const [done, setDone] = useState(false);
  const good = q.parts.map((p, i) => vals[i] === p.answer);
  const check = () => { setDone(true); onGraded(good.every(Boolean)); };
  return (
    <>
      <div class="parts">
        {q.parts.map((p, i) => (
          <label key={i} class={`part${done ? (good[i] ? ' is-right' : ' is-wrong') : ''}`}>
            <span class="part-l">{p.label}</span>
            <select value={vals[i]} disabled={done} onChange={(e) => setVals(vals.map((v, j) => (j === i ? e.currentTarget.value : v)))}>
              <option value="">Choose</option>
              {q.choices.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {done && !good[i] && <span class="part-a">Answer: {p.answer}</span>}
          </label>
        ))}
      </div>
      {!done && <button type="button" class="btn btn-primary qa-check" disabled={vals.some((v) => !v)} onClick={check}>Check</button>}
      {done && <Feedback ok={good.every(Boolean)} title={good.every(Boolean) ? 'All right' : `${good.filter(Boolean).length} of ${q.parts.length} right`} explanation={q.explanation} note={q.note} />}
    </>
  );
}
