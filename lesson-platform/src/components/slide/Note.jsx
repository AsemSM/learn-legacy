import { Md } from '../shared/Md.jsx';
/** @param {{md:string}} p */
export function Note({ md }) { return <p class="note"><span class="note-l">Note</span> <Md text={md} /></p>; }
