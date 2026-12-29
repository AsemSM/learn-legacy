# Practice dedup log

Scan: `_build/dedup_scan.py` (difflib ratio on prompt text with code and figures stripped, plus statements and options, all chapters together); candidates reviewed by hand. Items sharing one code stem but asking different sub-questions (SW15-FC3a/b/c, SW16-TM1a to d, SW13-PF9a/b, SW14-PQ5a/b, SW4-PF4a/b, SW8-P08b/c, Gumball and poll N items) were kept: they test different points.

| Removed | Kept | Reason |
|---|---|---|
| SW16-PF12a | SW16-TM1a (past, KEY) | Same point (name the template method in code), different code only |
| SW16-PQ6a | SW16-PF12b (practice) and SW16-TM1d (past, KEY) | Same point (identify the hook method), different code only |
| SW15-PQ2b | SW15-FC4c (past) | Same question: command decouples invoker from receiver |

No removed item was KEY, so KEY-RULE.md is unchanged.
