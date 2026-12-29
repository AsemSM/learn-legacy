# Builds the v3 mockups. Every output HTML is self-contained: mock-v2/v2.css + mock-v3/v3.css are inlined.
# Run: python gen3.py
import math, pathlib
HERE = pathlib.Path(__file__).parent
CSS = (HERE.parent / 'mock-v2' / 'v2.css').read_text(encoding='utf-8') + '\n' + (HERE / 'v3.css').read_text(encoding='utf-8')
FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,300..800;1,7..72,400..500&family=Source+Sans+3:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">'

def ico(name, s=18):
    P = {'side':'<rect x="2.25" y="3" width="13.5" height="12" rx="2.5"/><path d="M7 3v12"/>',
     'menu':'<path d="M3 4.5h12M3 9h12M3 13.5h8"/>',
     'chat':'<path d="M2.5 4.2c0-1 .8-1.7 1.7-1.7h9.6c1 0 1.7.8 1.7 1.7v6c0 1-.8 1.7-1.7 1.7H8.2L5 14.6v-2.7h-.8c-1 0-1.7-.8-1.7-1.7z"/>',
     'left':'<path d="M11 3.8 5.8 9l5.2 5.2"/>','right':'<path d="M7 3.8 12.2 9 7 14.2"/>','down':'<path d="M4.5 7 9 11.5 13.5 7"/>',
     'mark':'<path d="M4.5 2.5h9v13L9 12l-4.5 3.5z"/>','search':'<circle cx="8" cy="8" r="5"/><path d="M12 12l3.5 3.5"/>',
     'book':'<path d="M2.5 3.5h5a1.5 1.5 0 0 1 1.5 1.5v9.5a1.5 1.5 0 0 0-1.5-1.5h-5zM15.5 3.5h-5A1.5 1.5 0 0 0 9 5v9.5a1.5 1.5 0 0 1 1.5-1.5h5z"/>',
     'redo':'<path d="M14.5 5.5v3.5H11"/><path d="M14.2 9A5.5 5.5 0 1 1 12.6 5"/>',
     'swap':'<path d="M3 6h11l-3-3M15 12H4l3 3"/>'}
    return f'<svg width="{s}" height="{s}" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{P[name]}</svg>'

def ring(done, n, cur=False, size=20, sw=2.2):
    r = size/2 - sw; C = 2*math.pi*r; c = size/2
    col = 'var(--accent)' if cur else 'var(--muted)'
    arc = f'<circle cx="{c}" cy="{c}" r="{r}" fill="none" stroke="{col}" stroke-width="{sw}" stroke-linecap="round" stroke-dasharray="{C*done/n:.1f} {C:.1f}" transform="rotate(-90 {c} {c})"/>' if done else ''
    return f'<svg class="ring" width="{size}" height="{size}" viewBox="0 0 {size} {size}" aria-hidden="true"><circle cx="{c}" cy="{c}" r="{r}" fill="none" stroke="var(--track)" stroke-width="{sw}"/>{arc}</svg>'

def seg(n, done, cur):
    return '<span class="seg" aria-hidden="true">' + ''.join('<i class="%s"></i>' % ('c' if k == cur else 'd' if k < done else '') for k in range(n)) + '</span>'

def meter(seq):
    return '<span class="meter" aria-hidden="true">' + ''.join(f'<i class="{s}"></i>' for s in seq) + '</span>'

def page(title, body, cls=''):
    return f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{title}</title>\n{FONTS}\n<style>{CSS}</style></head>\n<body class="{cls}">\n{body}\n</body></html>\n'

TUT = f'<button class="pill" aria-label="AI tutor">{ico("chat",17)}<span class="only-wide">Tutor</span></button>'
def top_course():
    return f'<header class="top"><span class="crumbs solo">ICS 343</span><span class="spacer"></span>{TUT}</header>'
