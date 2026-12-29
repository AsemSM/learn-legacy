# SWE 326 sources: map (read this, then open only the files you need)

Extracted 2026-12-18. Private: never publish these files.

- `slides/Dnn.md`: the professor's 12 decks as text, one `## sNN` per slide. `[picture xN]` marks an embedded image. Graphs drawn with PowerPoint shapes come out as loose labels (node numbers, edge labels), not as a picture. Logic operator symbols (and, or, xor, implies) were in a symbol font and are MISSING in D11: read operators from the book (`book/8_1.md`).
- `slides/D01-ripr-example.txt`: the RIPR code example from deck 1.
- `syllabus.md`: the syllabus (textbook: Ammann and Offutt, Introduction to Software Testing, 2nd ed., 2017).
- `book/<sec>.md`: the textbook body, one file per section (`7_4.md` = section 7.4). `book/INDEX.tsv` lists sizes. Exercises are removed from these files.
- `exercises/<sec>-ex.md`: the book's exercise sets ("EXERCISES Section 7.4..."). The instructor builds his exam questions from these.

## Deck to book

| Deck | Topic | Book | Exercises | Final exam |
|---|---|---|---|---|
| D01 | Test design: why test, V&V, Beizer levels, fault/error/failure, RIPR, test case parts, MDTD, coverage criteria, subsumption | ch 1, 2 (+ 5) | 1_2, 2_6, 5_4 | MCQ |
| D02 | Software testability | 3.1 | 3_4 (part) | MCQ |
| D03 | Input space partitioning: IDM, characteristics, blocks, ACoC, ECC, PWC, BCC, MBCC | ch 6 | 6_1, 6_2, 6_4 | MCQ |
| D04 | Graph coverage, structural: paths, NC, EC, EPC, simple and prime paths, PPC, touring, sidetrips, detours, infeasible, subsumption | 7.1, 7.2.1, 7.2.2 | 7_1, 7_2 | MCQ |
| D05 | Data flow: defs, uses, du-pairs, du-paths, def-clear, ADC, AUC, ADUPC | 7.2.3, 7.2.4 | 7_2 | MCQ |
| D06 | Graph coverage for source code: CFGs, Stats example, defs/uses tables | 7.3 | 7_3 | MCQ |
| D07 | Design elements: call graphs, coupling, caller/callee, last-def, first-use | 7.4 | 7_4 (Q3 solved in class) | written + MCQ |
| D08 | Specifications: sequencing constraints (FileADT), static/dynamic checking, FSMs, Watch | 7.5 | 7_5 | written + MCQ |
| D09 | Use cases: ATM withdraw, activity graphs, scenarios, specified path coverage | 7.6 | 7_6 | written + MCQ |
| D10 | Fuzz testing: black, grey, white box, coverage instrumentation, input mutation | not in book | none | MCQ only |
| D11 | Logic coverage: PC, CC, CoC, ACC, GACC, CACC, RACC, infeasibility, subsumption, determination by XOR | 8.1 (8.1.3 inactive clauses EXCLUDED) | 8_1 (skip inactive parts) | written + MCQ |
| D12 | Logic coverage for source code: placeholder deck, taught in class | 8.1.6, 8.3 (all) | 8_3 | written + MCQ |

Out of scope (Asim, 2026-12-18: scope is the slides only): book ch 4, 8.2, 8.4, 8.5, 9 to 14, and the syllabus topics with no deck (unit and integration testing, symbolic testing, syntax-based testing, static analysis).

## Added 2026-12-18 (from Asim's zips)
- `slides/img/Dnn/sNN.png`: every slide rendered at 1280x720 through PowerPoint on this PC (use these for figures, graphs and logic symbols).
- `book-ex-img/Chapter_NN/`: the book's exercise pages as images (graphs, tables and code exactly as printed), named by section, question and PDF page, plus referenced figures. Read these instead of the text when a graph or table matters. `README.txt` lists them.
- `midterm-ex/`: 27 book exercises for the midterm part (ch1, ch5, 6.1, 6.2 without 6.2 Ex 7, 7.1, 7.2.2, 7.2.3), as images with `exercises-index.md`. Likely the exercises the class worked before the midterm (to confirm with Asim).
