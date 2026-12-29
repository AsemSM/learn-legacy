import { useState } from 'react';
import { FigChoice } from './FigChoice.jsx';

/** Every NIC reads the destination; the type decides who keeps the frame. Opens on B's unicast address. */
const ADDR = { uni: '4A:30:10:21:10:1A', multi: '47:20:1B:2E:08:EE', bcast: 'FF:FF:FF:FF:FF:FF' };
const STATIONS = [{ n: 'B', role: 'owns 4A:30:...' }, { n: 'C', role: 'joined 47:20:...' }, { n: 'D', role: 'joined 47:20:...' }, { n: 'E', role: 'neither' }];
export function WhoKeeps() {
  const [pick, setPick] = useState('uni');
  const [flip, setFlip] = useState(false);
  const bytes = ADDR[pick].split(':');
  if (flip) bytes[0] = (parseInt(bytes[0], 16) ^ 1).toString(16).toUpperCase().padStart(2, '0');
  const addr = bytes.join(':'), b1 = parseInt(bytes[0], 16);
  const type = addr === ADDR.bcast ? 'broadcast' : b1 & 1 ? 'multicast' : 'unicast';
  const keeps = (s) => addr === ADDR.bcast || (addr === ADDR.uni && s.n === 'B') || (addr === ADDR.multi && (s.n === 'C' || s.n === 'D'));
  const bits = b1.toString(2).padStart(8, '0');
  return (
    <div class="fgw">
      <svg class="fg" viewBox="0 0 720 270" role="img" aria-label={`Destination ${addr}, ${type}. Kept by ${STATIONS.filter(keeps).map((s) => s.n).join(', ') || 'no station'}.`}>
        {bytes.map((b, i) => <g key={i}><rect x={120 + i * 82} y="20" width="74" height="40" class={i === 0 ? 'fg-box is-acc' : 'fg-box'} /><text x={157 + i * 82} y="45" class="fg-t fg-mono" text-anchor="middle">{b}</text><text x={157 + i * 82} y="76" class="fg-m" text-anchor="middle">Byte {i + 1}</text></g>)}
        <text x="110" y="104" class="fg-m" text-anchor="end">Byte 1</text>
        {bits.split('').map((c, i) => <g key={i}><rect x={120 + i * 22} y="88" width="22" height="24" class={i === 7 ? 'fg-box is-hi' : 'fg-box'} /><text x={131 + i * 22} y="105" class="fg-s fg-mono" text-anchor="middle">{c}</text></g>)}
        <text x="310" y="105" class="fg-t">last bit {bits[7]}: {type === 'broadcast' ? 'broadcast (all 1s)' : type}</text>
        <path d="M40 160H680" class="fg-line" />
        {STATIONS.map((s, i) => {
          const x = 130 + i * 150, k = keeps(s);
          return <g key={s.n}><path d={`M${x} 160V184`} class="fg-line" /><rect x={x - 34} y="184" width="68" height="34" rx="6" class={k ? 'fg-box is-okf' : 'fg-box is-soft'} />
            <text x={x} y="206" class="fg-t" text-anchor="middle">{s.n}</text><text x={x} y="238" class="fg-m" text-anchor="middle">{s.role}</text>
            <text x={x} y="258" class={k ? 'fg-t is-good' : 'fg-m'} text-anchor="middle">{k ? 'keeps' : 'drops'}</text></g>;
        })}
      </svg>
      <div class="fg-ctl fg-row">
        <FigChoice label="Destination address" value={pick} onChange={(v) => { setPick(v); setFlip(false); }} options={[['uni', '4A:30:...'], ['multi', '47:20:...'], ['bcast', 'FF:FF:...']]} />
        <button type="button" class="btn btn-secondary" aria-pressed={flip} disabled={pick === 'bcast'} onClick={() => setFlip(!flip)}>Flip the last bit of byte 1</button>
      </div>
      <p class="fg-read" aria-live="polite">{addr}: <b>{type}</b>. {STATIONS.some(keeps) ? `Kept by ${STATIONS.filter(keeps).map((s) => s.n).join(', ')}.` : 'A multicast group nobody joined: no station keeps it.'}</p>
    </div>
  );
}
