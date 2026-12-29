import { useState } from 'react';
import { FrameRow, FrameBraces, X0, Y0, H } from './FrameFormat.jsx';

/** The frame-format figure with a data size you set: the data field splits into data and padding. Opens on 20 bytes. */
export function FrameBuilder({ start = 20 }) {
  const [d, setD] = useState(start);
  const bad = d > 1500, pad = d < 46 ? 46 - d : 0, len = 18 + Math.max(d, 46);
  const dataField = (x, w) => {
    const share = bad || d >= 46 ? w : (d / 46) * w;
    return (
      <g>
        <rect x={x} y={Y0} width={w} height={H} class={bad ? 'fg-box is-bad' : 'fg-box'} />
        {share > 0 && <rect x={x} y={Y0} width={share} height={H} class={bad ? 'fg-fill is-bad' : 'fg-fill'} />}
        {pad > 0 && <rect x={x + share} y={Y0} width={w - share} height={H} class="fg-pad" />}
        {share > 34 && <text x={x + share / 2} y={Y0 + H / 2 + 4.5} class="fg-t" text-anchor="middle">Data</text>}
        {pad > 0 && w - share > 46 && <text x={x + share + (w - share) / 2} y={Y0 + H / 2 + 4.5} class="fg-t" text-anchor="middle">Padding</text>}
      </g>
    );
  };
  return (
    <div class="fgw">
      <svg class="fg" viewBox="0 0 720 168" role="img" aria-label={`Frame with ${d} bytes of data: ${bad ? 'too much for one frame' : `${pad} bytes of padding, frame length ${len} bytes`}`}>
        <FrameRow data={dataField} bytes={{ data: bad ? `${d}` : pad ? `${d} + ${pad}` : `${d}` }} />
        <FrameBraces counted={bad ? 'too long for one frame' : `counted: ${len} bytes`} />
      </svg>
      <div class="fg-ctl">
        <label class="fg-slider">
          <span>Data from the layer above</span>
          <input type="range" min="1" max="1600" step="1" value={d} onInput={(e) => setD(+e.currentTarget.value)} aria-valuetext={`${d} bytes`} />
          <output>{d} bytes</output>
        </label>
        <p class={`fg-read${bad ? ' is-bad' : ''}`} aria-live="polite">
          {bad ? <>More than 1500 bytes does not fit in one frame. The layer above has to split the data.</>
            : pad ? <>Padding = 46 − {d} = <b>{pad} bytes</b>. Frame = 18 + 46 = <b>64 bytes</b>.</>
            : <>No padding. Frame = 18 + {d} = <b>{len} bytes</b>{len === 1518 ? ', the longest frame' : ''}.</>}
        </p>
      </div>
    </div>
  );
}
