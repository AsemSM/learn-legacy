---
name: token-efficiency
description: Asim is on Claude Max but tokens drain fast on this big codebase; brief agents to work token-efficiently and run fewer at once
metadata:
  node_type: memory
  type: feedback
  originSessionId: 511c6e78-f501-4047-aeea-e0675015cd05
  modified: 2026-12-13T14:26:03.354Z
---

On 2026-12-13, after hitting the 5-hour limit with 7 agents running, Asim asked to use tokens efficiently because the code files are big now, and to complete the tasks.

**Why:** the source files (e.g. ch3 parts, qbank.js, the 1.6 MB build) are large; whole-file reads, full test suites after every edit and many screenshots burn the limit and stop all agents mid-edit.

Update 2026-12-13 (later): Asim said run at most 1 agent at a time for now, and be very token-efficient (never read whole big files).

He added: keep the work light, no overengineering, systematic and efficient.

**How to apply:** run 1 agent at a time (until he says otherwise); every brief says: Grep with context and Read with offset/limit instead of whole files, run only affected tests until the final full run, few screenshots, short reports. This balances against [[pm-task-inbox]] (keep agents busy): busy but lean.

Update 2026-12-16 (new web course): the account is shared with others, so usage matters even more. Extract sources once into small per-lecture md files and separate content files (slide text, code listings, question banks split by chapter) so agents read only the slice they need, never the pptx/PDF again. **But quality always comes first:** never cut a check, a slide-image comparison or a run-the-code key check to save tokens; save on reading and rereading, not on verification.
