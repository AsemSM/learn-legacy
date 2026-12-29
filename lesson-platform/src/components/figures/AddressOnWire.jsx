/** 47:20:1B:2E:08:EE on the wire: bytes keep their order, bits inside each byte are reversed. */
const BYTES = ['47', '20', '1B', '2E', '08', 'EE'];
export function AddressOnWire() {
  const bits = parseInt(BYTES[0], 16).toString(2).padStart(8, '0').split('');
  const sent = [...bits].reverse();
  const bx = (i) => 120 + i * 82, cx = (i) => 190 + i * 46;
  return (
    <svg class="fg" viewBox="0 0 720 330" role="img" aria-label="Address 47:20:1B:2E:08:EE. The six bytes leave in the written order. Byte 47 is written 01000111 and transmitted 11100010; the first bit sent is 1, so the address is multicast.">
      {BYTES.map((b, i) => (
        <g key={b}>
          <rect x={bx(i)} y="20" width="70" height="44" class={i === 0 ? 'fg-box is-acc' : 'fg-box'} />
          <text x={bx(i) + 35} y="48" class="fg-t fg-mono" text-anchor="middle">{b}</text>
        </g>
      ))}
      <path d={`M${bx(5) + 70} 84H${bx(0)}m10 -6l-10 6 10 6`} class="fg-line" />
      <text x={(bx(0) + bx(5) + 70) / 2} y="104" class="fg-m" text-anchor="middle">bytes leave in the order written</text>
      <path d={`M${bx(0)} 64L${cx(0) - 20} 140M${bx(0) + 70} 64L${cx(7) + 20} 140`} class="fg-line is-dash" />
      <text x={cx(0) - 30} y="168" class="fg-m" text-anchor="end">written</text>
      <text x={cx(0) - 30} y="268" class="fg-m" text-anchor="end">on the wire</text>
      {bits.map((b, i) => (
        <g key={'w' + i}>
          <rect x={cx(i) - 18} y="146" width="36" height="34" class="fg-box" />
          <text x={cx(i)} y="168" class="fg-t fg-mono" text-anchor="middle">{b}</text>
          <path d={`M${cx(i)} 182L${cx(7 - i)} 244`} class={i === 7 ? 'fg-line is-acc' : 'fg-line is-faint'} />
        </g>
      ))}
      {sent.map((b, i) => (
        <g key={'s' + i}>
          <rect x={cx(i) - 18} y="246" width="36" height="34" class={i === 0 ? 'fg-box is-hi' : 'fg-box'} />
          <text x={cx(i)} y="268" class="fg-t fg-mono" text-anchor="middle">{b}</text>
        </g>
      ))}
      <path d={`M${cx(0)} 282v16`} class="fg-line is-acc" />
      <text x={cx(0) - 18} y="316" class="fg-t is-acc">first bit sent = 1, so the address is multicast</text>
    </svg>
  );
}
