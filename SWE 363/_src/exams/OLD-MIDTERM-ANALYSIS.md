# Old SWE 363 midterm (2024/03/20) + LMS quiz screenshots: what the traps look like

Source: `old-midterm.pdf` (41 scanned pages; page images in `old-midterm-pages/`, 3-page sheets `sheetNN.jpg`). PRIVATE: it shows another student's name and ID; never publish, never quote those. Mostly HTML/CSS (red this year) and early JS, so the content is not the target. The STYLE is. Asim (2026-12-16): last term's average was about 50%; this year's form differs but the examiners are creative and invent new forms and tricks, so train the skill, not memorised items.

## Paper shape
- Sections by topic (Intro, HTML, CSS, JS). Mixed "single answer" (circle) and "zero, one or more" (squares) MCQ, partial points.
- Ordering task (URL to rendered page: DNS cache, DNS request, TCP, HTTP request, render).
- Big fill-in-the-blank code tasks: 20 to 40 line programs with blanks I, II, III..., answered by INDEX from an appendix list of ~30 to 36 choices ("not all used, some used more than once"). Blanks follow code comments ("FOLLOW THE COMMENTS"), and a screenshot of the expected result.
- One running scenario per task (a degree form that builds a URL query string; a jobs array -> cards -> hover/click handlers -> form submit that pushes and re-renders).
- LMS quizzes (zyBooks-style): short single-answer MCQ with 4 to 5 options.

## Trap patterns (what makes 50% average)
1. **Near-miss syntax options.** Options differ by one token: `text-transform` vs `transform` vs `text:transform(...)`; `#purple` vs `.purple`; `getElementsByTagName("ol")[0]` vs without `[0]` vs `getElementsById`; `childNodes[0]` vs `[1]`.
2. **Edge-case semantics you only know by running it.** `elements[0]` from `querySelectorAll(".ex")` when the first `.ex` match is a `class` element, not the `id="ex"` or `name="ex"` one; `x == 4` falls through every else-if so the earlier line's colour stays; `width/height` on an inline `span` does nothing; flex `row-reverse` + `space-between` flips the order; media queries where no rule matches (310px, max 300, min 450 -> default); `position: relative; top:100px; left:-50px`; `inherit` on a nested span vs paragraph.
3. **"Zero, one or more" multi-select.** Two right answers (e.g. `setInterval(repeat,3000)` and `setInterval(repeat,3*1000)`; `getElementById` both sets obj AND returns null when missing). Missing one costs points.
4. **Self-closing / which-tags lists** with 10 choices, several correct (`hr, img, meta, link, !doctype`).
5. **Computation:** rem/em sizes (2.5rem at 15px = 37.5px), margin shorthand order (top right bottom left), rgb deep blue.
6. **Event object details:** `e.target`, `e.preventDefault()`, `onsubmit`, `mouseover` / `mouseout`, `classList.add/remove`, `disabled = true`, `textContent` vs `innerText` vs `innerHTML`.
7. **Array methods inside DOM code:** `forEach`, `map` to build an inputs array, `some` for "any empty", `push` then re-render.
8. **Definitions with over-general distractors:** agile, multi-tier benefits, why domain names, what HTTPS protects, JSON or XML from REST APIs.
9. **Try/catch/finally/throw** fill-in.

## What this means for the deck (added to WEB-COURSE-PLAN.md)
- Teach by **running code and showing the exact output**, including the surprising cases. Each concept's home slide should show the edge cases the examiner likes (the "what actually happens" cases), with the live panel proving it.
- A **"Looks right, isn't" model** per chapter: near-miss variants of one line in a select; the live result shows which work and which silently fail. This is a model, not a quiz.
- **Practice must copy these forms**, not just plain MCQ: multi-select ("zero, one or more"), fill-the-blank by index from a choice list over a long program with a screenshot, ordering, output prediction, and near-miss options. The 2026 final is MCQ on a booklet app, so the booklet sets should use these trap families as their question generators.
- **Generated items** (tagged) are built from the trap families above, so students meet new forms, not just old items. Every key verified by running the code (Node/Playwright).
