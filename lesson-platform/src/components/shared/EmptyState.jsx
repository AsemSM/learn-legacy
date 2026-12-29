import { Icon } from './Icon.jsx';
/** @param {{icon?:string, title:string, text?:string, action?:any}} p */
export function EmptyState({ icon = 'list', title, text, action }) {
  return (
    <div class="empty">
      <span class="empty-ico"><Icon name={icon} size={22} /></span>
      <p class="empty-t">{title}</p>
      {text && <p class="empty-x">{text}</p>}
      {action}
    </div>
  );
}
