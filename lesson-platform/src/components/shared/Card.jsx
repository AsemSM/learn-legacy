/** Outlined card. With href it is one big link. @param {{href?:string, tone?:'plain'|'accent'|'soft', class?:string, children:any}} p */
export function Card({ href, tone = 'plain', class: c = '', children }) {
  const cls = `card card-${tone}${href ? ' card-link' : ''} ${c}`;
  return href ? <a class={cls} href={href}>{children}</a> : <div class={cls}>{children}</div>;
}
