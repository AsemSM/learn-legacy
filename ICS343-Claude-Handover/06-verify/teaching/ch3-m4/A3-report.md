# A3 report: ch3 Module 4, Random access (flow check and delete-test)

Ids drop the `ch3:` prefix.

## Pass 1: retelling from the spine alone

Many stations on one shared link destroy each other's frames when they send together, so the MAC sublayer needs a multiple-access protocol. Random access puts nobody in charge, so each protocol must answer four questions alone. ALOHA answers them most simply: send at once, wait 2 × T_p for an ACK, and back off a random R × T_p, giving up after 15 attempts; but a frame is at risk for 2 × T_fr. Slotted ALOHA lets frames start only at slot boundaries, so the risk window halves to T_fr. Throughput S = G·e^(−2G) peaks at 0.184 for pure and S = G·e^(−G) at 0.368 for slotted, so halving the window doubles the best throughput. But both send blind, so CSMA listens first; because a signal takes T_p to arrive, stations still collide, and the window becomes T_p. Carrier sense raises the question of what to do when the channel is busy, which the persistence methods answer, p-persistent sitting between the other two. Because plain CSMA keeps sending dead frames, CSMA/CD listens while sending and stops, jams and backs off when the other's first bit arrives. Because it hears only while sending, frames must last T_fr ≥ 2 × T_p, which gives Ethernet 512 bits = 64 bytes at 10 Mbps; with a frame shorter than that, A misses its own collision. CSMA/CA, for wireless, waits an IFS and a random contention window and uses RTS/CTS and an ACK.

## Seams

| Prev slide → this slide | Previous last sentence | This first sentence | Sev |
|---|---|---|---|
| backoff-times-with-real-numbers → pure-aloha-the-danger-window-is-2-t-fr | "the next question is when a collision can happen at all." (body) / "With Tp = 2 ms and K = 2, they are 0, 2, 4 and 6 ms." | "One more time measure is needed." | med: the question posed is not taken up; a definition of T_fr is inserted first |
| what-a-collision-free-frame-needs → only-start-at-the-beginning-of-a-slot | "The vulnerable time, G and S are all built from Tfr." | "Half of pure ALOHA's 2-ms window lay before the frame even started" | med: G and S undefined; "2-ms" is the example's value, stated as general |
| picture-the-frame-as-a-snake-on-the-wire → t-fr-2-t-p-where-ethernets-64-bytes-come | "At 100 Mbps, a 200 m cable holds 100 bits." | "A CSMA/CD station detects a collision only while it is still transmitting." | med: the snake slide is a detour; this sentence repeats 152's first sentence, so 152 does not bridge |
| how-a-station-hears-a-collision → may-station-b-send | "Classic Ethernet is 1-persistent CSMA/CD." | "Stations A and B on a CSMA/CD bus are 2000 m apart" | med: D6 is a carrier-sense (CSMA vulnerable time) question placed after the full CD loop and Ethernet; the story steps back three topics |
| sharing-one-channel-with-nobody-in-charge → mac-is-only-needed-on-shared-links | "each fixing a weakness of the one before." | "Deciding who sends is the job of one half of the data-link layer." | low |
| mac-is-only-needed-on-shared-links → rules-for-speaking-in-an-assembly | "then DLC to transfer the data." | "What goes wrong when two stations on a shared link send at once?" | low: re-asks what 115 already answered |
| slotted-aloha-the-window-shrinks-to-t-fr → vulnerable-time-of-1000-bit-frames | "A slot succeeds only when exactly one station sends in it." | "Stations in an ALOHA network send frames of 1000 bits at 1 Mbps." | low: back from throughput to vulnerable time |
| pure-aloha-throughput-in-frames-per-second → moving-the-load-away-from-one-half | "Maximum frames per second = Smax × capacity in frames per second." | "A pure ALOHA network runs at G = ½." | low |
| moving-the-load-away-from-one-half → same-channel-two-versions | "lowering it to ¼ gives 0.152 (idle channel)." | "The professor puts both versions on the 200-bit, 200-kbps channel." | low: "both versions" of what |
| listen-before-you-talk → two-stations-both-sure-the-line-is-free | "another station's first bit may not have reached it yet (propagation delay)." | "The professor shows the hole with a space-time diagram" | low: "the hole" |
| csma-the-danger-window-is-t-p → follow-one-frame-down-the-wire | "after it, every station hears the sender." | "Propagation delay T_p = 5 µs; frame transmission time T_fr = 10 µs." | low |
| the-full-loop-with-backoff → how-a-station-hears-a-collision | "It aborts when K reaches 15." | "'Detect a collision' means something physical" | low: belongs next to 148 to 150 |

Seams: 12 (4 medium, 8 low). Good joins worth noting: 136 → 138 ("the price of sending blind" → "Both ALOHA versions send blind"), 146 → 148 ("The next protocol stops that waste" → "Plain CSMA says nothing about what to do after a collision").

## Implied meaning in first and last sentences

