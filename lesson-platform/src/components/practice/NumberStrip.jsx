/** Question numbers with state. Only shown when there are 2 or more. @param {{n:number, at:number, state:Record<number,'right'|'wrong'>, hrefFor:(i:number)=>string}} p */
export function NumberStrip({ n, at, state = {}, hrefFor }) {
  if (n < 2) return null;
  return (
    <nav class="nstrip" aria-label="Questions">
      {Array.from({ length: n }, (_, i) => i + 1).map((i) => (
        <a key={i} href={hrefFor(i)} class={state[i] ? `is-${state[i]}` : ''} aria-current={i === at ? 'page' : undefined}
          aria-label={`Question ${i}${state[i] ? `, ${state[i]}` : ''}`}>{i}</a>
      ))}
    </nav>
  );
}
