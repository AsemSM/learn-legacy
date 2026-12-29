/** The professor's Common LAN Topologies: every modern LAN is stars around switches. */
const Sw = ({ x, y }) => <g><rect x={x - 30} y={y - 13} width="60" height="26" rx="5" class="fg-box is-acc" /><text x={x} y={y + 4.5} class="fg-s" text-anchor="middle">Switch</text></g>;
const St = ({ x, y }) => <rect x={x - 11} y={y - 9} width="22" height="18" rx="3" class="fg-box" />;
const ln = (a, b) => <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} class="fg-line" />;
function star(cx, cy, dy = 56, sp = 34) {
  const ss = [[cx - sp, cy + dy], [cx, cy + dy], [cx + sp, cy + dy]];
  return <g>{ss.map((s, i) => <g key={i}>{ln([cx, cy + 13], [s[0], s[1] - 9])}<St x={s[0]} y={s[1]} /></g>)}<Sw x={cx} y={cy} /></g>;
}
export function LanTopologies() {
  return (
    <svg class="fg" viewBox="0 0 720 230" role="img" aria-label="a. Point-to-point, b. Star, c. Two stars joined by a link, d. Hierarchy of stars.">
      <g>{ln([40, 110], [110, 110])}<St x={40} y={110} /><St x={110} y={110} /><text x="75" y="214" class="fg-m" text-anchor="middle">a. Point-to-point</text></g>
      <g>{star(200, 80)}<text x="200" y="214" class="fg-m" text-anchor="middle">b. Star</text></g>
      <g>{ln([315, 80], [425, 80])}{star(315, 80)}{star(425, 80)}<text x="370" y="214" class="fg-m" text-anchor="middle">c. Two stars</text></g>
      <g>{ln([600, 40], [545, 100])}{ln([600, 40], [655, 100])}<Sw x={600} y={40} />{star(545, 100, 52, 28)}{star(655, 100, 52, 28)}<text x="600" y="214" class="fg-m" text-anchor="middle">d. Hierarchy of stars</text></g>
    </svg>
  );
}
