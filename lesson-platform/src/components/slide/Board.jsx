import { Html } from '../shared/Html.jsx';
/** What is on the professor's board: tables and lists, as on the slide. @param {{html:string}} p */
export function Board({ html }) {
  return <section class="board"><span class="board-l">On the board</span><Html class="prose board-in" html={html} /></section>;
}
