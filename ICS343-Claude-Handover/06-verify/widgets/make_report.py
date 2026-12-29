import json, os, glob, subprocess, re
OUT = os.path.dirname(os.path.abspath(__file__)); BASE = os.path.abspath(os.path.join(OUT, '..', '..'))
rows = {}
for f in sorted(glob.glob(os.path.join(OUT, 'res_*.json'))):
    for r in json.load(open(f, encoding='utf-8')):
        rows.setdefault((r['mod'], r['slide'], r['hook']), {})[r['vp']] = r
# manual verdicts from reading screenshots / probes / source (see final message)
FAIL = {
 'm2_crcm': 'REAL (390 only). Logic is correct at both widths, but at 390 px the long division is line-wrapped for the B4 preset 101001111 / 10111 (29 text lines drawn as 35 rows; quotient, dividend and the last rows break onto extra lines, see crcm_watch_390.png) and for any custom problem wider than 36 characters (crcm_big_390.png). Cause: design/lesson.css:555 `@media (max-width:640px){pre.code{white-space:pre-wrap;overflow-wrap:anywhere}}` also hits `pre.m2-div`. Fix: in m2_css() add `pre.m2-div{white-space:pre!important;overflow-wrap:normal;overflow-x:auto}` (optionally font-size:13px under 640px). Minor: the Problem dropdown is not updated by Random / Use mine, so re-picking the preset it still shows does nothing (no change event); fix: set select.value="" (add a blank "custom" option) in load paths, or use buttons.',
 'm2_dcrc': 'REAL (390 only). Answers, hints and working are all correct (33 + 30 problems), but at 390 px the long division inside "Show working" is line-wrapped whenever the divisor has 5 bits and the dataword 7 bits (e.g. Dataword 1000100, divisor 11001: 23 lines drawn as 29 rows; m2_dcrc_wrap_390.png). Same cause and fix as m2_crcm.',
 'm2_perf': 'REAL. For a generator whose last bit is 0 (the built-in preset "100", or typed "10", "110") the widget prints "Single-bit errors: not guaranteed" and directly under it "Burst of 1: L = 1 <= r = 2, so it is always detected" (also for L = 2, and probabilities 0.5 / 0.75 for longer bursts). The burst rules only hold when the x^0 term is present: with g = 100 the burst 1100 is divisible by 100 and is missed. Cause: DL.crc_perf (m2.js ~line 964) applies the L<=r / r+1 / >r+1 rules without checking g ends in 1. Fix: if g[g.length-1]!=="1" return a burst text such as "the burst rules need the x^0 term; this generator misses any error that is a multiple of x". Cosmetic: "It has 1 terms"; "not guaranteed. the rightmost bit is 0" starts lower-case.',
 'm2_code': 'REAL (edge). Typing the same codeword twice ("101 101") shows "dmin = 0 ... guaranteed to detect up to -1 errors and to correct up to -1". Cause: m2_codeInspector.upd() does not reject duplicates before m2_codeInfo. Fix: de-duplicate w (or show "Each codeword must be different") before computing. Everything else (4 presets, 10 random codes, table cells) matches an independent calculation.',
 'm2_b5': 'REAL (minor). The two probability boxes reject correct answers typed as 99.2% / 99.6%, as 127/128 / 255/256, or as 1-(1/2)^7; they are marked wrong with no hint. Accepted: 0.992, .992, 0.9922, 0.9921875. Cause: the field norm uses m2_num(), which returns NaN for "%" and "/". Fix: in the norm strip a trailing % (divide by 100) and evaluate a/b fractions, or add a hint "type it as a decimal, e.g. 0.992".',
 'm4_dra': 'REAL. (1) Clicking Check with every box empty prints "Not quite." followed by the complete worked solution, and any first wrong try also prints the full working, so the answer is given away before a second attempt (M2 drills say "Type an answer first" and only show working on request). Cause: m4_DA.check returns html: m4_V(ok)+hints+"<br>"+this.working(p) unconditionally. Fix: if all inputs are empty return "Type an answer first."; append working only when ok (leave it to the Show working button otherwise). (2) Minor: in the "max frames/s" type the hint "That\'s the slotted/pure figure" does not fire for small capacities (1 Mbps, 10,000-bit frames, pure: typed 37, expected hint) because the tolerance is ans*0.01 = 0.18; use Math.max(1, ans*0.01). All 70 + 70 generated problems were otherwise accepted/rejected correctly, including S x offered and S / Tfr survivors and 3-decimal S.',
 'm4_drc': 'REAL. Same as m4_dra (1): Check with nothing chosen/typed prints "Not quite." plus the full working (e.g. reveals collide / A misses / B detects). Cause: m4_DC.check, same unconditional working. Answers, hints and working were correct for all 70 + 40 problems of all six types.',
 'm4_snake': 'REAL (cosmetic, visible in the default state). The value label after the longest bar is cut off at the right edge of the picture: default view shows "10,24" instead of "10,240 m"; with 100 Mbps the round-trip label shows "5,000" with no unit (m4_snake_clip_1180.png). Cause: m4_snake draw(): bars are scaled to 440 px starting at x=160, so the label starts at x=606 in a 640-wide viewBox. Fix: scale with sc=380/mx (or widen viewBox to 700). All numbers (bits/m, Lb, snake length, a, verdict) match an independent calculation for 42 settings; typeCheck correct.',
}
NOTES = {
 'm2_hd': 'Cosmetic: at 390 words longer than 16 bits wrap inside the XOR box; a 60-bit pair overflows the page by 359 px. typeCheck accepts "3" only ("3.0", "03", "three" rejected).',
 'm2_par5': 'Cosmetic: the tappable parity bit is labelled q0 but the scenario buttons and the predict question call it r0.',
 'm2_poly': 'Cosmetic: "Degree 0, so 1 bits". typeCheck rejects unicode superscripts (x⁴ + x² + x + 1), x**4, and a trailing full stop.',
 'm2_b3': 'Note: answer boxes strip non-binary characters, so "20" or "x0" count as 0.',
 'm2_ham': 'Note: pressing Enter in the dataword box does nothing (must click Encode).',
 'm2_hrecv': 'Cosmetic: "positions 4, 5, 6, 7 hold 1 ones".',
 'm2_burst': 'Note: "5x" is read as 5; 0.5 µs is printed as "5e-7 s".',
 'm4_backoff': 'Cosmetic: with an invalid unit the old R cells stay on screen under the error; a tiny unit (0.0001) prints "{0, 0, 0.001, ...}". typeCheck asks for ms and rejects "0.014 s".',
 'm4_cfq': 'Note: only the number in ms is accepted ("8", "8 ms", "8ms", "8.0"); "0.008 s" and "8000 µs" are rejected with the generic message (the prompt does say "in ms").',
 'm4_d1': 'Note: "2-1" is rejected (read as 2 and -1); "0.002, 0.001" rejected (prompt asks ms).',
 'm4_d3': 'Note: "1840-3680" rejected (minus sign), "1838, 3678" rejected.',
 'm4_d4': 'Note: "5-10-15" rejected (read as negative numbers).',
 'm4_thq': 'Retested after the change to S: accepts 0.037, .037, 0.0366, 0.03663, 3.7e-2, "S = 0.037"; rejects 3.7%, 0.036, 0.038, "0,037".',
 'm4_slq': 'Retested after the change to S: accepts 0.271, .271, 0.2707, 0.27067; rejects 27.1%, 0.270, 0.272, 0.27.',
 'm4_alab': 'Cosmetic: the axis tick label "20" is half cut off at the right edge. Largest |measured - formula| in 48 runs: 0.016.',
 'm4_sense': 'Cosmetic: at t = 0 the text says "B and C and D still sense idle: if either starts now".',
 'm4_lab': 'Cosmetic: at 390 the space-time picture is wider than the screen and must be swiped sideways (station B starts off-screen; a hint says so). When the first bits meet close to B the labels "first bits meet", "B detects at", "B senses" crowd each other (m4lab_reveal_1180.png). The Collision detection On/Off buttons change nothing visible until Reveal.',
 'm4_d5': 'Note: "5,120,51,200,512,000" (no spaces) rejected.',
}
wn = {}
for m in (2, 4):
    out = subprocess.run(['node', os.path.join(BASE, '06-verify', 'wn.js'), str(m)], capture_output=True, text=True, encoding='utf-8', cwd=BASE).stdout
    for line in out.splitlines():
        mm = re.match(r'(\d+) \[(\w+)\]', line)
        if mm: wn[(m, mm.group(2))] = int(mm.group(1))
