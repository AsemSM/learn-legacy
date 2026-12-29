---
name: shipping
description: Ship finished, verified work to the same artifact link early; hold when he says hold; never publish half-done agent edits; no stricter gate
metadata:
  type: feedback
---

- **Ship each finished, verified chapter or change to the same artifact link,** so progress never sits on disk.
  - Build from a fixed snapshot; never publish half-done agent edits.
  - Run the build, the affected tests and the leak scan on that exact file.
  - Public artifacts need `shared_live:"public"` plus the artifact title on every republish.
- **When he says "hold" or "don't ship till I say", hold until he says ship.** That applied to SWE 363 on 2026-12-17.
- **He rejected a stricter release gate** (2026-12-18). Don't add approval steps he didn't ask for.

**Why:** he studies from the live links, and once a visible bug shipped because a change wasn't checked.

Related: [[design-and-ui]], [[lesson-platform]].
