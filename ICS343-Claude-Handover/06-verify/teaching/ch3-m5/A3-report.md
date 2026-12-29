# A3 report: ch3 m5, flow check and delete test

Slide ids shortened to the part after `ch3:`.

## Pass 1: retelling from the spine only
Module 4's stations each decide alone when to send, so frames collide; so this module makes collisions impossible by permission (controlled access) or by a share fixed in advance (channelization). In controlled access a station sends only after the others authorize it, so only one holds the right. Reservation turns a sign-up list into a frame of n minislots, but that frame is sent every interval even when nobody has data. Polling gives the decision to a primary that polls or selects, but under light load most frames are Poll and NAK, and a failed primary stops everyone. Token passing makes the right to send a token on a logical ring, and the wiring of the ring decides what one broken link does. Counted on the same stations, controlled methods spend control frames but never collide, and they differ in who grants the right and what failure stops them. Channelization splits the channel ahead of time, so a silent station's band or slot stays its own: FDMA needs k-1 guard bands, TDMA needs precise synchronization. CDMA lets every station send at once because each multiplies its data by an orthogonal chip sequence from a Walsh table, and the channel carries the sum; but a non-orthogonal code breaks decoding. Each method pays differently, and either way no two stations collide.

## Seams (spine)
| Slide | Previous last sentence | This first sentence | Note |
|---|---|---|---|
| why-collisions-belong-to-random-access-only | "...(a failed primary stops polling, a lost token stops token passing)." | "Which of these is a random-access protocol?" | opens with the activity question; no bridge in spine |
| your-turn-decode-a-cdma-channel | (quick check) "What did station 3 send?" | "Four stations use the W_4 chips: ..." | cold start on a problem statement |
| one-channel-three-ways-to-split-it | "None of the three collide." | "A network of 4 stations (A, B, C and D) shares a channel..." | cold start |
| token-passing-hold-the-stick-then-talk | (quick check) "What does the primary send first?" | "In token passing the permission itself travels..." | acceptable; prose bridge sits on `counting-the-cost-of-polling` before the checks |
| same-five-stations-four-rules-for-who-talks | "A bus ring (Token Bus) has no ring cable at all..." | "Put the three methods on the five-station line from the start of the module" | jump from wiring to cost, bridged only in full text |

Tool note: for most slides the spine's "last" sentence is the last line of the Remember box, not the prose bridge just before it (for example `controlled-access-and-channelization-taking` shows the Remember line, while its real bridge is "who may speak now?"). The spine therefore under-reports flow; real seams in the full text are fewer than above.

## Implied or referred meaning (first or last sentence, and full text)
| Slide | Quote | Missing |
|---|---|---|
| what-reservation-buys-you-and-what-it-costs | "The figure's third interval, five 0s followed by nothing" | the figure is on the previous slide and app-only |
| same-five-stations-four-rules-for-who-talks | "the five-station line from the start of the module" | refers to the opener's app model |
| reservation-polling-and-token-passing-side | "The counts of the five-station example came from three different permission systems" | then the figure and worked example use four stations |
| reservation-polling-and-token-passing-side | "Class activity E1 asks whether that is the whole story." | "that" and what is missing from the story |
| token-passing-hold-the-stick-then-talk | "The strengths and costs match polling's" | which ones |
| cdma-everyone-talks-at-once-in-different | "The figure gives the example's numbers ahead of time" | the numbers are not in the text |
| encode-by-adding-decode-with-an-inner | "The next slide breaks that on purpose." | "that" = orthogonality of c_2 with the others |
| the-cdma-mixer | "The misprinted code in the textbook figure" | reader never saw the figure |
| channelization-split-the-channel-ahead-of, tdma-..., fdma-... | "The figure draws...", "In the figure each frame lasts 20 ms", "In the textbook figure" | app-only figures |
| fdma-tdma-and-cdma-side-by-side | "This module, like its roadmap and class activity E1" | "roadmap" = opener slide, not named |

## Delete test (pass 2)
| Slide | Content fully present elsewhere? | Verdict |
|---|---|---|
| **same-five-stations-four-rules-for-who-talks** (no professor page, label "Under load") | Mostly. Collision of stations 1, 3, 4 and "random access wins when light" are on `controlled-access-and-channelization-taking`. The per-method counts are repeated on the next slide's worked example with four stations (0101, 10 polling frames, 4 passes), which also adds the nobody-has-data case. Unique: the 5-station polling total 13 and the explicit random-access row. The label "Under load" is wrong: the slide shows one moment, not a load. | Delete or merge into `reservation-polling-and-token-passing-side`, keeping one example (five stations, as on the opener) instead of two back to back. Loss if deleted: small. |
| **the-cdma-mixer** (no professor page) | Partly. The rule (decoding works only with orthogonal codes) is stated on `chip-sequences-and-the-rules-that-make-cdma` and `encode-by-adding-decode-with-an-inner` ("Decoding station 2 worked only because c_2 gives 0 with every other code"); the misprint is already explained on `encode-by-adding-decode-with-an-inner`. Unique: the numeric demonstration (channel [-1 -3 -3 +1], -6/4 = -1.5). Math checked: correct. | Not fully redundant, but low exam value and two slides now spend time on a textbook typo. Fold into one paragraph on `encode-by-adding-decode-with-an-inner` (the misprint note already lives there), or keep the slide and remove the misprint paragraph from the previous one. Loss if deleted outright: the only worked failure case. |
| controlled-access-nobody-talks-without | Partly (the three-method list repeats the opener). Unique: meeting analogy and the "only one holds the right" rule. | Keep. |
| quick checks (5) | Each tests one earlier slide. | Keep. |
| fdma-tdma-and-cdma-side-by-side | FDMA and TDMA rows repeat their own slides; CDMA advantages are new but unexplained. | Keep; the new CDMA claims need support or removal. |
| module-5-in-one-picture | Summary; Chapter 4 paragraph duplicates the opener. | Keep; trim duplicate. |

## Unclear places (full text)
| Slide | Quote | Issue |
|---|---|---|
| controlled-access-nobody-talks-without | "a station cannot send unless the others have authorized it" | does not fit polling (primary) or token passing |
| reservation-book-your-slot-before-you-send | "time is read from right to left" | send order of minislots inside the frame not stated |
| same-five-stations-four-rules-for-who-talks | "The ranking flips with the load" | no ranking given; units differ |
| reservation-polling-and-token-passing-side | reservation weak point "Minislots sent even when no station has data" | overhead in the failure column |
| chip-sequences-and-the-rules-that-make-cdma | "With N stations each sequence has N chips" | contradicts the W_8-for-7-stations line on the next slide |
| tdma-every-station-gets-its-own-time-slot | "frames" | collides with data frame |
| fdma-tdma-and-cdma-side-by-side | "more robust to interference and noise, flexible and scalable" | unsupported |
| why-collisions-belong-to-random-access-only, your-turn-decode-a-cdma-channel, one-channel-three-ways-to-split-it | solution printed under the question | no attempt possible |

## Chain comparison
- Recovered from spine: 1, 2, 3, 4, 5, 7, 8.
- Partly: 6 ("the better choice depends on the load" is not in the spine; it lives mid-slide on `same-five-stations-four-rules-for-who-talks`; E1 naming the cause is recovered only from the E1 Remember); 9 (the costs of each split are recovered; the take-home and the Chapter 4 return are not in the spine, and the Chapter 4 point is in the summary body, not its first or last sentence).
- Not recovered: none fully missing.
