import { NumberStrip } from './NumberStrip.jsx';
import { Icon } from '../shared/Icon.jsx';
import { Button } from '../shared/Button.jsx';
import { Chip } from '../shared/Chip.jsx';
import { Html } from '../shared/Html.jsx';
import { Answer } from './kinds/Answer.jsx';
import { md } from '../../content/load.js';

/** One book question: number strip, prompt, the answer area for its kind, source, mark and next. */
export function QuestionPage({ s, at, store }) {
  const qs = s.questions, q = qs[at - 1], base = `#practice-${s.chapter}-${s.section}`;
  const state = Object.fromEntries(qs.map((x, i) => [i + 1, store.res[x.id]]).filter(([, v]) => v));
  if (!q) return null;
  return (
    <main class="page page-narrow">
      <a class="backlink" href={base}><Icon name="back" size={18} />{s.title}</a>
      <NumberStrip n={qs.length} at={at} state={state} hrefFor={(i) => `${base}-${i}`} />
      <section class="qc qp" aria-label={`Question ${at} of ${qs.length}`}>
        <span class="qp-meta"><span class="qc-l">Question {at} of {qs.length} · {q.num}</span>{q.key && <Chip tone="amber">Key{q.keyNote ? `: ${q.keyNote}` : ''}</Chip>}</span>
        <Html class="prose qp-prompt" html={md(q.prompt)} />
        {q.book && <details class="qp-book"><summary>Book wording</summary><p>{q.book}</p></details>}
        <Answer key={q.id} q={q} onGraded={(ok) => store.grade(q.id, ok)} />
        {q.src && <span class="qc-src">Source: {q.src}</span>}
      </section>
      <div class="qp-foot">
        <button type="button" class="btn btn-quiet" aria-pressed={store.mark.has(q.id)} onClick={() => store.toggleMark(q.id)}><Icon name="flag" size={18} />{store.mark.has(q.id) ? 'Marked' : 'Mark for later'}</button>
        <Button kind="primary" iconEnd="next" href={at < qs.length ? `${base}-${at + 1}` : base}>{at < qs.length ? 'Next question' : 'Finish section'}</Button>
      </div>
    </main>
  );
}
