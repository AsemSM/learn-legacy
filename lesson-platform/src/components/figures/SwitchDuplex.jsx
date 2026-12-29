import { useState } from 'react';
import { FigChoice } from './FigChoice.jsx';

/** A switch with five stations. One shared link per station (half duplex) against a transmit and a receive link (full duplex). */
const PTS = [[120, 60], [120, 200], [600, 60], [600, 200], [360, 250]];
export function SwitchDuplex() {
  const [m, setM] = useState('full');
  const full = m === 'full';
  return (
    <div class="fgw">
      <svg class="fg" viewBox="0 0 720 290" role="img" aria-label={full ? 'Full duplex: each station has a transmit and a receive link; no collisions; 20 Mbps each.' : 'Half duplex: one shared link; both ends sending collide; CSMA/CD needed; 10 Mbps.'}>
        {PTS.map(([x, y], i) => {
          const cx = 360, cy = 130, dx = x - cx, dy = y - cy, len = Math.hypot(dx, dy), nx = -dy / len * 6, ny = dx / len * 6;
          const a = [cx + dx * 0.22, cy + dy * 0.22], b = [x - dx * 0.12, y - dy * 0.12];
          return <g key={i}>
            {full ? <>
              <path d={`M${a[0] + nx} ${a[1] + ny}L${b[0] + nx} ${b[1] + ny}`} class="fg-line is-acc" />
              <path d={`M${a[0] - nx} ${a[1] - ny}L${b[0] - nx} ${b[1] - ny}`} class="fg-line is-good" />
            </> : <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} class={i === 0 ? 'fg-line is-bad' : 'fg-line'} />}
            <rect x={x - 26} y={y - 16} width="52" height="32" rx="5" class="fg-box" />
          </g>;
        })}
        {!full && <g><circle cx="182" cy="85" r="13" class="burst" /><text x="182" y="62" class="fg-t is-bad" text-anchor="middle">collision</text></g>}
        {full && <g><text x="250" y="66" class="fg-s is-accf" text-anchor="middle">transmit</text><text x="190" y="128" class="fg-s is-goodf" text-anchor="middle">receive</text></g>}
        <rect x="320" y="112" width="80" height="36" rx="6" class="fg-box is-acc" /><text x="360" y="135" class="fg-t" text-anchor="middle">Switch</text>
      </svg>
      <div class="fg-ctl fg-row">
        <FigChoice label="Links per station" value={m} onChange={setM} options={[['half', 'One shared link'], ['full', 'Transmit + receive']]} />
      </div>
      <p class="fg-read" aria-live="polite">{full ? <>Full duplex: no collisions, <b>no CSMA/CD</b>. Each station sends 10 and receives 10: <b>20 Mbps</b>.</> : <>Half duplex: when both ends send on the one link, the signals collide, so <b>CSMA/CD</b> is needed. <b>10 Mbps</b> shared both ways.</>}</p>
    </div>
  );
}
