/** Section label above the slide title. @param {{label?:string, title:string}} p */
export function TitleArea({ label, title }) {
  return <header class="s-title">{label && <span class="s-label">{label}</span>}<h1 tabIndex={-1}>{title}</h1></header>;
}
