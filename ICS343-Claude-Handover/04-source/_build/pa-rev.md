# Prose audit: net343

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## rev (34 slides)

- used before introduced: 1  |  never introduced (used 2+ slides): 8  |  introduced without saying what kind of thing: 1  |  term dumps: 0  |  long slides with nothing concrete: 6  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 30 slides early: `FTP` on "One click, from a browser to a server and back" -> introduced on "Two connections for one file". First use: Every topic of the first part of the course has its place somewhere on this trip: layers, DNS, UDP, TCP, HTTP, and at the end e-mail, FTP and SSH.

**Never introduced** (slides it appears on, term, first use)
- 4: `Packet` first on "Quick check: Loss": Selective Repeat: 5 **Why:** Packet 4 arrived and was acknowledged.
- 4: `DNS` first on "One click, from a browser to a server and back": Every topic of the first part of the course has its place somewhere on this trip: layers, DNS, UDP, TCP, HTTP, and at the end e-mail, FTP and SSH.
- 3: `Web` first on "Asking for the page": Now the browser speaks HTTP, the language of the Web: the client sends a request, the server returns a response.
- 3: `Selective` first on "TCP takes something from both": The next segment, 801 to 900, arrives and is kept, as in Selective Repeat.
- 3: `Repeat` first on "The same loss, but nothing is thrown away": Selective Repeat avoids it with more memory at the receiver.
- 2: `SSH` first on "One click, from a browser to a server and back": Every topic of the first part of the course has its place somewhere on this trip: layers, DNS, UDP, TCP, HTTP, and at the end e-mail, FTP and SSH.
- 2: `SMTP` first on "A letter for someone who is offline": Both steps use SMTP, and in both the sender pushes.
- 2: `MSS` first on "When the network itself is full": It starts with one full segment, 1 MSS, and doubles every round trip: 1, 2, 4, 8.

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `telnet` on "Two connections for one file": So does TELNET, the old way to log in to a distant machine.

**Long slides with no number, code, example or new term** (possible filler)
- "Reserve the road, or share it" (142 words)
- "Five layers, each with its own envelope" (147 words)
- "Quick check: Layers" (111 words)
- "A phone book too big for one machine" (151 words)
- "Who does the asking?" (147 words)
- "A letter for someone who is offline" (137 words)

## Symbols (courses/<course>/symbols.json)

A symbol must arrive on the running example, and each formal definition must be worked on it right away.

**Back after a long gap with no plain words** (1, first 12)
- rev "Packet 1 is lost: go back and repeat": `N` (back after 65 slides with no plain words): **It goes back to packet 1 and sends 1, 2 and 3 again.** That is why the method is called Go-Back-N.