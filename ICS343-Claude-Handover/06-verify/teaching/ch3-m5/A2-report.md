# A2 report: ch3 m5, mastery test

Answers were written from the module text only, then graded against A2-keys.json.

## Packet problem (blocks a real mastery read)
- The packet holds **3 items, 0 EX items**. A2-keys.json `exItems.missing` lists all 6 planned EX items (read-reservation-frame, poll-or-select-sequence, logical-ring-failure, controlled-weak-point, walsh-w8-row, orthogonality); the item writer was never run (A2-item-writer-packet.md exists, A2-extra-items.json does not).
- The assessment map lists `QB:Q3-19` (collision-cause), but no Q3-19 item is in the packet.
- All 3 items have their full worked solution printed on a module slide. The grader note flags Q3-25 and CA3-E2 only; **CA3-TH1 is also solved in full on `one-channel-three-ways-to-split-it`** and is not flagged (make_packet gap).
- Net: this run measures readability of printed solutions, not transfer.

## Answers and grades
| Item | My answer | Key | Grade | Cited slides |
|---|---|---|---|---|
| Q3-25 | Random access: each station decides alone, two can decide "send now" at once and collide. Controlled access: a permission (minislot, poll, token) held by one station at a time. Channelization: a band, slot or code fixed in advance, no competing for another's share. | 3 points | 3/3 correct | why-collisions-belong-to-random-access-only, channelization-split-the-channel-ahead-of |
| CA3-E2 | chips +1, +1, -1, +3; channel.c2 = -4, bit 0; channel.c3 = 0, silent | same | 8/8 parts | your-turn-decode-a-cdma-channel, encode-by-adding-decode-with-an-inner |
| CA3-TH1 | 2.625 MHz; 5 ms; 40,000 bits; 1 Mbps; CDMA; inner product with the code, divide by 8 | same | 6/6 parts | one-channel-three-ways-to-split-it, fdma-every-station-gets-its-own-band, tdma-every-station-gets-its-own-time-slot, encode-by-adding-decode-with-an-inner |

Score: 3/3 items (17/17 parts). Printed-solution items: 3 of 3. Transfer items: 0 available. NOT IN DECK: none.

## Informal probe of the 6 missing EX concepts (not graded, no keys exist)
| EX id | Answerable from the deck? | Note |
|---|---|---|
| read-reservation-frame | yes | `reservation-book-your-slot-before-you-send`; send order of minislots within the frame unstated |
| poll-or-select-sequence | yes | `polling-the-primary-runs-the-meeting`, `counting-the-cost-of-polling` (2/3/4 rule) |
| logical-ring-failure | yes | `four-ways-to-wire-a-logical-ring`; why a bus ring has nothing to break is asserted only |
| controlled-weak-point | **at risk** | `reservation-polling-and-token-passing-side` gives reservation's weak point as an overhead, and token's as "ring link failure" although only a physical ring stops; an item on weak points would have two defensible readings |
| walsh-w8-row | yes, by derivation | `data-as-numbers-and-walsh-tables-for-the` step 4 describes W_8 but never prints it (e.g. row 6 = [+1 -1 +1 -1 -1 +1 -1 +1] must be built) |
| orthogonality | **at risk** | `chip-sequences-and-the-rules-that-make-cdma`: "With N stations each sequence has N chips" conflicts with W_8 for 7 stations; an item asking chip length for 5 or 7 stations has two answers by the deck |

## Misses traced to slides
No graded misses. Slides that would cause misses on the planned EX items: `reservation-polling-and-token-passing-side` (weak point column), `chip-sequences-and-the-rules-that-make-cdma` (N stations = N chips).

## Solutions printed on the asking slide
- `why-collisions-belong-to-random-access-only`: E1 parts a and b answered in a table right under the question.
- `your-turn-decode-a-cdma-channel`: E2 encode and decode tables right under the question.
- `one-channel-three-ways-to-split-it`: take-home (a) to (d) answered right under the question, plus the slips paragraph.
