import { useState, useRef } from 'react';

/** 12 computers on one 10 Mbps bus. The bridge sits in a gap (opens between 6 and 7); drag it, arrow keys move it, Escape takes it out. */
const N = 12, X0 = 60, DX = 54, BUS = 130;
const sx = (i) => X0 + i * DX;
const gx = (k) => (sx(k - 1) + sx(k)) / 2; // gap after station k (1..11)
export function BridgeDomains({ start = 6 }) {
  const [k, setK] = useState(start); // 0 = no bridge
  const svg = useRef(null), drag = useRef(false);
  const doms = k ? [k, N - k] : [N];
  const fromEvent = (e) => {
    const p = svg.current.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.current.getScreenCTM().inverse());
    if (q.y < 40 || q.y > 230) return setK(0);
    setK(Math.max(1, Math.min(N - 1, Math.round((q.x - X0) / DX + 0.5))));
  };
  const key = (e) => {
    if (e.key === 'Escape') { setK(0); e.preventDefault(); }
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) { e.preventDefault(); setK(Math.max(1, Math.min(N - 1, (k || 6) + (k ? d : 0)))); }
  };
  let first = 0;
  return (
    <div class="fgw">
      <svg ref={svg} class="fg st" viewBox="0 0 720 250" role="img" aria-label={k ? `Bridge between stations ${k} and ${k + 1}: domains of ${k} and ${N - k} stations.` : 'No bridge: one collision domain of 12 stations, 0.83 Mbps each.'}
        onPointerMove={(e) => drag.current && fromEvent(e)} onPointerUp={() => { drag.current = false; }}>
        {doms.map((n, i) => {
          const a = first, b = first + n - 1; first += n;
          return <g key={i}>
            <rect x={sx(a) - 22} y="52" width={sx(b) - sx(a) + 44} height="118" rx="12" class="dom" />
            <text x={(sx(a) + sx(b)) / 2} y="196" class="fg-t" text-anchor="middle">{n} station{n > 1 ? 's' : ''}, {(10 / n).toFixed(2).replace(/\.?0+$/, '')} Mbps each</text>
          </g>;
        })}
        <path d={`M${X0 - 30} ${BUS}H${sx(N - 1) + 30}`} class="fg-line" />
        {Array.from({ length: N }, (_, i) => <g key={i}><path d={`M${sx(i)} ${BUS}V96`} class="fg-line" /><rect x={sx(i) - 14} y="72" width="28" height="24" rx="4" class="fg-box" /><text x={sx(i)} y="89" class="fg-s" text-anchor="middle">{i + 1}</text></g>)}
        <g class="st-h" tabindex="0" role="slider" aria-label="Bridge position" aria-valuemin={0} aria-valuemax={11} aria-valuenow={k} aria-valuetext={k ? `between ${k} and ${k + 1}` : 'not on the cable'}
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); }} onKeyDown={key}>
          {k ? <g><rect x={gx(k) - 13} y={BUS - 20} width="26" height="40" rx="5" class="bridge" /><text x={gx(k)} y={BUS + 34} class="fg-s" text-anchor="middle">Bridge</text></g>
            : <g><rect x="340" y="214" width="40" height="26" rx="5" class="bridge" /><text x="390" y="232" class="fg-m">Bridge (off the cable)</text></g>}
        </g>
      </svg>
      <div class="fg-ctl fg-row">
        <p class="fg-read">{k ? <>Each station gets 10 Mbps ÷ the stations in its domain: <b>10 ÷ {k} = {(10 / k).toFixed(2)}</b> and <b>10 ÷ {N - k} = {(10 / (N - k)).toFixed(2)} Mbps</b>.</> : <>One collision domain: <b>10 ÷ 12 = 0.83 Mbps</b> each.</>}</p>
        <button type="button" class="btn btn-quiet" onClick={() => setK(k ? 0 : 6)}>{k ? 'Take the bridge out' : 'Put the bridge back'}</button>
      </div>
    </div>
  );
}
