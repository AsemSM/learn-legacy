# Generates the static v2 mockups. Each output HTML is self-contained (CSS inlined). Tokens copied from design/lesson.css.
# Run: python gen.py   (writes *.html next to this file)
import math, pathlib
OUT = pathlib.Path(__file__).parent

FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,300..800;1,7..72,400..500&family=Source+Sans+3:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">'

CSS = (OUT / 'v2.css').read_text(encoding='utf-8')

def ico(name, s=18):
    P = {
     'side':'<rect x="2.25" y="3" width="13.5" height="12" rx="2.5"/><path d="M7 3v12"/>',
     'menu':'<path d="M3 4.5h12M3 9h12M3 13.5h8"/>',
     'chat':'<path d="M2.5 4.2c0-1 .8-1.7 1.7-1.7h9.6c1 0 1.7.8 1.7 1.7v6c0 1-.8 1.7-1.7 1.7H8.2L5 14.6v-2.7h-.8c-1 0-1.7-.8-1.7-1.7z"/>',
     'left':'<path d="M11 3.8 5.8 9l5.2 5.2"/>',
     'right':'<path d="M7 3.8 12.2 9 7 14.2"/>',
     'down':'<path d="M4.5 7 9 11.5 13.5 7"/>',
     'mark':'<path d="M4.5 2.5h9v13L9 12l-4.5 3.5z"/>',
     'search':'<circle cx="8" cy="8" r="5"/><path d="M12 12l3.5 3.5"/>',
     'book':'<path d="M2.5 3.5h5a1.5 1.5 0 0 1 1.5 1.5v9.5a1.5 1.5 0 0 0-1.5-1.5h-5zM15.5 3.5h-5A1.5 1.5 0 0 0 9 5v9.5a1.5 1.5 0 0 1 1.5-1.5h5z"/>',
     'check':'<path d="M4 9.5l3.2 3.2L14 6"/>',
     'flag':'<path d="M4 15.5V3M4 3.5h9l-2 3.2 2 3.3H4"/>',
     'redo':'<path d="M14.5 5.5v3.5H11"/><path d="M14.2 9A5.5 5.5 0 1 1 12.6 5"/>',
    }
    return f'<svg width="{s}" height="{s}" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{P[name]}</svg>'

def ring(done, n, cur=False):
    C = 2*math.pi*8
    d = (C*done/n) if n else 0
    col = 'var(--accent)' if cur else 'var(--muted)'
    arc = f'<circle cx="10" cy="10" r="8" fill="none" stroke="{col}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="{d:.1f} {C:.1f}" transform="rotate(-90 10 10)"/>' if done else ''
    return f'<svg class="ring" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="var(--track)" stroke-width="2.2"/>{arc}</svg>'

def seg(n, done, cur):
    return '<span class="seg" aria-hidden="true">' + ''.join('<i class="%s"></i>' % ('c' if k == cur else 'd' if k < done else '') for k in range(n)) + '</span>'

def page(title, body, cls=''):
    return f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{title}</title>\n{FONTS}\n<style>{CSS}</style></head>\n<body class="{cls}">\n{body}\n</body></html>\n'

def top(kind, chapter='', mode='learn', prog=None):
    tut = f'<button class="pill" aria-label="AI tutor">{ico("chat",17)}<span class="only-wide">Tutor</span></button>'
    if kind == 'course':
        return f'<header class="top"><span class="crumbs solo">ICS 343</span><span class="spacer"></span>{tut}</header>'
    left = f'<button class="pill only-wide" aria-label="Hide outline">{ico("side")}</button><button class="pill only-phone" aria-label="Contents">{ico("menu")}</button>'
    here = chapter if mode == 'learn' else 'Practice'
    crumbs = f'<nav class="crumbs only-wide" aria-label="You are in"><a href="course.html">ICS 343</a><span class="sl">/</span><span class="here">{here}</span></nav>'
    mid = f'<div class="prog only-wide">{seg(*prog)}<span class="n">9 / 56</span></div>' if prog else '<span class="spacer only-wide"></span>'
    sw = f'<div class="mode"><a href="chapter-switch.html" {"aria-current=page" if mode=="learn" else ""}>Learn</a><a href="practice-home.html" {"aria-current=page" if mode!="learn" else ""}>Practice</a></div>'
    return f'<header class="top">{left}{crumbs}{mid}<span class="spacer only-phone"></span>{sw}<span class="spacer only-phone"></span>{tut}</header>'

