import { Card } from '../shared/Card.jsx';
/** @param {{review:number, done:number, total:number, href:string}} p */
export function PracticeSummaryCard({ review, done, total, href }) {
  return (
    <Card href={href} class="psum">
      <span class="psum-t">Practice</span>
      <span class="muted">{done} of {total} questions tried</span>
      {review > 0
        ? <span class="psum-big is-rv">{review} to review</span>
        : <span class="psum-big">{total - done} new</span>}
    </Card>
  );
}
