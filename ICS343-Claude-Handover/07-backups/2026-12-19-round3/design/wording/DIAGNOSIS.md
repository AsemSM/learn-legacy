# Where the blurry wording came from

Question: did the compressed, vague wording come from the skill, or from how the skill was applied?

Short answer: both. The skill file itself (`02-skills/course-lesson-slides/SKILL.md`, and the original `SKILL.v1.md`) says nothing about how to word a Remember line, and nothing about naming concrete items. The briefs that the skill hands to chapter and module agents (`04-source/docs/BRIEF-NEW-CHAPTER.md`, `04-source/ch3/BRIEF.md`) asked for exactly the compressed form: a "one-line" takeaway, "short sentences", "short" key points, and colons as the replacement for em dashes. Agents followed those words literally. Rules that pointed the other way ("Clear beats short", "concrete numbers before variables") existed, but they were written about teaching depth and were not applied to summary lines and feedback.

## What the sources said

**SKILL.md (current)**
- Nothing on the `key` field, the Remember line, or concreteness of wording.
- Only general voice rule, and it sits in Step 4 (the chat summary), not the slides: "Plain language, no em dashes, no filler."
- Depth rule, about explanations: "Never shorten an explanation so much that understanding suffers."
- It sends agents to the brief for the slide fields: "follow **`04-source/docs/BRIEF-NEW-CHAPTER.md`**: it is the full contract".

**SKILL.v1.md (original, the decks were written with this one)**
- No rule on wording of takeaways at all. The template only shows `keyPoints:['First key point','Second key point']` and "optional one-line Arabic summary".
- "Scale the length to the material. A short handout gets a short summary."

**BRIEF-NEW-CHAPTER.md (before this fix)**
- "`key` is a one-line Remember takeaway." (section 3, and again in the field table: "one-line Remember takeaway")
- "Plain human language, short sentences"
- "**No em dashes anywhere** ... Use commas, colons, periods."
- `keyPoints:['short line, may use <mark>', '...']`
- Pointing the other way: "**Never shorten teaching.** ... Clear beats short." and "**Concrete numbers before variables.**"

**ch3/BRIEF.md (module brief for the five Ch3 module agents, before this fix)**
- "`key` is a one-line \"Remember\" takeaway."
- "short sentences ... no em dashes anywhere (use commas, colons, periods)"
- "two or three key points (short, may use <mark>)"

## Cause per problem class (classes as in AUDIT.md)

| Class | Count | Cause | Why |
|---|---|---|---|
| **S** shorthand (`X: noun. Y: noun.`, `=` and arrows as words, dropped verbs) | 180 | **Skill said so** (through its briefs) | "one-line Remember takeaway" forced several facts into one line, and "Use commas, colons, periods" made the colon the default joint. The result is the `DLC: ... MAC: ...` template. |
| **V** vague placeholder words (jobs, things, it, sharing, part) | 88 | **Skill silent** | No source asks the writer to name the items. A one-line limit makes a summary word ("jobs", "sharing the medium") the easy way to fit. |
| **F** chains of fragments | 56 | **Skill said so** (through its briefs) | "short sentences" and "short line" key points, read as "as few words as possible", gave comma-joined fragments ("Connectionless and unreliable, like IP and UDP."). |
| **A** abstract, no concrete anchor | 18 | **Skill said otherwise but was not followed** | "Concrete numbers before variables", "follow one concrete thing" and "Clear beats short" were in the brief, but were applied to idea paragraphs and models, not to Remember lines, feedback and table cells. |

## What was fixed in the source

- `SKILL.md`: new section "Writing the words: clear and concrete, not short and vague" in Step 3 (name the things, sentences not shorthand, keep the professor's terms, Remember line as one or two sayable sentences, the test "can he picture it and say it back?", one before/after example), plus a Lessons learned entry. Rebuilt `02-skills/course-lesson-slides.skill` with the same layout (folder entry plus `SKILL.md`).
- `BRIEF-NEW-CHAPTER.md`: the voice section now leads with "name the things" and the test; "one-line Remember takeaway" is replaced in both places; "Use commas, colons, periods" became "Use commas, periods or a new sentence"; the keyPoints template says "one plain sentence that names the items".
- `ch3/BRIEF.md`: the same two fixes (Remember line rule, no colon shorthand).
- Not changed: `design/INTERACTIVES-BRIEF.md` still says "short sentences"; it belongs to the design agent's area. With the new rule in the skill and the chapter brief it is no longer the deciding instruction, but it could get the same line later.
- Backups of all three files are in `07-backups/2026-12-12-before-wording/`.
