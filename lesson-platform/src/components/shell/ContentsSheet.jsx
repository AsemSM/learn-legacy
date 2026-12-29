import { useEffect } from 'react';
import { Icon } from '../shared/Icon.jsx';
import { Outline } from './Outline.jsx';

/** Phone contents: a bottom sheet over a dimmed page. Escape or the backdrop closes it. */
export function ContentsSheet({ open, onClose, ...p }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open]);
  return (
    <div class={`sheet-wrap${open ? ' is-open' : ''}`} inert={!open || undefined}>
      <div class="sheet-dim" onClick={onClose} />
      <div class="sheet" role="dialog" aria-modal="true" aria-label="Contents">
        <div class="sheet-bar"><span class="sheet-grip" aria-hidden="true" />
          <button type="button" class="btn btn-quiet btn-icon" onClick={onClose} aria-label="Close contents"><Icon name="close" /></button></div>
        <Outline {...p} onPick={onClose} />
      </div>
    </div>
  );
}
