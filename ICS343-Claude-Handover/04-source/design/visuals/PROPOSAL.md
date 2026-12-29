# Proposal: teaching figures that speed learning up

Companion files: `RESEARCH.md` (sources), `AUDIT.md` (all 161 figures), `DIAGNOSIS.md` (why it happened), `VISUAL-LANGUAGE.md` (the full rules), `proto/` (four rebuilt figures with before and after, shots in `proto/shots/`).

## 1. The rules, short

1. **Complete first.** Every figure opens on its finished, annotated state, the one on the professor's slide. Stepping and animation are optional modes ("Step through it", "Play it") that end back on the complete figure. (Asim's Stop-and-Wait comment, made general.)
2. **Static by default.** An annotated static figure, or small multiples for 2 to 6 states, is the default and a good result.
3. **Animation only for change over time**, on request, under about 10 s, holding on each key moment, ending complete.
4. **Interaction only when doing the change is the lesson.** One control, two at most, on the figure itself (drag the bridge, drag the time line, tap a panel). No button rows.
5. **One idea per figure.** The caption's first sentence states it.
6. **Words on the figure.** Labels next to things, italic annotations with leader lines, readouts where the effect happens. No instructions paragraph, no status paragraph.
7. **Draw the real world.** Computers, laptops, switches with ports, cables, bridges as line art; analogies drawn next to the mechanism.
8. **A figure is not UI.** No card, no pills, no `--card` boxes for network things; figure tokens and colour roles (`--fig-*`) separate from app tokens.
9. **Stay on the professor's figure**: same layout, labels, values. The caption names the slide.
10. **Sandboxes, builders, presets, "your own input" and class activities go to Practice.**

## 2. What changes, in numbers

| Verdict | Ch3 | Ch4 | Ch6 | Total | Meaning |
|---|---|---|---|---|---|
| keep, complete first | 24 | 3 | 5 | 32 | Works; open on the finished figure, stepping optional |
| static | 50 | 7 | 3 | 60 | Replace with an annotated static figure or small multiples |
| simplify | 16 | 3 | 3 | 22 | Keep the model, cut to one or two controls on the figure |
| animation | 7 | 0 | 2 | 9 | Short motion on request over a complete figure |
| replace (prototyped or same component) | 1 | 3 | 1 | 5 | See section 4 |
| cut (to Practice or merged) | 9 | 1 | 0 | 10 | Activities, builders, duplicates |
| keep (restyle only) | 16 | 3 | 4 | 23 | Already a figure, or direct manipulation on the drawing |

Estimated time to the idea, summed over all 161 teaching figures: **about 101 minutes today, about 23 minutes after the plan** (same estimation model as the audit; 6,070 s to about 1,400 s). Ch3 is 4,765 s of the 6,070, so most of the gain is there.

## 3. Per-figure plan

The full per-figure verdict and plan is the last two columns of the table in `AUDIT.md`. Grouped by what has to be built:

