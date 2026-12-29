# A2 answers and grading: Chapter 6

Caveat: the same agent wrote the 14 EX items (from the professor's PDF) and then sat the test, so EX scores are not independent. Answers were written from the module text before A2-keys.json was opened.

## Answers (slide ids cited)
- Q6-3: multiport (a-hub-is-a-multiport-repeater). Correct.
- Q6-1: filtering = sending a frame only out of the port its table lists for the destination MAC; it keeps frames off cables that do not need them, so fewer collisions and less traffic (the-receptionist-who-knows-every-desk). Correct.
- Q6-9: F, T, F, T (the-receptionist..., hub-vs-switch-vs-router). Correct.
- Q6-2: D, the invisible switch (invisible-on-purpose). Correct.
- Q6-4: A (keep-the-cables-remove-the-loop-logically). Correct.
- P6-2: order as listed (when-a-backup-switch..., copies-that-never-stop). Correct, but see tool issue: the order item is shown in key order.
- P6-3: C (copies-that-never-stop). Correct.
- P6-45: F, T (copies-that-never-stop). Correct.
- P6-6: block h. NOT IN DECK: tie rule (S4 ties via LAN 3 and LAN 4). Key accepts g or h. Correct by guess.
- P6-7: block c and g. NOT IN DECK: tie rule (S3 and LAN 3 tie). Key accepts any of 4 sets. Correct by guess.
- P6-1: link-layer (MAC); network-layer (IP) (hub-vs-switch-vs-router). Correct. Unclear: "filtering table" first named here; earlier "switching table" and "forwarding table".
- Q6-10: router; more layers, routing-table search, new frame (hub-vs-switch-vs-router). Correct.
- Q6-5: moves are software changes, no technician or rewiring (the-problem..., a-vlan-is-a-lan..., what-a-vlan-buys-you). Correct.
- Q6-6: D (what-a-vlan-buys-you). Correct.
- Q6-7: F, T, F (a-vlan-a-broadcast-domain, what-a-vlan-buys-you). Correct.
- Q6-8: IP, port, combination, MAC (how-the-switch-decides...). Correct.
- Q6-11: B (hub-vs-switch-vs-router). Correct.
- CA6-W1 Hub, Switch, Router; CA6-SW1 per watch-the-table-fill; CA6-ST1 S3, S1-S2; CA6-TF1 F T F T; CA6-VL1 Manual, Automatic, Semiautomatic, Interface numbers; CA6-PR1 per cross-building-project; CA6-EX1 hub, source, spanning tree, 802.1Q. All correct (all printed on their slides).
- EX (14): repeater regenerates; 1 domain; R-P flood 1,2,4 learn R3 / P-S flood 2,3,4 learn P1 / S-R fwd 3 learn S4 / Q-S fwd 4 learn Q2; options "only the listed port" + "same frame format"; A flips to LAN 2 port and floods; root Y, block X-Z and W-Z (tie rule supplied in the item); 1 switch-to-LAN, 0 LAN-to-switch; 2 ports (via the n-1 count on which-ports-block-and-why); R2 to M2; F T T F; 3; MAC addresses; Semiautomatic; 802.1Q tagging / 802.1d transparent. All correct.

## Score
- Total 38/38 correct. Book items 17/17 (2 of them, P6-6 and P6-7, only by guess: tie rule NOT IN DECK). Class activities 7/7 (all printed, readability only). EX 14/14 (not independent).
- Fully answerable from the deck: 36/38. Gaps: P6-6, P6-7 (tie-break rule).

## Traces of misses or NOT IN DECK
- Tie rule: should be taught on keep-the-cables-remove-the-loop-logically and used on spanning-tree-on-a-bigger-system, which now says "The professor's material gives no rule for breaking such a tie".

## Tool issues found
1. Order items (P6-2) are not shuffled: the packet lists the steps in key order, so the item tests nothing.
2. printedSolutions grader note flags EX:hub-collision-domains, EX:blocked-port-count and EX:vlan-broadcast-count as "printed together" on unrelated slides (a-repeater..., the-receptionist..., how-the-switch-decides...): false positives from small-number matching.
3. EX items get "sec": 0 regardless of topic.
4. Spine splitter cuts on "Prof." and "1.", glues colon-ended intros to post-table sentences, and gives launchers "### 6.x" as last sentence.
