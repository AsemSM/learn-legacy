/** ARP on one LAN: A broadcasts the request, only B answers, unicast. at = -1 shows both. */
const ST = [{ x: 90, n: 'A', ip: 'N1' }, { x: 260, n: 'B', ip: 'N2' }, { x: 430, n: 'C', ip: 'N3' }, { x: 600, n: 'D', ip: 'N4' }];
export function ArpFigure({ at = -1 }) {
  const req = at < 0 || at >= 1, rep = at < 0 || at >= 2;
  return (
    <svg class="fg" viewBox="0 0 720 236" role="img" aria-label="System A broadcasts an ARP request for N2 to every station; only B replies, unicast, with L2.">
      <path d="M40 150H680" class="fg-line" />
      {ST.map((s) => (
        <g key={s.n}>
          <path d={`M${s.x} 150V126`} class="fg-line" />
          <rect x={s.x - 34} y="92" width="68" height="34" rx="6" class={s.n === 'B' && rep ? 'fg-box is-acc' : 'fg-box'} />
          <text x={s.x} y="114" class="fg-t" text-anchor="middle">{s.n}</text>
          <text x={s.x} y="176" class="fg-m fg-mono" text-anchor="middle">{s.ip}</text>
        </g>
      ))}
      <g class={at === 0 ? 'fg-on' : 'fg-hide'}>
        <text x="56" y="74" class="fg-s">A has a packet for N2, but no link-layer address for it</text>
      </g>
      <g class={req ? 'fg-on' : 'fg-hide'}>
        <path d="M90 196H600" class="fg-line is-dash" />
        {ST.slice(1).map((s) => <path key={s.n} d={`M${s.x} 196V184m-5 5l5-5 5 5`} class="fg-line" />)}
        <text x="345" y="222" class="fg-m" text-anchor="middle">Request, broadcast: "Looking for the link-layer address of N2"</text>
      </g>
      <g class={rep ? 'fg-on' : 'fg-hide'}>
        <path d="M260 88Q175 40 90 88" class="fg-line is-acc" />
        <path d="M98 80l-8 8 11 2" class="fg-line is-acc" />
        <text x="175" y="40" class="fg-t is-acc" text-anchor="middle">Reply, unicast: "I am N2, my address is L2"</text>
      </g>
    </svg>
  );
}