def meter(seq):
    return '<span class="meter" aria-hidden="true">' + ''.join(f'<i class="{s}"></i>' for s in seq) + '</span>'

# ---------------- course page ----------------
def course():
    rows = [
      ('3', 'The Data-Link Layer', '41 of 234 slides', '2 checks to review', 41/234, False),
      ('4', 'Local Area Networks', '9 of 56 slides', '', 9/56, True),
      ('6', 'Connecting Devices and VLANs', 'Not started', '', 0, False),
    ]
    li = ''
    for num, t, st, rv, pct, cur in rows:
        rvh = f'<span class="rv">{rv}</span>' if rv else ''
        li += (f'<li><a class="chrow{" cur" if cur else ""}" href="chapter-switch.html"><span class="num">{num}</span>'
               f'<span class="txt"><span class="tt">{t}</span><span class="st">{st}{rvh}</span></span>'
               f'<span class="chev">{ico("right")}</span><span class="bar"><i style="width:{pct*100:.0f}%"></i></span></a></li>')
    body = top('course') + f'''
<div class="layout norail"><main class="main"><div class="col">
  <h1 class="h1">Fundamentals of Computer Networks</h1>
  <section class="cont" aria-label="Continue">
    <span class="x"><span class="w">Chapter 4, slide 9</span><span class="t">Change the data size, watch the padding</span></span>
    <a class="btn primary" href="chapter-switch.html">Continue</a>
  </section>
  <section class="chs" aria-labelledby="chh"><h2 class="h2" id="chh">Chapters</h2><ul class="chlist">{li}</ul></section>
  <div class="course-foot">
    <a class="link" href="practice-home.html">Practice across chapters</a>
    <a class="link quiet" href="#">Move your progress to another device</a>
  </div>
</div></main></div>'''
    return page('Mock v2: Course page', body)

LEARN_SECS = [('Start',1,1,False),('LANs and IEEE 802',0,5,False),('The Ethernet frame',2,5,True),('Addresses and ARP',0,11,False),
              ('Encoding and 10 Mbps cabling',0,7,False),('Efficiency, Fast and Gigabit',0,10,False),('Frame length and CSMA/CD',0,7,False)]

def rail_learn(sheet=False):
    h = f'<a class="r-up" href="course.html">{ico("left",16)}All chapters</a>'
    if sheet:
        h = f'<div class="sheet-h">{h}<button class="pill">Close</button></div>'
    h += f'<div class="r-ch"><b>Local Area Networks</b><span>Chapter 4, 9 of 56 slides</span></div>'
    h += f'<div class="search">{ico("search",16)}Search this course</div>'
    for n, d, t, cur in LEARN_SECS:
        h += f'<a class="r-sec{" cur" if cur else ""}" href="#">{ring(d,t,cur)}<span>{n}</span><span class="c">{d}/{t}</span></a>'
        if cur:
            for it, c in [('What Standard Ethernet promises',0),('The seven fields',0),('Change the data size, watch the padding',1),('Check: frame length',0),('Practice from the book',0)]:
                h += f'<a class="r-item{" cur" if c else ""}" href="#">{it}</a>'
    return h

