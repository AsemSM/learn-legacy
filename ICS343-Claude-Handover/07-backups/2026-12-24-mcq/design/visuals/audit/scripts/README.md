# Audit scripts

Run from a scratch folder holding `build.html`: a copy of `_build/ics343/index.html` with `window.__S=S;window.__go=function(k){go(k)};` inserted after the `var CH_FAILED...` line (the engine is one IIFE). Order: crawl.py (metrics + raw shots), match.py (professor page per figure, then the manual fixes in mkaudit/verdicts), mkaudit.py, writeaudit.py (writes ../../AUDIT.md), shots_audit.py (clean screenshots). Paths inside are the original scratch paths; edit them before rerunning.
