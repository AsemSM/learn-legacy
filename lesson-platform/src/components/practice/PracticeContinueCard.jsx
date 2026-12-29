import { Card } from '../shared/Card.jsx';
/** @param {{title:string, where:string, href:string, left:number}} p */
export function PracticeContinueCard({ title, where, href, left }) {
  return (
    <Card href={href} tone="accent" class="cont">
      <span class="cont-w">{where}</span>
      <span class="cont-t">{title}</span>
      <span class="cont-f"><span class="muted">{left} {left === 1 ? "question" : "questions"} left</span><span class="btn btn-primary">Continue</span></span>
    </Card>
  );
}
