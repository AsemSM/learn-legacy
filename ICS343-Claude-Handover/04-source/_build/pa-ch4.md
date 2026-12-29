# Prose audit: net343

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch4 (41 slides)

- used before introduced: 2  |  never introduced (used 2+ slides): 7  |  introduced without saying what kind of thing: 6  |  term dumps: 3  |  long slides with nothing concrete: 1  |  filler phrases: 1

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 9 slides early: `SFD` on "What one frame carries" -> introduced on "Reading a frame from raw bytes". First use: The start frame delimiter (SFD) breaks the rhythm with 10101011.
- 9 slides early: `ARP` on "What one frame carries" -> introduced on "Reading a frame from raw bytes". First use: The type says which protocol the data belongs to, such as IP or ARP.

**Never introduced** (slides it appears on, term, first use)
- 6: `Manchester` first on "Giving every bit its own tick": Ethernet's answer is Manchester encoding: **the signal changes in the middle of every bit.** A 0 goes from high to low.
- 2: `NRZ` first on "The price of Manchester comes due": On fiber, 100Base-FX uses NRZ-I: each 1 switches between two levels.
- 2: `NIC` first on "Where Ethernet sits in the layers": **CSMA/CD and the Ethernet frame live in the MAC sublayer.** All of this is done by the network interface card (NIC), the hardware that joins a stati...
- 2: `Hub` first on "Quick check: Collision domains": Labels: Switch; Hub; A; B; C; D; E.* - **A.** 1 - **B.** 3 (correct) - **C.** 5 - **D.** 6 **Answer:** B. 3 **Why:** Each port of the switch is its o...
- 2: `Gigabit` first on "A branch 25 km away": The fourth step, standard 802.3ae, drops the shared cable altogether: 10 Gigabit Ethernet works only in full duplex.
- 2: `Category` first on "The price of Manchester comes due": **The same 8 bits now take 10 levels instead of 16.** Older telephone cable (Category 3) got 100Base-T4: four pairs share the work, up to 100 m, with...
- 2: `Bytes` first on "Reading a frame from raw bytes": The next six Bytes 7 to 12 are the source: 02 00 00 00 00 0A, written 02:00:00:00:00:0A.

**Term dumps** (4+ new terms in one sentence)
- "One cable past every desk": Boggs, David, Metcalfe, Robert. This was Ethernet, designed in the 1970s by Robert Metcalfe and David Boggs.
- "The price of Manchester comes due": MLT, Manchester, Mbaud, NRZ. **Remember:** 100 Mbps in Manchester needs 200 Mbaud. 4B/5B needs only 125 Mbps, then MLT-3 (copper) or NRZ-I (fiber).
- "Which cable reaches that far?": CX, LX, NRZ, SX. CX, SX and LX send 10 bits for every 8 (8B/10B) with a plain two-level code, NRZ.

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `llc` on "Where Ethernet sits in the layers": Logical link control (LLC) is similar to the data-link control you know: the jobs that are the same for every LAN.
- `a frame has at least 64 bytes` on "When the data is too short or too long": That would make a frame of 48 bytes, and Ethernet does not allow it: **a frame has at least 64 bytes**.
- `inside each byte the last bit goes first` on "The order the bits leave the card": But **inside each byte the last bit goes first**.
- `ff` on "One station, a group, or everyone": **Remember:** Look at the second hex digit: even is unicast, odd is multicast, FF:FF:FF:FF:FF:FF is broadcast.
- `sfd` on "Reading a frame from raw bytes": Preamble and SFD are not shown, because the card has already used them.
- `3d:20:1b:2e:08:ee` on "Quick check: Addresses": **Question:** A frame arrives whose destination address is **3D:20:1B:2E:08:EE**.

**Long slides with no number, code, example or new term** (possible filler)
- "Stars joined into larger LANs" (156 words)

**Filler phrases**
- "journey" on "Why IP addresses are not enough": Because the packet says where the journey ends, and never where it goes next.