def top_practice():
    return (f'<header class="top"><button class="pill only-wide" aria-label="Hide outline">{ico("side")}</button><button class="pill only-phone" aria-label="Contents">{ico("menu")}</button>'
            f'<nav class="crumbs only-wide"><a href="course-a.html">ICS 343</a><span class="sl">/</span><span class="here">Practice</span></nav><span class="spacer"></span>'
            f'<div class="mode"><a href="#">Learn</a><a href="#" aria-current="page">Practice</a></div><span class="spacer only-phone"></span>{TUT}</header>')

# ---------------- data (real names and slide counts from the build; progress is sample) ----------------
CH = [
 dict(num='3', t='The Data-Link Layer', short='Data link', seen=41, n=234, rv=2, pd=22, pn=46, prv=8,
      secs=[('Start',1,1),('Basics and framing',32,32),('Error detection and correction',62,8),('HDLC and PPP',40,0),('Random access',55,0),('Controlled access and channelization',36,0),('Mixed review',8,0)]),
 dict(num='4', t='Local Area Networks', short='LANs', seen=9, n=56, rv=0, pd=0, pn=12, prv=0, cur=True, here='The Ethernet frame',
      secs=[('Start',1,1),('LANs and IEEE 802',5,5),('The Ethernet frame',5,3),('Addresses and ARP',11,0),('Encoding and 10 Mbps cabling',7,0),('Efficiency, Fast and Gigabit',10,0),('Frame length and CSMA/CD',7,0),('Bridges and switches',5,0),('Mixed review',5,0)]),
 dict(num='6', t='Connecting Devices and VLANs', short='Devices and VLANs', seen=0, n=54, rv=0, pd=0, pn=17, prv=0,
      secs=[('Start',1,0),('Hubs and repeaters',8,0),('Switches',9,0),('Loops and spanning tree',12,0),('Routers',6,0),('VLANs',12,0),('Mixed review',6,0)]),
]
def chstat(c):
    if not c['seen']: return 'Not started'
    return f'<b>{c["seen"]}</b> of {c["n"]} slides'

HERO = f'''<section class="card hero" aria-label="Continue"><div class="hero-in">
  <span class="w">Chapter 4, Local Area Networks</span>
  <span class="t">Change the data size, watch the padding</span>
  {seg(14,2,2)}
  <div class="foot"><span class="cs">Slide 9 of 56, in The Ethernet frame</span><a class="btn primary" href="#">Continue</a></div></div></section>'''

# ---------------- Course A: grouped cards ----------------
def course_a():
    cards = ''
    for c in CH:
        cur = c.get('cur')
        rv = f'<span class="rv">{c["rv"]} checks to review</span>' if c['rv'] else ''
        cards += (f'<a class="card a-ch{" cur" if cur else ""}" href="#"><span class="a-num">{c["num"]}</span>'
                  f'<span class="txt"><span class="ct">{c["t"]}</span><span class="cs">{chstat(c)}{"&ensp;" + rv if rv else ""}</span></span>'
                  f'<span class="chev">{ico("right")}</span><span class="bar3"><i style="width:{100*c["seen"]/c["n"]:.0f}%"></i></span>'
                  f'<span class="a-foot"><span>Practice</span><span><b>{c["pd"]}</b> of {c["pn"]} questions</span></span></a>')
    body = top_course() + f'''<div class="layout norail"><main class="main"><div class="col">
  <h1 class="h1">Fundamentals of Computer Networks</h1>
  <div style="margin-top:28px">{HERO}</div>
  <section class="gap-top"><div class="sech"><h2 class="h2">Chapters</h2></div><div class="a-stack">{cards}</div></section>
  <div class="two gap-top" style="margin-top:28px">
    <a class="card mini" href="practice-b.html"><span class="ct">Practice across chapters</span><span class="cs">75 book questions, 8 to review</span></a>
    <a class="card mini" href="#"><span class="ct">Move your progress</span><span class="cs">Copy it here, paste it on another device</span></a>
  </div>
</div></main></div>'''
    return page('Mock v3 A: Course page, grouped cards', body)

