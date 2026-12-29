import { useState } from 'react';
import { Icon } from '../shared/Icon.jsx';
import { Md } from '../shared/Md.jsx';

/** One question: pick an option, see why, optional hint, source line. @param {{q:import('../../types').Question, label?:string}} p */
export function QuickCheck({ q, label = 'Quick check' }) {
  const [pick, setPick] = useState(null);
  const [hint, setHint] = useState(false);
  const chosen = q.options.find((o) => o.letter === pick);
  const right = q.options.find((o) => o.correct);
  return (
    <section class="qc" aria-label={label}>
      <span class="qc-l">{label}</span>
      <p class="qc-q"><Md text={q.prompt} /></p>
      <ul class="opts">
        {q.options.map((o) => {
          const st = !pick ? '' : o.correct ? ' is-right' : o.letter === pick ? ' is-wrong' : ' is-dim';
          return (
            <li key={o.letter}>
              <button type="button" class={`opt${st}`} disabled={!!pick} onClick={() => setPick(o.letter)} aria-pressed={o.letter === pick}>
                <span class="opt-let">{pick && o.correct ? <Icon name="check" size={16} /> : o.letter}</span><span><Md text={o.text} /></span>
              </button>
            </li>
          );
        })}
      </ul>
      {chosen && (
        <div class={`fb ${chosen.correct ? 'is-right' : 'is-wrong'}`} role="status">
          <span class="fb-h"><span class="fb-i"><Icon name={chosen.correct ? 'check' : 'close'} size={14} /></span>{chosen.correct ? 'Right' : `Not quite. The answer is ${right.letter}.`}</span>
          {chosen.why && <p><Md text={chosen.why} /></p>}
          {!chosen.correct && right.why && <div class="fb-o"><b>Why {right.letter} is right</b><Md text={right.why} /></div>}
        </div>
      )}
      <div class="qc-foot">
        {q.hint && !pick && <button type="button" class="btn btn-quiet" aria-expanded={hint} onClick={() => setHint(!hint)}><Icon name="bulb" size={18} />{hint ? 'Hide hint' : 'Show a hint'}</button>}
        {pick && <button type="button" class="btn btn-quiet" onClick={() => { setPick(null); setHint(false); }}><Icon name="redo" size={18} />Try again</button>}
        {q.source && <span class="qc-src">{q.source}</span>}
      </div>
      {hint && !pick && <p class="hint"><Md text={q.hint} /></p>}
    </section>
  );
}
