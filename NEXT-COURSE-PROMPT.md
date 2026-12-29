# Build the next course deck

You are continuing a long project with me, Asim, a KFUPM software engineering student. Together with Claude I built an interactive lesson-deck platform in this folder. The last course on it is ICS 343 (Computer Networks), and many classmates use its public link. Now we make the deck for a new course on the same platform.

This message holds the system, my feedback from the last courses, and what I want you to do. Read it all before you touch anything.

## What to do first

1. Read `CLAUDE.md`, then your memory about me (`claude-memory/MEMORY.md` and its short files, if your own memory is empty).
2. Inspect the ICS 343 deck yourself, on screen and in the code. The next section says where to look.
3. Tell me in a short message what you saw: what is good and should come with us, what is weak and should not be repeated, and what you would do better. Be honest and specific, with slide names.
4. Then stop and wait. I will add the material of the new course and tell you its name and scope.
5. When the material is here, read it, then propose how this subject should be taught, before you build. We agree, then you build. aslo make a prompt so anotehr agent for ideas would take the context and everything from u and suggest elemnts and ways of teaching maybe somesort of interractive digrams or anything then we caht about it on the char befor implementing.

Do not create the course, change shared files or start agents before step 5.

## Inspect the ICS 343 deck

- Open the built page in your browser and use it like a student: `ICS343-Claude-Handover/08-publish/net343/index.html`. The same build is live at https://claude.ai/artifact/2b1shxMsXB2HQNYxBrqmbC (the AI tutor only answers there).
- The source is `ICS343-Claude-Handover/04-source/courses/net343/`: 12 chapters, about 560 slides, 193 past-final questions.
- `ICS343-NOTES.md` (outer folder) is the history of every round and my words about each one. It is long, so search it instead of reading it all.

Look at these on purpose:

| Where | Why |
|---|---|
| Chapter 3A | I rated it 9.5 out of 10 for teaching |
| Chapter 3B, "When asking again takes too long" | A slide I showed as an example of good teaching |
| Chapter 8 next to the chapter "8 cutted" | The first was too long and repeated itself. The second has the same main ideas in 23 slides, and I asked for it |
| Last chapter, Signals, "Change a bit and watch every line code" | An interactive figure I asked for: every case side by side, a note under each, change the input and all react |
| Practice, "Past finals" | A wrong answer explains your choice, then the answer, then the idea. Try also a "Draw the wave" and a "Draw the tree" question |

I once rated the content of this deck 5 out of 10, and much of it was rewritten after that. Chapters 2, 3A, 3B and 3C did not get the last writing pass, so they show both good and choppy writing. Learn from the deck, but do not treat it as the ceiling.

## My hard rules

1. **No em dashes anywhere**, in files or in chat.
2. **No fixed structures and no templates in teaching.** Not in slides, not in the tutor, not in explanations. Every topic is taught the way that topic needs. If I like one slide, do not turn its shape into a pattern for the others.
3. **Privacy.** Never publish my name, any student's name, ID or handwriting, exam scans, solutions or `_src` folders. Remove watermarks. Summarize copyrighted text in your own words.
4. **Never delete what you did not create**, and back up shared files before you edit them. The older courses must keep building.
5. When you shorten something, cut repetition only. The original facts, examples and figures stay.

Everything else below is direction. Use your judgment and do not turn it into rules or word limits.

## My feedback on teaching

**Write like a good teacher talks.** Use simple words in connected sentences, with because, so, but and which means. In the last deck our own "short sentences" rule made the text choppy, like bullet points with no grammar, and I could not digest it. The other extreme is also bad: walls of text with everything stated twice.

**Give the context before the details.** A slide that starts with points or a table means nothing to me and I forget it in a second. A short paragraph first should say what this thing is, where we are and why we need it.

**Define a word before you use it.** I was stuck for hours on slides that behaved as if I already knew. Say what kind of thing it is and what it does, the first time. Name every noun instead of a loose "it" or "this".

**Remember that students forget.** Someone new to a topic does not link the slides alone. Remind them inside the sentence, in a few words, or with the hover note on a word. Do not add "So far / Now" boxes, "We want / We have" lists or a section called Next. I called those a cheap solution.

**Numbers need meaning.** Showing the steps is not teaching the math. The student must know why we need this number, what each letter in the formula is, where each value came from in the question, and what the result means. Teach how to do it, not only the finished calculation.

**Do not be shallow.** One narrow example in one direction is not enough to solve an exam question. Show the case that goes the other way, the unusual case and the common trap, where the topic has them.

**Do not be too long either.** I could not finish 58 to 86 slides per chapter. Make each chapter lean from the start: one clear path through the ideas, no idea taught twice, and small details joined to the slide where they belong. The number of slides follows the content.

**Stay close to the professor.** The exam comes from the slides, so cover every concept in them with the same names, notation, figures and values. The professor's slides decide what is covered, not how it is explained.

**Teach only what is in scope.** Leave the rest out completely instead of marking it. Check the scope against the real slide numbers, because last time a wrong cut hid two topics that were in the exam.

**Analogies help me a lot** when they follow the same rule as the real thing. A house with two doors explained the next hop, and countries explained autonomous systems. When I say I did not get it, start lower and from another side. Do not repeat the same explanation in other words.

**Figures must teach faster than text.** Keep them close to the professor's figures, open them complete, and let the student change something and see the result. Reuse the interactive figures between slides, checks and Practice.

