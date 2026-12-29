import { useState } from 'react';
import { Feedback } from './Feedback.jsx';
/** Number parts. Accepts 1,234.5 and 1234.5; right when within the part's relative tolerance. */
export const parseNum = (s) => { const t = String(s).replace(/[,\s]/g, '').replace(/[^\d.eE+-]/g, ''); return t === '' ? NaN : Number(t); };
export const within = (x, a, tol) => Number.isFinite(x) && Math.abs(x - a) <= Math.max(Math.abs(a) * (tol || 0), 1e-9);
export function NumericAnswer({ q, onGraded }) {
  const [vals, setVals] = useState(q.parts.map(() => ''));
  const [done, setDone] = useState(false);
  const good = q.parts.map((p, i) => within(parseNum(vals[i]), p.answer, p.tol));
  const check = () => { setDone(true); onGraded(good.every(Boolean)); };
  return (
    <>
      <div class="parts">
        {q.parts.map((p, i) => (
          <label key={i} class={`part${done ? (good[i] ? ' is-right' : ' is-wrong') : ''}`}>
            <span class="part-l">{p.label}</span>
            <input inputMode="decimal" value={vals[i]} disabled={done} onInput={(e) => setVals(vals.map((v, j) => (j === i ? e.currentTarget.value : v)))}
              onKeyDown={(e) => e.key === 'Enter' && !vals.some((v) => !v.trim()) && check()} />
            {done && !good[i] && <span class="part-a">Answer: {p.answer.toLocaleString("en-US")}</span>}
          </label>
        ))}
      </div>
      {!done && <button type="button" class="btn btn-primary qa-check" disabled={vals.some((v) => !v.trim())} onClick={check}>Check</button>}
      {done && <Feedback ok={good.every(Boolean)} title={good.every(Boolean) ? 'Right' : q.parts.length > 1 ? `${good.filter(Boolean).length} of ${q.parts.length} right` : 'Not quite'} explanation={q.explanation} note={q.note} />}
    </>
  );
}
