# A2 report: mastery test, Ch3 Module 3 (HDLC and PPP)

Answers were written in A2-answers.md from the module text only, then graded against A2-keys.json.

## Score

| Item | Parts | Correct | Notes |
|---|---|---|---|
| Q3-18 (written) | 4 key points | 4/4 | All four points stated on why-one-address-is-enough |
| CA3-C1 (decode) | 8 | 8/8 | a: I, N(S) 2, P/F 1, N(R) 6; b: RR, 3; c: REJ, 5 |
| CA3-C2 (PPP trace) | 7 | 7/7 | Establish C021, Authenticate C023, Terminate C021, never Network and Open |
| **Total** | **19** | **19/19 (100%)** | 3 of 3 items fully answerable; 0 NOT IN DECK |

## Misses traced to slides

None. No wrong or NOT IN DECK answers.

## Caveats for the author

1. **Weak test.** Both class activities have their complete worked solution on the same slide that poses them (reading-hdlc-frames, when-the-login-fails). The test measures reading, not mastery.
2. **Coverage gap.** The assessment map lists 8 generated items (EX:hdlc-reply, EX:build-control-field, EX:nrm-vs-abm, EX:ppp-frame-size, EX:protocol-field, EX:ppp-not-provided, EX:pap-vs-chap, EX:multilink), but no A2-extra-items.md exists, so they were not in the packet and were not tested. Topics with no tested item: NRM vs ABM, PPP frame size with stuffing, PPP services, PAP vs CHAP, multilink, building (encoding) a control field.
3. **Risk a fuller test would expose** (from A1): building a control field needs the bit positions, which are only shown by example (eight-bits-that-run-the-conversation); an exam asking the HDLC address in ABM has no answer in the deck (why-one-address-is-enough); a hex question beyond 7E/7D/FF/03 needs hex digits the deck does not teach.
