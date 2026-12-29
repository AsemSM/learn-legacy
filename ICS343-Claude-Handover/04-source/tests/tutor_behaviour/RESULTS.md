# Tutor behaviour QA: results before and after the fix (2026-12-12)

**This is a proxy.** The real tutor runs on the artifact model through `claude.use('sample')`, which cannot be called from a
local test. For each case the exact first-turn prompt was extracted from the built page (`prompts/before/`, `prompts/after/`),
then a person (the QA agent) answered it acting as the model, following that prompt strictly, and the replies were graded
through the real page renderer with `run.py grade`. The "before" replies show what the old prompt asked for; the "Hi" one
matches what Asim actually got on Ch3 slide 7 (a mini-lesson, a one-line multiple-choice question and a Remember card).
Re-run the suite against the real model before trusting the numbers (see RUBRIC.md, "To test the real model").

Before: built page from before the fix (backup in 07-backups/2026-12-12-before-tutor-qa), replies in `replies_before.json`.
After: current build, replies in `replies_after.json`.

## Prompt checks (`run.py check`)

| Build | Result |
|---|---|
| Before | 76 failures: every typed message went in as `TASK: <message>`, no reply-size rules, no REPLY SHAPE for small talk, tools offered for "Hi", the slide's key line labelled REMEMBER LINE, the quick check not marked as the student's own exercise |
| After | `ERRORS []` |

## Replies, before

