import { Md } from '../shared/Md.jsx';
import { Icon } from '../shared/Icon.jsx';
/** Something to do, usually with the figure above. @param {{title?:string, md:string}} p */
export function ActivityBox({ title = 'Try it', md }) {
  return <section class="act"><span class="act-l"><Icon name="people" size={18} />{title}</span><p><Md text={md} /></p></section>;
}
