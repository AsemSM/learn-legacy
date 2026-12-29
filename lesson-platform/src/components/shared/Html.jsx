import { useRef } from 'react';
import { useMarks } from './useMarks.js';
/** Trusted HTML from our own content files (built from Markdown), with marker strokes drawn. @param {{html:string, class?:string}} p */
export function Html({ html, class: c = '' }) {
  const ref = useRef(null);
  useMarks(ref, html);
  return <div ref={ref} class={c} dangerouslySetInnerHTML={{ __html: html }} />;
}
