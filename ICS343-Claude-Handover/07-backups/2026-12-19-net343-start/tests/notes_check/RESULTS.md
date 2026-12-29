# Notes check: measured 2026-12-13 (notes phase 2)

46 hand-made notes on Ch3, Ch4 and Ch6 slides (`cases.json`): 27 with a planted error (wrong number, swapped term, wrong
"use it when" condition, wrong symbol meaning) and 19 that are right (6 formal, 12 in casual student wording, 1 not in the
slides). The notes are invented test data, not Asim's.

How the replies were made (proxy, as in tests/tutor_behaviour): `run.py prompts` saves the exact prompt the page sends.
A separate agent that saw only the prompt files (not the cases or the planted errors) answered each one as the model, with
no calc tool. `replies_before.json`: phase 1 prompt, cases c01 to c40. `replies_after.json`: the same replies plus c41 to
c46 (borderline casual notes and buried errors) answered from the tightened prompt. The real check runs on the artifact
model inside Claude, which a local test cannot call.

| run | recall (errors caught on the wrong words) | flag precision | false alarms on right notes |
|---|---|---|---|
| phase 1 prompt, c01 to c40 | 24/24 | 32/32 | 0/16 |
| tightened prompt, c01 to c46 | 27/27 | 35/35 | 0/19 |
| noisy replies (`replies_noisy.json`), exact-quote guard of phase 1 (the "raw" line) | 3/27 | 3/16 | 13/19 |
| noisy replies, new guard (what he sees) | 27/27 | 35/35 | 0/19 |

What it showed and what changed (design/notes.js):
- A careful model gets these right, but its quotes were often whole sentences ("Only the switch changes MAC addresses;
  the router keeps them as they are"). The prompt now asks for only the wrong words (two to six, no field label), says
  casual wording, abbreviations and arrows are his style, says a rounded number the slides also round is right, and says a
  "use it when" line naming a different purpose is wrong.
- The phase 1 guard needed the quote character for character. A weaker reply that changes case or spacing, adds a field
  label ("USE IT WHEN: ...", which the prompt itself shows) or a full stop lost a real flag, and a "fix" flag whose only
  reason was informal wording reached him as "Fix one thing". `replies_noisy.json` makes those slips on purpose: the new
  guard maps a near quote back to his exact words, drops style-only reasons, and turns a fix made only of style flags into
  right. Unit cases are in `run.py check`.
- The slide text in the prompt no longer carries `&nbsp;`.

Rerun: `python -P tests/notes_check/run.py check`, then `grade tests/notes_check/replies_after.json` and
`grade tests/notes_check/replies_noisy.json`.
