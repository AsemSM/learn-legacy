# Chapter 4 (LANs): items that move to Practice

Written 2026-12-13 by the Chapter 4 author. `ch4/questions.js` was not edited (no book item points at a retired slide). The lead moves these.

## 1. Random drills cut from the deck
The deck's five "Practice ·" slides were random-number drills; drills belong in Practice. Their code stays in `ch4/widgets*.js` and the hooks stay in `AFTER` (and in `WIDGET_NOTE`), so each can be mounted on a Practice page as is.

| Drill | Hook, renderer | Problems | Verify with | Old slide id (retired, alias) | "Taught on" |
|---|---|---|---|---|---|
| Address drill | `dwire`, `drillWire(h)` | hex to first 8 bits on the wire, address type, wire bits back to hex | `LAN.mac` | bits-on-the-wire-both-ways | how-an-address-goes-on-the-wire, unicast-multicast-broadcast |
| Waveform drill | `dman`, `drillManchester(h)` | read a Manchester or differential Manchester waveform, type the bits | `LAN.manchester` | read-the-waveform | the-clock-is-hidden-inside-the-signal |
| Efficiency drill | `effd`, `drillEff(h)` | random length, frame size, rate: a and 1/(1 + 6.4a) | `LAN.efficiency` | efficiency-with-new-numbers | how-much-of-the-time-is-useful, stretch-the-cable-watch-efficiency-drop |
| Table drill | `d4b`, `implDrill(#impld)` + `drill4b5b(h)` (needs `<div id="impld"></div><div id="d4b"></div>`) | lookups over the 10, 100 and 1000 Mbps tables; 4B5B line rate (100 x 5/4 = 125 Mbps); 802.3z, 802.3ae; nodes per segment | tables on 10basex-the-name-tells-you-the-spec, 100-mbps-same-mac-new-physical-layer, 1-gbps-this-time-the-mac-changed | fast-and-gigabit-facts | same three slides |
| Frame length drill | `dcsma`, `drillCsma(h)` | Fmin/R >= 2dmax/S for dmax or Fmin | `LAN.csma` | frame-length-with-real-numbers | why-a-frame-cant-be-too-short, same-frame-10-faster |

## 2. Two lookup models cut from the deck
- `pick`, `reachModel(h)`: drag a distance, see which 10 Mbps implementations reach it (old slide how-far-each-cable-reaches). A good Practice warm-up for Q4-2.
- `impl`, `implTables(h)`: the three implementation tables stacked (old slide all-three-tables-in-one-place). Could serve as a reference panel beside the table drill.

## 3. Book items: "Taught on" (from plan/ch4.plan.json)
Q4-1 faster-every-time-same-frame; Q4-2 10basex-the-name-tells-you-the-spec; Q4-3 100-mbps-same-mac-new-physical-layer; Q4-4 1-gbps-this-time-the-mac-changed; Q4-6 the-seven-fields; Q4-7 and P4-3 unicast-multicast-broadcast; P4-1 and P4-2 how-an-address-goes-on-the-wire; P4-4 how-much-of-the-time-is-useful (propagation plus equipment delay note); P4-5 who-gets-how-much-bandwidth (demand worked on a different example); P4-6 what-standard-ethernet-promises (noise destroys any frame it touches) and how-much-of-the-time-is-useful (transmission delay).

P4-6's key says "at least 3 frames, can touch 4"; the deck now teaches the two facts it needs, so its `why` can cite those slides.

## 4. Baseline note
`tests/figures_baseline.json` keeps its ch4 entries (all five slide ids survive). The new check `check-minimum-frame-100-mbps` (Fmin for 100 Mbps over 1000 m = 125 bytes) could also seed a Practice variant.
