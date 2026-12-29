# Visual language for teaching figures

A teaching figure is a drawing from a textbook, not a panel of the app. This document defines how it looks, when it moves and when it responds, so that every chapter and every future subject draws the same way. Working examples: `proto/` (four prototypes, light and dark, desktop and phone in `proto/shots/`). Tokens and base classes: `proto/src/fig.css`; helpers: `proto/src/fig.js`.

## 0. The order of choice

For every idea, try these in order and stop at the first that works:

1. **Annotated static figure.** Structure, rule, comparison, or 2 to 6 discrete states (as small multiples). Most ideas end here.
2. **Static figure plus optional motion.** The idea is a change over time or along a path (propagation, signals adding, a token moving). The figure is still complete on load; motion plays only when asked.
3. **Static figure plus one handle.** Doing the change *is* the lesson: moving it and seeing the result at once teaches something the still picture cannot (move the bridge, drag a frame, cut a cable).

Never: a control panel, presets, "your own input", random buttons, builders. Those are Practice.

## 1. Complete first

Every figure opens on its **finished, fully annotated state**: the one the professor's slide shows. A step-through or an animation is an optional way to *rebuild* that state ("Play it", or "Step through it"), and it always ends back on the complete figure. A student who never presses anything still gets the whole idea. This is Asim's rule from the Ch3 Stop-and-Wait diagram, and it applies to every step player and every animation.

## 2. Look: drawing, not UI

