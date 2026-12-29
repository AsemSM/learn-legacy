import { useLayoutEffect } from 'react';
import { stroke, PAD } from './Marker.jsx';

const NS = 'http://www.w3.org/2000/svg';

/** Draws the per-line marker strokes for every <mark> inside an HTML block (content from Markdown). */
export function useMarks(ref, dep) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const marks = [...root.querySelectorAll('mark')];
    if (!marks.length) return;
    const draw = () => marks.forEach((el) => {
      const host = el.offsetParent;
      if (!host) return;
      el.querySelectorAll('.mk-line').forEach((n) => n.remove());
      el.classList.add('mk', 'is-drawn');
      const h = host.getBoundingClientRect();
      [...el.getClientRects()].filter((r) => r.width > 2).forEach((r, i) => {
        const w = r.width + PAD * 2, hh = r.height;
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('class', 'mk-line'); svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('width', w); svg.setAttribute('height', hh); svg.setAttribute('viewBox', `0 0 ${w} ${hh}`);
        svg.style.cssText = `left:${r.left - h.left - PAD}px;top:${r.top - h.top}px;animation-delay:${i * 90}ms`;
        const p = document.createElementNS(NS, 'path'); p.setAttribute('d', stroke(w, hh, i + 1));
        svg.appendChild(p); el.appendChild(svg);
      });
    });
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(root);
    document.fonts && document.fonts.ready.then(draw);
    return () => ro.disconnect();
  }, [dep]);
}
