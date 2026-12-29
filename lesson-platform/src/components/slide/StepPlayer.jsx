import { useState, useEffect } from 'react';
import { Icon } from '../shared/Icon.jsx';
import { steppedFigures } from '../figures/registry.js';

/** Opens with every step visible. Step through shows one at a time; Play advances on its own. @param {{steps:string[]}} p */
export function StepPlayer({ steps, html, figure }) {
  const F = figure && steppedFigures[figure];
  const [at, setAt] = useState(-1); // -1 means all steps shown
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    if (at >= steps.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setAt((n) => n + 1), 1600);
    return () => clearTimeout(t);
  }, [playing, at]);
  const all = at < 0;
  return (
    <section class="steps">
      {F && <div class="steps-fig"><F at={at} /></div>}
      <ol>
        {steps.map((s, i) => (
          <li key={i} class={all || i <= at ? (i === at ? 'is-cur' : 'is-on') : 'is-off'}><span class="step-n">{i + 1}</span>{html ? <span dangerouslySetInnerHTML={{ __html: s }} /> : <span>{s}</span>}</li>
        ))}
      </ol>
      <div class="steps-ctl">
        {all ? <>
          <button type="button" class="btn btn-secondary" onClick={() => setAt(0)}>Step through</button>
          <button type="button" class="btn btn-quiet" onClick={() => { setAt(0); setPlaying(true); }}><Icon name="play" size={18} />Play</button>
        </> : <>
          <button type="button" class="btn btn-quiet btn-icon" disabled={at === 0} onClick={() => { setPlaying(false); setAt(at - 1); }} aria-label="Previous step"><Icon name="back" /></button>
          <span class="steps-pos">Step {at + 1} of {steps.length}</span>
          <span class="steps-bar" aria-hidden="true">{steps.map((_, i) => <i key={i} class={i <= at ? 'is-on' : ''} />)}</span>
          <button type="button" class="btn btn-secondary btn-icon" disabled={at === steps.length - 1} onClick={() => { setPlaying(false); setAt(at + 1); }} aria-label="Next step"><Icon name="next" /></button>
          <button type="button" class="btn btn-quiet btn-icon" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'}><Icon name={playing ? 'pause' : 'play'} /></button>
          <button type="button" class="btn btn-quiet" onClick={() => { setPlaying(false); setAt(-1); }}>Show all</button>
        </>}
      </div>
    </section>
  );
}
