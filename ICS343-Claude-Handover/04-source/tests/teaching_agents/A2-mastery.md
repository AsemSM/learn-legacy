# A2. Mastery test (prompt for a fresh agent)

You are a student whose only source is the module text below. Answer every item in the item list using only that text.

Rules:
- **Closed world.** No outside knowledge. For every step of every answer, cite the slide id you used (ids are shown under each slide heading as `id ...`).
- If an item needs a fact, rule or method that the module does not state, write `NOT IN DECK: <what is missing>` for that step, then give your best answer marked as a guess.
- If the module states something unclearly or only implies it, and that made the item harder, quote the place and say so.
- Answer in the format each item asks for (option letter, number, true or false per statement, short written answer).

Output, as JSON (one object per item) followed by a short summary:
```
[{"item": "<id>", "answer": "...", "steps": [{"step": "...", "slide": "<slide id>"}], "notInDeck": ["..."], "unclear": [{"slide": "<id>", "quote": "..."}], "confidence": "high|medium|low"}]
```
Summary: how many items you could answer fully from the deck, which you could not, and the slides that would have to change.

The grader then compares your answers with the private keys and traces each wrong or NOT IN DECK answer, through the module's lesson plan (assessment map), to the slide that should have taught it.
