import { useState } from 'react';

/** Same minimum frame at 10 Mb/s, 100 Mb/s and 1 Gb/s: dmax = Fmin x S / 2R, drawn to scale. Opens on 64 bytes (512 bits). */
const RATES = [['10 Mb/s', 1e7], ['100 Mb/s', 1e8], ['1 Gb/s', 1e9]];
const fmt = (v) => v.toLocaleString('en-US', { maximumFractionDigits: 1 });
export function TenTimesFaster({ start = 64 }) {
  const [fb, setFb] = useState(start);
  const F = fb * 8, d = RATES.map(([, R]) => (F * 2e8) / (2 * R)), W = 440;
  return (
    <div class="fgw">
      <svg class="fg" viewBox="0 0 720 190" role="img" aria-label={RATES.map(([n], i) => `${n}: ${fmt(d[i])} m`).join(', ')}>
        {RATES.map(([n], i) => {
          const w = Math.max(3, (d[i] / d[0]) * W), y = 30 + i * 56;
          return <g key={n}>
            <text x="20" y={y + 5} class="fg-t">{n}</text>
            <path d={`M130 ${y}h${w}`} class="bus-line" />
            <path d={`M130 ${y - 8}v16M${130 + w} ${y - 8}v16`} class="fg-line" />
            <text x={140 + w} y={y + 5} class="fg-s">d<tspan dy="3" font-size="9">max</tspan><tspan dy="-3"> = {fmt(d[i])} m</tspan></text>
          </g>;
        })}
        <text x="130" y="182" class="fg-m">same frame, {fmt(F)} bits: 10 times faster means a 10 times shorter cable</text>
      </svg>
      <div class="fg-ctl">
        <label class="fg-slider"><span>Minimum frame</span><input type="range" min="64" max="512" step="8" value={fb} onInput={(e) => setFb(+e.currentTarget.value)} aria-valuetext={`${fb} bytes`} /><output>{fb} bytes</output></label>
        <p class="fg-read">d<sub>max</sub> = F<sub>min</sub> × S ÷ 2R = {fmt(F)} × 2 × 10⁸ ÷ (2 × 10⁷) = <b>{fmt(d[0])} m</b> at 10 Mb/s.</p>
      </div>
    </div>
  );
}
