import { useState } from 'react';
import { Md } from '../../shared/Md.jsx';
import { Icon } from '../../shared/Icon.jsx';
import { Feedback } from './Feedback.jsx';
/** mcq (one answer) and multi (pick all that apply). */
export function Choices({ q, onGraded }) {
  const multi = q.kind === 'multi', right = multi ? q.answers : [q.answer];
  const [sel, setSel] = useState([]);
  const [done, setDone] = useState(false);
  const ok = done && sel.length === right.length && right.every((i) => sel.includes(i));
  const pick = (i) => {
    if (done) return;
    if (!multi) { setSel([i]); setDone(true); onGraded(i === q.answer); return; }
    setSel(sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]);
  };
  const check = () => { setDone(true); onGraded(sel.length === right.length && right.every((i) => sel.includes(i))); };
  return (
    <>
      {multi && <p class="muted">Pick all that apply, then check.</p>}
      <ul class="opts">
        {q.options.map((t, i) => {
          const st = !done ? (sel.includes(i) ? ' is-sel' : '') : right.includes(i) ? ' is-right' : sel.includes(i) ? ' is-wrong' : ' is-dim';
          return <li key={i}><button type="button" class={`opt${st}`} disabled={done} aria-pressed={sel.includes(i)} onClick={() => pick(i)}>
            <span class="opt-let">{done && right.includes(i) ? <Icon name="check" size={16} /> : 'ABCDEF'[i]}</span><span><Md text={t} /></span></button></li>;
        })}
      </ul>
      {multi && !done && <button type="button" class="btn btn-primary qa-check" disabled={!sel.length} onClick={check}>Check</button>}
      {done && <Feedback ok={ok} title={ok ? 'Right' : `Not quite. The answer is ${right.map((i) => 'ABCDEF'[i]).join(', ')}.`} explanation={q.explanation}>
        {!multi && !ok && q.whyNot && q.whyNot[sel[0]] && <p><Md text={q.whyNot[sel[0]]} /></p>}
      </Feedback>}
    </>
  );
}
