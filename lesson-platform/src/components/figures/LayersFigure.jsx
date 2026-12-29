/** IEEE 802 against TCP/IP: the data-link layer splits into LLC and MAC. */
export function LayersFigure() {
  const L = 90, R = 400, W = 230;
  return (
    <svg class="fg" viewBox="0 0 720 230" role="img" aria-label="TCP/IP data link and physical layers; IEEE 802 splits data link into LLC and MAC, and has the physical layer.">
      <text x={L + W / 2} y="22" class="fg-h" text-anchor="middle">TCP/IP</text>
      <text x={R + W / 2} y="22" class="fg-h" text-anchor="middle">IEEE 802</text>
      <rect x={L} y="40" width={W} height="96" class="fg-box" /><text x={L + W / 2} y="93" class="fg-t" text-anchor="middle">Data link</text>
      <rect x={L} y="146" width={W} height="56" class="fg-box" /><text x={L + W / 2} y="179" class="fg-t" text-anchor="middle">Physical</text>
      <rect x={R} y="40" width={W} height="43" class="fg-box is-acc" /><text x={R + W / 2} y="66" class="fg-t" text-anchor="middle">LLC</text>
      <rect x={R} y="93" width={W} height="43" class="fg-box is-acc" /><text x={R + W / 2} y="119" class="fg-t" text-anchor="middle">MAC</text>
      <rect x={R} y="146" width={W} height="56" class="fg-box" /><text x={R + W / 2} y="179" class="fg-t" text-anchor="middle">Physical</text>
      <path d={`M${L + W + 10} 40h20M${L + W + 10} 136h20M${L + W + 20} 40v96`} class="fg-line is-dash" />
      <path d={`M${L + W + 30} 88H${R - 10}`} class="fg-line is-dash" />
      <path d={`M${L + W + 10} 174H${R - 10}`} class="fg-line is-dash" />
    </svg>
  );
}
