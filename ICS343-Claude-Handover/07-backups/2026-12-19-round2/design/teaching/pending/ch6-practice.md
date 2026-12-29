# Chapter 6 (devices and VLANs): items that move to Practice

Written 2026-12-13 by the Chapter 6 author. `ch6/questions.js` was only touched for slide links (the `slideId` of CA6-SW1, CA6-ST1, CA6-TF1, CA6-VL1, CA6-PR1 now name the solved activity slides). The lead moves these.

## 1. Drills cut from the deck
The deck had seven "Practice ·" slides. Drills belong in Practice, so they are cut; their code stays in `ch6/widgets.js` and `ch6/widgets3.js` and still works when given a host element. "Taught on" ids come from `courses/ics343/ch6/plan/ch6.plan.json`.

| Old slide id (retired) | Function | What it asks | Taught on |
|---|---|---|---|
| `be-the-switch` | `beTheSwitch(host)` (widgets.js) | Be the switch: pick a frame, tap the ports it leaves on (one port = forward, several = flood); learns from the source. Activity 3 frames plus free frames | `how-a-switch-teaches-itself`, `watch-the-table-fill` |
| `find-the-tree` | `stpGame(host)` (widgets.js) | Tap the root, then the blocked link; first puzzle is class activity 4 (root S3, block S1–S2), "New network" makes random ones | `a-small-tree-worked-out`, `move-the-root-cut-a-cable` |
| `which-ports-block` | `drillPorts(host)` (widgets3.js) | Textbook five-switch system: tap the blocking ports (S3 ports 2 and 3, S5 port 1) | `spanning-tree-on-a-bigger-system`, `which-ports-block-and-why` |
| `put-the-steps-in-order` | `drillStpOrder(host)` (widgets3.js) | Order the four spanning tree steps | `keep-the-cables-remove-the-loop-logically` |
| `does-the-vlan-change` | `drillVlanMove(host)` (widgets3.js) | Random scenarios: membership (port vs MAC) and configuration (manual, semiautomatic, automatic), kept separate | `how-the-switch-decides-who-is-in-which-vlan`, `who-puts-a-station-into-its-vlan`, `match-the-scenario` |
| `fill-in-the-blanks` (closing slide is now `the-chapter-in-five-lines`) | `exitTicket(host)` (widgets.js) | Exit ticket fill-ins: hub, source, spanning tree, 802.1Q. Same as Practice CA6-EX1, so the widget can simply be dropped | `the-chapter-in-five-lines` |
| `count-the-domains` | `drillDomains(host)` (widgets3.js) | Random network: count collision domains (hub segment 1, each switch or router port 1) and broadcast domains (per router interface, per VLAN) | `stacking-hubs-to-go-further`, `hub-vs-switch-vs-router`, `a-vlan-a-broadcast-domain` |

Suggested home: one "fresh networks" launcher per generator in the chapter's Practice sections 2, 3 and 5, and `drillDomains` in Mixed review. The domain drill's rule "each router interface is its own broadcast domain" is an inference (ERRATA row for page 36); keep its muted note.

## 2. Checks retired because they repeated a now-solved class activity
Their distractors and whyNot lines are good wrong-answer feedback for the Practice items:

| Old check id | Practice item | Now solved on |
|---|---|---|
| `check-router-interface-9519` (activity 5 item 4 as MCQ: MAC only / IP only / both / none) | CA6-TF1 statement 4 | `four-claims-about-who-changes-what` |
| `check-grouping-by-ports-c0c5` (activity 6 item 4: MAC / interface numbers / automatic / TDM) | CA6-VL1 part 4 | `match-the-scenario` |
| `check-configuration-type-f070` (activity 6 item 3: manual / semiautomatic / automatic / 802.1Q) | CA6-VL1 part 3 | `match-the-scenario` |

## 3. Taught-on hints for the book items
Q6-3 `a-hub-is-a-multiport-repeater`; Q6-1, Q6-9 `the-receptionist-who-knows-every-desk`; Q6-2 `invisible-on-purpose`; Q6-4 `keep-the-cables-remove-the-loop-logically`; P6-2, P6-3, P6-4/5 `copies-that-never-stop` (new slide with Figure 6.5's four panels and tables); P6-6, P6-7 `spanning-tree-on-a-bigger-system`, `which-ports-block-and-why`; P6-1, Q6-10, Q6-11 `hub-vs-switch-vs-router` (now has the table-searched row and the overhead paragraph); Q6-5 to Q6-7 `what-a-vlan-buys-you`; Q6-8 `how-the-switch-decides-who-is-in-which-vlan` (now notes the book's IP basis).
