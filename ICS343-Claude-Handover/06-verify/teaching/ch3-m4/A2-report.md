# A2 report: ch3 Module 4, Random access (mastery test)

All items answered from the module text before A2-keys.json was opened, then graded against it. Ids drop the `ch3:` prefix. The packet holds 18 items; the plan has **no EX items** (keys: `exItems: {planned: [], missing: []}`), so make_packet raised no warning and no exam-style items were tested.

## Answers

```json
[
{"item":"Q3-19","answer":"C (CSMA/CD) in packet order [TDMA, Polling, CSMA/CD]","steps":[{"step":"random access family = ALOHA, CSMA, CSMA/CD, CSMA/CA; TDMA channelization; polling controlled","slide":"three-families-of-multiple-access"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"Q3-20","answer":"2 ms","steps":[{"step":"T_fr = 1000/1e6 = 1 ms","slide":"vulnerable-time-of-1000-bit-frames"},{"step":"pure = 2 × T_fr","slide":"pure-aloha-the-danger-window-is-2-t-fr"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"Q3-21","answer":"a 0.135, decreases; b 0.152, decreases","steps":[{"step":"S = G e^-2G","slide":"how-much-of-the-channel-does-useful-work"},{"step":"values printed","slide":"moving-the-load-away-from-one-half"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"Q3-22","answer":"a 5, b 10, c 15","steps":[{"step":"first bit T_p; last bit T_fr after first; total T_fr + T_p","slide":"follow-one-frame-down-the-wire"}],"notInDeck":[],"unclear":[{"slide":"csma-the-danger-window-is-t-p","quote":"CSMA vulnerable time = Tp"}],"confidence":"medium"},
{"item":"Q3-23","answer":"D (No, frame time < 2 × 3 = 6 µs) in packet order","steps":[{"step":"T_fr >= 2 T_p needed","slide":"can-every-collision-be-detected"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P3-13","answer":"A 0.084, B 0.144, C 0.224, network 0.452","steps":[{"step":"slot succeeds only if exactly one sends; multiply send by others silent; cases add","slide":"slotted-aloha-the-window-shrinks-to-t-fr"},{"step":"0.2×0.7×0.6; 0.3×0.8×0.6; 0.4×0.8×0.7; sum","slide":"slotted-aloha-the-window-shrinks-to-t-fr"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P3-16","answer":"0.5 bits/m","steps":[{"step":"n = R/V = 1e8/2e8","slide":"picture-the-frame-as-a-snake-on-the-wire"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P3-17","answer":"100 bits","steps":[{"step":"L_b = 200 × 0.5","slide":"picture-the-frame-as-a-snake-on-the-wire"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P3-18","answer":"T_p = L_m/V, T_fr = F_b/R, so T_p/T_fr = (L_m R/V)/F_b = L_b/F_b","steps":[{"step":"proof printed","slide":"picture-the-frame-as-a-snake-on-the-wire"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P3-19","answer":"400 bits","steps":[{"step":"sender hears a collision at a point reached after t at 2t","slide":"t-fr-2-t-p-where-ethernets-64-bytes-come"},{"step":"2 × 20 = 40 µs × 10 Mbps = 400","slide":"t-fr-2-t-p-where-ethernets-64-bytes-come"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P3-20","answer":"T, T, F, F","steps":[{"step":"T_p = 10 µs; 8 < 10 may send, collides; 11 > 10 busy","slide":"may-station-b-send"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P3-21","answer":"{0,1}; 51.2 µs; {0,1,2,3}; 102.4 µs; 51.2 µs","steps":[{"step":"R from 0..2^K-1, T_B = R × T_fr","slide":"the-full-loop-with-backoff"},{"step":"min T_fr = 2 T_p","slide":"t-fr-2-t-p-where-ethernets-64-bytes-come"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P3-22","answer":"T, F, T","steps":[{"step":"B idle at 23 (A arrives 25); B's bit at A 48 > 40; A's bit at B 25 < 63","slide":"who-hears-the-collision"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P3-23","answer":"50; 100; 170; busy; 270; No","steps":[{"step":"each detects when other's first bit arrives: 50","slide":"who-finds-out-and-when"},{"step":"B's last bit (sent at 50) reaches A at 100; A senses busy, 1-persistent starts at 100","slide":"follow-one-frame-down-the-wire"},{"step":"B backoff 1 × 120 from 50 = 170; A's frame reached B at 150, so busy","slide":"the-full-loop-with-backoff"},{"step":"A's last bit leaves 220, reaches B 270; B pounces at 270; no collision","slide":"the-full-loop-with-backoff"}],"notInDeck":[],"unclear":[],"confidence":"medium"},
{"item":"P3-24","answer":"1840","steps":[{"step":"capacity 10,000 × 0.184","slide":"most-frames-a-10-mbps-channel-delivers"}],"notInDeck":[],"unclear":[{"slide":"pure-aloha-throughput-in-frames-per-second","quote":"only 18.4% of the offered frames get through: 92 of 500"}],"confidence":"high"},
{"item":"P3-25","answer":"5120, 51200, 512000","steps":[{"step":"table printed","slide":"can-every-collision-be-detected"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"CA3-D1","answer":"1 ms","steps":[{"step":"slotted = T_fr","slide":"vulnerable-time-of-1000-bit-frames"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"CA3-D3","answer":"3680","steps":[{"step":"0.368 × 10,000","slide":"most-frames-a-10-mbps-channel-delivers"}],"notInDeck":[],"unclear":[],"confidence":"high"}
]
```

