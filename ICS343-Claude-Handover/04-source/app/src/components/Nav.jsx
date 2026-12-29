export function Nav({ index, total, onGo }) {
  return (
    <nav class="nav">
      <button disabled={index === 0} onClick={() => onGo(index - 1)}>Back</button>
      <span class="count">{index + 1} / {total}</span>
      <button class="primary" disabled={index === total - 1} onClick={() => onGo(index + 1)}>Next</button>
    </nav>
  );
}
