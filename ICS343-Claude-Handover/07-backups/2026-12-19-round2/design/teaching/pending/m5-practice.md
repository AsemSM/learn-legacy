# Ch3 Module 5: drills to move into Practice

Written 2026-12-13 by the Module 5 author. These left the deck in the Module 5 rewrite (plan: `courses/ics343/ch3/plan/m5.plan.json`, `retired`). `ch3/questions.js` is shared and was not edited; integrate from here. Every widget below is still defined in `ch3/parts/m5.js` (functions, `AFTER` entries and `WN3` notes kept), so integration is wiring, not rewriting. Generators live in `m5_DR`; calculators `DL.reservation`, `DL.cdma`, `DL.cdmadecode`, `DL.walsh`, `DL.fdma`, `DL.tdma`, `DL.cdmarate` check any case.

| Retired deck slide | Widget (`AFTER` key, function) | What it drills | Taught on | Source |
|---|---|---|---|---|
| practice-read-and-write-reservation-frames | `m5_dres`, `m5_drill(host, m5_DR.res)` | Read a random reservation frame (labels n ... 2 1, leftmost bit is station n) and list the stations that send, or write the frame for a given set of stations | reservation-book-your-slot-before-you-send | Written for this deck (new problems each time), from the professor's reservation example |
| cdma-drill | `m5_dcdma`, `m5_drill(host, m5_DR.cdma)` | Encode (type the channel from the stations' bits) or decode one station (inner product, then 0, 1 or silent), W4 or W8 codes | encode-by-adding-decode-with-an-inner, your-turn-decode-a-cdma-channel | Written for this deck (new problems each time), from CDMA encoding and decoding |
| walsh-table-drill | `m5_dwalsh`, `m5_drill(host, m5_DR.walsh)` | Write row r of W4 or W8, inner product of two W8 rows (0 or 8), smallest Walsh table for n stations | data-as-numbers-and-walsh-tables-for-the | Written for this deck (new problems each time), from data representation and Walsh tables |
| channelization-numbers-drill | `m5_dchan`, `m5_drill(host, m5_DR.chan)` | FDMA band per station with k - 1 guard bands; TDMA slot = frame / k and bits = rate x slot; CDMA rate = chip rate / code length | fdma-every-station-gets-its-own-band, tdma-every-station-gets-its-own-time-slot, encode-by-adding-decode-with-an-inner, one-channel-three-ways-to-split-it | Written for this deck (new problems each time), in the format of the take-home activity |
| practice-which-family-is-it | `m5_fam`, `m5_famW` | A protocol name; pick random access, controlled access or channelization (ALOHA ... CSMA/CA, reservation, polling, token passing, FDMA, TDMA, CDMA) | why-collisions-belong-to-random-access-only | Written for this deck (new problems each time), in the format of class activity E1 |

Answer fields that were on teaching slides and are already Practice items (no new item needed; the hooks stay defined but are no longer on a slide):
- `m5_e2` (type-ins for class activity E2): same as CA3-E2. The E2 slide (`your-turn-decode-a-cdma-channel`, id kept for `slideId`) now shows the solved activity.
- `m5_take` (type-ins and a predict for the take-home activity): same as CA3-TH1. The take-home slide (`one-channel-three-ways-to-split-it`, id kept) now shows the worked solution.

Quick checks cut because the item is already in Practice:
- `check-which-family-e017` (which is random access: CSMA/CD): class activity E1 part a, which is book Q3-19.
- `check-simultaneous-senders-a780` (why CDMA overlap is not a collision): take-home part (d), solved on its slide, and book Q3-25. If Practice wants a CDMA-specific MCQ, its text is in `07-backups/2026-12-13-m5-rewrite/m5.js`.

Slides cut after QA (2026-12-13), no Practice item needed: `same-five-stations-four-rules-for-who-talks` (its figure `m5_who`, `m5_whoFig`, stays defined) and `the-cdma-mixer` (`m5_mix`, `m5_mixFig`, stays defined); their content is now worked on the comparison slide and the CDMA encoding slide.
