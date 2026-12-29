import { Ring } from '../shared/Ring.jsx';

/** One section: ring, name, a dot per slide. The section holding the current slide lists its slides. */
export function RailSection({ chId, section, done, current, onPick }) {
  const keys = section.slides.map((x) => `${chId}-${x.id}`);
  const n = keys.filter((k) => done.has(k)).length;
  const open = section.slides.some((x) => x.id === current);
  return (
    <li class={`rsec${open ? ' is-open' : ''}`}>
      <a class="rsec-h" href={`#${chId}-${section.slides[0].id}`} onClick={onPick}>
        <Ring value={n / keys.length} label={`${n} of ${keys.length} done`} />
        <span class="rsec-t">{section.title}</span>
        <span class="dots" aria-hidden="true">
          {section.slides.map((x, i) => <i key={x.id} class={`${done.has(keys[i]) ? 'is-done' : ''}${x.id === current ? ' is-cur' : ''}`} />)}
        </span>
      </a>
      {open && (
        <ol class="rsec-slides">
          {section.slides.map((x) => (
            <li key={x.id}><a href={`#${chId}-${x.id}`} onClick={onPick} aria-current={x.id === current ? 'page' : undefined}
              class={done.has(`${chId}-${x.id}`) ? 'is-done' : ''}>{x.title}</a></li>
          ))}
        </ol>
      )}
    </li>
  );
}
