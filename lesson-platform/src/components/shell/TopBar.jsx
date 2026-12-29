import { Icon } from '../shared/Icon.jsx';
import { ThemeToggle } from '../shared/ThemeToggle.jsx';
import { ModeSwitch } from './ModeSwitch.jsx';
import { Crumbs } from './Crumbs.jsx';

/** @param {{crumbs:{label:string,href?:string}[], mode:'learn'|'practice'|'notebook', modeHrefs:Record<string,string>, onRail?:()=>void, railOpen?:boolean, onContents?:()=>void, onTutor?:()=>void}} p */
export function TopBar({ crumbs, mode, modeHrefs, onRail, railOpen, onContents, onTutor }) {
  return (
    <header class="top">
      {onRail && <button type="button" class="btn btn-quiet btn-icon rail-toggle" onClick={onRail} aria-expanded={railOpen} aria-label={railOpen ? 'Hide contents' : 'Show contents'}><Icon name="rail" /></button>}
      {onContents && <button type="button" class="btn btn-quiet btn-icon contents-open" onClick={onContents} aria-label="Open contents"><Icon name="menu" /></button>}
      <Crumbs items={crumbs} />
      <ModeSwitch mode={mode} hrefs={modeHrefs} />
      <div class="top-end">
        <ThemeToggle />
        <button type="button" class="btn btn-secondary tutor" onClick={onTutor}><Icon name="chat" /><span>Ask tutor</span></button>
      </div>
    </header>
  );
}
