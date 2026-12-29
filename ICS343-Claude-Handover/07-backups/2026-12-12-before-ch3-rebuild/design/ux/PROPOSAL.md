# Study flow redesign: Learn and Practice as equals

## What the audit found (Ch4, studied from scratch the night before a quiz)

Counted with `ux/tools/audit.py` (visible, hit-testable controls in the viewport, dark, before = `ux/before/`).

| Moment | 1180 | 390 |
|---|---|---|
| First open | 16 | 5 |
| Concept slide | 21 | 6 |
| Quick check | 25 | 10 |
| Practice slide | 28 | 11 |
| Book question bank | 17 (+ lesson hidden behind) | 14 |
| Tutor open | 29 | 11 |

1. **Practice has no home.** The book questions live behind a small "Questions" pill that opens a modal overlay with its own header, its own close button and its own "Back to the lesson". It looks and behaves like a settings sheet, so it reads as a side feature. The section-end "Practice from the book" slide is the only place practice meets the flow, and it looks like any other slide.
2. **The top bar has four things of equal weight** (outline toggle, title, Questions, Tutor) plus progress. Nothing says "this is where you are and this is what's next". On phone the title truncates to "Local Area Ne..." and costs the most space for the least information.
3. **The tutor shouts.** A filled pill in the top bar on every screen, but it is most useful at two moments: after a wrong answer, and on a hard question. There it isn't offered.
4. **Two progress stories, one shown.** The segmented bar and the rail rings count slides seen. Questions answered appear nowhere outside the bank, so "how ready am I" has no answer.
5. **Slide chrome competes with the title.** "Mark for review" is a full labelled pill next to every heading. It's a rare action with the weight of a primary one.
6. **The bank has two rows of chips** (5 status + up to 8 types) before the first question. On phone that was 5 rows of chips; now it's 2 sideways-scrolling rows, which is still a wall.
7. **No "next" in practice.** In the lesson the bottom bar always tells you the next step. In the bank you have to choose a row yourself, every time.

## What changes

**Learn | Practice switch in the top bar** (Khan Academy's unit model, where the lessons and the exercises, quizzes and unit test are all parts of one unit ([Khan Academy help](https://support.khanacademy.org/hc/articles/46056261189773)). Duolingo and Brilliant use the same pattern from memory, not checked here: one path, practice built into it). The two sides are equal tabs, not a page and a pop-up. Practice opens in the same layout: same top bar, same rail. Only the reading column turns into the question list. The old Questions pill and the overlay's own header and close button go away. The switch is the way back.

**The rail serves both.** In Practice, tapping a section in the rail jumps to that section's questions. In Learn it goes to the slides. Every section in the outline ends with a **Practice** row that shows `done / total` for that section's book questions, so Learn ends in Practice.

**One primary action per screen.** In Learn it's still Next. In Practice a single **Next question** button (first unanswered question under the current filter) sits under the title. Everything else is secondary.

**Fewer chips.** The status filters stay as one row (All, Not tried, To review, Marked, Key). The type filter becomes a small select at the end of that row.

**Calm, in-context tutor.** The top-bar Tutor becomes an icon button with no fill. The tutor is offered where it helps: "Ask the tutor" on every book question (already there), and **Ask why** next to Continue after a quick-check answer.

**Two progress stories.** The Practice tab carries a small `answered / total` count on wide screens. The Practice page has a meter, one segment per question, coloured by result. The rail's Practice rows show progress for each section.

**Quieter slide chrome.** Mark for review becomes an icon-only bookmark (amber when on, label kept for screen readers and as a tooltip).

**Phone.** The top bar becomes outline button, Learn | Practice switch, tutor icon. The title moves out because the switch is the more useful thing to have there. The segmented progress row stays.

## Kept (approved touches)
Frosted glass top and bottom bars, rough marker highlighter (now also on KEY badges and the tutor's Remember line), collapsible rail with progress rings and check dots, segmented progress, swipe, resume toast, graphite and steel palette, dark first.

## Not cut
No teaching content, no questions, no tutor modes. Remember lines stay, because they are the highlighter moment.