**Figure kit components** (build once, reuse; promote to a system `systems/fig-kit/` under the platform's rule of two):

| Component | Used by (examples) | Count |
|---|---|---|
| Space-time diagram (stations on a line, time down, frame bands, event marks, optional scrub and play) | Ch3 M4: Who hears the collision, Two stations both sure, Who finds out, Collision and abortion, Follow one frame, Listen before you talk; Ch4: Can A hear the collision, Same frame 10x faster | about 12 |
| Ladder (sequence) diagram | Ch3 M1 Stop-and-wait; M3 HDLC in action (2), PPP in action (2), PAP vs CHAP; M5 polling; Ch4 ARP; Ch6 router | about 10 |
| Bit and byte cells row (with highlight, stuffing marks, reversal lines) | Ch3 M1 framing and stuffing (8), M2 parity, Hamming, CRC rows (12); Ch4 MAC bits | about 21 |
| Frame strip (fields with byte counts) | HDLC and PPP frames, Ethernet frame, padding | about 8 |
| Topology icons (computer, laptop, hub, switch with ports, bridge, router, cable, domain outline) | Ch4 topologies, bridge, switch, full duplex; Ch6 almost every figure | about 25 |
| Small multiples wrapper (2 to 6 panels, tap to replay one) | parity cases, persistence strategies, ring wirings, switch learning, unicast/multicast/broadcast | about 15 |
| State diagram path | PPP phases (Ch3 M3) | 2 |
| Curve chart with a draggable point | ALOHA and CSMA throughput | 3 |
| Caption, Play it, beats list, figure tokens | every figure | all |

**Per chapter, the main moves:**

- **Ch3 M1 (framing):** static before/after rows for byte and bit stuffing; Activities A2 and A3 shown as their annotated solutions, the editors moved to Practice; "The framing machine" cut to one toggle; hop-by-hop and Alice-to-Bob complete first.
- **Ch3 M2 (error detection):** the largest block of statics. Bit rows replace 34-, 45- and 15-button tap grids; the 1,024-dot codeword grid becomes one labelled diagram; the CRC machine moves to Practice; the long divisions and Hamming sender and receiver stay as step-throughs, complete first.
- **Ch3 M3 (HDLC, PPP):** C1, C2 and "Drive a PPP link" move to Practice; PAP vs CHAP becomes two ladder diagrams side by side (today it shows nothing until pressed); the hotel and phone-call analogies get drawn; PPP phases complete first on the state diagram.
- **Ch3 M4 (random access):** the space-time kit replaces the lab (prototype 2) and makes six slides consistent; direct-drag ALOHA figures stay; tables and throughput charts become the professor's static figures with direct labels.
- **Ch3 M5 (controlled access, channelization):** small multiples for rings, rules and FDMA/TDMA/CDMA; polling cost builder, CDMA mixer and take-home move to Practice; Walsh tables become one static construction.
- **Ch4:** MAC bits static (prototype 1); bridge with one handle, merging two slides (prototype 4); the collision lab uses the Ch3 space-time component with Ch4 values; topologies, unicast/multicast/broadcast and Manchester become static figures on the professor's drawings; the implementation finder moves to Practice.
- **Ch6:** switch learning (prototype 3) merges two slides; the warm-up becomes three drawn scenes (shout, reception, post office); hub vs switch, loop and VLAN tagging become short motions over complete figures; spanning-tree figures already work and are restyled.

## 4. The four prototypes

Open the HTML files in a browser; `?theme=dark` or `?theme=light` forces a theme. Each page shows Proposed and Now side by side (stacked on a phone).

| Prototype | Replaces | Before | After | Est. time to idea | Shots |
|---|---|---|---|---|---|
| `proto/p1-ch4-mac-bits.html` (static annotated) | Ch4 "Flip a bit, watch the wire" | 17 controls, 622 px | 0 controls, about 500 px with the slide's table | 65 s to about 10 s | `proto/shots/p1-ch4-mac-bits-{light,dark}-{desktop,phone}.png` |
| `proto/p2-ch3-who-hears-collision.html` (complete + optional motion) | Ch3 M4 "Who hears the collision?" lab | 17 controls in 6 rows plus yes/no questions, 966 px | "Play it" plus drag time; complete D7 figure on load | 80 s to about 12 s | `proto/shots/p2-...-{light,dark}-{desktop,phone}.png`, plus `-playing.png` |
| `proto/p3-ch6-switch-learns.html` (small multiples + optional motion) | Ch6 "How a switch teaches itself" + "Watch the table fill" | 3 step controls, then 14 buttons in 4 rows | "Play it" plus tap a panel; the four states of slide 16 on load | 35 s + 55 s to about 12 s | `proto/shots/p3-...-{light,dark}-{desktop,phone}.png`, plus `-playing.png` |
| `proto/p4-ch4-bridge-domains.html` (one handle) | Ch4 "A bridge splits the collisions" + "Who gets how much bandwidth" | 16 buttons, then 5 more | the bridge itself is the only control | 55 s + 35 s to about 8 s | `proto/shots/p4-...-{light,dark}-{desktop,phone}.png`, plus `-moved.png`, `-removed.png` |

Time-to-idea figures are estimates from the audit model (before) and from reading the caption plus scanning the labelled figure (after). To measure for real, cheaply: Asim opens each before and after version cold, with a stopwatch, and stops it when he can say the idea aloud in one sentence; or a 5-second test (look for 5 s, close, write what the figure says). Run both on the four prototypes before rolling out widely.

Checks done on the prototypes: no page errors, no sideways overflow at 390 and 1440 px, every control used by a Playwright script (`proto/interact.py`), bridge keyboard and `aria-valuetext` verified, values checked against the slides (bytes of 47:20:1B:2E:08:EE reversed; D7 events at 23, 25, 40, 48 µs; slide 16 frames A to D, D to B, B to A, C to D with the same table states; 10/12 = 0.83 and 10/6 = 1.67 Mbps). The avoid-ai-design scanner flags two code-level items on each page: the dark ground plus red (kept: the app's approved dark mode and the professor's collision colour) and fonts not loaded in the standalone file (the app already loads Literata and Source Sans 3). The impeccable detector flagged dimmed beats during playback as low contrast; their opacity was raised and they are fully opaque whenever the figure is complete.

**Beside the text in a future wide layout** (`design/wide/`): all four are designed for the current single column first. Prototypes 1, 3 and 4 are 520 to 560 px wide and drop straight into the right column with their captions; the idea paragraph sits left. Prototype 2 is portrait (a space-time diagram reads top to bottom), so it is the best case for the wide layout: the beats list and caption stay under the figure on the right while the idea stays readable on the left. The 12-station bus in prototype 4 is wide and short; at 1440 px with the outline open it fits the right column, and below that it should use the wide layout's "band under the title" rule. This is what makes the wide layout pay off: the right column holds a figure worth looking at, not a control panel.

**Real images.** All four use drawn line art (computers, laptops, a switch with RJ45 sockets, a bridge box), embedded as SVG. Photos are worth adding only where recognising the physical object is the point: the coax, twisted-pair and fiber cables and the RJ45 connector on the Ch4 10BaseX and Fast Ethernet slides, and hub and switch hardware on the Ch6 opener. Use small embedded images (data URIs, under about 40 KB each, own or public-domain photos) with a caption; no external hosting.

## 5. Rollout, highest impact first

| Phase | What | Figures | Why first | Effort |
|---|---|---|---|---|
| 0 | **Figure tokens and kit base**: add `--fig-*` tokens and `.fig` base classes (from `proto/src/fig.css`) to `lesson.css`; `fig.js` helpers (play button, run, pointer) into the engine kit; a figure checklist test | all | Everything else uses it | 0.5 day |
| 1 | **Complete first in `stepPlayer`** (engine): open on the last step; replace the Step back / Step / Reset row with one "Step through it" link that enters stepping from step 1 and a "Show the whole figure" link to return. One engine change fixes 32 figures. | 32 | Asim's explicit request; one change, biggest reach | 0.5 day + test updates |
| 2 | **The top 10 offenders** (AUDIT.md), using the 4 prototypes and the space-time component | 10 (12 slides) | Worst time-to-idea, includes the two duplicated collision labs | 2 to 3 days |
| 3 | **Cut and move to Practice**: activities (A2, A3, C1, C2, E2, take-home), builders, finder, duplicates | 10 | Fast; removes the heaviest sandboxes | 0.5 day |
| 4 | **Statics by kit**, module by module: Ch3 M2 bit rows, M5 small multiples, Ch4 and Ch6 topology statics, M3 ladders | 60 | Largest count; each kit makes the next figures quick | 4 to 6 days |
| 5 | **Simplify** to one handle on the figure | 22 | Needs care to keep the good direct-manipulation behaviour | 2 to 3 days |
| 6 | **Short animations** over complete figures | 9 | Lowest priority; only where motion is the idea | 1 to 2 days |
| 7 | **Restyle the keeps** in the figure language | 23 | Cosmetic consistency | 1 day |

Total about 12 to 17 working days of agent time, done chapter-module by module so each chunk is testable and publishable on its own. Phases 1 and 3 alone remove a large part of the friction in about a day.

Ownership note: `engine/`, `lesson.css` and the chapter folders are being edited by another agent now. Phases 0 and 1 touch those files and should be scheduled after that work lands. Nothing in this folder needs to move for that.

## 6. Encoding it so future chapters get it right

**In `02-skills/course-lesson-slides/SKILL.md`:**

- Description and Step 0 intro: change "slides built around models he manipulates" to "slides built around clear figures from his professor's slides, with motion or a handle only where that teaches".
- Replace "Step 3: Make the models the backbone" with **"Step 3: Make the figures the backbone"**, containing: the order of choice (static, static plus optional motion, static plus one handle), complete first, the control cap, words on the figure, drawn real world, and "sandboxes go to Practice". Keep the existing "teaching slides carry models, never questions" rule, reworded to "teaching slides carry figures, never questions".
- Replace the Networks pattern line ("a space-time collision diagram with distance and rate sliders...") with figure-first examples: "a complete space-time diagram with the slide's values, optional Play; the frame strip with byte counts; the switch table states as small multiples; a bridge you drag onto the cable".
- Replace "press every control" in Step 6 with: "Open every teaching slide cold at 390 and 1180 px: the first screen, with no clicks, must show the idea; count controls (two at most); check height (under about 560 px at 1180); then use every control."
- Add a lesson to the "Lessons" list: "Figures, not panels (ICS 343, 2026-12-13): 144 of 161 teaching figures were driven by app button rows; Asim said they looked like UI, did too much and slowed learning. Complete figure first, stepping optional (his Stop-and-Wait comment)."
- Point to `04-source/design/visuals/VISUAL-LANGUAGE.md` as the binding figure style for every subject.

**In `04-source/docs/BRIEF-NEW-CHAPTER.md`:**

- Rule 1: keep "no questions on teaching slides"; replace the five control-driven shapes with the order of choice and the control cap.
- Section 5.4: replace "SVG: classes `bx`, `ln`, `hl`, `lb` ... Use only `var(--accent)...`" with "Figures use the figure kit and `--fig-*` roles (VISUAL-LANGUAGE.md). No `.ctl` button rows inside a teaching figure; a control is a handle on the drawing, at least 44 px hit area."
- Add a figure report item: for each teaching figure, its single idea (caption), its professor slide, its control count and its kind (static, static plus motion, static plus handle).
- Mark `ch3/BRIEF.md` and `design/INTERACTIVES-BRIEF*.md` as history (they already are) and add one line at their top pointing to VISUAL-LANGUAGE.md, so an agent who opens them is not misled by "Every concept should make the student DO something".

**In the tests (`tests/`):**

- A teaching-slide figure check run on every build: controls in the figure (warn above 2, fail above 4 for new chapters), `.ctl` rows inside a teaching figure (fail for new chapters), figure height at 1180 px (warn above 700), and a "complete on load" check for step players (the step counter starts at the last step).
- Keep the existing "no predict or typeCheck on teaching slides" check.

**In the platform:** a `systems/fig-kit/` system with the components in section 3, so a database or logic-design course gets the same figure language with its own icons (a table, a gate, a register) instead of network devices.

## 7. Open questions for Asim

1. Is "Play it" (motion on request) right for him, or does he want short motions to play once automatically when he reaches the slide? The proposal follows his Stop-and-Wait comment: complete first, nothing moves unless asked.
2. For activities the professor runs in class (A2, A3, C1, C2, E2, slide 17 "Be the switch"), is Practice the right home, or should they stay as a slide showing the annotated solution with the activity linked?
3. Does he want photos of real cables and devices on the Ch4 media slides, or is line art enough?
