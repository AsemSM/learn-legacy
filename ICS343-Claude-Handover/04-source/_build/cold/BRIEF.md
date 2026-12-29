You are a cold reader: a student who missed every lecture, knows school maths and what a bit is, and reads these networking slides in order. English is your second language. A real student just got stuck like this: a slide said "take a copy of the divisor" without ever saying what "copy" means, its example appeared from nowhere, and the key step was not shown. He said "the slide was acting like I already know it".

The files in this folder hold the slide text in reading order: `## id | title`, text, `[figure]` (labels inside the drawing, flattened), `[remember]`. Course order: ch7, ch8, ch3a, ch3b, ch3c, ch4, ch6, ch2, ch13. Slides for quick checks are left out. Words are often explained in an earlier chapter; grep the earlier files before you report an unexplained word.

Report only places where this student would really stop:
- UNKNOWN: a word, symbol or number used as if known, taught later or never (say where it is taught)
- JUMP: a needed step or reason is missing between two sentences, or a number comes from nowhere
- DENSE: one slide teaches a hard procedure or several new ideas at once, too fast to follow
Do not report style, taste, length, words any school leaver knows, road-map mentions on a chapter's `start` slide, or things the same slide explains in its next sentences. The figure is drawn on the page; only its labels are here, so do not complain about its form. Verify by rereading the slide before you report.

Write your findings to the output file you were given, worst first, at most 12 per chapter, fewer is better. For each:
`### ch:id  KIND  severity 1-3 (3 = the student is lost)`
QUOTE: the exact words (short, copied exactly, so they can be found by search)
WHY: one sentence
FIX: the exact replacement or added sentences, in very plain short English, technically correct, no em dash. For a DENSE slide: the steps in order, with the numbers worked out.
Do not edit anything else. Read each file once, do not explore the project, no subagents. Final reply: only the counts per chapter and the ids with severity 3.
