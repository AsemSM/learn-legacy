"""Write design/fonts-ink.html with Literata inlined as base64 WOFF2, so "look":"ink" courses read the same offline.
Input: design/fonts/Literata-latin.woff2 (roman, variable wght) and design/fonts/Literata-latin-italic.woff2, both already
subset to Latin (the files Google Fonts serves for the "latin" unicode-range are exactly that). Literata is SIL OFL 1.1.
usage: python inline_fonts.py   (prints the total size; warns above 250 KB)"""
import os, base64
D = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
F = os.path.join(D, 'fonts')
LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
faces, total = [], 0
for fn, style in (('Literata-latin.woff2', 'normal'), ('Literata-latin-italic.woff2', 'italic')):
    p = os.path.join(F, fn)
    if not os.path.isfile(p): raise SystemExit('missing ' + p)
    b = open(p, 'rb').read(); total += len(b)
    faces.append("@font-face{font-family:'Literata';font-style:%s;font-weight:400 700;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}" % (style, base64.b64encode(b).decode(), LATIN))
html = ('<!-- fonts for "look":"ink" courses: Literata inline (SIL OFL 1.1), Latin subset; UI and code use system faces. Written by design/redesign-2026-12/tools/inline_fonts.py -->\n'
        '<style>' + ''.join(faces) + '</style>')
open(os.path.join(D, 'fonts-ink.html'), 'w', encoding='utf-8').write(html)
print('fonts-ink.html', round(len(html) / 1024), 'KB inline,', round(total / 1024), 'KB of WOFF2', '(over 250 KB: tell the lead)' if len(html) > 250 * 1024 else '')
