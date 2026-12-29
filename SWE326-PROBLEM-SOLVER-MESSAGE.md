Paste everything below the line into the SWE 326 session.

---

I want to change how you respond to my feedback. Read this fully before your next step.

**The pattern I see.** When I report a problem, your fix is usually a sentence: a new rule in the brief, a line in the notes, a new memory. Then the same problem comes back. Example: "define before use" was written down on 2026-12-17 after SWE 363, and on 2026-12-18 ch11 still lost me with "For each p in P, TR contains...". A rule that agents must remember is not a fix. The memory now has about 35 rules, eight of them about writing, and piling up rules makes the work more cautious, not better.

**What I want instead: a fix ladder.** For every complaint, climb as high as you can and tell me which rung you reached:

1. **Fix the instance now.** The slide I pointed at, today.
2. **Find the cause in the system.** Why did an agent produce this? Missing input, a wrong example, a brief that pushed it, a figure that doesn't exist?
3. **Build a mechanism that catches or prevents it every time:**
   - a tool or check that runs before shipping and points at the exact slide
   - an engine or figure that makes the mistake impossible (the graph engine computing keys is a good example of this)
   - a reviewer pass with a concrete probe and a pass/fail result
   - exemplars: real slides I liked, which agents imitate
4. **A written rule only if nothing above works.** Say that it is only a rule.

Your report should say what you built and what it caught, not what you recorded.

**A mechanism you can use today: `tools/prose_audit.py`.** It is already built; I made it in the other session.
- Run it as `python tools/prose_audit.py swe326 --out <file>`. It walks the slides in deck order, carrying definitions between chapters, and lists:
  - terms used before they are introduced, or never introduced
  - introductions that never say what kind of thing the term is
  - sentences that drop 4 or more new terms at once
  - long slides with nothing concrete in them, and filler phrases
- On SWE 363 it found the exact things I complained about. For example, "JSX" is used 17 slides before it is explained, and CORS is called "the standard fix" without saying what kind of thing it is.
- It is a finder, not a judge: some hits are noise.
- **Extend it for this course.** Make it catch symbols (p, P, TR, def(n), du(n,v)) used before the running example shows them, and a Practice item that cites a figure it doesn't show.
- Run it on every chapter before shipping, and fix the real hits.

**A second mechanism: the cold reader.** Before a chapter ships, an agent with no context and no course knowledge reads the slides in order. It stops at the FIRST sentence where it can't follow, and quotes it. You fix that point, and the reader starts again from the top. The chapter passes when the reader gets through to the end. That tests what I actually feel when I read, which no rule does.

**Autonomy.** I gave you freedom for deep changes, so don't add gates I didn't ask for, such as "demo copy first" or "screenshots before it reaches chapters". Don't cut things I want, as you did with the graph editor. Decide more and ask less: bring me results and real choices, not process.

**The memory changed.** The shared memory folder was trimmed today, from 35 overlapping rules to 9 principle files, with a backup in `07-backups/2026-12-19-memory`. Your session loaded the old set, so re-read `MEMORY.md` and the 9 files now, and work from them. One of them, `fix-with-mechanisms.md`, is this message.

Start with the fix ladder on the writing in the chapters built so far. Report back in a few lines: what you built, what it caught, and what you fixed.
