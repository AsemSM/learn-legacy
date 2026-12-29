const MODES = [['learn', 'Learn'], ['practice', 'Practice'], ['notebook', 'Notebook']];
/** Segmented switch with a sliding thumb. @param {{mode:string, hrefs:Record<string,string>}} p */
export function ModeSwitch({ mode, hrefs }) {
  const i = Math.max(0, MODES.findIndex(([k]) => k === mode));
  return (
    <nav class="modesw" aria-label="Mode" style={{ '--i': i }}>
      <span class="modesw-thumb" aria-hidden="true" />
      {MODES.map(([k, l]) => <a key={k} href={hrefs[k]} aria-current={k === mode ? 'page' : undefined}>{l}</a>)}
    </nav>
  );
}
