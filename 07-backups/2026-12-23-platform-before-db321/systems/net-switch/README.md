# net-switch: Ethernet frames, learning switches, VLANs, domains, spanning tree

`use('net-switch').engine` is pure (`engine.js`, also `require`-able in node); every op returns its steps. Test: `node systems/net-switch/_verify/engine.test.js` (slides, published answers, random cases against a second method).

| op | example |
|---|---|
| `type(mac)`, `line(mac)`, `fromLine(bits)` | unicast, multicast or broadcast; the bit order on the line |
| `build({dst,from,type,data})`, `frame(hex,{fcs})`, `arp(bytes)`, `buildArp({op,senderMac,senderIp,targetMac,targetIp})` | bytes to fields and back, real CRC-32 |
| `size(n)`, `txTime(bits,Mbps)` in μs, `prop(m)`, `maxLength(Mbps,minBits)`, `minFrame(m,Mbps)`, `efficiency({m,bits,mbps})` | padding, 64 to 1518, 2500 to 250 to 25 m, 39% |
| `learn({ports:{A:1},frames:[['A','D'],['A','*']],table,vlan:{A:1},hub})` | per frame: `act` flood, forward or filter; `out`; `learned`; `table` |
| `domains({nodes:{SW:'switch',A:'host'},links:[['A','SW',{full,vlan,trunk}]]})` | `nc`, `nb` and the groups |
| `stp({switches:{S1:1},links:[['S1','S2']] or lans:{LAN1:['S1:1']},prefer,all})` | root, distances, blocked, ties, every valid blocked set (`valid`, ready for net-stp's `ports` kind) |
| `loop(rounds)`, `perStation(n,segments,Mbps)`, `nextHop({from,to,prefix,router})` | copies per round; bandwidth each; whom ARP asks for |

Figures: `use('net-switch').lan(host,{...})` and so on, or on a question `fig:{sys:'net-switch',fig:'lan',...}`.
- `lan {hosts:['A','B','C','D'],frames:[['A','D'],['D','B']],hub,vlan:{A:1},table,macs,start:true,open,quiet}` the main figure: one switch, its table, a button per frame. On a question leave `frames` out.
- `topo {w,h,nodes:[{id,t:'host|server|hub|switch|bridge|router|lan|net|bus',x,y,label,sub}],links:[{a,b,pa,pb,cls:'in|ok|hit|tree|block|dim',arrow:'b'}],zones,states:[{label,links,zones,nodes,say}]}`
- `domains` = topo plus `kind:'collision'|'broadcast'|'both'|'none'`; links take `full`, `vlan`, `trunk`.
- `stp {switches,links|lans,pos:{S1:[x,y]},w,h,prefer,show:'wired'|'tree'|'both',fails:['S1-S3'],grow:true}`; `grow` gives one state per step (As wired, 1. Root, 2. Paths with the hops in badges, 3. Join, 4. Block), so beats can press them. `says` then takes `wired root paths join tree`
- `dump {hex,per}` raw bytes; `fields {hex,fcs}` the bytes cut into fields; `strip {payloads:[30,1500],mark:'type'}` the frame as a bar; `table {table,macs}`.

`log:true` on `lan` adds the paper layout, one line per frame, filled up to the frame on show. A press on a frame button of `lan` sends small envelopes along the cables (`fly(svg,[{p:[[x,y],...],at,ms,show}])`, still with reduced motion). `fly:true` does it on the first drawing too.

Write the sender as `from`, not `src`: the public build empties every `src:'...'` string.

Keys for linked words: `n:ID`, `e:A-B`, `p:PORT`, `t:STATION`, `f:FIELD`, `b:BYTE`, `d:DOMAIN`, `sw`.