# ---------------- Course B: bento, progress first ----------------
def course_b():
    tiles = ''
    for c in CH:
        cur = c.get('cur')
        rv = f'&ensp;<span class="rv">{c["rv"]} to review</span>' if c['rv'] else ''
        tiles += (f'<a class="card tile{" cur" if cur else ""}" href="#"><span class="top3"><span class="n">{c["num"]}</span>{ring(c["seen"],c["n"],cur,40,3.5)}</span>'
                  f'<span class="ct">{c["t"]}</span><span class="cs">{chstat(c)}{rv}</span></a>')
    body = top_course() + f'''<div class="layout norail"><main class="main"><div class="col wide-col">
  <h1 class="h1">Fundamentals of Computer Networks</h1>
  <div class="bento" style="margin-top:28px">
    {HERO}
    <a class="card side" href="practice-b.html"><span class="ct">Practice</span><span class="cs">Book questions from every chapter</span><span class="big rv">8 to review</span><span class="cs"><b>22</b> of 75 done</span></a>
    {tiles}
  </div>
  <div class="course-foot"><a class="link quiet" href="#">{ico("swap",16)}Move your progress to another device</a></div>
</div></main></div>'''
    return page('Mock v3 B: Course page, bento', body)

# ---------------- Course C: course map ----------------
def course_c():
    rows = ''
    for c in CH:
        cur = c.get('cur')
        blocks = ''
        for name, n, d in c['secs']:
            here = cur and name == c.get('here')
            blocks += (f'<span class="mb{" here" if here else ""}" style="flex:{max(n,3)}" title="{name}: {d} of {n} slides">'
                       f'<i style="width:{100*d/n:.0f}%"></i></span>')
        rv = f'<span class="rv">{c["rv"]} checks to review</span>' if c['rv'] else ''
        where = f'<span class="mw">You are in <b>{c["here"]}</b></span>' if cur else ''
        rows += (f'<a class="card map{" cur" if cur else ""}" href="#"><span class="mh"><span class="mn">{c["num"]}</span><span class="ct">{c["t"]}</span>'
                 f'<span class="cs">{chstat(c)}{"&ensp;" + rv if rv else ""}</span></span>'
                 f'<span class="mbar" aria-hidden="true">{blocks}</span>{where}</a>')
    body = top_course() + f'''<div class="layout norail"><main class="main"><div class="col">
  <h1 class="h1">Fundamentals of Computer Networks</h1>
  <div style="margin-top:28px">{HERO}</div>
  <section class="gap-top"><div class="sech"><h2 class="h2">Course map</h2><span class="cs">One block per section, sized by its slides</span></div><div class="a-stack">{rows}</div></section>
  <div class="two" style="margin-top:28px">
    <a class="card mini" href="practice-b.html"><span class="ct">Practice across chapters</span><span class="cs">75 book questions, 8 to review</span></a>
    <a class="card mini" href="#"><span class="ct">Move your progress</span><span class="cs">Copy it here, paste it on another device</span></a>
  </div>
</div></main></div>'''
    return page('Mock v3 C: Course page, course map', body)

# ---------------- Practice ----------------
SECS3 = [('Basics and framing',7,5,2,['ok','no','half','ok','','','ok'],['Q3-2','Q3-3']),
         ('Error detection and correction',21,11,4,['ok','ok','no','ok','','','ok','no','ok','ok','half','ok','','','no','','','','','',''],['Q3-7','Q3-12']),
         ('HDLC and PPP',1,0,0,[''],[]),
         ('Random access',16,6,2,['','ok','no','','ok','','','ok','half','','ok','','','','',''],['Q3-21','P3-13']),
         ('Controlled access and channelization',1,0,0,[''],[])]
SECS4 = [('LANs and IEEE 802',1),('The Ethernet frame',1),('Addresses and ARP',4),('Encoding and 10 Mbps cabling',1),('Efficiency, Fast and Gigabit',3),('Frame length and CSMA/CD',1),('Mixed review',1)]
SECS6 = [('Hubs and repeaters',1),('Switches',3),('Loops and spanning tree',6),('Routers',2),('VLANs',4),('Mixed review',1)]

