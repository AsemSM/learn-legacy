import { useState, useRef } from 'react';

/**
 * Space-time figure: A at the left, B at distance d, time runs down. 64 bytes at 10 Mbps, so A sends for 51.2 us; S = 2x10^8 m/s.
 * B starts just before A's first bit reaches it. Opens at d = 5120 m (dmax). One handle: drag B (or arrow keys).
 */
const XA = 90, XMAX = 640, DMAX = 7000, Y0 = 70, YS = 2.1, TX = 51.2;
const xOf = (d) => XA + (d / DMAX) * (XMAX - XA), yOf = (t) => Y0 + t * YS;
export function CollisionSpaceTime({ start = 5120 }) {
  const [d, setD] = useState(start);
  const svg = useRef(null), drag = useRef(false);
  const set = (v) => setD(Math.max(1000, Math.min(DMAX, Math.round(v / 10) * 10)));
  const fromEvent = (e) => { const p = svg.current.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.current.getScreenCTM().inverse()); set(((q.x - XA) / (XMAX - XA)) * DMAX); };
  const tp = d / 200, back = 2 * tp, xb = xOf(d), heard = back <= TX + 0.01, exact = Math.abs(back - TX) < 0.6;
  const key = (e) => { const k = { ArrowRight: 100, ArrowUp: 100, ArrowLeft: -100, ArrowDown: -100 }[e.key]; if (k) { e.preventDefault(); set(d + (e.shiftKey ? k * 10 : k)); } };
  return (
    <div class="fgw">
      <svg ref={svg} class="fg st" viewBox="0 0 720 350" role="img" aria-label={`B at ${d} m. B's frame reaches A at ${back.toFixed(1)} microseconds; A stops sending at 51.2. ${heard ? 'A hears the collision.' : 'A never finds out.'}`}
        onPointerMove={(e) => drag.current && fromEvent(e)} onPointerUp={() => { drag.current = false; }} onPointerLeave={() => { drag.current = false; }}>
        <path d={`M${XA} ${Y0}V${yOf(118)}`} class="fg-line is-faint" />
        <path d={`M${xb} ${Y0}V${yOf(118)}`} class="fg-line is-faint" />
        <text x={XA} y="34" class="fg-t" text-anchor="middle">A</text>
        <text x={XA - 14} y={yOf(116)} class="fg-m" text-anchor="end">time</text>
        <path d={`M${XA - 14} ${yOf(100)}v12m-4 -5l4 5 4-5`} class="fg-line" />
        {/* A's frame: amber band from A toward B */}
        <path d={`M${XA} ${yOf(0)}L${xb} ${yOf(tp)}L${xb} ${yOf(Math.min(tp + TX, 130))}L${XA} ${yOf(TX)}Z`} class="st-a" />
        {/* B's frame: blue band from B back toward A */}
        <path d={`M${xb} ${yOf(tp)}L${XA} ${yOf(back)}L${XA} ${yOf(back + TX * 0.35)}L${xb} ${yOf(tp + TX * 0.35)}Z`} class="st-b" />
        <path d={`M${XA - 30} ${yOf(TX)}h30`} class="fg-line" />
        <text x={XA - 34} y={yOf(TX) + 4} class="fg-m" text-anchor="end">51.2 µs</text>
        <path d={`M${XA - 6} ${yOf(back)}h12`} class={heard ? 'fg-line is-good' : 'fg-line is-bad'} />
        <path d={`M${XA - 52} ${yOf(0)}v${back * YS}`} class="fg-line is-acc" />
        <text x={XA - 58} y={yOf(back / 2) + 4} class="fg-t is-acc" text-anchor="end">2d/S</text>
        <circle cx={XA} cy={yOf(back)} r="4.5" class={heard ? 'st-dot is-good' : 'st-dot is-bad'} />
        <text x={XA} y={yOf(128) + 6} class={heard ? 'fg-t is-good' : 'fg-t is-bad'}>{exact ? "B's frame arrives as A's last bit leaves: the limit" : heard ? 'A is still sending when B\'s frame arrives: it hears the collision' : 'A stopped at 51.2 µs before B\'s frame arrived: it never finds out'}</text>
        <text x={(XA + xb) / 2} y="34" class="fg-m" text-anchor="middle">d = {d.toLocaleString('en-US')} m</text>
        <path d={`M${XA} ${Y0 - 14}H${xb}`} class="fg-line" />
        <g class="st-h" tabindex="0" role="slider" aria-label="Distance from A to B" aria-valuemin={1000} aria-valuemax={DMAX} aria-valuenow={d} aria-valuetext={`${d} metres`}
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); fromEvent(e); }} onKeyDown={key}>
          <circle cx={xb} cy={Y0 - 14} r="22" class="st-hit" />
          <circle cx={xb} cy={Y0 - 14} r="13" class="st-knob" />
          <text x={xb} y={Y0 - 9.5} class="fg-t st-kt" text-anchor="middle">B</text>
        </g>
      </svg>
      <p class="fg-read">Drag <b>B</b> along the cable. A's frame lasts 512 ÷ 10⁷ = <b>51.2 µs</b>; B's frame reaches A after 2d/S = 2 × {d.toLocaleString('en-US')} ÷ (2 × 10⁸) = <b>{back.toFixed(1)} µs</b>. Rule: F<sub>min</sub>/R ≥ 2·d<sub>max</sub>/S, so d<sub>max</sub> = 5120 m.</p>
    </div>
  );
}
