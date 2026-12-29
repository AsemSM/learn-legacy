# Shorten one chapter's lesson text

The reader is a student with little time before a very hard multiple choice exam. No calculation will be asked. English is their second language, and they forget earlier slides. Everything they need must still be here, in fewer words.

**File:** `courses/db321/<ch>/content.js` (run commands from the folder `04-source`). You may change only the text in `idea` and `key` of each slide. Never touch ids, order, titles `h`, checks (`q`, `o`, `why`...), `b`, `after`, `LESSON`, or the helper functions. Touch no other file.

**Goal:** 28 to 35 percent fewer words over the chapter. Not the same cut everywhere: a slide that is already tight stays, a wordy one can lose half. Hard ideas keep their room. Never reach the number by dropping a fact.

**Cut these:**
- the same thing said twice, in the prose, or in the prose and again in `key`, or what the figure beside the text already shows by itself
- warm-ups, stories that only delay the point, sentences that say what comes next, comments about how interesting or strange something is
- a second example that shows nothing new (keep the one the figure uses)
- step by step arithmetic. Keep the numbers of the book and the result, and what the result means. Drop the working.

**Never lose:** any definition, any rule or exception, any fact from the book, any "why", any difference between two similar things, any named example, any warning about a typical mistake. If a fact stands only in the sentence you want to cut, move it.

**How it must read:** connected plain sentences with ordinary words (because, so, but). Not telegram style, not lists of fragments, not chopped short sentences. Every word defined before it is used. Each slide keeps the shape its topic needs: do NOT give the slides one common structure, and add no new labels, boxes or bullets. No em dash or en dash. The first sentence must still make sense to somebody who forgot the last slide.

**Markup:** calls like `ch8a_l('text','key')` light up a part of the figure and `ch8a_t('term')` opens the glossary. Every one of them must survive somewhere on its slide, with the same key. SQL in `<code>` stays exact. Quotes in the file: watch apostrophes inside '...'.

**How to work:** read the whole content.js once, then edit slide by slide (a script or whole-slide replacements are fine). Then run
`node courses/db321/_tools/short_gate.js <ch> -v`
Fix each FIX line. Each LOOK line is a number or bold phrase that is gone: check it, and put it back unless it was only a step of arithmetic or the phrase was merely reworded. Last, reread the result once against the old file (`../07-backups/2026-12-23-short/db321/<ch>/content.js`, read only) and ask of each sentence you removed: could an exam question need this? If yes, put it back.

**Report, at most 12 lines:** the last line of the gate, any LOOK lines you left on purpose and why, and any fact you were not sure about.
