# Module 4 (random access): items that move to Practice

Written 2026-12-13 by the Module 4 author. `ch3/questions.js` is shared, so nothing was edited there; the lead moves these.

## 1. Two random drills cut from the deck
The deck's two "Practice ·" slides were random-number drills (drills belong in Practice, as in Module 2). Their code stays in `ch3/parts/m4.js` and still works:
- **ALOHA drill**: hook `m4_dra`, generator `m4_DA`, rendered by `m4_drill(host, m4_DA)`. Problems: vulnerable time (pure and slotted), G, S and survivors from frames per second (survivors = S x frames offered, S/Tfr also accepted), maximum successful frames per second (Smax x capacity), backoff count and longest TB. Verify with `DL.aloha`, `DL.backoff`. Old slide id `aloha-with-fresh-numbers` (retired).
- **CSMA/CD drill**: hook `m4_drc`, generator `m4_DC`. Problems: minimum frame in bits and bytes, can every collision be detected, who detects, scaling with rate, may B send, first and last bit timing. Verify with `DL.csma`, `DL.csma_detect`, `DL.frame_follow`. Old slide id `csma-cd-with-fresh-numbers` (retired).
Suggested home: the chapter's Practice section for section 4, one "fresh numbers" launcher per drill, "Taught on" from `plan/m4.plan.json` (ALOHA: `how-much-of-the-channel-does-useful-work`, `pure-aloha-throughput-in-frames-per-second`; CSMA/CD: `t-fr-2-t-p-where-ethernets-64-bytes-come`, `who-hears-the-collision`).

## 2. Class activities: the deck now solves them, Practice keeps the answer fields
D1 to D7 are now solved activity slides (tk-act box plus full working) where the professor places them. Their old multiple-choice check slides are retired. The distractors and whyNot lines of those checks are good wrong-answer feedback for the Practice items:

| Activity | Old check id (retired) | Practice item | New deck slide |
|---|---|---|---|
| D1 | d1-vulnerable-time-5990 | Q3-20, CA3-D1 | vulnerable-time-of-1000-bit-frames |
| D2 | d2-changing-the-load-cfb7 | Q3-21 | moving-the-load-away-from-one-half |
| D3 | d3-how-many-frames-get-through-c8db | P3-24, CA3-D3 | most-frames-a-10-mbps-channel-delivers |
| D4 | (was already a teaching slide) | Q3-22 | follow-one-frame-down-the-wire |
| D5 | d5-can-every-collision-be-detected-9d9f, d5-faster-networks-37cc | Q3-23, P3-25 | can-every-collision-be-detected |
| D6 | d6-may-station-b-send-6469 | P3-20 | may-station-b-send |
| D7 | d7-who-detects-the-collision-be0b | P3-22 | who-hears-the-collision |

Distractors worth keeping (copy from the 2026-12-13 backup `07-backups/2026-12-13-m4-rewrite/m4.js`): D1 (1 ms as the pure window; swapped; slotted equal to pure), D2 (rises at the peak), D3 (raw capacity 10,000; swapped; Smax x 1000 frame bits), D5 (one Tp is enough; 4 x Tp; fewer bits at higher rates), D6 (busy before Tp), D7 (A detects).

## 3. Fix needed in `ch3/questions.js` (shared file, not edited)
Two class-activity items point their "The activity slide" button at retired ids:
- `CA3-D1`: `"slideId":"ch3:d1-vulnerable-time-5990"` should become `"ch3:vulnerable-time-of-1000-bit-frames"`.
- `CA3-D3`: `"slideId":"ch3:d3-how-many-frames-get-through-c8db"` should become `"ch3:most-frames-a-10-mbps-channel-delivers"`.
If `design/activities/items.json` is their source, change it there too.

## 4. Baseline note
`tests/figures_baseline.json` lists `ch3:same-busy-channel-three-strategies` (10 kinds of control). The slide is cut (a random sandbox), so test_figures reports it as "fixed since the baseline"; the entry can be removed.
