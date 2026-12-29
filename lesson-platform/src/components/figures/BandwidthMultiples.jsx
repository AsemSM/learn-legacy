/** The same 12 busy stations on 10 Mbps Ethernet, four ways. Each station gets 10 Mbps / stations in its collision domain. */
const CASES = [
  { t: 'No bridge', groups: [12], each: '0.83', note: '1 collision domain, 12 share 10 Mbps' },
  { t: 'Bridge', groups: [6, 6], each: '1.67', note: '2 domains of 6' },
  { t: 'Switch', groups: Array(12).fill(1), each: '10', note: '12 domains, 1 station per port' },
  { t: 'Full-duplex switch', groups: Array(12).fill(1), each: '20', note: 'no collisions, no CSMA/CD: 10 out + 10 in', fd: true },
];
export function BandwidthMultiples() {
  return (
    <div class="bw" role="img" aria-label="No bridge: 0.83 Mbps each. Bridge: 1.67 Mbps each. Switch: 10 Mbps each. Full-duplex switch: 20 Mbps each.">
      {CASES.map((c) => (
        <div key={c.t} class="bw-p">
          <span class="bw-t">{c.t}</span>
          <span class="bw-doms">
            {c.groups.map((n, i) => <span key={i} class={`bw-dom${c.fd ? ' is-fd' : ''}`}>{Array.from({ length: n }, (_, j) => <i key={j} />)}</span>)}
          </span>
          <span class="bw-v"><b>{c.each}</b> Mbps each</span>
          <span class="bw-n">{c.note}</span>
        </div>
      ))}
    </div>
  );
}
