import { marked } from 'marked';
import { RememberBox } from './RememberBox.jsx';

function Check({ c }) {
  return (
    <div class="check">
      <p dangerouslySetInnerHTML={{ __html: marked.parseInline(c.q) }} />
      <ol class="opts">
        {c.options.map((o, i) => <li key={i}><span class="let">{'ABCD'[i]}</span>{o}</li>)}
      </ol>
    </div>
  );
}

export function SlideView({ slide }) {
  const { meta, body } = slide;
  return (
    <article class="slide">
      {meta.label && <div class="label">{meta.label}</div>}
      <h1>{meta.title}</h1>
      {(meta.checks || []).map((c, i) => <Check key={i} c={c} />)}
      {body.trim() && <div class="body" dangerouslySetInnerHTML={{ __html: marked.parse(body) }} />}
      {meta.figure && <div class="fig-slot">Figure: {meta.figure.name}</div>}
      <RememberBox text={meta.remember} />
    </article>
  );
}
