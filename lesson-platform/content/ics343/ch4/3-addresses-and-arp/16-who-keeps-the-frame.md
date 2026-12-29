---
id: "ch4:who-keeps-the-frame"
type: "teach"
title: "Who keeps the frame?"
label: "Address types at work"
remember: "Every NIC reads every destination address. A unicast frame is kept by its one owner, a multicast frame by the members of the group, and a broadcast frame by every station."
figure: {"name": "who-keeps-the-frame", "desc": "Model on the slide Who keeps the frame?, built on the professor's Byte 1 ... Byte 6 figure with the LSB of Byte 1 marked (unicast: 0, multicast: 1). The student picks a destination or flips the last bit of Byte 1 and sees the type change and which of stations B, C, D, E keep the frame. 4A:30:10:21:10:1A is unicast (only B, its owner, keeps it); 47:20:1B:2E:08:EE is multicast (C and D, the group members, keep it); FF:FF:FF:FF:FF:FF is broadcast (all keep it); flipping 4A to 4B gives a multicast group nobody joined."}
order: 16
section: "Addresses and ARP"
---

On a shared cable, every NIC receives every frame and reads its destination address, the first field. The address type decides what each NIC does next. A NIC <mark>keeps</mark> a frame whose destination is its own unicast address, a multicast group address that its station has joined, or the broadcast address. It **drops** every other frame, so the station never sees it.

The model below has four stations: B owns the unicast address 4A:30:10:21:10:1A, C and D have joined the multicast group 47:20:1B:2E:08:EE, and E belongs to neither. It opens on B's unicast address, 4A:30:10:21:10:1A, kept by B alone. Choose another destination, or flip the last bit of byte 1, and watch the type and the keepers change.

## Worked example

| Destination | Type, from the second digit | Kept by |
|---|---|---|
| `4A:30:10:21:10:1A` | A, even: unicast | B only, its owner |
| `47:20:1B:2E:08:EE` | 7, odd: multicast | C and D, the group members |
| `FF:FF:FF:FF:FF:FF` | all 1s: broadcast | B, C, D and E, every station |

Flipping the last bit of byte 1 turns 4A (0100 1010) into 4B (0100 1011): the same address with LSB 1, now a multicast group address that nobody in the model has joined, so no station keeps the frame.
