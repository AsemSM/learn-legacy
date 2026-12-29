import { useState, useEffect } from 'react';

/**
 * Hash routes: #home, #gallery, #<ch>, #<ch>-<slide>, #practice, #practice-<ch>-<sec>, #practice-<ch>-<sec>-<q>, #notebook, #notebook-<ch>
 * @returns {{view:string, ch?:string, slide?:string, sec?:string, q?:number}}
 */
export function parse(hash) {
  const h = (hash || '').replace(/^#/, '');
  if (!h || h === 'home') return { view: 'home' };
  if (h === 'gallery') return { view: 'gallery' };
  const [head, ...rest] = h.split('-');
  if (head === 'practice') {
    if (!rest.length) return { view: 'practice' };
    return rest[2] ? { view: 'question', ch: rest[0], sec: rest[1], q: +rest[2] } : { view: 'psection', ch: rest[0], sec: rest[1] };
  }
  if (head === 'notebook') return { view: 'notebook', ch: rest[0] };
  return { view: 'slide', ch: head, slide: rest.join('-') || '' };
}

export const go = (h) => { location.hash = h; };

export function useRoute() {
  const [r, setR] = useState(() => parse(location.hash));
  useEffect(() => {
    const f = () => { setR(parse(location.hash)); scrollTo({ top: 0 }); };
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  return r;
}
