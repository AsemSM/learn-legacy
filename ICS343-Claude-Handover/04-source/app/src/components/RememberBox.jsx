import { marked } from 'marked';

export function RememberBox({ text }) {
  if (!text) return null;
  return (
    <div class="remember">
      <span class="rl">Remember</span>
      <span class="rt" dangerouslySetInnerHTML={{ __html: marked.parseInline(text) }} />
    </div>
  );
}
