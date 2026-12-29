/** Path, not a menu: Course / Chapter / here. @param {{items:{label:string,href?:string}[]}} p */
export function Crumbs({ items }) {
  return (
    <nav class="crumbs" aria-label="Path">
      {items.map((c, i) => (
        <span key={i} class="crumb">
          {i > 0 && <span class="crumb-sl" aria-hidden="true">/</span>}
          {c.href && i < items.length - 1 ? <a href={c.href}>{c.label}</a> : <span class="crumb-here" aria-current="page">{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}
