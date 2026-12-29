# Prose audit: net343

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch3c (40 slides)

- used before introduced: 1  |  never introduced (used 2+ slides): 6  |  introduced without saying what kind of thing: 8  |  term dumps: 1  |  long slides with nothing concrete: 3  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 1 slides early: `CSMA` on "Listening helps, but news travels" -> introduced on "Until the first bit has arrived". First use: This is carrier sense multiple access (CSMA), listen before you talk.

**Never introduced** (slides it appears on, term, first use)
- 10: `ALOHA` first on "Just send, and see what happens": Its first protocol, ALOHA, has the simplest rule possible: **a station that has a frame sends it at once.** The figure shows four stations sharing on...
- 5: `CD` first on "Stop as soon as you hear trouble": This is CSMA/CD, with collision detection.
- 4: `Pure` first on "How long is a frame in danger?": This stretch is the vulnerable time: **in pure ALOHA it is two frame times.** vulnerable time = 2 × T_fr = 2 ms **Remember:** Pure ALOHA: a frame is ...
- 3: `Frames` first on "How many frames get through, on paper": Frame time Frames of 200 bits on a channel of 200 kbps.
- 2: `Collisions` first on "Start on the beat": The vulnerable time is cut in half: vulnerable time = T_fr Collisions have not gone away.
- 2: `Bit` first on "Sending with CDMA, on paper": A bit becomes a number Bit 1 is sent as +1, bit 0 as −1, and a silent station counts as 0.

**Term dumps** (4+ new terms in one sentence)
- "Quick check: CSMA/CD timing": 12 μs -, 17 μs (correct), 24 μs -, 7 μs -, D. 17 μs, send before it stops? -. How long does **A** send before it stops? - **A.** 7 μs - **B.** 12 μs - **C.** 24 μs - **D.** 17 μs (correct) **Answer...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `each failure doubles the choices` on "Do not come back at the same time": **Each failure doubles the choices**, so two stations rarely pick the same one twice.
- `only at the beginning of a slot` on "Start on the beat": So cut time into slots, each one T_fr long, and let a station start **only at the beginning of a slot**.
- `frame time` on "How many frames get through, on paper": These are frames per **frame time**. 4.
- `so the vulnerable time of csma is t_p` on "Until the first bit has arrived": **So the vulnerable time of CSMA is T_p**, however long the frame is.
- `csma` on "Until the first bit has arrived": **So the vulnerable time of CSMA is T_p**, however long the frame is.
- `nak` on "One station asks all the others": A has nothing and answers NAK, a "no".
- `0 1 0 1` on "Quick check: Taking turns": The reservation frame of this round is **0 1 0 1**, for stations 1 to 4.
- `[−1 −1 −3 +1]` on "Quick check: CDMA": **Question:** The channel carries **[−1 −1 −3 +1]**.

**Long slides with no number, code, example or new term** (possible filler)
- "The rules of a meeting" (148 words)
- "Listening helps, but news travels" (140 words)
- "In the air you cannot hear a collision" (138 words)
