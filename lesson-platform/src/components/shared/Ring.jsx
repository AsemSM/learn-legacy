/** Progress ring for a section. @param {{value:number, size?:number, label?:string}} p value 0..1 */
export function Ring({ value, size = 18, label }) {
  const r = (size - 3) / 2, c = 2 * Math.PI * r, done = value >= 1;
  return (
    <svg class={`ring${done ? ' is-done' : ''}`} width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label || `${Math.round(value * 100)} percent done`}>
      <circle cx={size / 2} cy={size / 2} r={r} class="ring-track" />
      <circle cx={size / 2} cy={size / 2} r={r} class="ring-fill" stroke-dasharray={c} stroke-dashoffset={c * (1 - Math.min(1, value))} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      {done && <path d={`M${size * .3} ${size * .52} l${size * .14} ${size * .14} l${size * .26} -${size * .3}`} class="ring-tick" />}
    </svg>
  );
}
