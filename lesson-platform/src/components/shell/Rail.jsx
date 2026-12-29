import { Outline } from './Outline.jsx';
/** Desktop side rail. Collapses to nothing; the top bar button brings it back. */
export function Rail({ open, ...p }) {
  return <aside class={`rail${open ? '' : ' is-closed'}`} aria-label="Contents" inert={!open || undefined}><Outline {...p} /></aside>;
}
