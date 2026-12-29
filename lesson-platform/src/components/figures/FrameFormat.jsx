// The professor's frame-format figure: seven fields, bytes under each, what is counted.
export const FIELDS = [
  { k: 'pre', name: ['Preamble'], bytes: '7', w: 92 },
  { k: 'sfd', name: ['SFD'], bytes: '1', w: 52 },
  { k: 'dst', name: ['Destination', 'address'], bytes: '6', w: 96 },
  { k: 'src', name: ['Source', 'address'], bytes: '6', w: 96 },
  { k: 'type', name: ['Type'], bytes: '2', w: 60 },
  { k: 'data', name: ['Data and padding'], bytes: '46 to 1500', w: 168 },
  { k: 'crc', name: ['CRC'], bytes: '4', w: 58 },
];
export const X0 = 40, Y0 = 30, H = 58;
export const xOf = (k) => X0 + FIELDS.slice(0, FIELDS.findIndex((f) => f.k === k)).reduce((n, f) => n + f.w, 0);

/** Field boxes, optionally with the data field drawn by a child (the frame builder splits it). */
export function FrameRow({ data, bytes = {} }) {
  return (
    <g>
      <path d={`M${X0 - 8} ${Y0 + H / 2}h-24m8 -6l-8 6 8 6`} class="fg-line" />
      {FIELDS.map((f) => {
        const x = xOf(f.k), pre = f.k === 'pre' || f.k === 'sfd';
        return (
          <g key={f.k}>
            {f.k === 'data' && data ? data(x, f.w) : <rect x={x} y={Y0} width={f.w} height={H} class={pre ? 'fg-box is-soft' : 'fg-box'} />}
            {!(f.k === 'data' && data) && f.name.map((t, i) => <text key={i} x={x + f.w / 2} y={Y0 + H / 2 + (i - (f.name.length - 1) / 2) * 16 + 4.5} class="fg-t" text-anchor="middle">{t}</text>)}
            <text x={x + f.w / 2} y={Y0 + H + 20} class="fg-n" text-anchor="middle">{bytes[f.k] ?? f.bytes}</text>
          </g>
        );
      })}
    </g>
  );
}

function Brace({ x1, x2, y, label, strong }) {
  return (
    <g>
      <path d={`M${x1 + 2} ${y}v8h${x2 - x1 - 4}v-8`} class={strong ? 'fg-line is-acc' : 'fg-line'} />
      <text x={(x1 + x2) / 2} y={y + 26} class={strong ? 'fg-t is-acc' : 'fg-m'} text-anchor="middle">{label}</text>
    </g>
  );
}

export function FrameBraces({ counted = 'counted: 64 to 1518 bytes' }) {
  const end = xOf('crc') + 58;
  return (
    <g>
      <Brace x1={X0} x2={xOf('dst')} y={Y0 + H + 30} label="not counted (bytes)" />
      <Brace x1={xOf('dst')} x2={end} y={Y0 + H + 30} label={counted} strong />
    </g>
  );
}

/** Static frame format, as on the slide. */
export function FrameFormat() {
  return (
    <svg class="fg" viewBox="0 0 720 168" role="img" aria-label="Ethernet frame: preamble 7 bytes, SFD 1, destination address 6, source address 6, type 2, data and padding 46 to 1500, CRC 4. Preamble and SFD are not counted; the rest is 64 to 1518 bytes.">
      <FrameRow />
      <FrameBraces />
    </svg>
  );
}
