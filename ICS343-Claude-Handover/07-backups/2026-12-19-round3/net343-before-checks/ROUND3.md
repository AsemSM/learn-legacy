# Round 3: editorial discipline (2026-12-19)
Asim: what we have is good, but it explains too much before making the student think. **No new features and no new engines.** You are an excellent teacher editing the material: cut, challenge at the right moment, make every graded answer trustworthy. `AGENT-START.md` still says which files are yours. Backup: `../07-backups/2026-12-19-round3/`.

## 1. Checks between the stages (the main job)
The fault, in his words: after seven slides on CRC the check gives the remainder and asks which codeword is sent. A student who misunderstood the whole division still gets it right.
- For every procedure, put a **small check right after the stage it tests**, before the next stage is explained. Each asks the student to *do or predict the next step* with numbers that are on no slide. Example for CRC: how many zeros are appended to this dataword with this divisor; what do the bits under the line become after the first XOR; find the remainder alone; which polynomial are these bits; does this received word pass, and why.
- The last check of a procedure is the whole thing done alone, with nothing given away.
- **Prefer answers that are produced, not recognised.** A slide check takes every Practice kind: `kind:'np-grid'` (a table with one to four blanks, the best fit for a step), `kind:'type'` (a typed value) or plain options `q`,`o`,`a`,`miss`,`why`. Read `renderKindCheck` in `engine/engine.js` and `systems/net-practice/README.md`. Use options when the skill is choosing or judging; then wrong options are the answers real slips give, each with its reason.
- Test each check with this question: **could a student who misunderstood the stage still answer it?** If yes, change it. Also drop what a check can be answered from by elimination, by length, or from the sentence just read.
- Size: one idea, under a minute, at most four blanks. Checks stand on their own slide; teaching slides stay clean.
- One or two predictions per chapter may come *before* the explanation ("what do you expect?"), where a wrong guess makes the explanation land.
- Existing checks: keep the ones that already make the student reason, replace the weak ones.

## 2. Comparison lessons
For each pair you own: one slide where **the same case** is put to both concepts, so the student sees the question that separates them (not two lists side by side), then one check that mixes 4 to 6 short cases to sort or decide (`np-grid` with `sel`, or `fill` with `sel`). A pair slide that exists is edited into this form, not doubled.
| Pair | The question that separates them | Where |
|---|---|---|
| Transmission, propagation | which variable changes which delay | ch7, again in ch3c |
| Distance vector, link state | who knows what, and who tells whom | ch8 |
| RIP, OSPF, BGP | metric, scope, what is exchanged | ch8 |
| Detection, correction | what a minimum distance guarantees | ch3b |
| CSMA/CD, CSMA/CA | what happens before, during and after sending | ch3c, again in ch4 |
| Collision domain, broadcast domain | which device divides which | ch6, first half in ch4 |
| Nyquist, Shannon | which limit binds this answer | ch2 |
| Manchester, Differential Manchester | which change carries the bit | ch2, after ch4's Manchester |
| Hash, MAC, signature | who can make it, who can check it | ch13 |
| FDM and FDMA, TDM and TDMA | one device combining signals, or stations sharing a channel | ch2, looking back at ch3c |
Also give your later chapters **one look-back check** each that mixes an idea of an earlier chapter with the present one.

## 3. Cut
- Read the chapter once as an editor. Cut sentences that repeat the figure, the previous slide or the Remember line; merge slides that make one point; remove a slide that teaches nothing the student must know, do or tell apart.
- **The number of teaching slides must not grow; aim for 10 percent fewer.** Checks do not count. Facts that a practice item needs must stay somewhere.
- **Do not touch what works:** the VLSM explanation and its leftover 48, the distance-vector failure on the homework graph, the decimal start of CRC, the wrong-option reasons, the paper problem sets.

## 4. No exam claims we cannot support
We know: which parts are excluded, that Ch1, 9 and 10 are not on the final, and the format of a past midterm. We do not know what the final asks. No sentence may say "the exam asks", "most marks", "often asked". Say "a problem like this", "on paper". The lead fixes chapter.json, booklets' shared text and the mocks.

## 5. Trust
Recompute the key of every check you write or keep, with the engine or by a second way. Enter the right answer in other usual forms and each must be accepted; enter two likely wrong ones and each must be refused with a fitting reason.

## Done means
`--only` build of your chapters, `tests/test_figures.py`, `prose_audit.py` without real hits, key tests, no em dash, every new or changed slide seen at 1600x900 and 390 px, each check answered once right and once wrong in the page. Chapter CSS classes start with the chapter id; also run one full build (`--out _build/full-<ch>.html`).
Work economically: reuse what you know, no contact sheets of unchanged slides, no cold reader (the lead runs an outside check after you).
**Report in under 15 lines:** teaching slides before and after, checks before and after, the procedures that now have staged checks, the pairs done, what you cut, any key or explanation you found wrong.
