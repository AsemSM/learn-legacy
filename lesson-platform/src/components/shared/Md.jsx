import { Marker } from './Marker.jsx';
/** Tiny inline markdown: **bold**, ==marker==, `code`. Enough for stubs; real content will use a full parser. @param {{text:string}} p */
export function Md({ text = '' }) {
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`)/g);
  return <>{parts.map((s, i) => s.startsWith('**') ? <b key={i}>{s.slice(2, -2)}</b>
    : s.startsWith('==') ? <Marker key={i}>{s.slice(2, -2)}</Marker>
    : s.startsWith('`') ? <code key={i}>{s.slice(1, -1)}</code> : s)}</>;
}
