# A1 report: ch3 m5, Controlled access and channelization (no-context read-through)

Reader: closed world, module text only (A1-packet.md, export of 2026-12-13). Slide ids shortened to the part after `ch3:`.

## Verdict
It reads mostly like lecture slides from a good book: one voice, continuous prose, a bridge sentence at the end of most slides, a concrete case before most rules (meeting table, reservation figure, polling ladder, W_4 example). It falls short in four ways: (1) many sentences point at a figure the reader cannot see ("the figure", "the model below", "the stepper"); (2) three asking slides print the full solution under the question (E1, E2, take-home); (3) the "under load" comparison uses five stations, then the next slide repeats it on four stations, in units that cannot be ranked; (4) a few hard contradictions (N stations vs N chips; reservation "weak point").

All 5 quick checks answered correctly from the slides before reading the answer: reservation (from `reservation-book-your-slot-before-you-send`), polling (from `polling-the-primary-runs-the-meeting`), FDMA/TDMA (from `tdma-every-station-gets-its-own-time-slot`), Walsh size (from `data-as-numbers-and-walsh-tables-for-the`), CDMA decoding (from `encode-by-adding-decode-with-an-inner`).

## Retell per slide (one line each, cited)
- `controlled-access-and-channelization-taking`: random access lets each station decide alone, so frames collide; this module removes collisions by permission or by a pre-split channel.
- `controlled-access-nobody-talks-without`: controlled access = permission first; three methods (reservation, polling, token).
- `reservation-book-your-slot-before-you-send`: n minislots per interval, labels n..1, a 1 means that station sends one data frame.
- `what-reservation-buys-you-and-what-it-costs`: no collisions, but n minislots every interval even when idle (35 minislot times, 14% overhead in the illustration).
- `polling-the-primary-runs-the-meeting`: Poll (Poll, NAK or Data+ACK) and Select (SEL, ACK, Data, ACK); primary is a single point of failure.
- `counting-the-cost-of-polling`: 2, 3 or 4 frames per exchange; one round = 9 frames, 2 with data.
- `token-passing-hold-the-stick-then-talk`: token on a logical ring; holding it is the right to send; token must be managed.
- `four-ways-to-wire-a-logical-ring`: physical, dual, bus, star; what one broken link does in each.
- `same-five-stations-four-rules-for-who-talks`: stations 1, 3, 4 ready: random access delivers 0, controlled methods deliver 3 at a control cost.
- `reservation-polling-and-token-passing-side`: who grants, overhead, weak point; none collide.
- `why-collisions-belong-to-random-access-only`: collisions need a lone decision; only random access has one.
- `channelization-split-the-channel-ahead-of`: FDMA/TDMA/CDMA split frequency/time/code in advance.
- `fdma-every-station-gets-its-own-band`: own band always; k bands need k-1 guard bands.
- `tdma-every-station-gets-its-own-time-slot`: own slot per frame at full rate; bits = rate x slot time.
- `cdma-everyone-talks-at-once-in-different`: all send at once; channel = sum of d_i.c_i.
- `chip-sequences-and-the-rules-that-make-cdma`: inner product; code with itself N, with another 0.
- `data-as-numbers-and-walsh-tables-for-the`: 0 -> -1, 1 -> +1, silent -> 0; W_2N = [W_N W_N; W_N -W_N].
- `encode-by-adding-decode-with-an-inner`: decode = channel.c_i / N; data rate = chip rate / N.
- `the-cdma-mixer`: a non-orthogonal code makes the decoded value -1.5.
- `your-turn-decode-a-cdma-channel`: channel [+1 +1 -1 +3]; station 2 bit 0, station 3 silent.
- `fdma-tdma-and-cdma-side-by-side`: each method's gains and costs.
- `one-channel-three-ways-to-split-it`: 2.625 MHz, 5 ms / 40,000 bits, 1 Mbps, CDMA.
- `module-5-in-one-picture`: two families, no collisions, different overheads.

