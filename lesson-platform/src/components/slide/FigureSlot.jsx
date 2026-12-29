import { figures } from '../figures/registry.js';
/** Labelled frame for a figure or model not built yet: shows what it will show. @param {{name?:string, caption?:string, desc?:string, labels?:string[], children?:any}} p */
export function FigureSlot({ name, caption, desc, labels, children }) {
  const F = name && figures[name];
  if (F) return <figure class="fig"><F />{caption && <figcaption>{caption}</figcaption>}</figure>;
  if (children) return <figure class="fig">{children}{caption && <figcaption>{caption}</figcaption>}</figure>;
  return (
    <figure class="fig fig-frame">
      <div class="fig-empty">
        <span class="fig-tag">Figure{name ? `: ${name}` : ''}</span>
        {desc && <p class="fig-desc">{desc}</p>}
        {labels && <span class="fig-labels">{labels.map((l, i) => <span key={i}>{l}</span>)}</span>}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
