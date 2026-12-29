---
name: decks-stay-close-to-slide-figures
description: "Lesson-deck diagrams and interactive models must reuse the professor's slide figures, labels and example values, because exam questions are drawn from them"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 511c6e78-f501-4047-aeea-e0675015cd05
  modified: 2026-12-11T19:46:16.320Z
---

In Asim's lesson decks, diagrams and interactive models must stay close to the professor's slide figures: same layout, same labels and field names, same example values as the default state. Add interactivity on top of the slide's figure instead of inventing a different drawing.

**Why:** Asim said on 2026-12-11 that the doctor may set questions based on the diagrams and labelling on the slides, so the decks should not go far from them.

**How to apply:** When briefing agents that build or rebuild interactives, tell them to render the slide page, base the model on that figure, and report which slide figure each model uses and any deliberate departure. Related: [[teaching-slides-no-question-style-interactives]].
