import { Button } from '../shared/Button.jsx';
/** Back on the left, Next with the next slide's name on the right. @param {{backHref?:string, nextHref?:string, nextTitle?:string, pos?:string}} p */
export function BottomBar({ backHref, nextHref, nextTitle, pos }) {
  return (
    <nav class="bottom" aria-label="Slide navigation">
      <Button kind="quiet" icon="back" href={backHref} disabled={!backHref}>Back</Button>
      {pos && <span class="bottom-pos">{pos}</span>}
      <a class={`next${nextHref ? '' : ' is-off'}`} href={nextHref} aria-disabled={!nextHref || undefined}>
        <span class="next-lbl"><small>Next</small><span>{nextTitle || 'End of chapter'}</span></span>
        <span class="btn btn-primary btn-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg></span>
      </a>
    </nav>
  );
}
