import { Icon } from './Icon.jsx';
/**
 * @param {{kind?:'primary'|'secondary'|'quiet', icon?:string, iconEnd?:string, href?:string, onClick?:()=>void, disabled?:boolean, children?:any, label?:string, busy?:boolean}} p
 */
export function Button({ kind = 'secondary', icon, iconEnd, href, onClick, disabled, children, label, busy }) {
  const cls = `btn btn-${kind}${children ? '' : ' btn-icon'}${busy ? ' is-busy' : ''}`;
  const inner = <>{icon && <Icon name={icon} />}{children && <span>{children}</span>}{iconEnd && <Icon name={iconEnd} />}</>;
  if (href && !disabled) return <a class={cls} href={href} aria-label={label}>{inner}</a>;
  return <button type="button" class={cls} onClick={onClick} disabled={disabled || busy} aria-label={label} aria-busy={busy || undefined}>{inner}</button>;
}
