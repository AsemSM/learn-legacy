---
id: ch3:d-min-2t-1
type: teach
order: 74
label: Correction needs more distance
title: "d_min = 2t + 1"
figure:
  name: correction-territories
  values: { dmin: 3, chips: [2, 3, 4, 5, 7, 21] }
remember: "To correct up to t errors, a code needs d_min = 2t + 1. To only detect up to s errors, it needs d_min = s + 1."
---
Return to the picture used for detection: each valid codeword with a circle around it. To **correct**, the receiver maps a damaged word back to the **nearest** valid codeword. Give every codeword a territory of radius t: all words within t flips of it. If no two territories touch, any word with up to t errors sits inside exactly one territory, and the receiver knows which codeword was sent.

Two territories of radius t stay apart only if their codewords are at least 2t + 1 flips apart. With only 2t, a word t flips from x would also be t flips from y, exactly halfway, and the receiver could not choose. So to correct up to t errors a code needs <mark>**d_min = 2t + 1**</mark>. That is expensive: correcting 10 bits needs d_min = 2 × 10 + 1 = 21, usually far too much redundancy.

## Worked example

Read the rule both ways. A code with d_min = 3 corrects t = (3 − 1) / 2 = 1 error, or, used only for detection, detects s = 3 − 1 = 2 errors. A code with d_min = 5 corrects t = 2.
