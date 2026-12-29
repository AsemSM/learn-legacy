/** Name, expression, what it is for. @param {{name:string, expr:string, purpose?:string}} p */
export function FormulaRow({ name, expr, purpose }) {
  return <div class="formula"><span class="formula-n">{name}</span><code class="formula-e">{expr}</code>{purpose && <span class="formula-p">{purpose}</span>}</div>;
}
