# SWE 316 deck: how it was made, what went wrong, what to improve

Written 2026-12-15, after the final exam session. Course: `04-source/courses/swe316`. Live link: https://claude.ai/artifact/AJsDkyhbYMcvauRop94iib (public). Private origin record: `08-publish/swe316-sources.md`.

## 1. How the slides were made

**Pipeline**
1. Sources were extracted once into `courses/swe316/_src/`: the lecture text (`L<nn>.md` from the pptx files), every slide rendered as an image (`slides/L<nn>/sNN.png`), the past question bank and the practice exams with their keys.
2. One brief for all chapter agents: `BRIEF-SWE316.md`. It grew with every piece of feedback: concrete opener, linked learning, writing for public readers, book-author voice, self-contained slides, no fixed templates.
3. `RECIPE.md` was written by the first chapter agent (Singleton). Later agents read it, plus a finished chapter, instead of relearning the platform. This made later chapters faster and cheaper.
4. One agent wrote one chapter, built it, then the chapter was published at once, so every finished chapter was live before the next began.
5. Shared look: IDE colours for code (`design/hl.js`), slide-like UML (`svg.uml`), a 16:9 two-column layout (`lay-wide`), all scoped to SWE 316 only.
6. The public build (`course.json` `"public": true`) strips origin fields and comments, renames origin-coded ids, and scrubs origin prose. A leak scan runs before every publish.

**Each chapter's shape (direction, not a template)**
- A concrete opener: the problem, the finished design, how it is used, what you can answer afterwards.
- A story told as a chain of problems and fixes, with the professor's own example (Gumball, IDGenerator, PollData, home theater).
- One home slide per concept, models you can manipulate, and the original slide image under every redrawn pattern diagram.
- The ending: explain it in your own words, then the problem-and-fix chain, the link to the next chapter, a summary and a concept index.

## 2. Examples of the narrative writing

The State opener after the rewrite (concrete, not a table of contents):
> **The problem.** A gumball machine answers "turn the crank" differently depending on its state. The first design stores an int and checks `if (state == HAS_QUARTER) ... else if ...` inside every method. Adding one new state means editing all of them.
> **The finished design.** Each state is its own class implementing one State interface. The GumballMachine (the Context) holds its current state object and forwards each action to it.

Before and after, the turning-point lines:
- Before (rejected as a formula): "Problem: any class can call new and make a second generator. Fix: a private constructor."
- After: a natural sentence inside the slide's flow, worded differently on each slide.

Next-chapter links say the honest relation:
- State to Strategy (a contrast): "same code shape, but State moves by itself and Strategy is chosen from outside."
- Others say plainly: "Next is a different problem: ..."

## 3. Problems found, and their causes

| Problem | Cause | Fix applied |
|---|---|---|
| Filler slides: a "Map of the chapter" opener, too many ending slides, thin bridges | Rules followed as a template | A concrete opener; the index moved to the end; a light trim pass (only 2 cuts were justified) |
| "Slide 7 lists...", "the activity sheet", "posted X.java" | Written for the source, not for the reader | The self-contained rule, a context audit, rewrites |
| "Problem: ... Fix: ..." labels, too many bullets | The same formula in every slide | Prose, varied wording, the book-author voice |
| Diagrams wrong or missing (Composite tree shape, text-art figures, "[Figure 1: ...]") | Redrawn from text, not from the slide image; searched by marker, not by full scan | Originals under redraws; a full scan of every code block; drawn SVGs |
| Too many slide checks (123), repeated "Roles" checks | Every exam part became its own check | Trimmed to 82 |
| Generated questions mixed in, sources visible to students | Built first as a private tool, then made public | Practice kept to exam questions only; origin stripped; a yellow dot marks exam items |
| C# code in a Java course | The lecture appendix was copied | Everything converted to Java |
| Layout bugs: overlapping right column, clipped figures, code that would not scroll, a hidden stepper | Global CSS changes with side effects | Per-slide fixes and a full-slide scan after each layout change |
| Decorator content | The scope list (L10 excluded) was not enforced | Removed |
| Wrong guesses about the request (bottom stepper, solved PDF format) | Built before confirming the shape | Ask one short question when the output format is unclear, especially under time pressure |

## 4. Recommended improvements for the next course

