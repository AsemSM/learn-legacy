---
name: first-time-user-professional
description: "Everything in the app must make sense to a first-time user on first sight and look professional, not sloppy; no \"Slide example\" preset buttons"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 511c6e78-f501-4047-aeea-e0675015cd05
  modified: 2026-12-13T04:44:20.714Z
---

On 2026-12-13 Asim showed the Ch3 burst-error figure (Sent/Received bit rows, "tap bits to corrupt them", a "Slide example" button, a middle-dot label) and said it is unclear, that having to click "Slide example" is bad UX, and that anything in the app must be comfortable for new users and presented professionally, not sloppy.

**Why:** a first-time reader should get the idea from the figure as it opens, without discovering hidden buttons or presets.

**How to apply:** every figure opens already showing the professor's example (no "Slide example"/preset buttons to reach it), with self-explaining labels and a caption that states the point; check every screen as a first-time user would. Enforce it at the system level: a guard in tests/test_figures.py that fails on preset buttons like "Slide example" and on middle-dot labels, plus the rule in SKILL.md and the chapter brief. Related: [[diagrams-speed-up-learning]], [[improvements-at-system-level]].
