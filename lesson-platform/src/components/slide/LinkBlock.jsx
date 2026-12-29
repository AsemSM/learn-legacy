/** A single onward action at the end of a slide. @param {{href:string, text:string}} p */
export function LinkBlock({ href, text }) { return <a class="btn btn-secondary link-block" href={href}>{text}</a>; }