1. **Scope first.** Turn the exam scope list into a build check (excluded lectures, excluded patterns) before writing anything.
2. **Write the story, then the slides.** `STORY.md` first, then slides; aim for 25 to 30 slides per chapter, not 40 or more.
3. **Diagrams from the image.** Always view the slide image before drawing, put the original under the redraw, and scan every `<pre>` block for non-code once at the end.
4. **Questions.** Exam questions first. Generated questions only to fill named gaps, at most one check per concept, and the KEY rule (repeated across papers plus core points, about 6 to 8 per chapter).
5. **Public from day one.** Keep origin private in the data, and use the public build with the leak scan from the start.
6. **Layout changes.** After any shared CSS change, run the overlap, clip and overflow scan over all slides (the scripts used are in this session's history; worth adding to `tests/`).
7. **Time pressure.** Short answers, give the existing artifact before building a new one, and confirm the exact output format in one line.

## 5. Voice: what made the narrative feel human

The prose read best when the voice changed with the moment instead of staying flat. These kinds of lines are worth keeping and reusing, sparingly:
- **Dynamic narrative, a story that moves:** "Choice 3 worked, and it deserves a name. It is Composite." The previous slide's attempt pays off, and the reader is pulled forward.
- **A rare light joke, at most once per chapter:** for example, about the gumball machine's if-chain: "every new state means another trip through every method, and the machine is only getting moodier." Or the Singleton story: "two generators, two employees, one ID. Payroll will not be happy."
- **A touch of dry sarcasm about the bad design, never about the student:** "Sure, add another else-if. What could go wrong?" This works right before the fix, because it makes the problem felt.
- **A change of pace:** a short sentence after a long one ("It compiles. It is still wrong."), or a direct question to the reader ("So who calls attach? Not the subject.").
- **Characters and concrete scenes:** Sara, Huda, the home theater, the poll and its views. These give the reader something to picture before the abstraction.

Keep these rare. A joke on every slide becomes noise, and definitions and exam wording always stay exact.

## 6. Scope of these improvements: SWE 316 only, so far

Most of the system improvements from this session went into the SWE 316 course only, gated by `lay-wide` and `"public": true`. The ICS 343 decks do **not** have them yet. Missing in ICS 343:
- the 16:9 two-column layout, the section route pills, short section names, the "You are here" removal
- IDE code colours and slide-style UML (the code is shared, but untested on ICS 343), originals under redrawn figures
- Practice v2: no flicker, motion, the accordion bars, the chapter strip, the revision-set panel, the redesigned cards, arrow and letter shortcuts, the structured tutor grade card
- the write-in question kinds (`fixit`, the code editor), the lenient design-focused grader
- the KEY rule (repeated plus core points), exam-only Practice, the exam dot, the public build with origin stripping and the leak scan
- the content rules: concrete opener, linked learning, self-contained slides, book voice, filler and check trimming

To bring ICS 343 up to the same level, enable each feature per course and retest ICS 343 fully (`test_course.py ics343`, `test_qb.py`). The existing ICS 343 Practice test currently exercises zero items, so fix that test first.

## 7. Real lines from the slides (taken from the chapter files)

The jokes and sarcasm in section 5 are examples written for these notes. The lines below are quoted from the deck, grouped by the narrative move they make.

**Opening a scene (concrete before abstract)**
- State: "Imagine you are writing the software for a gumball machine."
- Observer: "Imagine a poll with three vote counts (a = 50, b = 30, c = 20) shown three ways at once: a table, a bar chart and a pie chart."
- Singleton: "For some classes that is exactly wrong."

**The guiding question (the one problem the pattern exists to solve)**
- OCP: "How can a new case be added without touching the code that already works?"
- Facade: "How can a client get the job done without knowing the parts or their order?"
- Command: "How can one switch trigger any action without knowing what it acts on?"
- Template Method: "How do we write the order of the steps once and still let some steps differ?"

**Questions that pull the reader forward**
- Strategy: "Who decides which border a component wears?"
- Observer: "Who decides which views exist?"
- Composite: "One design decision is still open: where do add and remove live?"
- Composite: "So, what should a Leaf do with it?"
- Singleton: "So where does a program really need exactly one shared object?"

**Tension and a twist (the problem is felt before the fix)**
- Singleton: "The lazy version hides a catch: two threads can both pass the null check and each build an object."
- Command: "Remember the change request that broke the first design?"
- Facade: "How many classes does station.getThermometer().getTemperature().getCelsius() involve?"

**Inviting the reader to watch a model**
- Template Method: "Watch the tag on each row: which class's code is running?"
- Template Method: "Look at the direction of every call so far."

**Payoff lines**
- Composite: "What do we get for all this?" followed by "One hierarchy, a client that stays simple, and new kinds of components that fit in without changes."

**The own-words recap**
- Facade: "First, say it in your own words (the tutor can check): what trouble does Facade solve, who knows whom, what does it not do, and what principle stands behind it?"

**What was missing:** the deck almost never uses humour or sarcasm. The voice is mostly a steady question-and-answer narrative. A future pass could add a rare light line at the "bad design" moments (the if-chain, the type-checking Folder, the subclass explosion), at most one per chapter.
