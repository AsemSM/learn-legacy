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

Professor's file: 261-Ch03-Module3_HDLC_PPP.pdf

# ITEMS TO WRITE

- `EX:hdlc-reply`: tests S-frame codes RR 00, RNR 10, REJ 01, SREJ 11, Control field layout: type bits 0/10/11, N(S), P/F, N(R), 3-bit numbers mod 8
- `EX:build-control-field`: tests Control field layout: type bits 0/10/11, N(S), P/F, N(R), 3-bit numbers mod 8, S-frame codes RR 00, RNR 10, REJ 01, SREJ 11
- `EX:nrm-vs-abm`: tests HDLC transfer modes NRM and ABM; primary, secondary, combined stations
- `EX:ppp-frame-size`: tests Counting a PPP frame's bytes, stuffing included
- `EX:protocol-field`: tests LCP, AP, NCP and the protocol field values
- `EX:ppp-not-provided`: tests PPP services provided and not provided
- `EX:pap-vs-chap`: tests PAP two-step versus CHAP three-way authentication
- `EX:multilink`: tests Multilink PPP: fragments over several channels with sequence numbers
