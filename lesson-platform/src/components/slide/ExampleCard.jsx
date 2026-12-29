import { Md } from '../shared/Md.jsx';
import { Html } from '../shared/Html.jsx';
/** @param {{title?:string, md?:string, html?:string}} p */
export function ExampleCard({ title = 'Worked example', md, html }) {
  return <section class="ex"><span class="ex-l">{title}</span>{html ? <Html class="prose" html={html} /> : <div class="prose"><p><Md text={md} /></p></div>}</section>;
}
