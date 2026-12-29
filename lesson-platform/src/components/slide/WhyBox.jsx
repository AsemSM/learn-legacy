import { Md } from '../shared/Md.jsx';
/** @param {{md:string}} p */
export function WhyBox({ md }) { return <aside class="why"><span class="why-l">Why it matters</span><p><Md text={md} /></p></aside>; }
