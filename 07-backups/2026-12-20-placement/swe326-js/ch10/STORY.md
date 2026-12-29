# STORY: ch10 (Fuzz testing)

Source: deck D10 only (fuzzing is not in the book). Final exam: multiple choice only. So: clear concepts, the distinctions an MCQ probes, a strong MCQ set, no problem sets.

## Guiding question
Graph coverage asks for inputs that reach nodes, edges and paths, and picking them by hand stops working on real programs. **Can a machine pick the inputs, and how much must it know about the program to pick them well?**

## Chain of ideas (deck order)
1. Why (s02, s03): coverage needs inputs; paths grow exponentially; complex input conditions; XPDF (65K lines). Shown on a small C reader, `parse`, whose crash sits behind three header checks.
2. What (s04, s05): fuzz testing feeds random inputs automatically to find bugs (1988, Unix tools). Three kinds by how much the fuzzer sees: black (nothing), grey (coverage feedback), white (symbolic execution, program analysis).
3. Black box (s06): random input, run, crash? save : discard; the deck's script (exit code 139 = segfault). Limit: random bytes almost never pass the header checks of `parse` (1 in 16.7 million for all three).
4. Grey box (s07, s08): the loop with a corpus, mutation, coverage check, keep or discard. Instrumentation (s09 to s11): block IDs and `cov[id]++` at compile time, the map collected at run time; the deck's question answered: one cell per block, so node coverage (edges into the same block share a cell; counts lose order, so no paths).
5. Coverage-guided climb on `parse` (procedure, beats): seed AAAAAA, keep each mutant that reaches a new block, crash on run 5. Limit: how mutants are made.
6. Input mutation (s12): purpose, four operators shown on the same 8-byte JPEG header (bit flip, insert/delete, arithmetic, duplicate); the workflow; seeds: a valid seed starts past the checks, and the arithmetic mutation 10 to 11 is the boundary that crashes `parse`.
7. White box and the three kinds compared (s05, s13): solves the checks directly; XPDF 3.02, CVE-2019-13288, the Fuzzing101 exercise.

## Tools (each earns its place)
- Loop figures (black, grey): the two loops are the core picture; the grey one is the black one plus a coverage check.
- Random-input counter on `parse`: shows in numbers why blind random stops at the first check (seeded, opens complete).
- Instrumentation model (the deck's 3-block graph, before and after): run an input, read the map; answers the deck's own question.
- Coverage-guided stepper on `parse` (beats press the runs): the corpus grows only when coverage grows.
- Mutation bench: four operators on the same seed, changed bytes marked.
- Quick checks: three, one per idea an MCQ probes (black box limit, keep or discard, which kind).

## Practice
MCQ and true/false only: definitions, the three kinds on scenarios, the loops, instrumentation and the map, mutation operators named from a before/after pair, seeds, white box. Every wrong option is a named confusion with a tag.
