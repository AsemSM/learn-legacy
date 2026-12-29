import { Card } from '../shared/Card.jsx';
import { Icon } from '../shared/Icon.jsx';
/** Activities done in class, kept apart from the question sections. @param {{count:number, href:string}} p */
export function ClassActivitiesCard({ count, href }) {
  return (
    <Card href={href} tone="soft" class="scard acard">
      <span class="scard-h"><Icon name="people" /><b>Class activities</b></span>
      <span class="muted">{count} activities from the lectures</span>
    </Card>
  );
}
