import { useState } from 'react';

/** Clock, data, Manchester (G. E. Thomas), Manchester (IEEE 802.3), differential Manchester for typed bits. Opens on 1 0 1 0 0 1 1 1 0 0 1. */
const ROWS = ['Clock', 'Data', 'Manchester (G. E. Thomas)', 'Manchester (IEEE 802.3)', 'Differential Manchester'];
export function Manchester({ start = '10100111001' }) {
  const [txt, setTxt] = useState(start);
  const bits = txt.replace(/[^01]/g, '').slice(0, 16);
  const n = bits.length, X0 = 200, W = Math.min(44, 500 / Math.max(n, 1)), H = 22, GAP = 50;
  const top = (r) => 26 + r * GAP + (r > 1 ? 10 : 0), HT = top(4) + H + 16;
  const seqs = [[], [], [], [], []]; let lv = 0;
  for (const c of bits) {
    const v = +c; seqs[0].push(1, 0); seqs[1].push(v, v); seqs[2].push(v ? 1 : 0, v ? 0 : 1); seqs[3].push(v ? 0 : 1, v ? 1 : 0);
    if (!v) lv = 1 - lv; seqs[4].push(lv, 1 - lv); lv = 1 - lv;
  }
  const path = (s, r) => {
    const y = (l) => top(r) + (l ? 0 : H);
    let d = `M${X0} ${y(r === 4 ? 0 : s[0])}L${X0} ${y(s[0])}`;
    s.forEach((l, j) => { const x = X0 + (j * W) / 2; if (j > 0 && l !== s[j - 1]) d += `L${x} ${y(l)}`; d += `L${x + W / 2} ${y(l)}`; });
    return d;
  };
  return (
    <div class="fgw">
      <svg class="fg" viewBox={`0 0 ${X0 + n * W + 12} ${HT}`} role="img" aria-label={`Encodings of ${bits.split('').join(' ')}`}>
        {Array.from({ length: n + 1 }, (_, k) => <path key={'b' + k} d={`M${X0 + k * W} 14V${HT - 4}`} class="fg-line is-faint" />)}
        {Array.from({ length: n }, (_, k) => <path key={'m' + k} d={`M${X0 + k * W + W / 2} 14V${HT - 4}`} class="fg-line is-dash" />)}
        {bits.split('').map((c, k) => <text key={'t' + k} x={X0 + k * W + W / 2} y="12" class="fg-s fg-mono" text-anchor="middle">{c}</text>)}
        {ROWS.map((r, i) => <g key={r}><text x="0" y={top(i) + H / 2 + 5} class={i < 2 ? 'fg-m' : 'fg-t'}>{r}</text>
          {n > 0 && <path d={path(seqs[i], i)} class={i < 2 ? 'wave is-ref' : 'wave'} />}</g>)}
      </svg>
      <div class="fg-ctl">
        <label class="fg-slider fg-bits"><span>Bits</span><input type="text" inputMode="numeric" value={txt} maxLength={16} onInput={(e) => setTxt(e.currentTarget.value)} aria-describedby="mch-help" /></label>
        <p class="fg-read" id="mch-help">Both Manchester rows flip in the <b>middle</b> of every bit (dashed lines). IEEE 802.3: 1 is low then high, 0 is high then low; G. E. Thomas is the opposite. Differential: a flip at the <b>start</b> means 0, no flip means 1.</p>
      </div>
    </div>
  );
}
