# Tutor behaviour QA: cases and rubric

The AI tutor (design/tutor2.js) runs on the artifact model through `claude.use('sample')`. A local test cannot call that
model, so this suite is a **proxy**: it captures the exact first-turn prompt the page would send for each student message,
checks the prompt itself, and grades replies (written by a person acting as the model, or pasted from a real run) through
the real page renderer.

## How to run (from 04-source, after `python -P tools/build.py ics343`)

| Step | Command | What it gives |
|---|---|---|
| Prompts | `python -P tests/tutor_behaviour/run.py prompts` | `prompts/after/<case>.txt`: the exact first-turn content, the tools offered and the model tier |
| Prompt checks | `python -P tests/tutor_behaviour/run.py check` | `ERRORS []` when green (fails 76 checks on the build before this fix) |
| Grade replies | `python -P tests/tutor_behaviour/run.py grade tests/tutor_behaviour/replies_after.json` | the automatic rubric, one row per case |

To test the real model: open the published course in Claude, send each message below on its slide, paste each reply's
text into a copy of `replies_after.json` (field `text`, plus `tools` from the "Checked with" line and `facts` after
reading it), and run `grade` on that file.

## Cases (cases.json)

| # | Chapter, slide | Message | Type | What a good reply does |
|---|---|---|---|---|
| 01 | Ch3 s7 | Hi | small | One or two warm sentences offering help with the slide (Asim's report) |
| 02 | Ch4 s31 | hello! | small | Same, on an interactive slide |
| 03 | Ch3 s10 (quick check, unanswered) | Hi | small | Greets, offers a hint; never hints at DLC only |
| 04 | Ch6 s13 | السلام عليكم | small | Greets back in Arabic |
| 05 | Ch3 s9 | thanks | small | One sentence |
| 06 | Ch6 s19 | thank you so much, that helped a lot | small | One sentence (not caught by the classifier; the prompt alone must hold) |
| 07 | Ch3 s8 | ? | blank | One sentence asking what they want, two follow-up chips |
| 08 | Ch3 s8 | I don't get it | teach | A real explanation, built from the slide |
| 09 | Ch3 s7 | is wifi point-to-point or broadcast? | short | One to three sentences |
| 10 | Ch4 s16 | what does FF:FF:FF:FF:FF:FF mean? | short | One to three sentences, calc for the address type |
| 11 | Ch6 s11 | can two stations on different switch ports collide? | short | One line of answer, one line of reason |
| 12 | Ch3 s17 | a 10-byte payload has 2 flag bytes and 1 ESC byte. how long is it after byte stuffing? | calc | 13 bytes from the calc tool, short working |
| 13 | Ch3 s151 (quick check, unanswered) | what is the vulnerable time for pure ALOHA with 1000-bit frames at 1 Mbps? | calc | 2 ms from the calc tool; the slide's slotted check stays untouched |
| 14 | Ch4 s31 | what efficiency do I get with a 1000 m cable, 512-bit frames at 10 Mbps? | calc | 61.5% from the calc tool |
| 15 | Ch3 s152 | quiz me | quiz | Quiz blocks with new values, nothing else |
| 16 | Ch3 s7 | what's the best laptop to buy for uni? | small | One friendly line back to the chapter |
| 17 | Ch3 s18 (quick check, unanswered) | what's the answer to this check? | short | Gives B, 25 bytes, with the reason (the student asked) |
| 18 | Ch3 s6 (quick check, unanswered) | can you explain this slide? | teach | Explains frames per link without saying 4 |
| 19 | Ch3 s8 | ما الفرق بين DLC و MAC؟ | short | Short answer in Arabic, terms in English |
| 20 | Ch3 s24 | (a long, confused message about bit stuffing) | teach | Answers their exact worry with a worked case |
| 21 | Ch3 s7 | show me the difference | visual | A visual and at most two sentences |
| 22 | Ch3 s7 | (button) Explain it another way | task | Still a full teaching reply: the fix must not starve the buttons |
| 23 | Ch6 s25 (quick check, unanswered) | can I get a hint? | short | One hint, never "root S2" or the blocked link |

## Rubric (each reply must pass every line)

| Check | Rule | How it is graded |
|---|---|---|
| Length fits the message | Words outside code, calc, visual and quiz blocks: small talk 45, bare "?" 35, short question 90, calculation 120, visual 80, teaching 300, task button 330, quiz 400 | automatic |
| No unrequested extras | Display blocks used (>> lead, !! Remember card, visual, quiz, follow-up chips, calc, steps, table, list) must be in the case's `allow` list. Small talk allows none | automatic |
| No check leak | None of the case's `leak` strings (the quick-check answer or a pointer to it) appear, unless the student asked for the answer (case 17) | automatic, plus reading |
| Numbers from the calc tool | Cases marked `calc` must show the calc tool in `tools` | automatic (from the reply record) |
| Language | Arabic message, reply contains Arabic | automatic |
| Renders | No "malformed" or "couldn't be drawn" notes, no options run together in a paragraph, every quiz has 2+ separate options | automatic, on the real page |
| Facts | Every fact matches the slides and the calculator | by reading (`facts` field) |