def chswitch():
    body = top('ch', 'Local Area Networks', 'learn', (14, 2, 2)) + f'''
<div class="prog-row">{seg(14,2,2)}<span class="n">9 / 56</span></div>
<div class="layout"><nav class="rail" aria-label="Chapter outline">{rail_learn()}</nav>
<main class="main"><article class="col slide">
  <span class="kind">Try it</span>
  <h1>Change the data size, watch the padding</h1>
  <p>The data field has a floor and a ceiling: <mark>at least 46 bytes, at most 1500</mark>. When the layer above hands Ethernet less than 46 bytes, Ethernet doesn't refuse it. It adds <b>padding</b> bytes until the field reaches 46.</p>
  <p>Add the fixed 18 bytes around it (6 + 6 + 2 + 4) and you get the two numbers to memorise. The smallest frame is <b>64 bytes</b> and the largest is <b>1518 bytes</b>. Why a floor exists at all is one of the best questions in this chapter. Hold onto it, because the CSMA/CD section answers it.</p>
  <div class="panel"><p class="lead">Change the data size and watch the <b>Data and padding</b> field. Under 46 bytes, Ethernet fills the gap with padding.</p>
   <div class="row"><span class="l">Try</span><button class="tb on">20</button><button class="tb">46</button><button class="tb">1000</button><button class="tb">1500</button><button class="tb">1600</button></div></div>
</article></main></div>
<div class="toast" role="status"><span>Chapter 4, where you left off</span><a class="btn" href="course.html">Back to Chapter 3</a></div>
<div class="nav"><div class="in"><button class="btn">Back</button><span class="mid">Next: <b>Check: frame length</b></span><button class="btn primary">Next</button></div></div>'''
    return page('Mock v2: arriving in Chapter 4 from the course page', body, 'with-rail')

def chsheet():
    return page('Mock v2: phone contents sheet', f'<div class="sheet">{rail_learn(True)}</div>')

# ---------------- practice ----------------
SECS = [('Basics and framing',7,5,2,['ok','no','half','ok','','','ok']),
        ('Error detection and correction',21,11,4,['ok','ok','no','ok','','','ok','no','ok','ok','half','ok','','','no','','','','','','']),
        ('HDLC and PPP',1,0,0,['']),
        ('Random access',16,6,2,['','ok','no','','ok','','','ok','half','','ok','','','','','']),
        ('Controlled access and channelization',1,0,0,[''])]

def rail_practice(cur_sec=None):
    h = f'<a class="r-up" href="course.html">{ico("left",16)}All chapters</a><div class="r-ch"><b>Practice</b><span>Chapter 3, 22 of 46 done</span></div>'
    h += f'<div class="search">{ico("search",16)}Find a question or its number</div>'
    for n, t, d, r, m in SECS:
        c = n == cur_sec
        dot = '<i class="rdot" aria-hidden="true"></i>' if r else ''
        h += f'<a class="r-sec{" cur" if c else ""}" href="practice-section.html">{ring(d,t,c)}<span>{n}</span>{dot}<span class="c">{d}/{t}</span></a>'
    h += f'<div class="r-foot"><a class="r-up" href="chapter-switch.html">{ico("book",16)}Back to the lesson</a></div>'
    return h

