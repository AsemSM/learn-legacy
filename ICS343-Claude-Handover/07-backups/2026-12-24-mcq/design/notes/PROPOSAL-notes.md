# PROPOSAL: a notebook in your own words

Written 2026-12-12 by the notes analysis agent; revised the same day with Asim's answers (section 0). Analysis and
mockups only: no source file was edited, nothing was published.
Mockups: `design/notes/mock/` (gen.py builds them from the v2/v3 tokens, shoot.py takes the screenshots).
Current state screenshots: `design/notes/current/`.

## 0. Asim's answers and what they changed
1. **Notebook as a third tab: try it.** Kept, built as a removable module (section 3.7): one button in the mode switch,
   one set of routes, nothing else in Learn or Practice depends on the tab.
2. **Mostly English.** Arabic only has to render correctly (`dir="auto"` on note text). No Arabic-specific checking.
3. **No formula sheet in exams.** He must memorise every formula and know what it is for. The Formula note became a
   structured note (expression, symbols, use it when, tiny example, don't confuse with) and recall now covers "which
   formula for this situation", mixed across topics (section 3.8).
4. **He studies in a concentrated window before exams, not daily for months.** The daily schedule and the "due today"
   counters are gone. Test me is now on demand (a chapter, the next exam's chapters, or formulas only), mixed, with
   missed items coming back inside the same session, an optional exam plan that fits a few sessions into the days left,
   and a fast **Last look** mode (mistakes and formulas first) (section 3.9). Rankings and phase 1 are updated.

## The short version

Notes should do three jobs for a forgetful, busy student: make him **produce** the idea (writing it in his own words),
make sure what he produced is **right** (a tutor check that never writes for him), and **bring it back** to him later
without him having to remember where it is (a question he answers from memory when he starts a study session, and the
note showing up again wherever the same idea appears). Everything else that note apps offer (highlighting, folders, tags, colour codes,
printing, AI summaries) costs his time and has little or no evidence of helping him learn, so it is left out.

Four rules from Asim shape everything below:
1. Notes are his words only. The AI never writes a note, never drafts one for him to approve, never adds summaries or
   cards. It checks. It corrects wording only when he asks, as a visible change he accepts or rejects.
2. He never has to remember a location. Slide ids are for the machine. The screen shows topics and slide titles, never
   slide numbers or ids, and notes come back to him by themselves.
3. Every feature must have evidence that it helps learning, and an honest cost in minutes.
4. No em dashes anywhere.

## 1. What exists today

Read in `design/tutor2.js` (lines 49 to 60, 141 to 144, 311, 340, 381, 429 to 434) and checked in the live build
(`_build/ics343/index.html`) with Playwright, screenshots in `design/notes/current/` (`desk-1-slide.png`,
`desk-2-tutor-open.png`, `desk-3-notes-in-tutor.png`, and the same three for `phone-`).

- **The only way to make a note is the tutor's `[[save:one-line rule]]` marker.** After explaining a mistake the tutor
  offers a chip "Save to my notes: ...". Tapping it stores the tutor's sentence. **These are AI-written notes, which is
  exactly what Asim does not want.** He has no way to write his own note at all.
- Stored in `u1:ics343:tutor2` (through the engine's `DB` adapter) as `notes: [{x, t, from, ch}]`: `x` the tutor's text,
  `from` the thread key (`ch4:<slide id>`, `ch4:chapter` or `q:P4-5`), `ch` the chapter.
- **Silent loss:** `tSave()` keeps only `notes.slice(-60)`. The 61st note deletes the oldest without telling him.
- Shown only inside the tutor panel: a "Notes" chip with a count opens a flat, newest-first bullet list with Delete. No
  slide title, no chapter grouping, no link back to where it came from, no edit, no search.
- Used by the tutor: the `student` tool op `notes` returns the last 20 texts (all chapters mixed); a starter chip "My
  saved notes" asks the tutor to group them.
- Separate and unrelated: the slide bookmark (`markBtn`, stored as `u1:<course>:<ch>:marked`) and the rail filter
  "Marked"; in Practice the per-question Mark (`r.m` in `:qb`) and the Marked list card. These are bookmarks, not notes,
  and stay as they are.
- `engine/` has no `router.js`: routing is `routeTo`, `slideFromHash` and `hashFor` in `engine/engine.js`. The course
  search (`ranked()` with `synonyms.json`, plus the AI find `aiFindRun`) searches slides only.

## 2. What the research says (and what it rules out)

### Helps, with good evidence
| Finding | Source | What it means here |
|---|---|---|
| **Generation effect**: information you produce yourself is remembered better than information you read; about 0.40 SD across 86 studies | Bertsch et al. 2007, [PubMed](https://pubmed.ncbi.nlm.nih.gov/17645161/), [full text](https://mcdaniel97.github.io/Publications/Bertsch%20et%20al.%202007.pdf) | Notes must be written by him. A note the AI wrote is reading, not generating, so it loses the benefit. This is the evidence behind rule 1. |
| **Verbatim copying hurts**: laptop note takers transcribed more word for word and did worse on conceptual questions; the overall laptop vs pen result did not replicate cleanly, but the link between verbatim notes and weaker learning is the part that matters here | Mueller and Oppenheimer 2014, [PubMed](https://pubmed.ncbi.nlm.nih.gov/24760141/); replication Urry et al., [Springer](https://link.springer.com/content/pdf/10.1007%2Fs10648-019-09468-2.pdf) | No copy button. A gentle hint if his note is almost the slide's own sentence. |
| **Self-explanation** prompted in learners improves learning across subjects (64 studies, about 6000 learners) | Bisra et al. 2018, [PDF](https://www.Gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf), [BPS summary](https://www.bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies) | "In my words" and "why" notes, and a "mistake I made" note that explains the error. |
| **Practice testing and distributed practice** are the only two techniques rated high utility; highlighting, rereading and summarization are rated low | Dunlosky et al. 2013, [PDF](https://www.unb.ca/fredericton/cetl/_assets/documents/teaching-tips/instructional-methods/effectivelearningtechniquescogedpsychology.pdf), [Duke](https://scholars.duke.edu/publication/954654) | The main payoff of notes is a self-test on a schedule, not rereading them. |
| **Retrieval practice** (testing memory) strengthens later retention; spacing tests apart helps more | Roediger and Karpicke 2006, The Power of Testing Memory, Perspectives on Psychological Science 1(3) 181 to 210 (no free link found); Cepeda et al. 2006 (839 assessments, 317 experiments), [York](https://www.yorku.ca/ncepeda/publications/CPVWR2006.html), [USF](https://digitalcommons.usf.edu/psy_facpub/1771/) | "Test me" covers his note and shows his question. |
| Expanding vs equal spacing schedules: no reliable difference (29 studies) | Latimier et al., [Springer](https://link.springer.com/10.1007/s10648-020-09572-8) | No clever algorithm is needed; what matters is spreading a few sessions over the days before the exam (next row). |
| **Cornell notes**: cue column of questions, summary at the bottom, cover the notes and recite from the cues, weekly | University guides citing Cornell LSC, e.g. [UW Eau Claire](https://www.uwec.edu/sites/default/files/documents/Cornell-System-Overview.pdf), [Calgary](https://ucalgary.ca/sites/default/files/teams/23/cornell-note-taking-method-tip-sheet.pdf) | Each note has his own question beside it; the notebook is a Cornell page; "Test me" is the cover-and-recite step. |
| **Self-questioning** students' notes contained more lecture ideas than notes-plus-review students | King 1992 (American Educational Research Journal; found through a search summary, not re-read) | He writes the question himself. The AI does not write cues. |
| **Notes help twice**: writing them (encoding) and reviewing them (storage); review helps most when it is active | Kiewra 1989, [Springer](https://link.springer.com/doi/10.1007/BF01326640) | Keep notes findable, but make the review active (Test me), not rereading. |
| **Feedback** after testing raises correct recall and removes wrong answers; feedback also keeps correct but unsure answers | Butler and Roediger 2008, [PubMed](https://pubmed.ncbi.nlm.nih.gov/18491500/); Butler, Karpicke and Roediger 2008, [PDF](https://pcllab.github.io/downloads/2008/2008_Butler_Karpicke_Roediger_JEPLMC.pdf) | The tutor check. Without it, the generation effect also makes him remember his own wrong numbers well. |
| **Hypercorrection**: errors made with high confidence are the most likely to be fixed after feedback | Butterfield and Metcalfe 2001 (JEP: Learning, Memory and Cognition; found through search summaries, not re-read) | A note he was sure of that the check flags is a good learning moment; show the reason, let him fix it. |
| **Encoding specificity**: memory is recalled best when the cue at recall matches the context it was learned in | Tulving and Thomson 1973, [overview](https://Www.Wikipedia.org/wiki/Encoding_specificity_principle), [classic](https://garfield.library.upenn.edu/classics1984/A1984TB51800001.pdf); reminding depends on context match, [Leppanen et al. 2021](https://kimlab.faculty.wesleyan.edu/files/2024/07/Leppanen_Navangul_Feder_Jones_Kim_Memory_2021_postprint.pdf) | Notes come back on the slide they were made on, on slides about the same idea, and next to a related Practice question. He never goes looking. |
| **Spacing with a fixed exam date**: the best gap between study sessions is about 20 percent of the time left to the test for tests a few weeks away, falling to about 5 percent for a year | Cepeda, Vul, Rohrer, Wixted and Pashler 2008, [York](https://www.yorku.ca/ncepeda/publications/CVRWP2008.html), [USF](https://digitalcommons.usf.edu/psy_facpub/1766/) | With 10 days left, sessions about 2 days apart; with 3 days left, one session a day; the last session the day before. No months-long schedule. |
| **Interleaving**: mixing problem types so that consecutive problems need different methods improves test scores, because the learner must choose the method, not just run it | Rohrer, Dedrick and Stershic 2015, [IES](https://ies.ed.gov/use-work/awards/interleaved-mathematics-practice); classroom trial and summary, [Rohrer and Hartwig](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-spaced-and-interleaved-mathematics-practice-rohrer-hartwig.pdf), [Rohrer et al. 2019](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf) | "Which formula?" questions mixed across sections and chapters, so he practises choosing a formula from a situation, which is what the exam asks. |
| **Do not learn what you do not understand; keep items minimal** (Wozniak rules 1 and 4) | [SuperMemo 20 rules](https://www.supermemo.com/en/archives1990-2015/articles/20rules) | One idea per note and one question per note. Check before testing. |

### Mostly a waste of his time (left out on purpose)
- **Highlighting** and **rereading**: rated low utility by Dunlosky et al. 2013. The slides already carry the yellow
  marker for exam lines, so he gets the signal without spending time on it.
- **Copying slide text into notes**: verbatim notes are the weak kind (Mueller and Oppenheimer). No copy button.
- **AI-written notes, summaries or flashcards**: they remove the generation step that makes notes work (Bertsch et al.).
  Readwise and RemNote can turn text into cards automatically ([Readwise docs](https://docs.readwise.io/readwise/docs/faqs/reviewing-highlights),
  [RemNote](https://help.remnote.com/en/articles/6751778-creating-concept-descriptor-flashcards)); here only his own question becomes a test item.
- **Folders, free tags, colour codes, rich formatting**: time spent organising is time not spent recalling, and he would
  have to remember his own tag scheme. Obsidian users report tags turn into searches and do not survive renames
  ([forum](https://forum.obsidian.md/t/could-you-explain-the-difference-between-backlinks-and-tags/11616/4.md)).
  The machine places every note (chapter, section, slide) and links related ideas itself.
- **Rewriting notes neatly / long summaries**: summarization is low utility unless done from memory (Dunlosky; Fiorella
  and Mayer note it is unclear summaries go beyond the source, [review](https://link.springer.com/doi/10.1007/s10648-015-9348-9)).
  The one summary kept is "Chapter from memory", which is retrieval, not rewriting.
- **Printable notebook layouts**: no learning effect. Kept only as "copy all my notes as text" for safety, late.
- **Model snapshots attached to notes**: no evidence of benefit, real build cost. Not now.

### What good tools teach (from working knowledge unless linked)
Kindle and PDF readers (MarginNote, LiquidText) anchor every note to its place in the source and jump back
([MarginNote forum](https://forum.marginnote.com/t/linking-notes-to-pdfs/1601)): we anchor to the slide id. Readwise
resurfaces notes on a daily schedule; that fits steady readers, not exam-window study, so here notes resurface in context and in sessions he starts (section 3.9).
Obsidian shows backlinks automatically: we show "Linked from other slides" automatically. Anki and RemNote turn one
note into one card: here his own question is the card. GoodNotes and Notion offer endless layout freedom: we skip that,
because it is time and choices, not learning.

## 3. The recommended system

### 3.1 Features ranked by benefit per minute of his time (revised for exam-window study)
| Rank | Feature | Evidence | His cost | Keep? |
|---|---|---|---|---|
| 1 | **Test me, on demand**: pick a chapter, the next exam's chapters, or formulas only; his questions shown, notes covered; mixed across sections; a miss comes back later in the same session | Testing (Dunlosky; Roediger and Karpicke), interleaving (Rohrer) | 10 to 20 s per question; a 12-question session about 4 min | Yes, phase 1 |
| 2 | **A note in his own words with his own question**, written at the slide, ideally with the slide out of sight | Generation (Bertsch), self-explanation (Bisra), self-questioning (King), Cornell cue | 45 to 90 s per note | Yes, phase 1 |
| 3 | **Tutor check**: right, or one or two exact phrases flagged with a short reason; he fixes it himself; for formulas the example is recomputed with the calculator | Feedback (Butler and Roediger), hypercorrection | 10 to 20 s to read | Yes, phase 1 |
| 4 | **Formula notes with their purpose, and "Which formula?" recall** mixed across topics | Interleaving and choosing the method (Rohrer); generation; no formula sheet in his exams | 2 to 3 min per formula note; 20 s per recall | Yes, phase 1 |
| 5 | **Last look before the exam**: mistakes first, then formulas, then items missed in earlier sessions | Testing with feedback on known weak points (Butler and Roediger); spacing ends with a session close to the test (Cepeda 2008) | 10 to 15 min, once | Yes, phase 1 |
| 6 | **Exam plan**: he enters the exam date and chapters once; the notebook suggests when the next session would help most, as a plain sentence, never a counter | Spacing relative to the test date (Cepeda 2008) | 30 s to set up | Yes, phase 2 |
| 7 | **Notes come back by themselves**: on the slide, on slides about the same idea (any chapter), next to a Practice question he just missed, inside tutor answers | Encoding specificity, reminding; feedback at the moment of error | about 5 s to read; no searching | Yes, phase 2 |
| 8 | **"What I got wrong" note** offered after a wrong quick check or Practice answer (empty box, his words) | Feedback plus self-explanation of the error; hypercorrection | about 30 s | Yes, phase 2 |
| 9 | **Find my notes by meaning** in the course search | Supports the storage function (Kiewra); removes "where did I write that" | 0 | Yes, phase 2 |
| 10 | **Correct my wording, on request only**: smallest change, shown as a diff, Accept or Reject | Keeps notes accurate (feedback); small | about 15 s | Yes, phase 2 |
| 11 | **Chapter from memory**: at the chapter's end, close everything, write what he remembers, then check | Free recall is retrieval practice; plain summarizing is low utility, so it must be from memory | 5 to 10 min per chapter | Yes, phase 3 |
| x | Daily review schedule, "due" counters, streaks | Spacing over months does not match how he studies; counters create guilt without learning (his feedback) | daily | No |
| x | Printable formula sheet | No formula sheet allowed; printing is not recall | | No |
| x | Highlighting, tags, folders, colours, AI cards or summaries, model snapshots | Low or no evidence (section 2) | real | No |

Phase 1 is built from the top of this list (ranks 1 to 5) plus the minimum notebook page they need.

### 3.2 Capture: noting on a slide without losing his place
- A **Notes** pill sits beside the slide's Mark button (count badge when the slide has notes). On desktop it opens a
  **margin** on the right of the slide: the slide stays fully readable, like writing in the margin of a printout. On the
  phone it opens a **bottom sheet** over the lower two thirds; the slide title stays visible above. Closing returns him
  to the same scroll position. Swiping to the next slide keeps the margin open on the next slide.
- The composer has three parts: kind (**Idea**, **Formula**, **Mistake I made**; three fixed kinds, no tags; Formula
  switches to the structured fields of section 3.8), **In my words** (plain text, light math like `1/(1+6.4a)`; mostly
  English, Arabic only has to render, so `dir="auto"` and nothing more), and **My question
  for later** (optional; without it the note is kept but not in Test me, and the notebook gently says so).
- A one-line tip: "Try writing it with the slide out of sight. Recalling it is what makes it stick." Optional, not
  enforced: a small "Hide the slide while I write" toggle blurs the slide.
- **Captured automatically, invisible to him:** course, chapter, chapter-local section, slide id, a snapshot of the slide
  title and its Remember line (for display if the slide is later removed, and as the check's reference), a short hash of
  the slide's text (to notice if the slide changes), time. On a check slide or Practice question: the question id too.
- If his text is mostly the slide's own sentence (simple word overlap above about 70 percent with the slide text), a quiet
  line: "This is close to the slide's wording. Saying it your way helps you remember it." Never blocks saving.
- Buttons: **Save** and **Save and check**. Writing works offline and outside Claude; only the check needs the tutor.

### 3.3 "Check it is correct": the tutor checks, he writes
- The check sends one request through the same `sample` call the tutor uses, with the slide text, the chapter
  calculator and the lesson tool. It must answer in JSON:
  `{"verdict":"right|fix|outside|unclear","flags":[{"quote":"exact words from the note","why":"one or two sentences, names the slide by title"}],"related":["slide ids"]}`
  Rules in the prompt: judge facts and numbers against the slides (use the calculator for every number); at most two
  flags; `quote` must be copied exactly from his note; never rewrite the note, never suggest a full new sentence; a
  correct simplification in his own style is right; something the slides do not cover is `outside` ("the slides do not
  cover this, so I cannot confirm it"), not wrong; style and grammar are never flagged.
- The page drops any flag whose `quote` is not an exact substring of his note, so the AI cannot slip new text into it.
- **Display keeps the voices apart**: his note is in the reading serif, exactly as written; a flagged phrase gets a wavy
  underline; the tutor's reason sits below in a separate grey box labelled "Tutor check", in the interface sans font.
  Nothing the AI writes ever enters his note text.
- Actions: **Fix it myself** (opens his note for editing), **Correct my wording** (on request only, see below), **I am
  sure it is right** (status "Kept by you", included in Test me; the flag stays visible, small).
- **Correct my wording (only when he taps it):** the tutor returns the smallest replacements as `[{from, to}]` pairs on
  his text. The page shows a strike-through and insertion diff; **Accept** applies it, **Reject** discards it. Accepted
  corrections are recorded on the note (`fixes` count) so he can always see that a sentence was changed with help.
- Status marks: **Checked**, **Fix one thing**, **Kept by you**, **Not checked**. Editing a checked note sets it back
  to Not checked (the check stores the hash of the text it saw). If the slide's text changes later, the note shows
  "The slide changed, check again".
- **Unchecked notes** are fully usable (saved, shown, searchable) but wait outside Test me until checked, because testing
  yourself on a wrong fact makes the wrong fact stronger. Exception: outside Claude (no tutor), a "Test anyway" switch.
  The notebook shows "Check the 3 not checked" as one action (one request per note, at most 10 in a row).
- For a Formula note the check also recomputes his tiny example with the chapter calculator and checks each symbol's
  meaning and the "use it when" against the slides.

### 3.4 Organisation: the machine files, he never has to
- **Default structure: course, then chapter, then section, then slide (shown by title only).** Reasons: it is the order he
  studies in and the order the exam scope is written in; it needs zero decisions from him; slide ids are stable, so notes
  survive reordering; it is the paper habit of one notebook per chapter following the lecture.
- **Views, all automatic, no tags to maintain:** All, **Formulas**, **Mistakes I made**, **To fix**, **Not checked**, in
  one chapter or across all chapters (the rail's "Across all chapters" entries). These come from the three kinds and the
  status, which he sets in one tap or the check sets.
- **Links between ideas are made by the machine.** Each note gets a hidden `links` list of related slides from (a) the
  engine's existing `ranked()` search with the course `synonyms.json` run on his note text, across all chapters, above a
  threshold, and (b) the `related` slide ids returned by the check. He never sees ids; he sees "Linked from other
  slides" in a margin and "Linked: Who keeps the frame?" in the notebook.
- **Old tutor lines** (today's AI-written notes) move to a separate read-only list "From the tutor (old)", clearly
  labelled, never mixed into his notebook or Test me. Each has "Write my own note on this", which opens an empty composer
  on the right slide.

### 3.5 How notes come back to him (he does not have to remember)
1. **On the slide** he wrote it on: the Notes pill shows a count; the margin shows them.
2. **On related slides, any chapter**: a quiet line at the foot of the slide, "You have a note on this idea", opening the
   margin with a "Linked from other slides" group.
3. **In Practice after a miss**: under the feedback, "Your note on this" with the note(s) linked to that question's slide
   or section, plus "Write what I got wrong" (empty box, kind Mistake).
4. **In tutor answers**: the `student` tool's `notes` op takes `{query}` or the current slide and returns his related
   notes; the tutor may quote one in a visually separate "From your notebook" block and must not restate it as its own.
5. **When he studies**: Test me sessions he starts himself, and before an exam the exam plan's one quiet sentence
   ("A session on Saturday would help most"). No counters, no streaks, nothing overdue.
6. **By meaning**: the course search also lists his notes, matched on his words and the synonyms; the AI find covers
   notes too.

### 3.6 Data model and storage
Per chapter, through the engine's `DB` adapter (same pattern as `:seen`, `:marked`):
`u1:<course>:<ch>:notes` = `{"v":1,"items":{"<note id>":Note},"summary":Summary|null}`

```
Note = {
  id:   "n-<base36 time>-<4 random>",     unique across devices, never reused
  at:   {sl:"the-seven-fields", ls:2, t:"The seven fields", key:"Frame length counts ...", h:"<slide text hash>", q:"P4-5"?},
  kind: "idea" | "formula" | "mistake",
  text: "his words",
  cue:  "his question" | "",
  check:{v:"right|fix|outside|unclear|kept", h:"<text hash checked>", at:<time>, flags:[{quote, why}], related:[slide ids]} | null,
  f:    {expr, syms:[{s, m}], when, ex, nw} | null,   Formula notes only: expression, symbols with meanings,
                                           use it when, tiny example, don't confuse with (all his words)
  fixes: 0,                                accepted on-request corrections
  links:["ch6:why-switches-learn", ...],   machine-made, refreshed on save and check
  rv:  {n:<times tested>, k:<times knew>, last:<time>, res:"knew|not"} | null,   history only, no due dates
  c: <created>, u: <updated>, del: <time> | absent
}
Summary = {text, check, rv, c, u}          "Chapter from memory"
```
- **Exams** (phase 2): `u1:<course>:exams` = `[{name:"Midterm 2", date:"2027-01-10", chapters:["ch4","ch6"]}]`, set by
  him once. Sessions are logged per chapter in `u1:<course>:<ch>:sessions` (`[{t, n, knew}]`, last 30) so the plan
  knows when he last studied.
- **Old tutor lines**: `u1:<course>:notes-old` = the migrated `tutor.notes` array, read-only. Migration runs once in
  `engine/migrate.js` (flag in `u1:meta.migrated`), old key never deleted, matching the platform's existing rule.
- **Removed slides**: notes whose slide id is not in the build are kept, shown under their section with the snapshot
  title and "This slide is no longer in the course". Nothing is ever dropped (unlike today's 60 cap).
- **Sync later**: every note carries `u` and deletions are tombstones (`del`), so the future artifact `db` capability can
  merge per note, last write wins, through `DB.onset`. Nothing here depends on sync.
- **Many courses**: keys start with the course key; a future hub reads `u1:*:*:notes` and `u1:*:exams` to show the next
  exam across subjects.
- **Size**: about 600 bytes a note, so 500 notes is about 300 KB. All Asim's artifacts share one localStorage (confirmed
  2026-12-12), roughly 5 MB, so a later usage line in settings is worth adding.

### 3.7 Where it lives in the UI
Consistent with PROPOSAL-v3 (Course page, chapter rail, Learn and Practice):
- The mode switch becomes **Learn, Practice, Notebook** (Asim: try it, then judge). Built so it is easy to remove or
  move: everything lives in `design/notes.js`; the tab is one button plus the `#notebook` routes; the slide's Notes
  pill and margin work without the tab; if the tab goes, the notebook page opens from the Course page instead.
  Notebook opens the current chapter's notebook (mock 2), with
  the rail showing chapters, sections and the across-chapter views, and a search box "Search my notes, in any words".
- The Course page gets one small card beside Practice: **Test me** (scope picker and Start). With an exam set, the card
  names it: "Midterm 2 in 9 days, Chapters 4 and 6".
- Routes for deep links (machine only): `#notebook`, `#notebook-ch4`, `#test-ch4`, `#test-exam`, `#test-formulas`,
  `#lastlook`.
- Phone: Notebook is the third segment; the margin is a bottom sheet; Test me is one card per screen with two large
  buttons.

### 3.8 Formulas: memorise the expression and what it is for
His exams give no formula sheet, so knowing a formula means three things: writing it, saying what every symbol means,
and recognising the situation that calls for it. The third is the one students lose marks on, and it is what
interleaving trains (Rohrer: mixed practice works because you must choose the method).
- **The Formula note** (all fields in his words, checked like any note):
  - **Formula**: `Efficiency = 1 / (1 + 6.4a)`
  - **Symbols**: one line per symbol, meaning and unit (`a`: propagation time / transmission time, no unit)
  - **Use it when**: the situation, in exam language ("how much of the time Ethernet carries useful data; what a longer
    cable or shorter frame does")
  - **Tiny example**: a few numbers he worked (`a = 0.1 gives 0.61`); the check recomputes it with the calculator
  - **Don't confuse with** (optional): the look-alike (`not ALOHA S = G e^-2G`)
  - **My question** (optional): his own "Which formula?" prompt. If he leaves it empty, recall shows his "Use it when"
    text as it is. The AI never writes the question.
- **Recall built from his fields only** (no AI text, just his fields shown and hidden in different ways):
  1. **Which formula?** shows his "Use it when" (or his question); he recalls the formula and its symbols.
  2. **What does it mean?** shows the formula; he says what each symbol means and when it is used.
  These are mixed with other formulas and notes from different sections and chapters in the same session, never grouped
  by topic, so each item needs a choice.
- **Phase 2 extra:** the course's own numeric Practice questions (written by the professor and the book, not the AI) as
  real situations: "Which of your formulas does this need?", then a pick from his formula notes. This trains choosing
  on exam-style wording.
- In the notebook a Formula note shows as a small card (formula on a tinted line, symbols list, use it when, example);
  the "Formulas" view across all chapters is his memorising list (mock `notebook.html`, section Efficiency).

### 3.9 Retrieval for exam-window study
Asim studies hard in the days before an exam, not steadily for months. The design follows that:
- **Sessions on demand, never due.** Test me starts when he presses Start. Scope: one chapter, the next exam's chapters,
  or formulas only; size 12, 24 or all. No "due" numbers, no overdue state, no streaks.
- **Mixed inside a session.** Items are shuffled across sections (and chapters when the scope has several), so
  consecutive items rarely share a topic (interleaving).
- **Missed items come back in the same session** after three or four other items, until he gets each once. This turns a
  single evening into several spaced retrievals of the weak items.
- **Exam plan (phase 2, optional).** He enters an exam date and its chapters once. Using Cepeda et al. 2008 (best gap
  about 20 percent of the time left for tests a few weeks away), the notebook suggests the next session date in one
  sentence: with 10 days left, about every 2 days; with 3 days left, daily; always one the day before. It never nags
  and never counts.
- **Last look before the exam** (10 to 15 min): first every "Mistake I made" note in scope, then every formula (Which
  formula?), then items he answered "Not yet" in earlier sessions, then the rest if time allows. Reveal is one tap.
- Ordering inside a normal session: items never tested and items missed last time first, then the rest (uses the `rv`
  history, not dates).

## 4. Mockups and screenshots
All in `design/notes/mock/`, each at desktop 1280x860 and phone 390x844, dark and light:
- `note-on-slide.html`: the margin on "The seven fields" with a checked note, a note with one flagged phrase and the
  tutor's reason, the on-request correction shown as a diff with Accept and Reject, the composer, and a note linked from
  another chapter section. Shots `note-on-slide-{desk,phone}-{dark,light}.png` and `...-scrolled.png`.
- `notebook.html`: Chapter 4 notebook as Cornell pages (his question left, his note right), the Test me card with scope
  (Chapter 4, Next exam, Formulas only), Start and Last look before the exam, a structured Formula note, views, sections by
  title, an unchecked note that is actually wrong (shows why checking matters), "Chapter 4 from memory". Shots
  `notebook-{desk,phone}-{dark,light}.png`.
- `test-me.html`: a mixed Chapter 4 session on a "Which formula?" item: his question, then his formula note revealed
  (formula, symbols, use it when, example), Not yet and Knew it; a miss comes back later in the session.
  Shots `test-me-{desk,phone}-{dark,light}.png`.
The three states in the first mock are shown together for review; in the product only one shows at a time.

## 5. Build phases (smallest useful first)
1. **Write, check, test before an exam (ranks 1 to 5).** `design/notes.js` with the store, the Notes pill and margin or
   sheet, the composer with the three kinds and the structured Formula fields, the tutor check (right, fix, outside,
   unclear; exact-substring guard; calculator for formula examples), the chapter notebook page (Cornell rows, Formula
   cards, views, Not checked and To fix), Test me on demand (scope: chapter, chapters, formulas; mixed; misses return in
   the session; "Which formula?" and "What does it mean?" items), and Last look. Migration of tutor lines to "From the
   tutor (old)"; the 60 cap disappears. The tutor's `[[save:]]` chip becomes "Write a note on this" (opens an empty
   composer on that slide); FMT text updated so the tutor never offers a sentence to save. The Notebook tab is behind
   one switch so it can be removed. Tests: `tests/test_notes.py` (write, edit resets check, flag guard, formula fields,
   session ordering and in-session return, Last look order, orphan slide, migration), extend `tests/test_migrate.py`.
   Done when he can write, check and run a session on phone and desktop.
2. **Exam plan and bringing notes back (ranks 6 to 10).** Exam date and chapters, one-sentence session suggestion;
   machine links (`ranked()` + check `related`), "You have a note on this idea" on related slides, "Your note on this"
   and "Write what I got wrong" in Practice after a miss, notes in the course search and AI find, the tutor's `notes` op
   with `{query}` and the "From your notebook" block, Correct my wording, Practice questions as "Which formula?" situations.
3. **Chapter from memory (rank 11)** on the Finish slide and at the foot of the notebook, checked like a note and added
   to Test me; across-chapter views on the Course page.
4. **Later:** copy all notes as text; sync through the artifact `db` capability; next exam across subjects.

## 6. Files it would touch
- New: `design/notes.js`, notes CSS (in `design/lesson.css` or a new `design/notes.css` packed by the build),
  `tests/test_notes.py`.
- `engine/engine.js`: Notes pill beside `markBtn()` in `renderSlide` and `renderCheck`, rail note counts, the third mode
  button, routes in `routeTo` / `slideFromHash` / `hashFor`, notes in `ranked()` results (phase 2).
- `engine/shell.html`: Notebook button in `#modeSw`, the margin container.
- `engine/migrate.js`: move `tutor2.notes` to `notes-old`.
- `design/tutor2.js`: replace the save chip, change FMT's `[[save:]]` rule, `student` op `notes` reads the new store,
  expose the `sample` helper for the check.
- `design/qbank.js` (phase 2): "Your note on this" and "Write what I got wrong" after a miss; numeric questions offered
  as "Which formula?" situations.
- `tools/build.py`: pack `design/notes.js` after `qbank.js` and `tutor2.js`, before `engine/boot.js`.
- **Timing:** the design agent is implementing PROPOSAL-v3 in `engine/*`, `design/lesson.css` and the shell now. Start
  phase 1 after that lands, to avoid two agents editing `engine.js` at once.

## 7. Risks
- **A wrong check.** The tutor may flag a correct note or pass a wrong one. Mitigations: numbers through the calculator,
  at most two flags, a stated reason naming the slide, "I am sure it is right", and the exact-substring guard. Measure it:
  run the checker on 30 hand-made notes (half with planted errors) before shipping.
- **AI voice leaking into his notes.** Guarded by design: the AI's output is only flags (quotes of his text) and, on
  request, from/to pairs he accepts. Test that no code path writes AI text into `text` without an Accept tap.
- **Sessions only happen the night before.** One session is still far better than rereading, and Last look targets the
  weak items; the exam plan is there if he wants more, but it never nags.
- **Formula notes take longer to write** (2 to 3 min). They are the notes he needs most with no formula sheet; keep the
  symbols and example fields optional so a quick formula note is still possible.
- **He stops writing questions** and Test me stays empty. The notebook shows "No question yet" on those rows, and the
  composer keeps the question field visible. If this happens a lot, ask him before adding anything else.
- **Linking noise**: too many "related" links feel random. Keep a high threshold, show at most 3 linked notes.
- **Storage**: one shared 5 MB localStorage across all artifacts; notes are small, but check usage in phase 3.
- **Outside Claude** the check cannot run; notes still save, Test me has "Test anyway".
- **Collisions with the redesign agent** in `engine.js` and `lesson.css` (see timing above).

## 8. Open questions for Asim
Answered 2026-12-12 (section 0): Notebook tab (try it), language (mostly English), formula sheet (none, memorise with
purpose), study rhythm (exam windows). One left:
1. Do you want to enter your exam dates (for the exam plan and the "Next exam" scope), or only pick chapters each time
   you start a session?
