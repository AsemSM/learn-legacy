import { Card } from '../shared/Card.jsx';
import { Icon } from '../shared/Icon.jsx';
const LISTS = [['review', 'To review', 'redo', 'Questions you missed'], ['key', 'Key', 'star', 'Most likely on the exam'], ['marked', 'Marked', 'flag', 'Ones you flagged']];
/** @param {{counts:{review:number,key:number,marked:number}}} p */
export function ListCards({ counts }) {
  return (
    <div class="lists">
      {LISTS.map(([k, t, ic, sub]) => (
        <Card key={k} href={counts[k] ? `#practice-list-${k}` : undefined} class={`lcard${counts[k] ? '' : ' is-empty'}${k === 'review' && counts[k] ? ' is-rv' : ''}`}>
          <span class="lcard-h"><Icon name={ic} size={18} />{t}</span>
          <span class="lcard-n">{counts[k]}</span>
          <span class="muted">{counts[k] ? sub : 'Nothing here yet'}</span>
        </Card>
      ))}
    </div>
  );
}
