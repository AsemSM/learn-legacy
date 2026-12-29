/** Small label or toggle. @param {{children:any, tone?:'plain'|'good'|'bad'|'amber'|'accent', pressed?:boolean, onClick?:()=>void}} p */
export function Chip({ children, tone = 'plain', pressed, onClick }) {
  const cls = `chip chip-${tone}`;
  return onClick
    ? <button type="button" class={cls} aria-pressed={!!pressed} onClick={onClick}>{children}</button>
    : <span class={cls}>{children}</span>;
}