def rail_practice(sub):
    secs = [(n,t,d,r) for n,t,d,r,_,_ in SECS3]
    h = f'<a class="r-up" href="course-a.html">{ico("left",16)}All chapters</a><div class="r-ch"><b>Practice</b><span>{sub}</span></div><div class="search">{ico("search",16)}Find a question or its number</div>'
    for n,t,d,r in secs:
        dot = '<i class="rdot" aria-hidden="true"></i>' if r else ''
        h += f'<a class="r-sec" href="#">{ring(d,t)}<span>{n}</span>{dot}<span class="c">{d}/{t}</span></a>'
    h += f'<div class="r-foot"><a class="r-up" href="#">{ico("book",16)}Back to the lesson</a></div>'
    return h

def lists_cards():
    return f'''<div class="lists3">
    <a class="card lcard" href="#"><span class="hd">{ico("redo",16)}To review<span class="c">8</span></span><span class="pv"><span class="qid">Q3-7</span>, <span class="qid">Q3-12</span> and 6 more</span></a>
    <a class="card lcard" href="#"><span class="hd"><span class="qkey">KEY</span>Key<span class="c">19</span></span><span class="pv">One per slide class activity</span></a>
    <a class="card lcard" href="#"><span class="hd">{ico("mark",16)}Marked<span class="c">3</span></span><span class="pv"><span class="qid">Q3-9</span>, <span class="qid">P3-2</span>, <span class="qid">Q3-20</span></span></a></div>'''

PCONT = f'''<section class="card hero" aria-label="Continue"><div class="hero-in">
  <span class="w" style="color:var(--accent);font-weight:600">Continue</span>
  <span class="t" style="font-weight:500;font-size:21px">Can two hosts in two different networks have the same link-layer address?</span>
  <div class="foot"><span class="cs"><span class="qid">Q3-24</span> in Basics and framing</span><a class="btn primary" href="question.html">Open</a></div></div></section>'''

def practice_a():
    secs = ''
    for n,t,d,r,m,ids in SECS3:
        if t == 1:
            secs += f'<a class="card a-sec one" href="section.html"><span class="t">{n}</span><span class="cs">1 question, not tried</span></a>'
            continue
        rvl = f'<span class="rvl"><span class="rv">{r} to review:</span> ' + ', '.join(f'<span class="qid">{x}</span>' for x in ids) + (' and more' if r > len(ids) else '') + '</span>' if r else ''
        secs += (f'<a class="card a-sec" href="section.html"><span class="row1"><span class="t">{n}</span><span class="cs"><b>{d}</b> of {t}</span></span>{meter(m)}{rvl}</a>')
    allm = sum((s[4] for s in SECS3), [])
    body = top_practice() + f'''<div class="layout"><nav class="rail">{rail_practice("Chapter 3, 22 of 46 done")}</nav><main class="main"><div class="col">
  <div class="ph"><h1 class="h1">Practice</h1><div class="scope-w"><button class="scope">Chapter 3{ico("down",16)}</button></div></div>
  <p class="sub"><b>22</b> of 46 done, <span class="rv">8 to review</span></p>{meter(allm)}
  <div style="margin-top:28px">{PCONT}</div>
  <div class="after-pc"><a class="link" href="#">Or a mixed set of 10 from Chapter 3</a></div>
  <div style="margin-top:20px">{lists_cards()}</div>
  <section class="gap-top"><div class="sech"><h2 class="h2">Sections</h2></div><div class="a-stack">{secs}</div></section>
</div></main></div>'''
    return page('Mock v3 A: Practice home, grouped cards', body)

def ptile(n, t, d=0, m=None, r=0):
    if t == 1:
        return f'<a class="card ptile sm" href="section.html"><span class="t">{n}</span><span class="cs">1 question</span></a>'
    w = ' w2' if t >= 10 else ''
    m = m or [''] * t
    rv = f'<span class="rv" style="font-weight:600">{r} to review</span>' if r else ''
    return f'<a class="card ptile{w}" href="section.html"><span class="t">{n}</span>{meter(m)}<span class="b"><span><b>{d}</b> of {t}</span>{rv}</span></a>'

