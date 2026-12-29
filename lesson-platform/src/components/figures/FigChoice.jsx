/** Small segmented choice for figure controls. @param {{label:string, options:[string,string][], value:string, onChange:(v:string)=>void}} p */
export function FigChoice({ label, options, value, onChange }) {
  return (
    <div class="kindsw" role="radiogroup" aria-label={label}>
      {options.map(([v, l]) => <button key={v} type="button" role="radio" aria-checked={v === value} onClick={() => onChange(v)}>{l}</button>)}
    </div>
  );
}
