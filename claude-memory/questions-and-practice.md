---
name: questions-and-practice
description: Options that bite (real misconceptions, no length tell), miss reasons and tags, generated items tagged, Practice as card pages
metadata:
  type: feedback
---

**Options that bite.**
- The MCQ should feel "harder than written". The right answer is clearly right, and every wrong option comes from a specific misconception or procedural slip. No far-off numbers and no give-away tags.
- Fix the AI habit of making the longest, most detailed option the right one.
- The platform doesn't shuffle, so authors vary the right answer's position. Check with `node tools/opt_audit.js`: on its first run, SWE 363 ch4 had the right answer at A in 22 of 23 items.
- Every wrong option gets a miss reason (one line naming the mistake) and a tag, reused across chapters.
- A few written items per chapter are fine.

**Sources.**
- Real exam and book questions are used as they are, with their origin private.
- Generated questions are allowed but tagged "Generated".
- Every key is verified in whatever way fits the subject: run real code, compute it with an engine, or check it against official solutions.

**Practice layout.**
- Real outlined cards and separate pages: a section home, then section pages, then a page per question.
- Many ways to navigate: back links, jump chips, filters, next and previous.
- Not flat rows. He named cards only because it's the pattern he knows; the real goal is "clearer than rows".

**Why:** the department's exams are tricky (about a 50% average), and easy distractors give false confidence.

Related: [[writing-is-the-core]], [[design-and-ui]].

**After an answer, teach (2026-12-22, ICS 343):** the wrong choice says what it really describes ("this is the answer for iBGP"), then why the right one is right, then the general idea with a small example that has different numbers. Questions that say "draw" are drawn on the page with a drawn answer, never a text box. Each question shows its chapter number. All real past-exam questions go in, same wording, marked as past finals.
**Why:** he practices to solve the same type in the hall, not to recognise one question.

**Generated questions: visibly tagged and hard (2026-12-23, ICS 321).** "make sure the quistions u generate are both tagged and hard not easy and need thinking and memorization from me". Each one needs a remembered fact and a step of reasoning.
**How to apply:** check on the screen that the "Generated" tag shows (the public build had removed it without anybody noticing). Before shipping, let a blind solver without the key mark every generated question E or H, and rewrite the E ones.
