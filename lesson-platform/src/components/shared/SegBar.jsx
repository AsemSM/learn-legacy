/** Segmented bar: one segment per group, each filled by its share. @param {{segs:{value:number,label?:string,current?:boolean}[], class?:string}} p */
export function SegBar({ segs, class: c = '' }) {
  return (
    <div class={`segbar ${c}`} role="img" aria-label={`Progress: ${segs.filter((s) => s.value >= 1).length} of ${segs.length} parts done`}>
      {segs.map((s, i) => <span key={i} class={`seg${s.current ? ' is-cur' : ''}`} title={s.label}><i style={{ width: `${Math.round(s.value * 100)}%` }} /></span>)}
    </div>
  );
}
