import { Icon } from '../../shared/Icon.jsx';
import { Html } from '../../shared/Html.jsx';
import { md } from '../../../content/load.js';
/** Right/wrong panel with the explanation. ok = null for self-marked answers. */
export function Feedback({ ok, title, explanation, note, children }) {
  const cls = ok === null ? 'is-self' : ok ? 'is-right' : 'is-wrong';
  return (
    <div class={`fb ${cls}`} role="status">
      <span class="fb-h">{ok !== null && <span class="fb-i"><Icon name={ok ? 'check' : 'close'} size={14} /></span>}{title || (ok ? 'Right' : 'Not quite')}</span>
      {children}
      {explanation && <Html class="prose fb-x" html={md(explanation)} />}
      {note && <div class="fb-o"><b>Note</b><Html class="prose fb-x" html={md(note)} /></div>}
    </div>
  );
}