| Slide id | Quote | Missing |
|---|---|---|
| what-a-collision-free-frame-needs (last) | "The vulnerable time, G and S are all built from Tfr." | G and S |
| pure-aloha-the-danger-window-is-2-t-fr (first) | "One more time measure is needed." | needed for what; "one more" than T_p |
| only-start-at-the-beginning-of-a-slot (first) | "pure ALOHA's 2-ms window" | 2 ms is one example |
| slotted-aloha-the-window-shrinks-to-t-fr (first) | "Your frame B starts at a slot boundary t." | B, t come from the figure |
| pure-aloha-throughput-in-frames-per-second (first) | "the 200-bit, 200-kbps channel from before" | back-reference to 126 |
| same-channel-two-versions (first) | "both versions" | pure and slotted ALOHA |
| two-stations-both-sure-the-line-is-free (first) | "shows the hole" | the propagation-delay gap |
| csma-the-danger-window-is-t-p (first) | "When A starts sending" | A not introduced |
| who-wins-as-the-load-grows (first) | "every protocol so far" | which (ALOHA x2, CSMA persistence variants) |
| who-finds-out-and-when (first) | "When exactly does each station find out?" | find out about a collision |
| collision-detection-cuts-the-waste-short (first) | "the early stop" | stopping on detection |
| picture-the-frame-as-a-snake-on-the-wire (first) | "The detection rule hides a catch" | which rule |
| the-full-loop-with-backoff (first) | "With the minimum frame guaranteed" | assumes 153 |
| follow-one-frame-down-the-wire (last) | "The medium carries the frame for Tfr + Tp." | fine in itself, but clashes with "vulnerable" wording of the book version |

Tool note: the spine for check-aloha-throughput-02dc takes the whole option list and answer as its "first sentence"; the spine extractor does not stop at the question.

## Pass 2: delete-test

- **watch-the-formula-come-true (132):** fully present elsewhere. Formulas and both peaks are on 131; the only addition, "S is the share of frame times that carry a surviving frame", is already said on 131 ("S is also the fraction of the channel's capacity doing useful work"). Deletable without loss, or merge one sentence into 131.
- **vulnerable-time-of-1000-bit-frames (129, D1):** nearly duplicate. T_fr = 1 ms and pure 2 ms are the same numbers as 126; slotted T_fr is on 128; the "halve once more" slip is repeated in QC 130's option A. Keep only because it is the professor's activity.
- **from-aloha-to-csma-cd-and-csma-ca (120):** the line ALOHA → CSMA → CSMA/CD / CSMA/CA is already on 115; 120 adds only the MA/CS labels and wired/wireless.
- **same-channel-two-versions (135):** pure columns repeat 133 and 134; the slotted columns and the "exactly twice" point are new.
- No other slide is fully present elsewhere.

## Unclear places (wording, teaching, flow)

| Slide id | Quote | Problem |
|---|---|---|
| pure-aloha-throughput-in-frames-per-second | "only 18.4% of the offered frames get through: 92 of 500" / "184 frames per second, not 92" | contradicts itself; the professor's rule is called inexact and then reused on 135 |
| time-out-then-a-random-wait-that-keeps vs the-full-loop-with-backoff | "Is K above K_max = 15?" / "aborts once K reaches 15" | two abort conditions |
| time-out-then-a-random-wait-that-keeps | "multiplies it by the frame time instead" | no reason for the unit change |
| the-three-rules-step-by-step | "a slot is a short wait as long as the maximum propagation time T_p" | third meaning of slot, not contrasted |
| the-three-rules-step-by-step | "back off as if a collision had occurred, that is, run the backoff procedure" | which backoff, which unit |
| which-method-when | "The slide's table says 'wait for the next slot'..." | table plus erratum; which is the exam answer |
| who-wins-as-the-load-grows / how-a-station-hears-a-collision | "best about 0.54 near G = 1" / "about 50% for 1-persistent at G = 1" | CSMA vs CSMA/CD numbers never related |
| follow-one-frame-down-the-wire vs csma-the-danger-window-is-t-p | "The medium carries part of this frame" / "CSMA vulnerable time = Tp" | book's Q3-22c calls 15 µs "vulnerable"; deck never explains the two senses |
| picture-the-frame-as-a-snake-on-the-wire | "The lecture does not draw this picture" | meta voice; parameter a never reused |
| who-hears-the-collision | "points to M4-27 for that rule" | source reference in student text |
| a-preview-avoid-collisions-you-cant-detect | "wait the backoff time T_B... abort once K reaches the limit" | unit and limit unstated |
| slotted-aloha-the-window-shrinks-to-t-fr | worked example on throughput | belongs to the throughput slide; arrives before S is defined |
| all class activities D1 to D7 | solution under the question | nothing for the student to try before reading the answer |

## Chain comparison

| Chain sentence | Recovered from spine? |
|---|---|
| 1. shared link, collisions, MAC needs a multiple-access protocol | yes |
| 2. nobody in charge, four questions | yes |
| 3. pure ALOHA: send, ACK, doubling backoff, 2 × T_fr, 18.4% | partial: "range doubles" is not in the spine (123's last sentence gives only the 15-attempt limit); 18.4% only via 131 |
| 4. slotted: T_fr, 36.8% | yes |
| 5. CSMA, propagation, T_p | yes |
| 6. persistence methods, p-persistent between | yes |
| 7. CSMA/CD listens, aborts, jams, backs off at first bit | yes |
| 8. T_fr ≥ 2 × T_p, 512 bits, D7 sender misses | yes |
| 9. CSMA/CA, cannot hear over own signal, IFS, window, RTS/CTS, Chapter 4 | partial: the reason ("cannot hear over its own signal") and "Chapter 4 takes it up" are not in the spine |

Chain: 7 of 9 fully recovered, 2 partial, 0 missed.
