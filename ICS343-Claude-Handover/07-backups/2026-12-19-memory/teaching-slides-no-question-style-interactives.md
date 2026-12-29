---
name: teaching-slides-no-question-style-interactives
description: "In Asim's lesson decks, interactives on teaching slides must be models to manipulate, not disguised questions; questions belong only in quick checks and practice"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 511c6e78-f501-4047-aeea-e0675015cd05
  modified: 2026-12-11T19:41:00.581Z
---

In the ICS 343 lesson decks (and anything built with the course-lesson-slides skill), interactives on teaching slides must not be question-style (predict, type the answer, fill in the blank). Questions are fine only where the skill puts them: the quick checks that confirm a concept, and the book Practice section.

**Why:** Asim said on 2026-12-11 that most interactives followed the same boring style and felt like questions rather than something he learns from. He clarified that the skill already has questions for confirming concepts, so the teaching slides should not be questions too. A count of Ch3 modules 2 and 4 showed over half the "interactives" were predict/typeCheck/fill-in/drill.

**How to apply:** On a teaching slide, build something he changes and watches respond (simulator, manipulable diagram, step-through of a mechanism), and vary the form across slides. When briefing agents that write lesson content, state this rule explicitly, because the old Ch3 brief pushed predict() and typeCheck() as defaults. Do not delete existing question-type items outright (my interpretation of his "weigh more than one factor" rule): move them to quick checks or practice, or replace them with a model where the idea has a visible mechanism.

Update 2026-12-16 (SWE 363 web course): Asim approved a quiet "guess, then run" on live code panels (no score, no right/wrong banner; the run shows the truth). It is a trial exception for code prediction, not a return to quizzes on teaching slides.
