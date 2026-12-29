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

Professor's file: Chapter6_Devices_VLANs.pdf

# ITEMS TO WRITE

- `EX:repeater-vs-amplifier`: tests Repeater regenerates bits, no filtering, extends a LAN
- `EX:hub-collision-domains`: tests Hierarchy of hubs extends past 100 m but stays one collision domain, Hub vs switch vs router: what each reads, changes, searches; overhead; collision and broadcast domains
- `EX:switch-trace-new-frames`: tests Learn from the source, send by the destination; flood unknown out of all other ports
- `EX:same-data-link-layer`: tests Switch filters by destination MAC via its switching table; never changes MACs; same data-link layer, Switch vs hub: filtering, no collisions (full duplex), mixed rates and media with one frame format
- `EX:loop-table-state`: tests Redundant switches create loops: endless copies, tables flip the sender
- `EX:stp-new-ids`: tests Root = smallest ID; block the link on no shortest path (hop count)
- `EX:stp-lan-graph-cost`: tests Switches and LANs as a graph: cost 1 switch to LAN, 0 LAN to switch; ties; blocking ports
- `EX:blocked-port-count`: tests Switches and LANs as a graph: cost 1 switch to LAN, 0 LAN to switch; ties; blocking ports
- `EX:router-frame-addresses`: tests Router: layers 1-3, MAC and IP per interface, accepts only its own MAC, rewrites MACs (local jurisdiction)
- `EX:router-ignores-frame`: tests Router: layers 1-3, MAC and IP per interface, accepts only its own MAC, rewrites MACs (local jurisdiction)
- `EX:vlan-broadcast-count`: tests A VLAN is a broadcast domain
- `EX:membership-port-vs-mac`: tests Membership by interface numbers, MAC addresses or a combination (book also IP)
- `EX:config-type`: tests Configuration: manual, semiautomatic, automatic
- `EX:8021q-vs-8021d`: tests Switches share membership: table maintenance, frame tagging (IEEE 802.1Q, 1996), TDM, Transparent switch, IEEE 802.1d: forwarding, learning, loop-free
