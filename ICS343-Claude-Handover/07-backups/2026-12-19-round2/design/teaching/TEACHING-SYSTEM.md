# The teaching system

How the platform, the agents and the tests support the method in `TEACHING-METHOD.md` for any chapter and any subject. Ch3 Module 2 is the pilot (`PILOT-M2.md`). Phase 1 is built (see "Implementation" at the end); the skill and brief changes wait for the pilot.

Two rules shape the whole design. **Slides have no fixed structure**: the author decides what each slide does for the module's story, so the platform adds no required per-slide parts and no check of slide shape. **Teaching quality is judged at the module level**, by agents reading the module as a student would; automated checks keep only what is objective and pattern-free.

---

## 1. Roles and process

| Role | Owns | Never does |
|---|---|---|
| **Lead** (main session) | task list, plan approval, running gates, merging, publishing | writes slide text |
| **Module author** (one agent per module) | the plan file and all slide text and checks of the module, written in one pass | splits the text with other agents |
| **Figure builder** | hooks and figures from the author's figure notes | changes the narrative |
| **Read-through student** (fresh agent) | the read-through report | sees the PDF or the plan |
| **Mastery examinee** (fresh agent) | answers with slide citations | sees keys, the PDF or the plan |
| **Flow reviewer** (fresh agent) | chain retelling and the delete-test | |
| **Item writer** (fresh agent) | likely exam items with private keys, from the PDF and book | sees the deck |

Pipeline per module: read source, write plan, lead approves plan, draft (author), figures (builders), build and automated checks, agent gates in parallel (plus the existing recompute, blind re-solve and widget tests), fixes at the traced slides, re-run failed gates, ship. Waves of 3 to 4 agents.

---

## 2. The plan file

One per module: `plan/<module>.plan.json` beside the chapter's `chapter.json`. It is the source for the build's checks, the agent gates, the tutor and the student's map page.

```json
{
  "module": "m2",
  "source": {"file": "261-Ch03-Module2_Error_Detection_Correction_1.pdf", "pages": 49},
  "chain": ["Noise flips bits, usually in bursts, so a receiver cannot trust a frame as it arrives.", "So the sender adds redundant bits ...", "..."],
  "concepts": [
    {"id": "parity-check-code", "pages": [17, 18, 19], "needs": ["block-code", "d-min-detect"],
     "usedLater": ["m2:2d-parity", "m2:hamming-code"], "misconceptions": ["an even number of errors passes"]}
  ],
  "pageMap": [{"pages": [20], "slide": "parity-on-every-row-and-every-column"}, {"pages": [5, 6], "slide": "m2-b1"}],
  "outline": [
    {"slide": "parity-on-every-row-and-every-column", "does": "takes up the 00110 failure; builds the grid with every count; shows why a pair in one row is caught by the columns"}
  ],
  "extraSlides": [{"slide": "...", "why": "a no-context reader needs ..."}],
  "assessment": [{"item": "CA:B4", "needs": ["crc-encode"], "taughtOn": ["1001-divided-by-1011-step-by-step", "m2-b4"]}]
}
```

`outline.does` is free text: what the slide contributes to the story. It is read by people and by the flow gate, never checked for a shape. Cross-chapter ids are written `<ch>:<concept>`, so the course has one prerequisite graph. For other subjects, `pages` are slide numbers, book sections or lab tasks.

---

## 3. Platform support

**Slide fields** (all optional for old chapters; none changes how a slide is laid out):
| Field | Use |
|---|---|
| `pages` | professor pages the slide teaches (one or several; a page may also appear on several slides). Hidden data for the coverage and order checks only: never shown to the student, never a reason to make one slide per page |
| `teaches`, `uses` | concept ids from the plan; used by the prerequisite check and the links below |
| `extraWhy` | reason for a slide that carries no professor page |

**Slide vocabulary.** Slides are composed from the deck's existing components, chosen per slide: section headings, idea and example cards, tables, figures and bit grids with counts drawn on (figure kit), formula rows, notes and boxes, Remember, an activity box, and the marker. No required set and no fixed order. The demo `demo/parity-slides.html` is the reference.

**Links the student sees**, generated from the plan, not authored per slide: a quiet "Builds on" link to the slides that teach a slide's `uses`, and "Used later in" links (CRC to the HDLC frame in Module 3 and the Ethernet frame in Ch4). The look goes through the design agent (calm pages rule). The links in the prose itself remain the author's job.

**Module map page** (one per module, from the rail): the causal chain as numbered sentences, each linked to its slides; concepts the student missed in checks or Practice are marked.

**Remediation:** a failed check or Practice item shows "Taught on: <slide>" from the assessment map, and the tutor's "Ask why" receives that slide. `tutor.md` gains the module's chain and misconceptions.

**Optional figure components** (tools, not required parts): `K.countTable` (grid with counts beside rows and under columns, cells marked), `K.divide` (printed long division, mod 2 or decimal), and a worked-steps list that shows all steps at once with stepping optional. They make "every number has its working" cheap to build.

**Export:** `tools/export_md.py` prints `pages` and a per-module plan appendix (chain, concepts, assessment map), so the agent gates read exactly what the student sees plus the map.

---

## 4. Quality gates

### 4.1 Agent gates: these decide whether the module teaches
Packets are built by `tools/gate_packets.py <course> <ch> <module>`; results go to `06-verify/teaching/<ch>-<module>/`.

