import { useRef, useState, useLayoutEffect } from 'react';

export const PAD = 6; // px the stroke reaches past the text on each side; the rough ends live inside it

/** Rough stroke path in real pixels, so the jagged ends stay a fixed size however long the line is. */
export function stroke(w, h, seed) {
  const r = (k) => { const x = Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const top = (k) => h * (0.06 + r(k) * 0.06), bot = (k) => h * (0.94 - r(k + 9) * 0.06);
  return `M${PAD * 0.6} ${top(1)} C${w * 0.3} ${top(2) - 1} ${w * 0.7} ${top(3) + 1} ${w - PAD * 0.5} ${top(4)}`
    + ` L${w - r(5) * 2} ${h * 0.32} L${w - PAD * 0.4} ${h * 0.5} L${w - r(6) * 2} ${h * 0.72} L${w - PAD * 0.7} ${bot(7)}`
    + ` C${w * 0.7} ${bot(8) + 1} ${w * 0.3} ${bot(9) - 1} ${PAD * 0.5} ${bot(10)}`
    + ` L${r(11) * 2} ${h * 0.7} L${PAD * 0.5} ${h * 0.5} L${r(12) * 2} ${h * 0.28} Z`;
}

/**
 * Yellow rough marker that follows each wrapped line: its own stroke per line box, drawn behind the text.
 * Falls back to a cloned CSS background until it has measured.
 * @param {{children:any}} p
 */
export function Marker({ children }) {
  const ref = useRef(null);
  const [lines, setLines] = useState(null);
  useLayoutEffect(() => {
    const el = ref.current, host = el && el.offsetParent;
    if (!el || !host) return;
    const measure = () => {
      const h = host.getBoundingClientRect();
      setLines([...el.getClientRects()].filter((r) => r.width > 2)
        .map((r) => ({ x: r.left - h.left - PAD, y: r.top - h.top, w: r.width + PAD * 2, h: r.height })));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    document.fonts && document.fonts.ready.then(measure);
    return () => ro.disconnect();
  }, []);
  return (
    <mark ref={ref} class={`mk${lines ? ' is-drawn' : ''}`}>
      {children}
      {lines && lines.map((l, i) => (
        <svg key={i} class="mk-line" aria-hidden="true" width={l.w} height={l.h} viewBox={`0 0 ${l.w} ${l.h}`}
          style={{ left: `${l.x}px`, top: `${l.y}px`, animationDelay: `${i * 90}ms` }}>
          <path d={stroke(l.w, l.h, i + 1)} />
        </svg>
      ))}
    </mark>
  );
}
