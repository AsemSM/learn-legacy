import { Card } from '../shared/Card.jsx';
import { SegBar } from '../shared/SegBar.jsx';
/** The one primary action on the course page. @param {{where:string, title:string, href:string, segs:{value:number}[], first?:boolean}} p */
export function ContinueCard({ where, title, href, segs, first }) {
  return (
    <Card href={href} tone="accent" class="cont">
      <span class="cont-w">{first ? 'Start here' : where}</span>
      <span class="cont-t">{title}</span>
      <SegBar segs={segs} class="cont-bar" />
      <span class="cont-f"><span class="btn btn-primary">{first ? 'Start' : 'Continue'}</span></span>
    </Card>
  );
}
