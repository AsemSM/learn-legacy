---
name: republish-after-every-change
description: "Asim wants the lesson decks republished to the same artifact links whenever a verified change lands, not batched for the end"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 511c6e78-f501-4047-aeea-e0675015cd05
  modified: 2026-12-11T20:08:30.525Z
---

Republish a deck to its existing artifact link as soon as a change to it is verified (built, tests pass), instead of waiting to batch changes.

**Why:** On 2026-12-11, with a usage limit approaching, Asim asked to "ship mid work and continue", then "if anything got changed then reship". He studies from the live links and does not want progress stuck on disk.

**How to apply:** After each verified change, rebuild the deck and republish with publish_files to the same slug (links and slugs are in the handover folder's STATUS.md). Never publish unfinished agent edits: build from a clean state if another agent is mid-edit in shared files. Keep STATUS.md current so a cut-off session can resume.

Update 2026-12-13: Asim prefers shipping sooner over waiting for the full suite: once the build succeeds and the changed area's own tests pass, publish, then run the full suite after and fix forward.

Update 2026-12-17 (SUPERSEDES the above for SWE 363): Asim said "do not update nor ship till i say", then after a shipped Dark glass change turned the top bar solid black: "ship nothing unless he [the UX agent] is sure". Now: publish only when Asim says ship, and design changes only after the UX agent has tested its own fix with screenshots and is sure.
