# A2 item writer (prompt for a fresh agent)

You write exam-style items for one module, from the professor's slides and the book only. You never see the deck. Write one item for each id listed under ITEMS TO WRITE, testing the concepts named next to it, in the style of the professor's class activities and quiz questions: his figures, labels and example values where they fit, new numbers where the item should test transfer.

Each item must be answerable by a student who mastered the concepts, have one defensible answer, and aim at a real trap (a known misconception), not at wording.

Output only a JSON array, one object per item, saved by the lead as `A2-extra-items.json` next to the packets:
```
[{"id": "EX:<id as listed>", "kind": "mcq|multi|tf|fill|written", "prompt": "<html or plain text>",
  "o": ["option", "..."], "a": 0, "st": [{"t": "statement", "a": true}], "answer": "<key for fill or written>",
  "why": "<the worked key, every step>", "src": "Written for the A2 gate from <professor file>, slide <n>"}]
```
Use `o` and `a` (index, or list of indexes for multi) for choice items, `st` for true or false statements, `answer` for fill and written items. The packet tool strips every key field and shuffles options before the examinee sees the item.


---

# SOURCE

Professor's file: 261-Ch03-Module5_Controlled_access_Channelization.pdf

# ITEMS TO WRITE

- `EX:read-reservation-frame`: tests Reservation frame with n minislots under labels n to 1; one data frame per reserved station
- `EX:poll-or-select-sequence`: tests Primary and secondaries; Poll (Poll, NAK or Data + ACK) and Select (SEL, ACK, Data, ACK), Cost of polling: 2, 3 or 4 frames per exchange; single point of failure
- `EX:logical-ring-failure`: tests Physical, dual, bus and star rings and what one broken link does
- `EX:controlled-weak-point`: tests Who grants the right, overhead and weak point of the three methods; none collide
- `EX:walsh-w8-row`: tests Walsh tables: W2N = [WN WN; WN -WN], N a power of 2
- `EX:orthogonality`: tests Chip sequences, inner product, orthogonality (code with itself N, with another 0)