## Grade

- **Score: 18 / 18 correct, 0 NOT IN DECK.** Every part of every fill item matched the key (P3-13, P3-21, P3-23 all parts; P3-20 and P3-22 every statement).
- Solved on the asking slide (packet's printed list, 10 items): 10/10. These show the solutions are readable, not that the method transfers.
- **Also solved on a slide but not in the packet's printed list:** P3-16 and P3-17 are exactly the worked example on picture-the-frame-as-a-snake-on-the-wire (100 Mbps, 2 × 10^8 m/s, 200 m → 0.5 and 100), and P3-18's proof is printed there as "Why the two forms of a agree". The printed-solution note should include them.
- **Genuine transfer items: 5** (Q3-19, P3-13, P3-19, P3-21, P3-23): 5/5. P3-21 and P3-23 are scaffolded by their prompts ("Use your slides' rule T_B = R × T_fr", "it senses B's dying signal first"), which lowers what they prove. P3-13 (two stations on the slide, three in the item) and P3-19 (the "2t" sentence on the minimum-frame slide) are the strongest evidence the method transfers.

## Misses traced to slides

None wrong. Places that made items harder:
- **Q3-22c**: the item says "vulnerable to collision" for the 15 µs; csma-the-danger-window-is-t-p says "CSMA vulnerable time = Tp" (5 µs). I answered 15 only because follow-one-frame-down-the-wire solves this exact item. Fix on follow-one-frame-down-the-wire: say that the book's "involved with / vulnerable" here means medium-busy time T_fr + T_p, not the CSMA vulnerable time.
- **P3-24 / CA3-D3**: pure-aloha-throughput-in-frames-per-second contradicts itself (92 of 500 as "18.4% of offered" vs "184, not 92" as exact). The D3 slide states the rule to use, so the answer was clear, but a "how many of the offered survive" variant would be ambiguous.
- **P3-23**: needed three slides combined (who-finds-out-and-when, follow-one-frame-down-the-wire for the last-bit timing, the-full-loop-with-backoff for "goes back to the persistence step... senses busy and waits"). Supported, but no slide works a two-station retry timeline; without the prompt's hint the A-retry-at-100 step is easy to miss.

## Grader notes

- The plan's assessment map lists no EX items for m4, so mastery rests on 5 transfer items, 2 of them scaffolded. Recommend writing EX items: a three-station p-persistent case, a CSMA/CA backoff, a pure-vs-slotted frames-per-second "how many of the offered survive", a T_B for pure ALOHA with given distance (R × T_p) next to CSMA/CD (R × T_fr).
- Keys for CA3-D1 and CA3-D3 carry `slideId` `ch3:d1-vulnerable-time-5990` and `ch3:d3-how-many-frames-get-through-c8db`, which do not appear in the exported ch3 Markdown (the activities sit on `vulnerable-time-of-1000-bit-frames` and `most-frames-a-10-mbps-channel-delivers`). They exist in ids.lock.json and the plan, so they may be aliases; check that the trace resolves them.
