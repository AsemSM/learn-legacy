# Round 2: teach it better (2026-12-19)
Asim has the finished deck and asked: "do some polish and see how some concepts can be taught in a better way in terms of writing, sectioning, animation, story, whatever". Read `AGENT-START.md` (files you may touch, commands) and `../../ICS343-BRIEF.md` (the standard) first; this file wins where they differ. Backup of everything: `../07-backups/2026-12-19-round2/`.

## Method, per chapter
1. **Read the chapter as a student**, start to end (`tools/cold_reader.py` text, then contact sheets of the slides at 1600x900). Do not start by editing.
2. **Pick the 4 to 7 concepts that teach worst.** Signs: the idea is named before it is needed; a slide states a rule with no reason; the figure repeats the text instead of showing what changes; two ideas on one slide; a list where one changing example would do; a jump between sections; a procedure shown finished instead of growing; the exam's hard step passed over in one line.
3. **Redo each properly.** Choose the means the idea needs: a new order, a split or merged slide, a better running example, a sharper opening question, a figure that moves one thing, a step-by-step build. Movement must show a process that happens in time or a cause and its effect (a frame travels, a table fills, a wave flips, a block splits). Nothing moves for decoration. It opens at a useful moment, the student controls it, it respects reduced motion, and the finished state is readable when still.
4. Leave what already works. Do not rewrite for the sake of it, do not add filler, and keep slide ids that practice items point to (grep before renaming).
5. Check section openings: each says in one or two sentences what problem is still open and why this section comes next.

## Known faults to look for in your chapters
- **Figures that look chopped or cramped**: content touching the edge of its own background or rounded box. Give it padding or drop the box. Look in Dark glass too: `localStorage` key `u1:net343:pal` = `aglass`, `u1:prefs` = `{"theme":"dark"}`.
- **A question that names a figure must show it, large enough to read** (12 px labels at least, on a 1500 px window and at 390 px). Check: `python -P courses/net343/_tools/fig_all.py <built html> 1500 <shots folder>`. This includes the steps and the worked solutions of problem sets.
- Labels below 12 px.

## Done means
Clean build, `test_figures.py`, `prose_audit.py` without real hits, your engine and key tests still pass, no em dash, every changed slide seen at 1600x900 and 390 px, in Classic grey light and in Dark glass. Then one fresh cold reader (sonnet, `tools/COLD-READER-NET.md`) over the sections you changed; fix where it stops.
Keys must not change unless they are wrong; say so if one is.
**Report in under 20 lines:** for each redone concept, one line on what was weak and what the student sees now. Then anything unsure.

# Second pass (same day)
The first pass redid the weakest concepts, and a teacher checked the facts. Now the next ones. Read the current chapter in order again as a student who sits the final in a few days, and use these as the bar (they are what good looks like here): ch4 `why-limits` (two frames race on one clock), ch2 `noise-levels`, ch3b `crc-why`, ch3c `bad-news`, ch7 `vlsm`, ch8 `dijkstra`.
1. Pick the **3 to 5 slides per chapter that are still furthest from that bar**: static figure beside a text that describes a process; a table that only repeats the text; a name with no felt need; a figure that takes longer to read than the text. Redo them. If fewer than 3 deserve it, redo fewer and say so.
2. **Movement**: where a process runs in time, the student should be able to play or step it, and see what causes what. Small, calm, controlled by the student, still at the end, reduced motion respected.
3. **Memory**: for every procedure the exam can ask by hand, is there one slide that shows the whole paper layout, and a drill or set that follows it? Link the slide to the drill in words if the link is missing ("Practice has this with new numbers").
4. Chapter ends: does the finish slide let the student test whether the story holds together, without being a list of facts?
Everything under "Done means" applies. Do not lose facts that practice items need. Report in under 15 lines.
