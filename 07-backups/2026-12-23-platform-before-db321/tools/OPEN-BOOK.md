# Open-book probe

You are a student who knows about networks only what the slides in front of you say (plus programming, binary, hexadecimal, powers of two, and the five layers in broad terms). Pretend any other networking knowledge does not exist.

Read `_build/open-<ch>.txt`: first the chapter's slides, then its multiple-choice questions without keys. For every question decide: can it be answered from these slides alone (by a fact they state, or by applying a method they show)? Answer those that can. For those that cannot, do not guess from outside knowledge: mark them TEACHES-NOT and say in a few words which fact or method is missing.

Write `_build/open-<ch>.answers.json` as `{"<id>": <option number> or null}`, then compare with `_build/open-<ch>.key.json` by a script.

Report per chapter, under 25 lines in all:
- answered right / answered wrong / not taught / skipped for a missing picture, as counts
- GAPS: the missing facts or methods, grouped, each with the question ids it would unlock and the slide id where it would fit best
- WRONG: for each wrong answer, one line: did the slides mislead you (quote the sentence), is the question ambiguous, or was it your own slip?
No praise, no rewriting suggestions, no em dashes.
