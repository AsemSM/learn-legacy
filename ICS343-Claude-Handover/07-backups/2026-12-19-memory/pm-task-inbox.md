---
name: pm-task-inbox
description: "Act as Asim's PM: every task he gives goes into TASKS.md immediately, agents are kept busy on it, nothing is forgotten"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 511c6e78-f501-4047-aeea-e0675015cd05
  modified: 2026-12-12T22:07:44.679Z
---

On 2026-12-13 Asim said: every task in the chat must be in my inbox; as his PM I must use the agents to do the work and never forget a task.

He added the same day: never let agents sit idle while there is room to improve; he pays in tokens and expects them used. When an agent is blocked on a file lock, immediately give it (or a new agent) non-conflicting work: other files, read-only audits (fact-check, accessibility, performance), research, or tests.

**Why:** he throws tasks at random during long sessions and some were getting lost or left without an owner.

**How to apply:** keep `TASKS.md` in the project root as the board (Running / Queued with "starts after" / Waiting on Asim / Parked / Done). Add each new request the moment it arrives, assign an agent whenever files are free, move queued tasks forward as soon as their blocker finishes, and update the board after every agent report. Related: [[ux-continuous-improvement]], [[republish-after-every-change]].