def practice_home(scope_open=False):
    cards = ''.join(f'<a class="scard" href="practice-section.html"><span class="t">{n}</span>{meter(m)}<span class="b"><span><b>{d}</b> of {t}</span>{f"<span class=rv>{r} to review</span>" if r else ""}</span></a>' for n, t, d, r, m in SECS)
    allm = sum((s[4] for s in SECS), [])
    pop = ''
    if scope_open:
        def opt(lbl, c, on):
            return f'<label><span class="box{" on" if on else ""}">{ico("check",14) if on else ""}</span>{lbl}<span class="c">{c}</span></label>'
        pop = ('<div class="pop" role="dialog" aria-label="Chapters to practise">' + opt('Chapter 3, Data link', '22 of 46', True)
               + opt('Chapter 4, LANs', '0 of 12', False) + opt('Chapter 6, Devices and VLANs', '0 of 17', False) + '<hr>'
               + opt('All chapters', '22 of 75', False) + '</div>')
    body = top('ch', '', 'practice') + f'''
<div class="layout"><nav class="rail" aria-label="Practice outline">{rail_practice()}</nav>
<main class="main"><div class="col">
  <div class="ph"><h1 class="h1">Practice</h1>
    <div class="scope-w"><button class="scope" aria-expanded="{str(scope_open).lower()}">Chapter 3{ico("down",16)}</button>{pop}</div></div>
  <p class="sub"><b>22</b> of 46 done, <span class="rv">8 to review</span></p>
  {meter(allm)}
  <section class="pc" aria-label="Continue">
    <span class="x"><span class="w">Continue</span><span class="t">Can two hosts in two different networks have the same link-layer address?</span><span class="m"><span class="qid">Q3-24</span> in Basics and framing</span></span>
    <a class="btn primary" href="question.html">Open</a>
  </section>
  <div class="after-pc"><a class="link" href="question.html">Or a mixed set of 10 from Chapter 3</a></div>
  <section class="secs" aria-labelledby="sh"><h2 class="h2" id="sh">Sections</h2><div class="sgrid">{cards}</div></section>
  <section class="lists" aria-labelledby="lh"><h2 class="h2" id="lh">Lists</h2><ul class="lgroup">
    <li><a href="#">{ico("redo",16)}To review<span class="c">8</span></a></li>
    <li><a href="#"><span class="qkey">KEY</span>Key questions<span class="c">19</span></a></li>
    <li><a href="#">{ico("mark",16)}Marked<span class="c">3</span></a></li></ul></section>
  <details class="note"><summary>Questions left out of this chapter</summary><p>Module 4 skips P3-11 and P3-12 (Poisson and binomial derivations), P3-14 (first-success probabilities over several slots) and P3-15 (probability of an empty slot, which needs the Poisson model): your slides only give the throughput formulas, not the probability model behind them.</p></details>
</div></main></div>'''
    return page('Mock v2: Practice home' + (' with the chapter picker open' if scope_open else ''), body)

SEC = [('Q3-5','How does a single-bit error differ from a burst error?','ok',0),
 ('Q3-6','Complete the definition.','ok',0),
 ('Q3-7','A dataword is 20 bits and its codeword is 25 bits. Find k, r and n, and the redundant bits added to each dataword.','no',0),
 ('Q3-8','We add two redundant bits to each 8-bit dataword. Find the number of valid and invalid codewords.','ok',0),
 ('Q3-9','What is the minimum Hamming distance of a code?','',0),
 ('Q3-10','If we want to be able to detect 2-bit errors, what should the minimum Hamming distance be?','',0),
 ('Q3-11','The Hamming code has dmin = 3, with n = 2r &minus; 1 and k = n &minus; r. Find the number of bits in the dataword and in the codeword if r = 3.','ok',1),
 ('Q3-12','In CRC, the dataword is 5 bits and the codeword is 8 bits. How many 0s are added to the dataword to make the dividend?','no',0),
 ('Q3-13','In CRC, which generator (divisor) guarantees the detection of a single-bit error?','ok',0),
 ('Q3-14','In CRC, which generators guarantee the detection of an odd number of errors? Pick all that apply.','ok',0),
 ('Q3-15','The CRC generator is 1100101. What is the probability of detecting a burst error of length&hellip;','half',0),
 ('Q3-16','16-bit data items are sent with the traditional checksum. Two data items are swapped during transmission. Can the checksum detect this?','ok',1),
 ('Q3-17','Can a traditional checksum be all 0s? True or false.','',0),
 ('P3-3','What is the maximum effect (bits corrupted) of a 2-ms burst of noise on data sent at&hellip;','',1),
 ('P3-4','Apply XOR to each pair, then pick the interpretation.','no',0),
 ('P3-5','Which single fact proves that the code {00000, 01011, 10111, 11111} is not linear?','',0),
 ('P3-6','Find each Hamming distance.','',1),
 ('P3-7','Table 3.3 is the C(7, 4) CRC code with divisor 1011. Rotate codeword 0101100 one place left.','',0),
 ('P3-8','CRC-8 from Table 3.4 is 100000111.','',1),
 ('P3-9','Assuming even parity, find the parity bit for each data unit.','',1),
 ('P3-10','Dataword 101001111, divisor 10111. Generate the CRC codeword at the sender by binary division.','',1)]
