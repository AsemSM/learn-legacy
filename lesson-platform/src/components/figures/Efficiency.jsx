import { useState } from 'react';
import { FigChoice } from './FigChoice.jsx';

/** Cable against one frame's length on the wire: a = how many frames fit on the medium; efficiency = 1 / (1 + 6.4a). Opens on 2500 m, 512 bits, 10 Mbps. */
const S = 2e8;
const fmt = (v, d = 1) => v.toLocaleString('en-US', { maximumFractionDigits: d });
export function Efficiency({ start = 2500 }) {
  const [len, setLen] = useState(start);
  const [bits, setBits] = useState('512');
  const [rate, setRate] = useState('10');
  const R = +rate * 1e6, F = +bits;
  const tp = len / S, tt = F / R, a = tp / tt, eff = 1 / (1 + 6.4 * a);
  const frameM = tt * S, max = Math.max(len, frameM), W = 440, sc = (m) => Math.max(2, (m / max) * W);
  return (
    <div class="fgw">
      <svg class="fg" viewBox="0 0 720 170" role="img" aria-label={`Cable ${len} m, one frame is ${fmt(frameM, 0)} m long on the wire; a = ${a.toFixed(3)}; efficiency ${(eff * 100).toFixed(1)} percent.`}>
        <text x="20" y="44" class="fg-m">cable</text>
        <rect x="120" y="30" width={sc(len)} height="20" rx="4" class="eff-cable" />
        <text x={130 + sc(len)} y="45" class="fg-s">{fmt(len, 0)} m</text>
        <text x="20" y="94" class="fg-m">one frame</text>
        <rect x="120" y="80" width={sc(frameM)} height="20" rx="4" class="eff-frame" />
        <text x={130 + sc(frameM)} y="95" class="fg-s">{fmt(frameM, 0)} m on the wire</text>
        <text x="20" y="144" class="fg-m">efficiency</text>
        <rect x="120" y="130" width={W} height="20" rx="4" class="eff-track" />
        <rect x="120" y="130" width={W * eff} height="20" rx="4" class="eff-bar" />
        <text x={130 + W * eff} y="145" class="fg-t">{(eff * 100).toFixed(1)}%</text>
      </svg>
      <div class="fg-ctl">
        <label class="fg-slider"><span>Cable length</span><input type="range" min="100" max="5000" step="100" value={len} onInput={(e) => setLen(+e.currentTarget.value)} aria-valuetext={`${len} metres`} /><output>{fmt(len, 0)} m</output></label>
        <div class="fg-row fg-ctl-row">
          <FigChoice label="Frame size" value={bits} onChange={setBits} options={[['512', '512 bits'], ['12144', '12,144 bits']]} />
          <FigChoice label="Rate" value={rate} onChange={setRate} options={[['10', '10 Mbps'], ['100', '100 Mbps'], ['1000', '1 Gbps']]} />
        </div>
        <p class="fg-read">Propagation = {fmt(len, 0)} ÷ (2 × 10⁸) = <b>{fmt(tp * 1e6, 2)} µs</b>. Transmission = {fmt(F, 0)} ÷ {rate === '1000' ? '10⁹' : rate === '100' ? '10⁸' : '10⁷'} = <b>{fmt(tt * 1e6, 2)} µs</b>. a = <b>{a.toFixed(3)}</b>. Efficiency = 1 ÷ (1 + 6.4 × {a.toFixed(3)}) = <b>{(eff * 100).toFixed(1)}%</b>.</p>
      </div>
    </div>
  );
}