## Findings table
| # | Slide | Sev | Kind | Quote | What is missing |
|---|---|---|---|---|---|
| 1 | controlled-access-and-channelization-taking | med | undefined | "Switched full-duplex Ethernet later dropped CSMA/CD" | switch and full-duplex undefined; a Chapter 4 detail on the opening slide |
| 2 | controlled-access-and-channelization-taking | low | implied | "The model below plays one moment" / "Tap a station" | app instruction in prose; figure not visible |
| 3 | controlled-access-nobody-talks-without | med | lost | "a station cannot send unless the others have authorized it" | in polling only the primary authorizes; in token passing no station authorizes; "the others" fits none cleanly |
| 4 | controlled-access-nobody-talks-without | low | implied | "because it turns most directly into bits" | what "turns into bits" means |
| 5 | reservation-book-your-slot-before-you-send | med | undefined | "n minislots" | minislot never defined (a short slot? how short vs a data frame?) |
| 6 | reservation-book-your-slot-before-you-send | med | lost | "time is read from right to left" with the frame written "0 1 1 0 1" | not said whether the minislots themselves are sent right to left (station 1's first) |
| 7 | reservation-book-your-slot-before-you-send | low | implied | "Step through the three intervals." / "The builder below" | figure only in app |
| 8 | what-reservation-buys-you-and-what-it-costs | med | teaching | "efficient under medium to heavy load"; "A slot that is reserved and then left unused" | no reason for efficiency; how a reserved slot ends up unused is never explained |
| 9 | what-reservation-buys-you-and-what-it-costs | low | implied | "The figure's third interval" | refers to previous slide's figure |
| 10 | what-reservation-buys-you-and-what-it-costs | low | wording | "each in its reserved slot" | previous slide said "one data frame"; slot vs frame shift |
| 11 | polling-the-primary-runs-the-meeting | med | undefined | "NAK", "ACK", "SEL" | never expanded or defined |
| 12 | polling-the-primary-runs-the-meeting | low | implied | "The stepper plays the textbook's two exchanges" | figure only in app |
| 13 | token-passing-hold-the-stick-then-talk | med | teaching | "Assign priorities to stations and to types of data." "Make low-priority stations release the token to high-priority ones." | list of facts; no how or why |
| 14 | token-passing-hold-the-stick-then-talk | low | implied | "The strengths and costs match polling's" | reader must do the mapping |
| 15 | token-passing-hold-the-stick-then-talk | low | teaching | "stable under heavy load" | new claim, no reason |
| 16 | four-ways-to-wire-a-logical-ring | med | lost | "the token carries its successor's address" | how this forms a ring, and why a bus cable break does not matter, unexplained |
| 17 | four-ways-to-wire-a-logical-ring | low | undefined | "FDDI and CDDI", "Token Bus", "IBM Token Ring" | names only |
| 18 | same-five-stations-four-rules-for-who-talks | high | lost | "The ranking flips with the load" | no ranking was given; costs are in three units (minislots, frames, passes) that cannot be compared |
| 19 | same-five-stations-four-rules-for-who-talks | med | undefined | "all three back off" | back off not defined in this module |
| 20 | same-five-stations-four-rules-for-who-talks | med | implied | "the five-station line from the start of the module" | refers to an app-only model on the opener |
| 21 | reservation-polling-and-token-passing-side | high | lost | Weak point of reservation: "Minislots sent even when no station has data" | the slide defines weak point as "the part of the system whose failure stops everyone"; this row gives an overhead, not a failure |
| 22 | reservation-polling-and-token-passing-side | med | flow | "The counts of the five-station example" then "The figure tests each row on four stations" | switches from 5 to 4 stations with no reason |
| 23 | reservation-polling-and-token-passing-side | med | implied | "Class activity E1 asks whether that is the whole story." | teaser implies a missing piece; E1 only confirms |
| 24 | reservation-polling-and-token-passing-side | low | wording | "Lost token, ring link failure" | previous slide said dual, bus and star rings survive a link failure |
| 25 | why-collisions-belong-to-random-access-only | med | teaching | working and answers table directly under "a." and "b." | student cannot attempt E1 before seeing the answer |
| 26 | channelization-split-the-channel-ahead-of | low | implied | "The figure draws the channel as a plane" | app-only figure |
| 27 | fdma-every-station-gets-its-own-band | low | implied | "the take-home activity at the end of the module works that case" | guard-band arithmetic deferred 12 slides |
| 28 | fdma-every-station-gets-its-own-band | low | teaching | "its delay is low" | no reason |
| 29 | tdma-every-station-gets-its-own-time-slot | med | undefined | "time is cut into repeating frames" | TDMA frame vs the data frames of every earlier slide; not distinguished |
| 30 | tdma-every-station-gets-its-own-time-slot | low | teaching | "uses the bandwidth efficiently" | same slide says an idle slot is wasted; not reconciled |
| 31 | cdma-everyone-talks-at-once-in-different | med | implied | "The figure gives the example's numbers ahead of time" | numbers not in the text; d_i and c_i used before either is defined |
| 32 | chip-sequences-and-the-rules-that-make-cdma | high | lost | "With N stations each sequence has N chips" | contradicts `data-as-numbers-and-walsh-tables-for-the`: "Seven stations would need W_8" (7 stations, 8 chips) |
| 33 | chip-sequences-and-the-rules-that-make-cdma | low | teaching | "half of their chips agree and half disagree" | asserted for all code pairs, not shown |
| 34 | data-as-numbers-and-walsh-tables-for-the | low | undefined | "DL.walsh computes larger tables" | internal code name in the figure description |
| 35 | encode-by-adding-decode-with-an-inner | med | flow | "The textbook figure prints station 2's code as [+1 +1 +1 −1]" | misprint note placed before the example; reader has never seen the textbook figure |
| 36 | encode-by-adding-decode-with-an-inner | low | undefined | "chip rate" | defined only in passing inside the formula sentence |
| 37 | the-cdma-mixer | med | teaching | "The misprinted code in the textbook figure makes a useful experiment" | a whole slide on a textbook typo; the point is already on two earlier slides |
| 38 | the-cdma-mixer | low | implied | "The figure shows two copies of one channel" | app-only figure |
| 39 | your-turn-decode-a-cdma-channel | med | teaching | "On the board:" full encode and decode tables under the question | solution printed on asking slide |
| 40 | fdma-tdma-and-cdma-side-by-side | med | teaching | "higher capacity, more robust to interference and noise, flexible and scalable" | none of these is explained anywhere in the module |
| 41 | fdma-tdma-and-cdma-side-by-side | med | undefined | "needs code design and synchronization" | CDMA synchronization never taught |
| 42 | fdma-tdma-and-cdma-side-by-side | low | flow | "Some summaries call channelization a kind of controlled access" | meta aside, adds doubt |
| 43 | one-channel-three-ways-to-split-it | med | teaching | parts (a) to (d) solved directly under the question | solution printed on asking slide |
| 44 | module-5-in-one-picture | low | wording | model: "an idle share is wasted except in CDMA" | `channelization-split-the-channel-ahead-of` says every share "stays its own, even when it is silent"; is an unused CDMA code wasted? |
| 45 | opener and module-5-in-one-picture | low | flow | Chapter 4 Ethernet / switches paragraph appears twice | duplicate |

## Counts
- Severity: high 3, medium 21, low 21 (total 45).
- Kind: lost 6, undefined 9, implied 12, teaching 11, flow 4, wording 3.

## Five worst places
1. `chip-sequences-and-the-rules-that-make-cdma`: "With N stations each sequence has N chips" (contradicted by "Seven stations would need W_8").
2. `same-five-stations-four-rules-for-who-talks`: "The ranking flips with the load" (no ranking; three incomparable units).
3. `reservation-polling-and-token-passing-side`: reservation weak point "Minislots sent even when no station has data" (an overhead in the failure column).
4. `fdma-tdma-and-cdma-side-by-side`: "higher capacity, more robust to interference and noise, flexible and scalable" (unsupported).
5. `four-ways-to-wire-a-logical-ring`: "the token carries its successor's address" (mechanism unstated).
