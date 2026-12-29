---
name: improvements-at-system-level
description: "Improvements must be tied to the system (engine, kits, build checks, skill, briefs, tests), not one-off patches to a single wording or slide"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 511c6e78-f501-4047-aeea-e0675015cd05
  modified: 2026-12-12T22:08:31.184Z
---

On 2026-12-13 Asim said improvements shouldn't be too specific, like fixing one wording in one chapter; they should be tied to the system.

**Why:** the platform will grow to many chapters and subjects; a fix that lives in one slide is lost the next time an agent writes a chapter, while a fix in the system (shared component, build check, lint, skill rule, brief, test) protects every future chapter.

**How to apply:** for every finding (UX, wording, diagrams, facts, tutor), ask "what in the system let this happen?" and fix that first: a shared component or kit, a build-time check or lint that fails on the pattern, a test, a rule in SKILL.md and BRIEF-NEW-CHAPTER.md. Instance fixes then follow from the system fix (or are applied in bulk). Agents report findings grouped by root cause with the systemic fix. Related: [[pm-task-inbox]], [[ux-continuous-improvement]], [[diagrams-speed-up-learning]].
