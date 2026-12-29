import { Icon } from '../shared/Icon.jsx';
import { RailSection } from './RailSection.jsx';

/** Chapter outline used by the rail and the phone sheet. @param {{chapter:import('../../types').Chapter, done:Set<string>, current?:string, onPick?:()=>void}} p */
export function Outline({ chapter, done, current, onPick }) {
  const total = chapter.sections.reduce((n, s) => n + s.slides.length, 0);
  const finished = chapter.sections.reduce((n, s) => n + s.slides.filter((x) => done.has(`${chapter.id}-${x.id}`)).length, 0);
  return (
    <div class="outline">
      <a class="outline-back" href="#home" onClick={onPick}><Icon name="back" size={18} />All chapters</a>
      <div class="outline-head"><b>{chapter.title}</b><span>{finished} of {total} slides done</span></div>
      <ol class="outline-secs">
        {chapter.sections.map((s) => <RailSection key={s.id} chId={chapter.id} section={s} done={done} current={current} onPick={onPick} />)}
      </ol>
    </div>
  );
}
