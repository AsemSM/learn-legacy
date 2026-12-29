import { Md } from '../shared/Md.jsx';
import { Html } from '../shared/Html.jsx';
/** Reading text: Markdown-built HTML, or inline md split on blank lines. @param {{md?:string, html?:string}} p */
export function Prose({ md = '', html }) {
  if (html) return <Html class="prose" html={html} />;
  return <div class="prose">{md.split(/\n\s*\n/).map((t, i) => <p key={i}><Md text={t} /></p>)}</div>;
}
