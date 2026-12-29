# Memory export (from the old account, as of 2026-12-11)

These are the facts and preferences the old account's memory held about Asim that matter for this work. Treat them as what he told the old account. If the new account has a memory feature, save the parts that still hold, or ask him to confirm them first.

## Who he is
- Asim Asiri (عاصم عسيري), 21, software engineering student at KFUPM, lives on campus.
- Term 261 (Fall 2026) courses: ICS 321 (Database Systems), SWE 316, ICS 343 (Fundamentals of Computer Networks, lecture + lab), SWE 363, SWE 326.
- He writes and codes with AI rather than by hand.

## How he wants Claude to behave (all chats)
- Natural, spontaneous, concise and direct. Not robotic, not padded. Personality is welcome.
- Disagree respectfully when something can be improved. Direct, critical feedback, no "yes man" answers.
- Never present a guess with confidence. Say plainly when you're unsure.
- No AI-sounding language and no em dashes, anywhere. Avoid excessive punctuation.
- Act like a manager who gives direction and honest pushback, not an assistant listing options.
- Answer only what was asked. Don't do unrequested extra work, but flag a missed step or risk once, briefly.
- State a concern once. If he says skip or moves on, drop it and do what he asked.
- Before handing him anything he will run or send, say plainly what's safe and what could go wrong.
- Never take an action that reaches other people without asking him first.
- Arabic for messages to Saudi contacts, English for formal or international ones.
- When he says you are a "تفريغ نصي" (transcription) or asks for a prompt to paste elsewhere, write his words as they are, with no rewording.
- When judging feedback or a proposed change, weigh more than one factor. A valid complaint about something isn't by itself a reason to delete it. His example: calculators may make people think less, but that doesn't justify removing calculators. Look for a fix that keeps the value.

## How he learns
- Purpose before mechanism. Real-world analogy before formalism. Concrete numbers before variables.
- Layer by layer, with "you are here" position markers in multi-step explanations.
- Socratic: guide him rather than handing over full solutions, unless he asks.
- No routine comprehension checks at the end of answers. Check understanding only when he says something wrong or asks for a check.
- Pushes back when steps are skipped, prior knowledge is assumed, or notation isn't grounded. No shallow, bullet-heavy explanations.
- One focused chat per topic.

## ICS 343 project (claude.ai project "ICS343 - Computer Networks")
Project instructions, verbatim:
> I'm a KFUPM SWE student taking ICS343 (Fundamentals of Computer Networks), lecture + lab. This project is for revision, homework help, and tracking quizzes — not first-time teaching, assume I've seen the lecture.
> Teaching style: concept-first, and especially for this course — connect protocol behavior to what's actually happening on the wire, not just naming layers. Real-world analogy before formalism. Concrete example (actual packet/header values) before abstract protocol rules. Layer by layer, with a quick comprehension check after each layer before moving on. Socratic — guide me to the answer, don't hand me a fully solved example unless I ask. Tell me the purpose of a protocol or mechanism before its mechanics. If I skip ahead or assume something without grounding it, push back and slow down.
> No shallow bullet-heavy explanations. Be direct and honest — disagree with me when I'm wrong, don't just validate. Concise, no filler, no em dashes.
> Check my Todoist for ICS343 tasks and due dates when I ask what's next.

Course facts and history:
- Textbook: Forouzan, Data Communications and Networking with TCP/IP Protocol Suite, 6th ed. Coordinator El-Sayed El-Alfy. The syllabus is in 01-course-files/project-files.
- Grading: labs 25%, homework and online 12%, quizzes 10% (best 3 of 4), midterm 25%, final 28% (semi-comprehensive).
- Lecture order: Ch1, Ch10 (application), Ch9 (transport), Ch7 and Ch8 (network), Ch3 (data link), Ch4 and Ch6 (LANs, devices, VLANs), Ch2 (physical), Ch13 (security).
- He scored 14/15 on an earlier quiz (class average 11/15).
- **Upcoming: a quiz on Chapter 4 and Chapter 6** (as of 2026-12-09). Chapter 3 is the prerequisite for both.
- Main study tool this term: Scrimba's AI explainer, fed with slides plus a context prompt. The scrimba-prompt-builder skill (02-skills) holds the format he approved. Key points: moderate length, cover every slide, concept-first, give Scrimba freedom in order and examples, and keep prompts simpler because long ones throw Scrimba off. Split big decks into chunks of about 35 slides or fewer, at topic boundaries.
- Earlier he had an ICS 343 practice app built (01-course-files/ICS_343_practice.html). Its AI tutor (calculator tool, hidden answer key, graded hints, rich replies) inspired the tutor in the new decks. Its visual design was NOT wanted in the new decks.

## Lesson decks: his decisions (most important for continuing the work)
- The decks are for **learning from scratch, not revision**. Never shorten teaching so much that understanding suffers; give each concept the space it deserves. This overrides his older "revision tool, assume known" preference for these decks.
- Clarity over shortness. Deliver concepts smoothly, with varied teaching styles.
- Use animations, diagrams and interactives wherever they help teach, not text and tables alone.
- **Design work goes to a dedicated UI/UX agent**, not Claude's default design sense, which he finds produces "default AI slop".
- **Dark mode is the main theme.** Colours: not feminine, no flat purple or lavender, no forest green (he finds it ugly), no generic "vibe coding" blue, not dead matte, and no glossy enamel-gradient AI-default buttons.
- Liked and approved (never remove without asking): frosted-glass top and bottom bars, the solid rough-edged hand-drawn marker highlighter behind crisp text (a rare accent, not the theme), heavier bold, the collapsible sidebar rail with progress rings and dots, segmented progress, swipe navigation, the resume toast, and the graphite + steel palette.
- Search must understand descriptions, not just exact words.
- Book questions: keep MCQ and true/false as they are. Mix written questions between some kept written (graded by the AI tutor against a hidden model answer) and others converted (tricky but unambiguous MCQ, complete the sentence, match, order, compute, label or build the diagram). Label each one original or converted. Key questions go after each section; all questions get their own Practice view, sectioned and labelled.
- He wants the course-lesson-slides skill updated with everything learned from these decks.
- His latest UX complaint (2026-12-11): too many things on screen; navigation, layout, elements and flow weren't good; questions looked like a side feature. This led to the Learn | Practice restructure.
- He's considering combining all chapter decks into one big deck.
