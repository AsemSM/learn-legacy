// One stroke icon set, 20px grid, currentColor.
const P = {
  back: 'M12.5 4.5 7 10l5.5 5.5', next: 'M7.5 4.5 13 10l-5.5 5.5', down: 'M4.5 7.5 10 13l5.5-5.5', up: 'M4.5 12.5 10 7l5.5 5.5',
  menu: 'M3.5 6h13M3.5 10h13M3.5 14h13', close: 'M5 5l10 10M15 5 5 15', rail: 'M3.5 4.5h13v11h-13zM8 4.5v11',
  chat: 'M4 4.5h12v8.5H9l-3.5 3v-3H4z', check: 'M4.5 10.5 8 14l7.5-8', play: 'M7 5v10l8-5z', pause: 'M7 5v10M13 5v10',
  book: 'M3.5 4.5H8A2 2 0 0 1 10 6.5V16a1.5 1.5 0 0 0-1.5-1.5h-5zM16.5 4.5H12A2 2 0 0 0 10 6.5V16a1.5 1.5 0 0 1 1.5-1.5h5z', flag: 'M5 17V4m0 0h9l-2 3.5 2 3.5H5',
  star: 'M10 3.5l2 4.2 4.5.5-3.3 3.1.9 4.5-4.1-2.3-4.1 2.3.9-4.5-3.3-3.1 4.5-.5z', redo: 'M15.5 8A6 6 0 1 0 16 12M15.5 3.5V8H11',
  plus: 'M10 4v12M4 10h12', bulb: 'M7.5 14.5h5M8 17h4M10 3a5 5 0 0 0-3 9c.6.5 1 1.2 1 2h4c0-.8.4-1.5 1-2a5 5 0 0 0-3-9z',
  sigma: 'M14.5 5h-9l5 5-5 5h9', alert: 'M10 3.5 17 16H3zM10 8.5v3.5M10 14v.1', grid: 'M4 4h5v5H4zM11 4h5v5h-5zM4 11h5v5H4zM11 11h5v5h-5z',
  list: 'M7 6h9M7 10h9M7 14h9M4 6h.1M4 10h.1M4 14h.1', people: 'M7.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 16c.5-2.8 2.2-4.3 4.5-4.3S11.5 13.2 12 16M13 4.3a2.5 2.5 0 0 1 0 4.4M14.5 11.9c1.3.5 2.2 1.8 2.5 4.1',
};
/** @param {{name:keyof typeof P, size?:number, label?:string}} p */
export function Icon({ name, size = 20, label }) {
  return (
    <svg class="ico" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden={label ? undefined : 'true'} role={label ? 'img' : undefined} aria-label={label}>
      <path d={P[name]} />
    </svg>
  );
}
export const iconNames = Object.keys(P);