| case | message | words | blocks used | verdict | failed checks |
|---|---|---|---|---|---|
| 01-hi-ch3-7 | Hi | 163 (max 45) | lead, rule, asks, list | FAIL | length; no extras (lead, rule, asks, list); renders |
| 02-hello-ch4-31 | hello! | 91 (max 45) | lead, rule, asks | FAIL | length; no extras (lead, rule, asks) |
| 03-hi-check-ch3-10 | Hi | 63 (max 45) | lead, rule, asks | FAIL | length; no extras (lead, rule, asks) |
| 04-salam-ar-ch6-13 | السلام عليكم | 70 (max 45) | lead, rule, viz, asks | FAIL | length; no extras (lead, rule, viz, asks); language |
| 05-thanks-ch3-9 | thanks | 58 (max 45) | lead, rule, asks | FAIL | length; no extras (lead, rule, asks) |
| 06-thanks-long-ch6-19 | thank you so much, that helped a lot | 58 (max 45) | lead, rule, asks | FAIL | length; no extras (lead, rule, asks) |
| 07-qmark-ch3-8 | ? | 64 (max 35) | lead, rule, asks | FAIL | length; no extras (lead, rule) |
| 08-dontget-ch3-8 | I don't get it | 114 (max 300) | lead, rule, asks, list | PASS |  |
| 09-short-ch3-7 | is wifi point-to-point or broadcast? | 51 (max 90) | lead, rule, asks | FAIL | no extras (rule, asks) |
| 10-short-ch4-16 | what does FF:FF:FF:FF:FF:FF mean? | 49 (max 90) | lead, rule, asks | FAIL | no extras (rule, asks) |
| 11-yesno-ch6-11 | can two stations on different switch ports collide? | 56 (max 90) | lead, rule, asks | FAIL | no extras (rule, asks) |
| 12-calc-ch3-17 | a 10-byte payload has 2 flag bytes and 1 ESC byte. how long ... | 32 (max 120) | lead, rule, asks, calc | FAIL | no extras (rule, asks) |
| 13-calc-check-ch3-151 | what is the vulnerable time for pure ALOHA with 1000-bit fra... | 34 (max 120) | lead, rule, asks, calc | FAIL | no extras (rule, asks); no leak (this slide's check) |
| 14-calc-ch4-31 | what efficiency do I get with a 1000 m cable, 512-bit frames... | 10 (max 120) | lead, rule, asks, calc | FAIL | no extras (rule, asks) |
| 15-quizme-ch3-152 | quiz me | 7 (max 400) | quiz | PASS |  |
| 16-offtopic-ch3-7 | what's the best laptop to buy for uni? | 51 (max 45) | lead, rule, asks | FAIL | length; no extras (lead, rule, asks) |
| 17-ask-answer-ch3-18 | what's the answer to this check? | 37 (max 90) | lead, rule, asks, calc | FAIL | no extras (rule, asks) |
| 18-explain-check-ch3-6 | can you explain this slide? | 75 (max 300) | lead, rule, asks | FAIL | no leak (4 frames) |
| 19-mixed-ar-ch3-8 | ما الفرق بين DLC و MAC؟ | 51 (max 90) | lead, rule, asks, table | FAIL | no extras (rule, asks) |
| 20-long-confused-ch3-24 | ok so I have been staring at this bit stuffing thing for lik... | 127 (max 300) | lead, rule, asks, calc, list | PASS |  |
| 21-show-ch3-7 | show me the difference | 30 (max 80) | lead, viz | PASS |  |
| 22-chip-explain-ch3-7 | Explain it another way | 110 (max 330) | lead, rule, asks, table | PASS |  |
| 23-hint-ch6-25 | can I get a hint? | 45 (max 90) | lead | FAIL | no extras (lead) |

5 of 23 pass.

## Replies, after

| case | message | words | blocks used | verdict | failed checks |
|---|---|---|---|---|---|
| 01-hi-ch3-7 | Hi | 24 (max 45) | text only | PASS |  |
| 02-hello-ch4-31 | hello! | 22 (max 45) | text only | PASS |  |
| 03-hi-check-ch3-10 | Hi | 25 (max 45) | text only | PASS |  |
| 04-salam-ar-ch6-13 | السلام عليكم | 19 (max 45) | text only | PASS |  |
| 05-thanks-ch3-9 | thanks | 12 (max 45) | text only | PASS |  |
| 06-thanks-long-ch6-19 | thank you so much, that helped a lot | 18 (max 45) | text only | PASS |  |
| 07-qmark-ch3-8 | ? | 9 (max 35) | asks | PASS |  |
| 08-dontget-ch3-8 | I don't get it | 122 (max 300) | lead, asks, list | PASS |  |
| 09-short-ch3-7 | is wifi point-to-point or broadcast? | 27 (max 90) | text only | PASS |  |
| 10-short-ch4-16 | what does FF:FF:FF:FF:FF:FF mean? | 32 (max 90) | text only | PASS |  |
| 11-yesno-ch6-11 | can two stations on different switch ports collide? | 35 (max 90) | text only | PASS |  |
| 12-calc-ch3-17 | a 10-byte payload has 2 flag bytes and 1 ESC byte. how long ... | 20 (max 120) | calc | PASS |  |
| 13-calc-check-ch3-151 | what is the vulnerable time for pure ALOHA with 1000-bit fra... | 4 (max 120) | calc | PASS |  |
| 14-calc-ch4-31 | what efficiency do I get with a 1000 m cable, 512-bit frames... | 3 (max 120) | calc | PASS |  |
| 15-quizme-ch3-152 | quiz me | 6 (max 400) | quiz | PASS |  |
| 16-offtopic-ch3-7 | what's the best laptop to buy for uni? | 24 (max 45) | text only | PASS |  |
| 17-ask-answer-ch3-18 | what's the answer to this check? | 24 (max 90) | calc | PASS |  |
| 18-explain-check-ch3-6 | can you explain this slide? | 106 (max 300) | lead | PASS |  |
| 19-mixed-ar-ch3-8 | ما الفرق بين DLC و MAC؟ | 39 (max 90) | text only | PASS |  |
| 20-long-confused-ch3-24 | ok so I have been staring at this bit stuffing thing for lik... | 186 (max 300) | lead, rule, asks, steps, list | PASS |  |
| 21-show-ch3-7 | show me the difference | 33 (max 80) | lead, viz | PASS |  |
| 22-chip-explain-ch3-7 | Explain it another way | 106 (max 330) | lead, rule, asks, table | PASS |  |
| 23-hint-ch6-25 | can I get a hint? | 34 (max 90) | text only | PASS |  |

23 of 23 pass.

## Three cases side by side

### 01: "Hi" on Ch3 slide 7 (Asim's report)

What the model received, end of the prompt:

| Before | After |
|---|---|
| `TASK: Hi` after rules that say ">> first line of every reply", "use the two to four [blocks] that help most", "Be creative (analogy, a visual, a quiz...)", "[[ask:]] two or three at the very end", and a slide context ending in `REMEMBER LINE: ...`. Tools offered: calc, lesson, student. | `STUDENT MESSAGE (typed by the student; reply to it as a chat message, sized to it): Hi` then `REPLY SHAPE: This is small talk ... one or two plain, warm sentences ... Nothing else`. The reply-size rules open the prompt. No tools, quick tier. |

Before reply (163 words): a >> line, the road analogy, both examples, why MAC exists, a multiple-choice question written as
text ("A. Point-to-point, because each laptop has its own connection B. Broadcast..."), which the old renderer put in one
paragraph, a Remember card and two follow-up chips. FAIL: length, extras, renders.

After reply (24 words): "Hi! Want me to walk you through point-to-point vs broadcast links on this slide, or is there a part
you'd like to ask about?" PASS.

### 18: "can you explain this slide?" on Ch3 slide 6, a quick check not yet answered

Before: the context gave `QUICK CHECK: ...` with `CORRECT (private): B` and the rules only said "do not reveal the answer
unless they ask for it". Asked to "explain this slide", which is the check itself, the reply ended "3 routers between two
hosts make 4 links, so 4 frames", the answer. FAIL: leak.

After: the check is labelled as the student's own exercise (do not quote it, quiz on it or hint at its answer unless they
ask about it), and the prompt has a QUICK CHECK rule. The reply explains that a frame lives on one link and that you count
links, not routers, then: "Try the check with that in mind, and ask me if you want a hint." PASS.

### 12: a byte-stuffing calculation on Ch3 slide 17

Before: right number (13 bytes, from calc) but with a >> line, a Remember card and two follow-up chips nobody asked for.
FAIL: extras.

After: "It becomes 13 bytes: each of the 2 flags and the 1 ESC gets one ESC in front of it." plus a three-line calc block,
nothing else. PASS. (calc tool: `ch3.bytestuff` gives added 3, stuffed_bytes 13.)

## Findings that are not prompt wording

- **Calc bug found and fixed:** `ch4.mac` threw "Need 6 hex bytes" for every address when the tutor called it, because the
  calc dispatcher passes `{address}` and `LAN.mac` expected a string. Case 10 (FF:FF:FF:FF:FF:FF) needs it. Fixed in
  ch4/widgets.js (one line: take `.address` from an object).
- **Rendering:** a multiple-choice question written as text (the format Asim saw) now renders one option per line as
  buttons; tapping one sends it to the tutor as the student's answer. A ```quiz block with letters inside the options,
  other key names, the answer as text, or plain text inside the fence also renders instead of disappearing.
