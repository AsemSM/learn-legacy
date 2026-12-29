import { useState } from 'react';
import { FigChoice } from './FigChoice.jsx';

/** Bus, ring, star, hybrid; cut one cable and see what breaks. Opens on the bus, uncut. */
const N = 5;
const st = (x, y, cls) => <rect x={x - 16} y={y - 12} width="32" height="24" rx="4" class={`fg-box ${cls}`} />;
const L = (x1, y1, x2, y2, cls = '') => <path d={`M${x1} ${y1}L${x2} ${y2}`} class={`fg-line ${cls}`} />;
const Cut = ({ x, y }) => <g class="cutmark"><path d={`M${x - 7} ${y - 9}l14 18M${x + 7} ${y - 9}l-14 18`} /></g>;

function Bus({ cut }) {
  const xs = [140, 245, 350, 455, 560];
  return <g>{L(100, 120, cut ? 290 : 600, 120, cut ? 'is-good' : '')}{cut && L(310, 120, 600, 120, 'is-bad')}{cut && <Cut x={300} y={120} />}
    {xs.map((x, i) => <g key={i}>{L(x, 120, x, 82, cut ? (i < 2 ? 'is-good' : 'is-bad') : '')}{st(x, 70, cut ? (i < 2 ? 'is-ok' : 'is-cutoff') : '')}</g>)}</g>;
}
function Ring({ cut }) {
  const pts = Array.from({ length: N }, (_, i) => [360 + 130 * Math.cos((i / N) * 2 * Math.PI - Math.PI / 2), 118 + 78 * Math.sin((i / N) * 2 * Math.PI - Math.PI / 2)]);
  return <g>{pts.map((p, i) => { const q = pts[(i + 1) % N]; return <g key={i}>{L(p[0], p[1], q[0], q[1], cut ? 'is-bad' : '')}{cut && i === 1 && <Cut x={(p[0] + q[0]) / 2} y={(p[1] + q[1]) / 2} />}</g>; })}
    {pts.map((p, i) => <g key={i}>{st(p[0], p[1], cut ? 'is-cutoff' : '')}</g>)}</g>;
}
function Star({ cut }) {
  const pts = Array.from({ length: N }, (_, i) => [360 + 150 * Math.cos(Math.PI + (i / (N - 1)) * Math.PI), 150 + 110 * Math.sin(Math.PI + (i / (N - 1)) * Math.PI)]);
  return <g>{pts.map((p, i) => <g key={i}>{L(360, 150, p[0], p[1], cut && i === 4 ? 'is-bad' : '')}{cut && i === 4 && <Cut x={(360 + p[0]) / 2} y={(150 + p[1]) / 2} />}{st(p[0], p[1], cut ? (i === 4 ? 'is-cutoff' : 'is-ok') : '')}</g>)}
    <rect x="330" y="137" width="60" height="26" rx="5" class="fg-box is-acc" /><text x="360" y="155" class="fg-s" text-anchor="middle">Hub</text></g>;
}
function Hybrid({ cut }) {
  const sp = [[220, 70], [220, 170]], bx = [450, 520, 590];
  return <g>{sp.map((p, i) => <g key={i}>{L(330, 120, p[0], p[1])}{st(p[0], p[1], cut ? 'is-ok' : '')}</g>)}
    {L(390, 120, cut ? 480 : 640, 120, '')}{cut && L(500, 120, 640, 120, 'is-bad')}{cut && <Cut x={490} y={120} />}
    {bx.map((x, i) => <g key={i}>{L(x, 120, x, 82, cut && i > 0 ? 'is-bad' : '')}{st(x, 70, cut ? (i > 0 ? 'is-cutoff' : 'is-ok') : '')}</g>)}
    <rect x="330" y="107" width="60" height="26" rx="5" class="fg-box is-acc" /><text x="360" y="125" class="fg-s" text-anchor="middle">Hub</text>
    <text x="545" y="160" class="fg-m" text-anchor="middle">a bus on one port</text></g>;
}
const T = { bus: [Bus, 'The bus is split: stations on the two sides can no longer reach each other.'], ring: [Ring, 'The loop is broken: the whole ring stops.'],
  star: [Star, 'Only the station on the cut cable is lost. The others still reach each other through the hub.'], hybrid: [Hybrid, 'Only the part behind the cut is lost: here, the far end of the bus.'] };

export function TopologyCut() {
  const [t, setT] = useState('bus');
  const [cut, setCut] = useState(false);
  const [F, msg] = T[t];
  return (
    <div class="fgw">
      <svg class="fg" viewBox={`0 0 720 ${t === 'star' || t === 'ring' ? 210 : 190}`} role="img" aria-label={`${t} topology${cut ? `, one cable cut. ${msg}` : ''}`}><F cut={cut} /></svg>
      <div class="fg-ctl fg-row">
        <FigChoice label="Topology" value={t} onChange={(v) => { setT(v); setCut(false); }} options={[['bus', 'Bus'], ['ring', 'Ring'], ['star', 'Star'], ['hybrid', 'Hybrid']]} />
        <button type="button" class="btn btn-secondary" aria-pressed={cut} onClick={() => setCut(!cut)}>{cut ? 'Repair the cable' : 'Cut a cable'}</button>
      </div>
      <p class="fg-read" aria-live="polite">{cut ? msg : 'Choose a topology, then cut one cable to see what breaks.'}</p>
    </div>
  );
}
