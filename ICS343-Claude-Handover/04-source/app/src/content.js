import { parse } from 'yaml';

// Every slide file is bundled as raw text at build time.
const files = import.meta.glob('../content/**/*.md', { query: '?raw', import: 'default', eager: true });

function split(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { meta: parse(m[1]), body: m[2] } : { meta: {}, body: raw };
}

export const slides = Object.keys(files).sort().map((path) => ({ path, ...split(files[path]) }));