def practice_b():
    g3 = ''.join(ptile(n,t,d,m,r) for n,t,d,r,m,_ in SECS3)
    g4 = ''.join(ptile(n,t) for n,t in SECS4)
    g6 = ''.join(ptile(n,t) for n,t in SECS6)
    def chh(num, title, d, n):
        return f'<div class="chh"><span class="n">{num}</span><h2>{title}</h2><span class="cs"><b>{d}</b> of {n}</span></div>'
    body = top_practice() + f'''<div class="layout"><nav class="rail">{rail_practice("All chapters, 22 of 75 done")}</nav><main class="main"><div class="col wide-col">
  <div class="ph"><h1 class="h1">Practice</h1><div class="scope-w"><button class="scope">All chapters{ico("down",16)}</button></div></div>
  <p class="sub"><b>22</b> of 75 done, <span class="rv">8 to review</span></p>
  <div class="bento" style="margin-top:24px">
    <div style="grid-column:span 4;display:flex">{PCONT.replace('class="card hero"','class="card hero" style="flex:1"')}</div>
    <div class="card mix" style="grid-column:span 2"><span class="t">Mixed set</span><span class="cs">10 questions taking turns across Chapters 3, 4 and 6, missed ones first</span><a class="btn" href="#">Start</a></div>
  </div>
  <div style="margin-top:12px">{lists_cards()}</div>
  {chh(3,'The Data-Link Layer',22,46)}<div class="pgrid">{g3}</div>
  {chh(4,'Local Area Networks',0,12)}<div class="pgrid">{g4}</div>
  {chh(6,'Connecting Devices and VLANs',0,17)}<div class="pgrid">{g6}</div>
</div></main></div>'''
    return page('Mock v3 B: Practice home, bento, all chapters', body)

# ---------------- section page ----------------
SEC = [('Q3-5','How does a single-bit error differ from a burst error?','ok',0),('Q3-6','Complete the definition.','ok',0),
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

def section():
    cards = ''.join(f'<a class="card qc {s}" href="question.html"><span class="r1"><span class="qid">{i}</span>{"<span class=qkey>KEY</span>" if k else ""}<span class="st">{("<i></i>"+WORD[s]) if s else ""}</span></span><span class="p">{p}</span></a>' for i,p,s,k in SEC)
    body = top_practice() + f'''<div class="layout"><nav class="rail">{rail_practice("Chapter 3, 22 of 46 done")}</nav><main class="main"><div class="col wide-col">
  <a class="back" href="practice-a.html">{ico("left",16)}Practice</a>
  <h1 class="h1">Error detection and correction</h1>
  <p class="sub"><b>11</b> of 21 done, <span class="rv">4 to review</span></p>{meter([s for _,_,s,_ in SEC])}
  <section class="card hero next" style="margin-top:28px" aria-label="Next question"><span class="w">Next not tried</span><span class="q">What is the minimum Hamming distance of a code?</span>
    <div class="foot"><a class="btn primary" href="question.html">Open Q3-9</a><a class="link" href="#">{ico("book",16)}Lesson slides for this section</a></div></section>
  <div class="sech" style="margin-top:40px"><h2 class="h2">All 21 questions</h2><nav class="seg-f" style="margin:0" aria-label="Show"><a href="#" aria-current="true">All</a><a href="#">To review <span class="n">4</span></a><a href="#">Key <span class="n">8</span></a></nav></div>
  <div class="qgrid">{cards}</div>
  <div class="pn"><a class="link" href="#">{ico("left",16)}Basics and framing</a><a class="link" href="#">HDLC and PPP{ico("right",16)}</a></div>
</div></main></div>'''
    return page('Mock v3: Practice section', body)

files = {'course-a.html':course_a(),'course-b.html':course_b(),'course-c.html':course_c(),
         'practice-a.html':practice_a(),'practice-b.html':practice_b(),'section.html':section()}
for n,h in files.items():
    (HERE/n).write_text(h, encoding='utf-8')
print('wrote', len(files))
