import { useState } from 'react';
import { FigChoice } from './FigChoice.jsx';

/** A has 12,000 bytes, B one 64-byte frame, at 10 Mbps. The maximum data per frame decides how long B waits. Opens on 1500. */
const A_DATA = 12000, R = 1e7;
const ms = (bytes) => (bytes * 8) / R * 1000;
export function TakingTurns() {
  const [mx, setMx] = useState('1500');
  const cap = mx === 'none' ? A_DATA : +mx;
  const frames = []; for (let left = A_DATA; left > 0; left -= cap) frames.push(Math.min(cap, left) + 18);
  const order = [frames[0], 'B', ...frames.slice(1)];
  const total = frames.reduce((n, f) => n + f, 0), W = 570, BW = 30, sc = (b) => (b / total) * W;
  let x = 60;
  const wait = ms(frames[0]);
  return (
    <div class="fgw">
      <svg class="fg" viewBox="0 0 720 150" role="img" aria-label={`Maximum ${mx === 'none' ? 'none' : mx + ' bytes'}: A sends ${frames.length} frame(s); B waits ${wait.toFixed(2)} ms.`}>
        <text x="20" y="20" class="fg-m">the shared cable, time →</text>
        {order.map((f, i) => {
          const isB = f === 'B', w = isB ? BW : sc(f), x0 = x; x += w;
          return <g key={i}><rect x={x0} y="40" width={Math.max(w - 1, 2)} height="40" class={isB ? 'tt-b' : 'tt-a'} />
            {(isB || w > 36) && <text x={x0 + w / 2} y="65" class="fg-s" text-anchor="middle">{isB ? 'B' : 'A'}</text>}</g>;
        })}
        <path d={`M60 100h${sc(frames[0])}`} class="fg-line is-acc" />
        <path d={`M60 94v12M${60 + sc(frames[0])} 94v12`} class="fg-line is-acc" />
        <text x="60" y="126" class="fg-t is-acc">B waits {wait.toFixed(2)} ms</text>
      </svg>
      <div class="fg-ctl fg-row">
        <FigChoice label="Most data per frame" value={mx} onChange={setMx} options={[['1500', '1500 bytes'], ['4000', '4000 bytes'], ['none', 'No maximum']]} />
      </div>
      <p class="fg-read" aria-live="polite">A's first frame is {frames[0].toLocaleString('en-US')} bytes = {(frames[0] * 8).toLocaleString('en-US')} bits, so it lasts <b>{wait.toFixed(2)} ms</b> at 10 Mbps. {mx === 'none' ? 'With no maximum, A holds the cable for the whole transfer.' : `A sends ${frames.length} frames and B gets a turn after the first.`}</p>
    </div>
  );
}