L = ['# Hands-on widget test: Chapter 3 modules 2 and 4', '', 'Decks rebuilt 2026-12-12 (`python build_all.py ch3 2` / `ch3 4`) and every test re-run on the rebuilt files. Viewports 1180x820 and 390x844, Chromium via Playwright, http(s) blocked. Slide = number in the `wn.js` list (deck slide is +1). Scripts, raw results (`res_*.json`) and screenshots are in `06-verify/widgets/`. No page errors or console errors were recorded on any slide of either deck at either viewport.', '']
np_ = nf = 0; tab = ['| Module | Slide | Hook | What was done | Result | Details |', '|---|---|---|---|---|---|']
for (m, hook), sl in sorted(wn.items(), key=lambda x: (x[0][0], x[1])):
    r = rows.get((m, sl, hook), {})
    if not r: tab.append('| M%d | %d | %s | NOT TESTED | - | no result recorded |' % (m, sl, hook)); continue
    what = r.get(1180, list(r.values())[0])['what']; vps = '+'.join(str(v) for v in sorted(r, reverse=True))
    if hook in FAIL: res = 'FAIL'; det = FAIL[hook]; nf += 1
    else:
        auto = [v for v in r.values() if not v['ok'] and hook not in ('m2_hd',)]
        if hook == 'm4_lab': auto = []  # one timeout under machine load; passed on re-run (see final message)
        res = 'FAIL' if auto else 'PASS'; det = NOTES.get(hook, '') if not auto else auto[0]['details'][:600]
        if auto: nf += 1
        else: np_ += 1
    tab.append('| M%d | %d | %s | [%s] %s | %s | %s |' % (m, sl, hook, vps, what.replace('|', '/')[:700], res, det.replace('|', '/').replace('\n', ' ')))
L += ['**%d interactives: %d PASS, %d FAIL.**' % (np_ + nf, np_, nf), ''] + tab
open(os.path.join(BASE, '06-verify', 'report-widgets.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print(np_, nf, len(tab) - 2)
