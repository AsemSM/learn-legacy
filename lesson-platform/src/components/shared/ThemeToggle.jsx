import { useState, useEffect } from 'react';
const KEY = 'lp-theme';
export function currentTheme() {
  return localStorage.getItem(KEY) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}
/** Sun that turns into a moon. Stores the choice. */
export function ThemeToggle() {
  const [t, setT] = useState(currentTheme);
  useEffect(() => { document.documentElement.dataset.theme = t; }, [t]);
  const flip = () => { const n = t === 'dark' ? 'light' : 'dark'; localStorage.setItem(KEY, n); setT(n); };
  return (
    <button type="button" class="btn btn-quiet btn-icon theme" onClick={flip} aria-label={t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
      <svg width="20" height="20" viewBox="0 0 20 20" class={`sunmoon is-${t}`} aria-hidden="true">
        <mask id="tt-bite"><rect width="20" height="20" fill="#fff" /><circle class="bite" cx="14.5" cy="6" r="5" fill="#000" /></mask>
        <circle cx="10" cy="10" r="4" class="disc" fill="currentColor" mask="url(#tt-bite)" />
        <g class="rays" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="10" y1="2.2" x2="10" y2="3.6" transform={`rotate(${a} 10 10)`} />)}
        </g>
      </svg>
    </button>
  );
}
