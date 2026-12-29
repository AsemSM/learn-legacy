import { Card } from '../shared/Card.jsx';
/** Self test built from the learner's own notes. @param {{count:number, href:string}} p */
export function TestMeCard({ count, href }) {
  return (
    <Card href={count ? href : undefined} tone="accent" class="cont testme">
      <span class="cont-w">Test me</span>
      <span class="cont-t">{count ? `Recall ${count} of your notes without looking` : 'Write a few notes first, then test yourself on them'}</span>
      {count > 0 && <span class="cont-f"><span class="btn btn-primary">Start</span></span>}
    </Card>
  );
}
