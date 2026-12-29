# Ch3 Module 3: drills to move into Practice

Written 2026-12-13 by the Module 3 author. These left the deck in the Module 3 rewrite (plan: `courses/ics343/ch3/plan/m3.plan.json`, `retired`). `ch3/questions.js` is shared and was not edited; integrate from here. Every widget below is still defined in `ch3/parts/m3.js` (functions and `AFTER` entries kept), so integration is wiring, not rewriting.

| Retired deck slide | Widget (`AFTER` key, function) | What it drills | Taught on | Source |
|---|---|---|---|---|
| be-router-b | `m3_dnr`, `m3_drillNr` | A sends I-frames (often wrapping past 7); the student picks RR, RNR, REJ or SREJ and its N(R) and sees the control field | four-ways-to-say-got-it-or-send-again, an-error-a-reply-and-goodbye | Written for this deck (new problems each time) from the slides, S-frame codes and HDLC in action |
| decode-and-build-control-fields | `m3_dctl`, `m3_drillCtl` | Decode 8 random control-field bits (type, N(S), P/F, N(R), S name) or build the bits from a description; format of class activity C1 | eight-bits-that-run-the-conversation, four-ways-to-say-got-it-or-send-again | Written for this deck, in the format of class activity C1 |
| decode-any-control-field | `m3_ctl`, `m3_ctlWidget` | Free decoder (flip or type 8 bits). Best as the "show me" tool beside the decode drill, not as an item. It opened on C1 a, so it must not open on an activity value in Practice either | eight-bits-that-run-the-conversation | Written for this deck |
| size-ppp-frames | `m3_dppp`, `m3_drillPpp` | Total PPP frame size with escapes: 1 + 1 + 1 + protocol + (payload + escapes) + FCS + 1 | an-hdlc-style-frame-with-a-protocol-label, size-a-ppp-frame | Written for this deck from the PPP frame format |
| read-the-protocol-field | `m3_dproto`, `m3_drillProto` | Value to protocol, protocol to value, job to protocol (C021, C023, C223, 8021, 0021, 003D) | one-link-many-protocols-one-label | Written for this deck from the multiplexing table |
| drive-a-ppp-link-yourself | `m3_drive`, `m3_driveFig` (static table) and `m3_pppStep` (event-driven) | Drive a PPP link event by event (carrier, options agreed, auth ok or fail, done, carrier dropped) and name the phase and protocol field after each event | from-no-wire-to-surfing-and-back, when-the-login-fails | Written for this deck; the static table now closes the C2 slide |

Quick checks cut because the class activity is already a Practice item:
- `check-c1-part-c-8c05` (decode 10 01 0 101): same as CA3-C1 part c. If a separate item is wanted, the old question, options and whyNot are in `07-backups/2026-12-13-m3-rewrite/m3.js`.
- `check-c2-7201` (which phases are never reached after a failed PAP login): same as CA3-C2.

Each new Practice item should carry `slideId` pointing at the "Taught on" slide so remediation shows it.
