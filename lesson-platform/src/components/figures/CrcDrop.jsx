/** Standard Ethernet is unreliable: CRC-32 catches noise, the frame is dropped, nothing is resent. at = -1 shows the end state. */
const BITS = '1011001110100101';
const FLIP = new Set([5, 6, 9]);
export function CrcDrop({ at = -1 }) {
  const s = at < 0 ? 3 : at, noisy = s >= 1, check = s >= 2, drop = s >= 3;
  return (
    <svg class="fg" viewBox="0 0 720 200" role="img" aria-label="A frame with CRC-32 is hit by noise; the receiver's CRC does not match; the frame is dropped with no acknowledgment and no resend.">
      <g class={drop ? 'fg-off' : ''}>
        {BITS.split('').map((b, i) => {
          const f = noisy && FLIP.has(i);
          return <g key={i}><rect x={60 + i * 30} y="60" width="30" height="40" class={f ? 'fg-box is-badf' : 'fg-box'} /><text x={75 + i * 30} y="86" class="fg-t fg-mono" text-anchor="middle">{f ? (b === '1' ? '0' : '1') : b}</text></g>;
        })}
        <rect x="540" y="60" width="120" height="40" class="fg-box is-acc" /><text x="600" y="86" class="fg-t" text-anchor="middle">CRC-32</text>
        <text x="60" y="46" class="fg-m">frame bits</text>
      </g>
      {noisy && <g><path d="M250 8l-10 18h12l-10 18" class="fg-line is-bad" /><text x="266" y="26" class="fg-t is-bad">noise flips bits</text></g>}
      {check && <text x="600" y="128" class="fg-t is-bad" text-anchor="middle">recomputed CRC ≠ CRC in frame</text>}
      {drop && <g><path d="M60 60l600 40M60 100l600-40" class="fg-line is-bad" /><text x="360" y="168" class="fg-t is-bad" text-anchor="middle">Frame dropped: no acknowledgment, no resend</text></g>}
      {!noisy && <text x="600" y="128" class="fg-m" text-anchor="middle">sender appends CRC-32</text>}
    </svg>
  );
}
