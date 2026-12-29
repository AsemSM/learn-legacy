import { useState } from 'react';
import { Icon } from '../shared/Icon.jsx';
const KINDS = [['idea', 'Idea', 'bulb', 'Say the idea in your own words'], ['formula', 'Formula', 'sigma', 'Write the formula and what it is for'], ['mistake', 'Mistake', 'alert', 'What went wrong, and how to spot it next time']];
/** Write a note. The learner writes; nothing is generated for them. @param {{onSave?:(n:{kind:string,text:string})=>void, where?:string}} p */
export function Composer({ onSave, where }) {
  const [kind, setKind] = useState('idea');
  const [text, setText] = useState('');
  const k = KINDS.find((x) => x[0] === kind);
  const save = () => { if (!text.trim()) return; onSave && onSave({ kind, text: text.trim() }); setText(''); };
  return (
    <section class="composer" aria-label="New note">
      <div class="kindsw" role="radiogroup" aria-label="Kind of note">
        {KINDS.map(([id, l, ic]) => (
          <button key={id} type="button" role="radio" aria-checked={kind === id} onClick={() => setKind(id)}><Icon name={ic} size={16} />{l}</button>
        ))}
      </div>
      <textarea rows={3} placeholder={k[3]} value={text} onInput={(e) => setText(e.currentTarget.value)} class={kind === 'formula' ? 'is-mono' : ''} aria-label="Note text" />
      <div class="composer-f">
        {where && <span class="muted">Saved with {where}</span>}
        <button type="button" class="btn btn-primary" disabled={!text.trim()} onClick={save}>Save note</button>
      </div>
    </section>
  );
}
