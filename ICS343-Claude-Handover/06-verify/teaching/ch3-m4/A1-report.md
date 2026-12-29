# A1 report: ch3 Module 4, Random access (closed-world read-through)

Packet: A1-packet.md, built 2026-12-13 from 08-publish/ics343-ch3.md (slides 115 to 164, 50 slides: 40 teaching, 9 quick checks, 1 practice launcher). Ids below drop the `ch3:` prefix.

## Verdict

It reads like lecture slides from a good book for most of its length: one voice, a concrete case before nearly every rule, reasons given (why random backoff, why 2 × T_fr, why T_fr ≥ 2 × T_p), every number worked. I could follow the whole module and answer all 9 quick checks from earlier slides. It falls short in four places: one self-contradiction about frames per second (133), two professor tables printed with an erratum beside them (145, and the slide-133 rule), four different meanings of "slot" and three of "backoff" that are never told apart, and throughput numbers for CSMA and CSMA/CD that exist only in a chart and are never reconciled (146, 157, 162). Every class activity (D1 to D7) has its full solution printed on the slide that asks it, as do the two professor examples on 124 and 126.

## Per-slide notes (only slides with findings; others: no loss, continuous, retell in the table's spirit)

- **sharing-one-channel-with-nobody-in-charge (115).** Retell: many stations on one channel destroy each other's frames when they overlap; random access lets each decide alone (115). Undefined: "the single cable of early **Ethernet**" (Ethernet is not explained until 157). Concrete before rule: yes.
- **mac-is-only-needed-on-shared-links (116).** Implied: "the work of Modules 1 to 3" (not in this module; I must trust it). Undefined: "PPP", "ISP". Retell: MAC decides who sends, only needed on broadcast links (116).
- **rules-for-speaking-in-an-assembly (117).** Implied: "In the opening setting both start together... drag B's start later" (the sentence describes an app state, not a fact). Retell: overlapping signals add, so a collision destroys both frames; a multiple-access protocol prevents and handles collisions (117).
- **three-families-of-multiple-access (118).** Implied: "The tree below is the professor's taxonomy. Choose a protocol in it". Undefined (named only, deferred to Module 5): reservation, polling, token passing, FDMA, TDMA, CDMA. Enough to answer QC 121.
- **send-whenever-you-have-a-frame (122).** Implied: "The figure is the professor's example" (the text does name the overlaps, so I could follow).
- **time-out-then-a-random-wait-that-keeps (123).** Teaching (medium): "(CSMA/CD, later in the module, keeps the same R but multiplies it by the frame time instead.)" No reason is ever given why ALOHA's unit is T_p and CSMA/CD's is T_fr. Wording (medium): abort rule differs across slides: "After K_max attempts, usually 15, the station gives up" / "Is K above K_max = 15?" (123) versus "the station aborts once K reaches 15" (156). K > 15 and K = 15 are different stops.
- **what-a-collision-free-frame-needs (126).** Undefined (medium): "The vulnerable time, **G and S** are all built from Tfr." G and S are first defined on 131.
- **only-start-at-the-beginning-of-a-slot (127).** Implied: "Half of pure ALOHA's **2-ms** window" (2 ms belongs to the 126 example, stated as if general). Implied: "Two of the slots are chosen by two stations each" (which slots: only in the model description).
- **slotted-aloha-the-window-shrinks-to-t-fr (128).** Flow: a throughput worked example (two stations, 0.45 + 0.05) sits on the vulnerable-time slide, before throughput is defined on 131.
- **check-vulnerable-time-2c5a (130).** Wording: "0.5 ms is 250/500" (250 kbps / 500 bits is 500 frames per second; the units do not give ms). Answered B myself.
- **how-much-of-the-channel-does-useful-work (131).** Teaching (low): "probability theory gives the chance that none at all happens as e^(−2G) (the module uses this result without proving it)". Honest, but a result without working.
- **watch-the-formula-come-true (132).** Teaching: the whole slide describes a figure; the "measured S over 3000 frame times" exists only in the app. No Remember.
- **pure-aloha-throughput-in-frames-per-second (133). HIGH, lost.** "**even then only 18.4% of the offered frames get through**: 92 of 500" and, three sentences later, "S × capacity is the exact count: at G = ½ it gives 0.184 × 1000 = **184 frames per second, not 92**." If 184 is exact, then 184 of 500 offered survive (36.8%), and the first sentence is false. The slide tells me the professor's rule is inexact and then the next slide's table (135) keeps using it. I could not tell which number an exam wants for "how many survive". Implied (low): "as class activity D3 does shortly".
- **moving-the-load-away-from-one-half (134), D2.** Options A to D, then the answer B printed directly under them.
- **same-channel-two-versions (135).** Wording: "151.6, which the table prints as 151" (truncation, not rounding; unexplained).
- **check-aloha-throughput-02dc (137).** Teaching: the hint "One frame per slot on average sounds about right, doesn't it?" gives the answer.
- **two-stations-both-sure-the-line-is-free (139).** Implied: "The professor shows **the hole**" (the hole = 138's propagation-delay gap).
- **follow-one-frame-down-the-wire (141), D4.** Teaching (medium): the deck phrases part c as "The medium carries part of this frame for ___ µs", but the book question (Q3-22c) calls the same 15 µs "vulnerable to collision", while slide 140 says "CSMA vulnerable time = Tp". The two meanings of "vulnerable" are never set side by side.
- **the-three-rules-step-by-step (144).** Undefined (medium): "a **slot** is a short wait as long as the maximum propagation time T_p". On 127 a slot is T_fr; on 161 a contention-window slot has no stated length. Not flagged as a different slot. Implied (medium): "back off **as if a collision had occurred**, that is, run the backoff procedure with its random wait". Which backoff: R × T_p (123) or R × T_fr (156)? Plain CSMA is said to have none ("Not defined by CSMA", 162).
- **which-method-when (145).** Teaching (medium): the table cell "Wait for the next slot" is followed by "The slide's table says... The flow diagram and the textbook keep sensing instead". I must remember a table and its correction; which to write in an exam is not said.
- **who-wins-as-the-load-grows (146).** Teaching (medium): all numbers ("best about 0.54 near G = 1", "about 0.67 at G = 9", "around 0.99") come only from the chart. On 157, "about **50%** for 1-persistent at G = 1, and up to **90%** for nonpersistent" are CSMA/CD figures; how CSMA/CD's curve relates to 146's CSMA curves is never said.
- **who-finds-out-and-when (149).** Implied: "The professor's figure marks four moments, t_1 to t_4" (the steps then give them, so I followed).
- **collision-detection-cuts-the-waste-short (150).** Implied: "Switch the figure between the two cases. The shaded bands..."
- **check-csma-cd-2701 (151).** Implied: "That's exactly why the frame must be long enough" (minimum frame is taught two slides later).
- **picture-the-frame-as-a-snake-on-the-wire (152).** Flow: "The lecture does not draw this picture; the textbook's problems P3-16 to P3-18 use it, and the next slide's rule reads naturally in it" (meta, about sources). The parameter a is defined and never used again.
- **how-a-station-hears-a-collision (157).** Teaching (medium): "Two throughput figures describe CSMA/CD: about 50%... up to 90%" with no working and no source. Implied: "Scrub the time in the figure".
- **who-hears-the-collision (159), D7.** Implied: "(The slide's answer points to **M4-27** for that rule...)" (M4-27 means nothing to a reader of this deck).
- **a-preview-avoid-collisions-you-cant-detect (161).** Teaching (medium): "add 1 to K, wait the backoff time T_B and start over, or abort once K reaches **the limit**": T_B's unit and the limit are not given; "wait that many slots of the contention window": slot length not given.
- **module-4-on-one-page (162).** Teaching (low): Slotted ALOHA "Backoff, resend": slotted ALOHA's backoff was never taught.
- **practice-s4 (164).** Implied: "see the Practice part of this file" (not in the module).

Quick checks: 121 B, 130 B, 137 B, 142 B, 147 B, 151 B, 155 B, 160 C, 163 B: all answered correctly from earlier slides before reading the key.

## Findings table

| # | Slide id | Sev | Kind | Quote | Missing |
|---|---|---|---|---|---|
| 1 | sharing-one-channel-with-nobody-in-charge | low | undefined | "the single cable of early Ethernet" | what Ethernet is (only at 157) |
| 2 | mac-is-only-needed-on-shared-links | low | undefined | "such as PPP between a home router and the ISP" | PPP, ISP |
| 3 | mac-is-only-needed-on-shared-links | low | implied | "the work of Modules 1 to 3" | outside the module |
| 4 | rules-for-speaking-in-an-assembly | low | implied | "In the opening setting... drag B's start later" | app state, not a fact |
| 5 | three-families-of-multiple-access | low | implied | "The tree below... Choose a protocol in it" | figure-only |
| 6 | three-families-of-multiple-access | low | undefined | "reservation, by polling or by passing a token... FDMA... TDMA... CDMA" | named only |
| 7 | send-whenever-you-have-a-frame | low | implied | "The figure is the professor's example" | figure reference |
| 8 | time-out-then-a-random-wait-that-keeps | med | teaching | "keeps the same R but multiplies it by the frame time instead" | why T_p for ALOHA and T_fr for CD |
| 9 | time-out-then-a-random-wait-that-keeps / the-full-loop-with-backoff | med | wording | "Is K above K_max = 15?" vs "aborts once K reaches 15" | one abort rule |
| 10 | what-a-collision-free-frame-needs | med | undefined | "The vulnerable time, G and S are all built from Tfr." | G, S (defined at 131) |
| 11 | only-start-at-the-beginning-of-a-slot | low | implied | "Half of pure ALOHA's 2-ms window" | 2 ms is the 126 example |
| 12 | only-start-at-the-beginning-of-a-slot | low | implied | "Two of the slots are chosen by two stations each" | which slots |
| 13 | slotted-aloha-the-window-shrinks-to-t-fr | low | flow | "That count, successful frames per slot, is the throughput" | throughput example before its slide |
| 14 | check-vulnerable-time-2c5a | low | wording | "0.5 ms is 250/500" | units do not give ms |
| 15 | how-much-of-the-channel-does-useful-work | low | teaching | "(the module uses this result without proving it)" | working |
| 16 | watch-the-formula-come-true | low | teaching | "the measured S over 3000 frame times" | figure-only; no Remember |
| 17 | pure-aloha-throughput-in-frames-per-second | HIGH | lost | "only 18.4% of the offered frames get through: 92 of 500" vs "184 frames per second, not 92" | which count is right; contradiction |
| 18 | pure-aloha-throughput-in-frames-per-second | low | implied | "as class activity D3 does shortly" | forward reference |
| 19 | same-channel-two-versions | low | wording | "151.6, which the table prints as 151" | truncation unexplained |
| 20 | check-aloha-throughput-02dc | low | teaching | "One frame per slot on average sounds about right, doesn't it?" | hint gives answer |
| 21 | two-stations-both-sure-the-line-is-free | low | implied | "The professor shows the hole" | "hole" = 138's gap |
| 22 | follow-one-frame-down-the-wire | med | teaching | "The medium carries part of this frame for ____ µs" | book calls it "vulnerable", deck's CSMA vulnerable time is T_p |
| 23 | the-three-rules-step-by-step | med | undefined | "a slot is a short wait as long as the maximum propagation time T_p" | not told apart from ALOHA slot (T_fr) and CA slot |
| 24 | the-three-rules-step-by-step | med | implied | "back off as if a collision had occurred, that is, run the backoff procedure" | which backoff, which unit |
| 25 | which-method-when | med | teaching | "The slide's table says 'wait for the next slot'... keep sensing instead" | which to use |
| 26 | who-wins-as-the-load-grows | med | teaching | "1-persistent (best about 0.54 near G = 1)" | figure-only; not reconciled with 157's 50% |
| 27 | who-finds-out-and-when | low | implied | "The professor's figure marks four moments" | figure reference |
| 28 | collision-detection-cuts-the-waste-short | low | implied | "Switch the figure between the two cases" | app-only |
| 29 | check-csma-cd-2701 | low | implied | "That's exactly why the frame must be long enough" | taught at 153 |
| 30 | picture-the-frame-as-a-snake-on-the-wire | low | flow | "The lecture does not draw this picture... the next slide's rule reads naturally in it" | meta; a never reused |
| 31 | how-a-station-hears-a-collision | med | teaching | "about 50% for 1-persistent at G = 1, and up to 90%" | working, source, link to 146 |
| 32 | how-a-station-hears-a-collision | low | implied | "Scrub the time in the figure" | app-only |
| 33 | who-hears-the-collision | low | implied | "points to M4-27 for that rule" | M4-27 unknown |
| 34 | a-preview-avoid-collisions-you-cant-detect | med | teaching | "wait the backoff time T_B... abort once K reaches the limit" | T_B unit, limit, slot length |
| 35 | module-4-on-one-page | low | teaching | "Slotted ALOHA... Backoff, resend" | never taught |
| 36 | practice-s4 | low | implied | "see the Practice part of this file" | not present |

Solutions printed on the asking slide (not counted above): D1 (129), D2 (134), D3 (136), D4 (141), D5 a and b (154), D6 (158), D7 (159); professor examples 124 and 126.

## Counts

- By severity: high 1, medium 10, low 25 (total 36).
- By kind: lost 1, implied 15, undefined 5, flow 2, teaching 10, wording 3.

## Five worst places

1. 133: "even then only 18.4% of the offered frames get through: 92 of 500" against "S × capacity is the exact count: at G = ½ it gives 0.184 × 1000 = 184 frames per second, not 92."
2. 144: "back off as if a collision had occurred, that is, run the backoff procedure with its random wait" (which procedure, which unit; plain CSMA has none).
3. 144 with 127 and 161: "a slot is a short wait as long as the maximum propagation time T_p" (third meaning of slot, never contrasted).
4. 145: "The slide's table says 'wait for the next slot'... The flow diagram and the textbook keep sensing instead."
5. 157 with 146: "Two throughput figures describe CSMA/CD: about 50%... up to 90%" (no working; CSMA chart says 0.54 and 0.9; relation unstated).
