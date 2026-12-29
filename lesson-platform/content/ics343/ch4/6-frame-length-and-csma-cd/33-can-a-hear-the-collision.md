---
id: "ch4:can-a-hear-the-collision"
type: "teach"
title: "Can A hear the collision?"
label: "Collision timing"
remember: "A hears the collision only if B's frame reaches A (after 2d/S) while A is still sending. At 10 Mbps a 64-byte frame lasts 51.2 µs, which covers B up to 5120 m."
figure: {"name": "can-a-hear-the-collision", "desc": "Space-time figure on the slide Can A hear the collision?: A at left, B at distance d on the cable, time down; A's frame (amber) and B's frame (blue) as bands, 2d/S bracket at the left. Fixed values: 64 bytes at 10 Mbps (A sends for 51.2 us), S = 2x10^8 m/s; B starts at d/S, just before A's first bit arrives. Opens complete at d = 5120 m = dmax, where B's frame reaches A at exactly 51.2 us, as A's last bit leaves. One handle: the student drags B along the cable (1000 to 7000 m, arrow keys on the handle): closer (3000 m: 30 us), A is still sending when B's frame arrives and hears the collision; farther (6000 m: 60 us), A stopped at 51.2 us and never learns its frame was lost. Optional Play runs the timeline. Caption: Fmin/R >= 2dmax/S. Use the calc op csma for other numbers."}
order: 33
section: "Frame length and CSMA/CD"
---

The space-time figure below draws that worst case to scale, in the professor's colours. A is at the left end of the cable and B at distance d; time runs downward. A's frame is the amber band and B's frame the blue band; each band slopes because a signal needs time to travel along the cable. The bracket on the left marks the round trip 2d/S.

The figure opens on the limit case: A sends 64 bytes at 10 Mbps, which last 51.2 µs, and B is at d = 5120 m, so B's frame reaches A after 2 × 5120 ÷ (2 × 10⁸) s = 51.2 µs, at the very moment A's last bit leaves. Drag B along the cable, anywhere from 1000 to 7000 m (the arrow keys move it too):

- **B closer**, at 3000 m: B's frame reaches A after 2 × 3000 ÷ (2 × 10⁸) s = 30 µs, while A is still sending, so **A hears the collision**, stops and backs off.
- **B farther**, at 6000 m: B's frame reaches A after 60 µs, but A stopped sending at 51.2 µs, 8.8 µs earlier. <mark>A never finds out</mark> that its frame was lost.
