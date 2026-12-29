import { useState } from 'react';
// Practice results and marks, kept in localStorage: lp-pr = {questionId: 'right'|'wrong'}, lp-mark = [questionId].
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export function usePracticeStore() {
  const [res, setRes] = useState(() => read('lp-pr', {}));
  const [mark, setMark] = useState(() => new Set(read('lp-mark', [])));
  return {
    res, mark,
    grade(id, ok) { const n = { ...res, [id]: ok ? 'right' : 'wrong' }; localStorage.setItem('lp-pr', JSON.stringify(n)); setRes(n); },
    toggleMark(id) { const n = new Set(mark); n.has(id) ? n.delete(id) : n.add(id); localStorage.setItem('lp-mark', JSON.stringify([...n])); setMark(n); },
  };
}