**A1. No-context read-through.** Input: the module's Markdown export only (plus the chain sentences of earlier modules). Instruction core: "You have never studied this subject and know only what these pages say and school maths. Read in order. Whenever you need a fact, term, number or step that is not on this slide or an earlier one, report it. Report every point where you got lost and why, every term used before it was defined, every result shown without its working, every jump you could not follow, every figure you could not read from what is on or beside it, and every place where it stopped reading like a well-told chapter of a good book (a slide that did not pick up where the last left off, a change of voice, a list where an explanation was needed, a stall in momentum). Severity: high (could not continue), medium (continued by guessing), low." Models know networking already, so the closed-world rule is the main defence; run it twice, once with a smaller model. Pass: no high-severity findings.

**A2. Mastery test.** Packet: every class activity, every book question for the module, and 10 to 20 likely exam items from the item writer (keys private). The examinee answers from the export alone, citing the slide for each step, or writes "NOT IN DECK". A script grades; each failure is traced through the assessment map to the slide that should have taught it: not taught, unclear, taught too late, or key error. Pass: 100% on activities and book items, at least 95% on generated items with every miss explained.

**A3. Flow check and delete-test.** The standard is the north star of `TEACHING-METHOD.md`: the module reads like a chapter of a good book. Pass 1: from the slide titles and the first and last sentence of each slide, retell the module's chain; compare with the plan's chain; mark every seam where a slide does not continue from the one before. Pass 2: from the full export, list slides whose deletion would lose nothing a student needs. Pass: chain recovered; every "deletable" slide cut or defended in the plan.

### 4.2 Automated checks: objective only (`tests/test_teaching.py`, also in `build.py --check`)
| Check | Fails when |
|---|---|
| **T1 Page coverage** | a professor page is taught on no slide and not cut with a reason, or a slide's `pages` disagree with the page map (slides may span several pages and pages may span several slides) |
| **T2 Unexplained extras** | a slide (other than a quick check) carries no professor page and has no `extraWhy`; a quick check or deck slide duplicates a Practice item (same `src`) |
| **T3 Order** | slides take professor pages out of his order without a reason in the plan |
| **T4 Nothing behind "the slide shows"** | student-facing text explains by pointing at the professor's slide ("the slide's", "on the slide", "as the slide shows"); Source lines and errata flags are exempt |
| **T5 Prerequisites before use** | a slide or check `uses` a concept that no earlier slide (this chapter or earlier) `teaches` |
| **T6 Every exam item taught** | a class activity, book item or plan exam item has no assessment entry, or needs a concept nothing teaches |
| **T7 Nothing only in widgets** (warning) | numbers in a slide's widget note or model defaults that its text never states |

Chapters with `"method": "v2"` fail on T1 to T6; older chapters get warnings, and `tools/teaching_audit.py` prints per-module counts (slides per professor page, unexplained extras, duplicates of Practice items, unseen references) as the baseline for each rebuild. No check looks at what a slide contains or how it is shaped.

---

## 5. Rollout

| Phase | Work |
|---|---|
| 1 | Platform: plan loader, the three fields, links and module map page (design agent), optional figure components, export, `test_teaching.py`, `teaching_audit.py`, `gate_packets.py`. Old chapters build unchanged |
| 2 | Pilot: Ch3 Module 2 (`PILOT-M2.md`) through all gates |
| 3 | Asim studies the pilot; adjust method and gates from his reactions |
| 4 | Audit all chapters; rebuild in order of his next exam (Ch3 M1, M3 to M5, then Ch4, Ch6), one author per module; switch each chapter to v2 when it passes |
| 5 | New subjects start on v2 (`new_chapter.py` scaffolds an empty plan) |

Saved progress: kept slides keep their ids; retired ids are recorded in `ids.lock.json` and `test_migrate.py` must confirm progress on them is dropped cleanly. Cost: the agent gates read about 66 KB per module (Module 2's export); run A2 only after A1 passes and re-run only failed gates.

---

## 6. Implementation (phase 1, 2026-12-13)

| Piece | Where |
|---|---|
| Plan schema | `design/teaching/plan.schema.json` |
| Baseline plan of the current Ch3 Module 2 (`method` v1, `links` false) | `courses/ics343/ch3/plan/m2.plan.json` |
| Checks T1 to T7 (library) | `tools/teaching.py` (T1 coverage, T2 extras, T3 order, T4 pointing at "the slide", T5 prerequisites, T6 exam items, T7 numbers only in widgets) |
| Test, with self-tests that a v2 plan with planted problems fails | `tests/test_teaching.py` (ends `TEACHING <errors>` and `ERRORS [...]`) |
| Build hook | `tools/build.py --check` runs the checks (warnings; errors only for `"method": "v2"`); a normal build runs them only when a plan has `"links": true`, and packs the links into the chapter meta |
| Student links | `engine/flatten.js` (`teach` on the chapter), `engine/engine.js` `teachLinks()`: "Builds on" and "Used later in", rendered only when a plan asks for them |
| Slide pieces | `design/lesson.css` (`tk-sh`, `tk-why`, `tk-act`, `tk-fm*`, `tk-links`), `design/figures.js` `FIGK.bitGrid(rows, opts)` |
| Author brief and agent prompts | `tests/teaching_agents/AUTHOR.md`, `A1-readthrough.md`, `A2-mastery.md`, `A3-flow.md` |
| Packets for one module | `python -P tests/teaching_agents/make_packet.py ics343 ch3 m2 [a1/a2/a3/all]` -> `06-verify/teaching/ch3-m2/` |
| A1 baseline of the current Module 2 | `06-verify/teaching/ch3-m2/A1-report.md` |

Slide fields `pages`, `teaches`, `uses`, `extraWhy` may sit on a slide or in the plan's `slideInfo`; the engine ignores them, so existing slides render as before.
