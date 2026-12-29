import { useState, useEffect } from 'react';
import { Icon } from '../shared/Icon.jsx';
/** Offers to jump back to the last slide. Hides itself after a while. @param {{title:string, href:string, onClose?:()=>void}} p */
export function ResumeToast({ title, href, onClose, stay }) {
  const [on, setOn] = useState(true);
  useEffect(() => { if (stay) return; const t = setTimeout(() => setOn(false), 9000); return () => clearTimeout(t); }, []);
  if (!on) return null;
  const close = () => { setOn(false); onClose && onClose(); };
  return (
    <div class={`toast${stay ? ' is-static' : ''}`} role="status">
      <span class="toast-t">Pick up where you left off: <b>{title}</b></span>
      <a class="btn btn-primary" href={href} onClick={close}>Resume</a>
      <button type="button" class="btn btn-quiet btn-icon" onClick={close} aria-label="Dismiss"><Icon name="close" size={18} /></button>
    </div>
  );
}