| Element | Figure language | Not this (app UI) |
|---|---|---|
| Container | No card, no border, no shadow. The figure sits on the page, separated by space (28 px above). | `.panel` card with fill and radius |
| Things in the network | Line-art objects: a computer (screen and base), a laptop, a switch (1U box with RJ45 sockets), a hub, a bridge (small box as on Forouzan's figures), a router (circle), a cable (thick line), a wire carrying bits (cells) | Rounded `--card` rectangles with a label, the same shape as a button |
| Structure lines | 1.5 px ink. Cables 3 px. Hairlines 1 px for grids and ghosts. | 1.2 px muted everywhere |
| Data | Frames as strips or slanted bands, bits as square cells, packets as small envelopes | Chips and pills |
| Labels | Set on the figure, next to the thing, in the label face (Source Sans 3), 15 px; small labels 13.5 px in secondary ink. Numbers tabular. | Labels inside boxes, or in a status paragraph under the figure |
| Annotations | Italic serif (Literata italic), 15 px, never inside a box. Joined to their target by a 1 px leader line ending in a 2 px dot when they are not adjacent. One to three per figure. | Bold UI text in a `.note` box |
| Caption | Under the figure: one sentence that states the point (serif, 16 px), then a source line naming the professor's slide (13 px, secondary). | Instructions on how to operate the widget |
| Emphasis | One highlighted element per state: the bit that leaves first, the port that floods, the row just learned (marker fill). | Everything equally bold, or highlights in several colours |
| Corners | Square, or 2 px on devices. Pills never appear inside a figure. | 22 px pill radius |

The figure uses the app's fonts (Literata, Source Sans 3), so it belongs to the same product; what separates it from the UI is form: objects instead of boxes, annotations instead of buttons, no card.

## 3. Colour roles

Colour is a meaning, not decoration. The same role has the same colour in every figure, every chapter, light and dark. Roles follow the professor's slides where he set one (pink domains, orange "learned", red flood, green forward).

| Token | Role | Light | Dark |
|---|---|---|---|
| `--fig-ink` | Structure: devices, cables, axes, main labels | #1D2127 | #E4E7EB |
| `--fig-ink2` | Secondary labels, leader lines, axis numbers | #5C6470 | #A5ADB9 |
| `--fig-hair` | Hairlines, grids, ghost (not yet) states | #C7CCD4 | #3B4048 |
| `--fig-a` / `-fill` | Signal or data A, the thing being followed | #2D6593 | #8FBBE3 |
| `--fig-b` / `-fill` | Signal or data B, a second sender | #9C6A06 | #E2B24E |
| `--fig-hit` / `-fill` | Collision, loss, flood, error | #C0391F | #F08068 |
| `--fig-ok` | Delivered, forwarded, accepted | #2B7149 | #7CC39A |
| `--fig-mark` | The one thing just learned or changed (marker fill) | amber 50% | amber 34% |
| `--fig-domain` / `-fill` | A collision or broadcast domain (dashed outline, faint fill) | #B83D72 | #E88CB4 |

At most three roles active in one figure, plus ink. Fills are translucent so overlaps read as overlaps (two frames on one cable).

## 4. Real world, drawn

Draw the real object, simply, in line art, the way the professor's slides do (computers on a bus, a bridge box, laptops on a switch). Add a drawn analogy only when it carries the mechanism, and place it beside the mechanism with the same colour roles:

| Idea | Drawn analogy |
|---|---|
| Switch table | A receptionist's notebook: "A sits behind door 1" (prototype 3 uses the notebook as the table) |
| Propagation delay, late collision news | A long corridor: whoever stops talking before the echo arrives never hears it |
| Router | A post office between towns: the letter's inside address (IP) stays, the envelope (MAC) is replaced at each office |
| Hub vs switch vs router | Shouting in an open office, asking reception, posting a letter (Ch6 opener) |
| PPP phases | Hotel stay: arrive, show ID, get a room key, stay, check out |
| HDLC frame types | A phone call: "Hello, can we talk?" (U), the talk (I), "uh-huh" (S) |
| Polling | A chairperson going round the table |
| Token passing | A talking stick |
| CDMA | A room where pairs speak different languages at once |

Photos and drawn devices: use drawn line art in SVG, never an external image. A photo is worth it only for physical media (coax, twisted pair, fiber, RJ45) where recognising the real thing is the point; embed it as a small, compressed data URI with a caption, and only on the slide that introduces the medium.

## 5. Motion rules

- **One idea per animation.** It shows one change (a frame spreading, copies leaving ports). If two things change, it is two animations, or small multiples.
- **Complete first, play on request.** No auto-play on load or on scroll. A "Play it" link with a drawn replay icon sits in the caption.
- **Under 10 s, holds on key moments.** Continuous parts run at a steady pace; each key moment (B starts, B detects, A stops) holds about 1 s, and its annotation appears there, at the spot on the figure.
- **Ends on the complete figure**, identical to the load state.
- **Scrub, do not step.** For time-based figures the student can drag the time line (on a phone: on the time axis, so the page still scrolls) or use arrow keys. Discrete sequences use tappable small multiples ("tap a panel to see that frame move").
- **Easing:** cubic ease-out for objects arriving; linear for time sweeping.
- **Reduced motion:** "Play it" shows the complete figure; nothing moves.
- **Beats list (optional):** for 3 to 5 key moments, a short numbered list under the figure, all visible when complete, lighting one by one while playing. It mirrors the annotations; it never replaces them.

## 6. Interaction rules

- **Only when manipulating teaches.** Test: if the student moved the handle and saw the result, would they learn something the complete figure did not already show? If not, no handle.
- **One control, two at most.** Count kinds of input, including "Play it": tapping any of four small-multiple panels is one kind; a slider plus a preset row plus a toggle is three.
- **On the figure.** The control is a thing in the drawing: the bridge, a frame, a cable, the time line, a bit. Its hit area is at least 44 px even when the drawn object is smaller (an invisible larger grip).
- **Visible affordance without instructions.** A short italic note on the figure ("drag the bridge onto the cable") appears only when the figure is in a state that needs it. No "Tap X, then watch Y" paragraph.
- **Readouts live on the figure.** The consequence is drawn where it happens ("Domain: 6 stations, 1.67 Mbps each" above the domain), not in a paragraph below.
- **Keyboard:** the handle is focusable (`role="slider"` with `aria-valuetext`), arrows move it, Escape resets it.
- **Never a question.** No "make your call, then reveal" on a teaching figure (existing rule).

## 7. Size and layout

- Single column today: the figure up to 520 to 560 px wide, centred; viewBox about 440 to 520 units wide so labels stay near 12 px or more on a 390 px phone. A media query raises label sizes in user units on narrow screens (see `fig.css`).
- Height: aim under 560 px at 1180 px wide, so the figure and its caption fit on one laptop screen with the title. Over 700 px is a smell.
- Future wide layout (`design/wide/`): the figure is the right column; its caption stays with it; the idea text is the left column. Figures designed portrait-first (prototype 2) or 520 px wide (prototypes 1, 3, 4) drop into the right column without change. Very wide strips (frame formats, a 12-station bus) become a band under the title.

## 8. Writing on figures

- Labels name things in the professor's words and values (field names, station letters, port numbers, microseconds).
- Annotations are full, short sentences in plain language. No em dashes, no shorthand like "DLC: shared jobs".
- The caption's first sentence is the one thing to remember about the figure. The source line names the slide: "Built on Ch4 slide 8, same address and values."

## 9. Examples (the prototypes)

| Prototype | Kind | What it shows of this language |
|---|---|---|
| `proto/p1-ch4-mac-bits.html` | Static annotated | Frame cells, one highlighted path, italic annotation on the figure, link to the next idea in a leader note, caption with source, professor's table kept below. 0 controls. |
| `proto/p2-ch3-who-hears-collision.html` | Static + optional motion | Space-time figure complete on load, short labels at each event, beats list, "Play it" with holds, drag time on the axis. |
| `proto/p3-ch6-switch-learns.html` | Small multiples + optional motion | The professor's four table states at once, drawn switch with RJ45 ports and laptops, notebook analogy, tap a panel to replay one frame. |
| `proto/p4-ch4-bridge-domains.html` | One handle on the figure | Drawn computers on a bus, the bridge is the only control, domains and per-station bandwidth drawn where they apply. |

## 10. Checklist for any new figure

1. One sentence: what is the single idea? It becomes the caption.
2. Which professor figure? Same layout, labels and values.
3. Can a complete static figure say it? Then stop.
4. Controls: 0 is the target, 2 the limit, all on the figure.
5. Does the first screen (no clicks) show the idea?
6. Height under about 560 px at 1180; labels at least 12 px on a 390 px phone.
7. Colour roles only from the table; at most three plus ink.
8. Nothing looks like a button unless it is one, and buttons never sit in a row above the figure.
9. Motion under 10 s, on request, ends complete, respects reduced motion.
10. Light and dark both checked.
