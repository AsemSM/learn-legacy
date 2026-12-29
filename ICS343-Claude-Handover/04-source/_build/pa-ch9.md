# Prose audit: swe326

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch9 (22 slides)

- used before introduced: 0  |  never introduced (used 2+ slides): 8  |  introduced without saying what kind of thing: 0  |  term dumps: 2  |  long slides with nothing concrete: 4  |  filler phrases: 0

**Never introduced** (slides it appears on, term, first use)
- 14: `ATM` first on "A use case diagram is a graph, but a thin one": Here the actor is the ATM user.
- 5: `Card` first on "Find a graph, then cover it": Each step of the description becomes an action state, a rounded box such as Insert ATM Card.
- 3: `Withdraw` first on "The text behind a use case": On the right is the elaboration of Withdraw Funds.
- 3: `Funds` first on "A use case diagram is a graph, but a thin one": This ATM has three: Withdraw Funds, Get Balance and Transfer Funds.
- 2: `Prompt` first on "What a use case graph looks like, and what that rules out": The ATM graph has one: a wrong PIN goes back to Prompt for PIN, at most three times.
- 2: `Leave` first on "Node coverage: one test per way the run can end": The fourth, t4, must also pass branch 11, so it enters one wrong PIN before the right one: t4 = [1, 2, 4, 5, 6, 7, 9, 10, 11, 4, 5, 6, 7, 9, 10, 12, ...
- 2: `Insert` first on "Find a graph, then cover it": Each step of the description becomes an action state, a rounded box such as Insert ATM Card.
- 2: `Confiscate` first on "Edge coverage: the main path plus one test per alternative": The loop edge rides along The wrong-PIN edge (11, 4) needs no test of its own: t4, three wrong PINs, takes it twice on its way to Confiscate Card. 4.

**Term dumps** (4+ new terms in one sentence)
- "A use case diagram is a graph, but a thin one": ATM, Balance, Funds, Get, Transfer. This ATM has three: Withdraw Funds, Get Balance and Transfer Funds.
- "Quick check: Covering the graph": ATM, Card, Confiscate, Prompt. **Question:** In the ATM graph, branch 11 has the guards `[< 3 tries]` back to Prompt for PIN and `[>= 3 tries]` to Con...

**Long slides with no number, code, example or new term** (possible filler)
- "A use case diagram is a graph, but a thin one" (157 words)
- "Specified path coverage, with the scenarios as S" (163 words)
- "Where each graph of the course sits" (154 words)
- "Quick check: Scenarios" (183 words)
