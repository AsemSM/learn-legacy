# A2 answers, ch4 (answered from the module text only, then graded against A2-keys.json)

Caveat: the 15 EX items were written in this same run by the same agent (the item writer step), before reading the deck. EX answers therefore cannot count as an independent mastery test; book items (12) are the independent part.

```json
[
{"item":"Q4-1","answer":"Standard 10 Mbps; Fast 100 Mbps; Gigabit 1 Gbps; 10 Gigabit 10 Gbps","steps":[{"step":"generation table","slide":"ch4:faster-every-time-same-frame"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"Q4-2","answer":"10Base5, 10Base2, 10Base-T, 10Base-F","steps":[{"step":"four implementations","slide":"ch4:10basex-the-name-tells-you-the-spec"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"Q4-3","answer":"1000Base-T4","steps":[{"step":"Fast = TX, FX, T4; 1000Base-T4 is Gigabit","slide":"ch4:1-gbps-this-time-the-mac-changed"}],"notInDeck":[],"unclear":[{"slide":"ch4:1-gbps-this-time-the-mac-changed","quote":"The slide table writes \"1000Base-T4\" in its last row; it is the 1000Base-T of his tree"}],"confidence":"high"},
{"item":"Q4-4","answer":"SX short-wave fiber; LX long-wave fiber; CX STP copper; T4 UTP 4 pairs","steps":[{"step":"table","slide":"ch4:1-gbps-this-time-the-mac-changed"}],"notInDeck":[],"unclear":[{"slide":"ch4:1-gbps-this-time-the-mac-changed","quote":"Wires 4 (table) vs four-pair UTP (text)"}],"confidence":"high"},
{"item":"Q4-6","answer":"Preamble: 7 bytes of alternating 1010..., lets the receiver's clock lock on. SFD: 1 byte 10101011, the final 11 flags the frame start. Both are a physical-layer header not counted in the frame length.","steps":[{"step":"fields","slide":"ch4:the-seven-fields"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"Q4-7","answer":"Unicast names one station (LSB of byte 1 = 0); multicast a group (LSB 1); broadcast every station (all 48 bits 1, FF:FF:FF:FF:FF:FF).","steps":[{"step":"rule","slide":"ch4:unicast-multicast-broadcast"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P4-1","answer":"5A:11:55:18:AA:0F","steps":[{"step":"4 bits per hex digit","slide":"ch4:how-an-address-goes-on-the-wire"}],"notInDeck":["hex values of digits B to F (A = ten is the only one given)"],"unclear":[{"slide":"ch4:how-an-address-goes-on-the-wire","quote":"The way an address is sent is different from the way it is written. (the item does not say if the bits are written or on the line; the deck gives no convention)"}],"confidence":"medium"},
{"item":"P4-2","answer":"01011000 11010100 00111100 10110010 01111010 11110110","steps":[{"step":"reverse bits within each byte","slide":"ch4:how-an-address-goes-on-the-wire"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P4-3","answer":"Multicast, because the least significant bit of 07 is 1","steps":[{"step":"second digit 7 odd","slide":"ch4:unicast-multicast-broadcast"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P4-4","answer":"22.5","steps":[{"step":"2500/2e8 = 12.5 us","slide":"ch4:how-much-of-the-time-is-useful"},{"step":"+ equipment delay 10 us","slide":"ch4:how-much-of-the-time-is-useful"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"P4-6","answer":"0.8 ms; 2.5; 3","steps":[{"step":"8000 bits / 10^7 = 0.8 ms","slide":"ch4:what-standard-ethernet-promises"},{"step":"2 / 0.8 = 2.5; any overlapped frame dropped, so at least 3","slide":"ch4:what-standard-ethernet-promises"}],"notInDeck":[],"unclear":[{"slide":"ch4:what-standard-ethernet-promises","quote":"Every frame that overlaps those 10,000 bit times, even by one bit, is dropped (no step from 'frame times covered' to 'frames destroyed, at least')"}],"confidence":"medium"},
{"item":"P4-5","answer":"a 2,777,778; b 2,500,000; c 111,111; total 5.39 Mbps","steps":[{"step":"bits / seconds, 1 MB = 10^6 bytes","slide":"ch4:who-gets-how-much-bandwidth"}],"notInDeck":["how to apply 'half of them may receive at the same time' (guessed: 50 x 10 x 100 kB x 8 / 3600 s)","1 kB = 1000 bytes"],"unclear":[{"slide":"ch4:who-gets-how-much-bandwidth","quote":"If in addition 5 of them stream at 200 kbps at the same time"}],"confidence":"low"},
{"item":"EX:ch4-padding","answer":"16; 64","steps":[{"step":"46-30, 18+46","slide":"ch4:change-the-data-size-watch-the-padding"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-frame-bits","answer":"12,208 bits","steps":[{"step":"(1518+7+1) x 8","slide":"ch4:the-seven-fields"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-wire-bits","answer":"00110100 11010010 00010000 10001000 10000110 11000101","steps":[{"step":"reverse inside each byte","slide":"ch4:how-an-address-goes-on-the-wire"}],"notInDeck":["hex values of 2C, 4B, A3 need B and C values"],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-wire-to-hex","answer":"01:48:2C:1A:03:FF, multicast","steps":[{"step":"reverse each byte back","slide":"ch4:how-an-address-goes-on-the-wire"},{"step":"second digit 1 odd","slide":"ch4:unicast-multicast-broadcast"}],"notInDeck":[],"unclear":[{"slide":"ch4:how-an-address-goes-on-the-wire","quote":"Reading back reverses the steps (wire-to-hex direction not shown)"}],"confidence":"high"},
{"item":"EX:ch4-address-type","answer":"4A:30:10:21:10:1A and FF:FF:FF:FF:FF:FF","steps":[{"step":"keep rule","slide":"ch4:who-keeps-the-frame"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-hop-addresses","answer":"Link-layer L8, L3; IP N8, N1","steps":[{"step":"per-link addresses","slide":"ch4:same-packet-new-frame-on-every-link"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-arp","answer":"router; request broadcast, reply unicast","steps":[{"step":"Alice needed R1's L2","slide":"ch4:finding-a-mac-address-from-an-ip"}],"notInDeck":["ARP cache"],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-manchester","answer":"T, T, F, F, F","steps":[{"step":"rules","slide":"ch4:the-clock-is-hidden-inside-the-signal"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-standard-impl","answer":"T, F, T, T, F","steps":[{"step":"table","slide":"ch4:10basex-the-name-tells-you-the-spec"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-efficiency","answer":"a = 0.0977; 62%","steps":[{"step":"5 / 51.2; 1/1.625","slide":"ch4:how-much-of-the-time-is-useful"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-fast-gigabit","answer":"F, T, T, F, F","steps":[{"step":"Fast kept MAC","slide":"ch4:100-mbps-same-mac-new-physical-layer"},{"step":"Gigabit keeps frame, full duplex","slide":"ch4:1-gbps-this-time-the-mac-changed"}],"notInDeck":[],"unclear":[{"slide":"ch4:100-mbps-same-mac-new-physical-layer","quote":"STP in the table (two Cat 5 UTP in the encoding figure)"}],"confidence":"medium"},
{"item":"EX:ch4-fmin","answer":"2560 m","steps":[{"step":"dmax = Fmin S / 2R","slide":"ch4:same-frame-10-faster"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-dmax-rate","answer":"51,200 bits = 6400 bytes","steps":[{"step":"Fmin >= 2 dmax R / S","slide":"ch4:why-a-frame-cant-be-too-short"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-fairness","answer":"fairness; 12,144 / 10^7 = 1.2144 ms","steps":[{"step":"","slide":"ch4:why-a-maximum-taking-turns"}],"notInDeck":[],"unclear":[],"confidence":"high"},
{"item":"EX:ch4-domains","answer":"0.42; 1.25; 20 Mbps","steps":[{"step":"rate / stations per domain; full duplex 10+10","slide":"ch4:who-gets-how-much-bandwidth"}],"notInDeck":[],"unclear":[],"confidence":"high"}
]
```

