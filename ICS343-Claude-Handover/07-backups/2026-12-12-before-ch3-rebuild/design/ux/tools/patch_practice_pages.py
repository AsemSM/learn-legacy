# Practice pages (2026-12-11): lets qbank.js draw the rail and the phone contents sheet while Practice is open.
# Two exact-string replacements per template, identical in all three. Idempotent: skips a file that is already patched.
# usage: python patch_practice_pages.py ch3/ch3.tpl.html ch4/ch4.tpl.html ch6/ch6.tpl.html
import sys, io
HOOK = "typeof QBK!=='undefined'&&QBK&&QBK."
EDITS = [
 ("function drawSide(){var t=$('railTip');if(t)t.hidden=true;side.innerHTML=",
  "function drawSide(){var t=$('railTip');if(t)t.hidden=true;if(" + HOOK + "side&&QBK.side(side,railOn))return;side.innerHTML="),
 ("function drawSheet(){sheetBody.innerHTML=",
  "function drawSheet(){if(" + HOOK + "sheet&&QBK.sheet(sheetBody))return;sheetBody.innerHTML="),
]
for f in sys.argv[1:]:
    s = io.open(f, encoding='utf-8', newline='').read()
    if 'QBK.side(side,railOn)' in s: print('already', f); continue
    for a, b in EDITS:
        assert s.count(a) == 1, (f, a, s.count(a))
        s = s.replace(a, b)
    io.open(f, 'w', encoding='utf-8', newline='').write(s); print('patched', f)
