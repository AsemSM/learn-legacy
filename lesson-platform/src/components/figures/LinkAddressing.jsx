/** Alice to Bob over three links: the frame is rebuilt on every link, the packet inside never changes. at = -1 shows all links. */
const NODES = [
  { x: 70, name: 'Alice', sub: 'N1 / L1' }, { x: 270, name: 'R1', sub: 'L2 | L4', r: true },
  { x: 470, name: 'R2', sub: 'L5 | L7', r: true }, { x: 650, name: 'Bob', sub: 'N8 / L8' },
];
const FRAMES = [['L2', 'L1'], ['L5', 'L4'], ['L8', 'L7']];
export function LinkAddressing({ at = -1 }) {
  return (
    <svg class="fg" viewBox="0 0 720 190" role="img" aria-label="Link 1 frame L2 L1, link 2 frame L5 L4, link 3 frame L8 L7; the packet inside always carries N1 N8.">
      {NODES.slice(0, 3).map((n, i) => {
        const on = at < 0 || at === i, x2 = NODES[i + 1].x, mx = (n.x + x2) / 2;
        return (
          <g key={i} class={on ? 'fg-on' : 'fg-off'}>
            <path d={`M${n.x + 34} 60H${x2 - 34}`} class={at === i ? 'fg-line is-acc' : 'fg-line'} />
            <text x={mx} y="48" class="fg-m" text-anchor="middle">Link {i + 1}</text>
            <g transform={`translate(${mx - 80} 118)`}>
              <rect width="44" height="30" class="fg-box is-acc" /><text x="22" y="20" class="fg-t fg-mono" text-anchor="middle">{FRAMES[i][0]}</text>
              <rect x="44" width="44" height="30" class="fg-box is-acc" /><text x="66" y="20" class="fg-t fg-mono" text-anchor="middle">{FRAMES[i][1]}</text>
              <rect x="88" width="36" height="30" class="fg-box" /><text x="106" y="20" class="fg-s fg-mono" text-anchor="middle">N1</text>
              <rect x="124" width="36" height="30" class="fg-box" /><text x="142" y="20" class="fg-s fg-mono" text-anchor="middle">N8</text>
              {i === 0 && <><text x="44" y="50" class="fg-m" text-anchor="middle">frame</text><text x="124" y="50" class="fg-m" text-anchor="middle">packet</text></>}
            </g>
          </g>
        );
      })}
      {NODES.map((n) => (
        <g key={n.name}>
          <rect x={n.x - 34} y="42" width="68" height="36" rx={n.r ? 18 : 6} class="fg-box" />
          <text x={n.x} y="65" class="fg-t" text-anchor="middle">{n.name}</text>
          <text x={n.x} y="96" class="fg-m fg-mono" text-anchor="middle">{n.sub}</text>
        </g>
      ))}
    </svg>
  );
}
