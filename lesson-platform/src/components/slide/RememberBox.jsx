import { Md } from '../shared/Md.jsx';
/** @param {{md:string}} p */
export function RememberBox({ md }) { return <section class="remember"><span class="remember-l">Remember</span><p><Md text={md} /></p></section>; }