## Grading (against A2-keys.json, option maps applied)
- Book items: 12/12 correct (Q4-6, Q4-7 written: match the model content). Printed-solution item reported apart: Q4-7 (1/1). Book excluding printed: 11/11.
- EX items: 15/15 correct, but NOT independent (same agent wrote the keys). Two EX items coincide with deck checks: EX:ch4-padding = ch4:check-frame-length-5487 (30 bytes), EX:ch4-efficiency = ch4:review-efficiency-0fa6 (1000 m); they test recall, not transfer.
- Confidence below high: P4-1 (medium), P4-6 (medium), P4-5 (low, right by guess), EX:ch4-fast-gigabit (medium).

## Trace of weak spots (no misses, but guessed or NOT IN DECK)
- P4-5c, "half receive at the same time": the demand example on ch4:who-gets-how-much-bandwidth never shows how a fraction of simultaneous users enters the rate; correct answer reached by guess. Slide to change: ch4:who-gets-how-much-bandwidth (or a dedicated demand slide).
- P4-1: no convention for whether a given bit string is "as written" or "on the line"; and hex digit values B to F are never given. Slide: ch4:how-an-address-goes-on-the-wire.
- P4-6: "at least 3" requires a step (2.5 frame times overlaps at least 3 frames) that the noise worked example does not show. Slide: ch4:what-standard-ethernet-promises.
- EX:ch4-fast-gigabit st3: TX medium is STP in the table and Cat 5 UTP in the text; a student who trusts the table marks it false. Slide: ch4:100-mbps-same-mac-new-physical-layer.

## Pipeline notes
- make_packet.py tags every EX item "sec": 1 in A2-packet.md, regardless of the section it tests (tool bug, cosmetic).
- The item writer runs blind to the deck by design, so it can reproduce deck checks; make_packet could flag EX items whose numbers match a deck check.