## My feedback on questions and Practice

- Real past exam questions matter most. Put them **all** in Practice with the same wording and the figures as they were drawn, and mark them clearly as past finals so students can filter them.
- After an answer, teach. A wrong choice says what that choice really describes ("this is the answer for iBGP, not eBGP"). Then comes why the right one is right, then the general idea with a small example that has **different numbers**, so I can solve the same type in the hall.
- If the exam says draw, the student draws on the page and sees a drawn answer. Never a text box for a drawing.
- Matching questions became typed recall. The exam needs both recall and analysis, so practice both.
- Show the chapter number on each question.
- Wrong options come from real mistakes. The right one is not the longest and not always in the same position.
- Check every key by a second method. Answers written by students on old papers are often wrong, so solve those yourself. If an official key looks wrong, keep it and say so honestly.
- Keep the Practice page clean: chapters, sections, one filter box. Extra sets and boxes confused students.
- A review chapter at the end of the deck, one short page for each kind of exam question, was useful. Build it after the chapters.

## My feedback on the AI tutor

It should feel like a good private teacher. It went wrong in both directions: replies as fixed bullet points, then 5 to 8 long paragraphs with no drawing or calculation. Now it has a short and a deep mode, and it can draw, plot and calculate. A small question gets a small answer. When you change the tutor, change what it receives and which tools it can use, instead of prescribing the shape of its replies. Do not push it to an extreme, because it takes every instruction literally. Test it with real student messages.

## The platform

The root is `ICS343-Claude-Handover/04-source/`. A Python build joins the engine, the design, the plug-in systems and one folder per chapter into a single HTML file.

- `engine/`, `design/`: slides, navigation, Practice, tutor, themes. All courses share them.
- `systems/`: plug-ins, each with a README. General ones: `reading` (hover words, step reveals), `test-practice` (question kinds with worked steps), `net-math` (typed formulas become real math), `code-panel` and `web-live` (runnable code), `test-graph`, `test-logic`, `ui-palette`. The other `net-*` systems are for networks and are good examples of an engine that calculates, draws and checks answers. `net-practice` has tables to fill, new numbers every time, and drawing.
- `courses/<id>/`: `course.json`, glossary, tutor text, and for each chapter `content.js` (slides), `widgets.js` (figures), `questions.js`, `finals.js`, `tutor.js`, `chapter.json`.
- How-to: `docs/BRIEF-NEW-COURSE.md`, `docs/BRIEF-NEW-CHAPTER.md`, `courses/net343/RECIPE.md` (the lessons that cost us time) and `courses/net343/AGENT-START.md`. Where an older document disagrees with this message, this message wins.
- Scripts to adapt: `courses/net343/_tools/` and `courses/net343/_tools/last-session/`.

If the new subject needs something that does not exist, build a new system for it. Do not force the course into the networks tools.

Commands, from `04-source/`:

```
python -P tools/new_course.py <id> --title "..." --code "..."
python -P tools/new_chapter.py <id> ch1 --num 1 --title "..."
python -P tools/build.py <id> --out _build/<id>/r1.html
python tests/test_course.py <id> --no-build
python tests/test_layout.py <id> --only ch1
python -P tests/test_finish.py _build/<id>/index.html
```

- Set `PYTHONIOENCODING=utf-8`. The tests read `_build/<id>/index.html`, so copy the build there first.
- `test_course.py` takes about 4 minutes on a full deck. Run the tests side by side in the background.
- The scaffold writes a basic `course.json`. Copy the layout, look, glossary, notation, `qb` and `home` settings from `net343`.
- The public build empties every field named `src` and hides `from`, so name data fields differently. The `exam` field is kept and draws the past-final badge.
- Number every build (r1, r2) and keep them, so we can always go back.

**Publishing:** the new course gets its own artifacts, one private test page and later one for students. Never publish it over the ICS 343 links. The tutor needs the `sample` capability. Read the live version before each update. For a public page the update also needs `shared_live:"public"` and the page title. Scan the exact file for names, IDs, emails and em dashes before it goes out.

## How to work with me

- I write fast, informal English with typos. Read for what I mean, and take my words as direction, not as strict orders.
- Be a partner. Think, decide, tell me briefly and do it. If you disagree, say why once, then follow my call. Ask only when the answer really changes the work.
- When I report a problem on one slide, it is usually everywhere. Fix the slide, then find what caused it and fix it in the whole deck. Prefer a tool or a check to another written rule. I should not have to repeat myself.
- Do not trust an agent that says "looks fine". A judge that agrees with everything wasted a lot of my time. Check with something that cannot be talked into yes: a script, a screenshot you look at, or a reader who must solve a real exam question from the slides alone and is graded against the key.
- Work like a good project manager. Split big work between agents that touch different files, give each a short clear brief with an example, and verify the result yourself. If an agent dies, look at the files it left before you start again.
- Be careful with tokens. Extract the sources once and search instead of rereading, but never save on checking.
- Finish one real chapter first and let me study it. Then use what I say about it for the others.
- When I ask for something, finish all of it and tell me honestly what is not done or not checked.
- When I need speed, a chapter as a short Markdown sheet helped: context first, then how to solve each type, with numbers.
- Write every fact I give you (scope, exam format, decisions) into the notes file of the new course at once, and every build and publish too. Then any later session can continue without this chat.

Start now with "What to do first", and stop after step 4.
