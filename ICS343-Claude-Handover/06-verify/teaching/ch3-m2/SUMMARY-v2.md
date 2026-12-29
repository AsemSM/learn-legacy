# ch3 module 2, teaching gates v2 summary

Packets regenerated 2026-12-13 (export_md ics343; make_packet ics343 ch3 m2 all). One reader ran A1, A3, A2 in that order; A2 answers were fixed before the keys were opened.

A1: 71 findings (high 0, medium 14, low 57) against the baseline's 81 (high 1, medium 31, low 49).
By kind, v2 vs baseline: implied 39 vs 35, undefined 10 vs 25, wording 12 vs 4, teaching 4 vs 8, flow 4 vs 5, lost 2 vs 4.
The baseline high (polynomial dividend missing x^3 shift) is fixed. Implied rose because v2 logged more small pointers (35 of 39 are low).

A3: 6 of 8 chain sentences recovered from the spine, 2 partly. 6 seams, 2 of them spine artefacts. No teaching slide fully redundant.

A2: 22 of 22 items, 54 of 54 parts correct; 18 of 18 clean. Caveat: packet tooling defects below.

Top issues: see A1-report-v2.md and the QA handback (C(7,4) table missing, CRC performance reasons, hex addition untaught, export label joins, why powers of two, checksum edge case order, "bits" vs "terms", rounding inconsistency, 2D parity detection argument, terms before definitions).

Tooling: make_packet.py leaks answers ("ans" not in KEY_FIELDS), does not shuffle options, strips the "st" statements of true/false items such as Q3-17.