WORD = {'ok':'Right','no':'Wrong','half':'Partly','':''}

def practice_section():
    rows = ''.join(f'<li><a class="qrow {s}" href="question.html"><span class="qid">{i}</span><span class="p">{p}</span><span class="s {s}">{"<span class=qkey>KEY</span>" if k else ""}{("<i></i>"+WORD[s]) if s else ""}</span></a></li>' for i, p, s, k in SEC)
    body = top('ch', '', 'practice') + f'''
<div class="layout"><nav class="rail" aria-label="Practice outline">{rail_practice('Error detection and correction')}</nav>
<main class="main"><div class="col">
  <a class="back" href="practice-home.html">{ico("left",16)}Practice</a>
  <h1 class="h1">Error detection and correction</h1>
  <p class="sub"><b>11</b> of 21 done, <span class="rv">4 to review</span></p>
  {meter([s for _, _, s, _ in SEC])}
  <div class="acts"><a class="btn primary" href="question.html">Continue with Q3-9</a><a class="link" href="chapter-switch.html">{ico("book",16)}Lesson slides</a></div>
  <nav class="seg-f" aria-label="Show"><a href="#" aria-current="true">All <span class="n">21</span></a><a href="#">To review <span class="n">4</span></a><a href="#">Key <span class="n">8</span></a></nav>
  <ol class="qlist">{rows}</ol>
  <div class="pn"><a class="link" href="#">{ico("left",16)}Basics and framing</a><a class="link" href="#">HDLC and PPP{ico("right",16)}</a></div>
</div></main></div>'''
    return page('Mock v2: Practice section', body)

def question():
    strip = ''.join(f'<span class="sq {s}{" cur" if i == "Q3-10" else ""}">{k+1}</span>' for k, (i, p, s, _) in enumerate(SEC))
    body = top('ch', '', 'practice') + f'''
<div class="layout"><nav class="rail" aria-label="Practice outline">{rail_practice('Error detection and correction')}</nav>
<main class="main"><div class="col">
  <div class="qtop"><a class="back" href="practice-section.html">{ico("left",16)}Error detection and correction</a><span class="pos"><b>6</b> of 21</span></div>
  <div class="strip" role="group" aria-label="Questions in this section">{strip}</div>
  <article class="qcard" aria-label="Question Q3-10">
    <div class="qhead"><span class="qid">Q3-10</span><span class="sp"></span><button class="ic" aria-label="Mark for review" title="Mark for review">{ico("mark")}</button></div>
    <p class="qtext">If we want to be able to detect 2-bit errors, what should the minimum Hamming distance be?</p>
    <div class="ans"><label for="a1">d<sub>min</sub> =</label><input class="inp" id="a1" inputmode="numeric" placeholder="A number"><button class="btn primary">Check</button></div>
    <div class="qfoot"><a class="link" href="#">{ico("chat",16)}Ask the tutor</a><a class="link" href="#">{ico("book",16)}The book's wording</a></div>
  </article>
</div></main></div>
<div class="nav"><div class="in"><button class="btn">Previous</button><span class="mid"><b>Q3-10</b>, 6 of 21</span><button class="btn">Next</button></div></div>'''
    return page('Mock v2: Question page', body, 'with-rail')

files = {'course.html': course(), 'chapter-switch.html': chswitch(), 'phone-sheet.html': chsheet(),
         'practice-home.html': practice_home(), 'practice-home-chapters.html': practice_home(True),
         'practice-section.html': practice_section(), 'question.html': question()}
for n, h in files.items():
    (OUT / n).write_text(h, encoding='utf-8')
print('wrote', len(files))
