import { useState } from 'react';
import { Feedback } from './Feedback.jsx';
/** Typed answer, compared after removing spaces, colons, dashes and case. */
export const norm = (s) => String(s).toLowerCase().replace(/[\s:.\-_]/g, '');
export function ShortAnswer({ q, onGraded }) {
  const [v, setV] = useState('');
  const [done, setDone] = useState(false);
  const ok = norm(v) === norm(q.answer) || (q.accept || []).some((a) => norm(a) === norm(v));
  const check = () => { setDone(true); onGraded(ok); };
  return (
    <>
      <div class="parts"><label class={`part part-wide${done ? (ok ? ' is-right' : ' is-wrong') : ''}`}><span class="part-l">Your answer</span>
        <input class="mono" value={v} disabled={done} onInput={(e) => setV(e.currentTarget.value)} onKeyDown={(e) => e.key === 'Enter' && v.trim() && check()} spellcheck={false} /></label></div>
      {!done && <button type="button" class="btn btn-primary qa-check" disabled={!v.trim()} onClick={check}>Check</button>}
      {done && <Feedback ok={ok} explanation={q.explanation}><p>Answer: <code>{q.answer}</code></p></Feedback>}
    </>
  );
}
