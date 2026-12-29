---
name: standalone-show-the-figure
description: "The deck is standalone; every question that refers to a graph/table/code/figure must show it, never cite the book"
metadata:
  node_type: memory
  type: feedback
  originSessionId: a2bf48de-0ba6-474b-9a2d-7d127f00910a
  modified: 2026-12-18T19:16:27.508Z
---

Asim (2026-12-18, SWE 326): a Practice item said "Figure 7.2: N0 = {...}, E = {...}. How many prime paths?" with no picture. "How can a student solve them? You must add the figure; this system is standalone, we have no slides nor book."

**Why:** students (120+ public readers) have only the deck; a book figure number or a bare edge list makes the item unsolvable or needlessly hard.

**How to apply:** every check, Practice item and problem set that relies on a graph, table, code, FSM or diagram displays it inside the item; never reference "Figure x.y" or the book as if the reader had it. Add a lint for this and put it in every chapter brief. Related: [[write-for-public-readers]], [[clean-readable-slides]].
