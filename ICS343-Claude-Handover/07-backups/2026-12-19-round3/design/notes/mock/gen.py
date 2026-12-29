# Builds the notes mockups: inlines ux/mock-v2/v2.css + ux/mock-v3/v3.css + notes.css into each page. Run: python gen.py
import pathlib
HERE = pathlib.Path(__file__).parent
UX = HERE.parent.parent / 'ux'
CSS = (UX / 'mock-v2' / 'v2.css').read_text(encoding='utf-8') + '\n' + (UX / 'mock-v3' / 'v3.css').read_text(encoding='utf-8') + '\n' + (HERE / 'notes.css').read_text(encoding='utf-8')
FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,300..800;1,7..72,400..500&family=Source+Sans+3:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap">'

def page(title, body):
    return f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n<title>{title}</title>\n{FONTS}\n<style>{CSS}</style></head><body>{body}</body></html>\n'

I_RAIL = '<svg class="ic" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.25" y="3" width="13.5" height="12" rx="2.5"/><path d="M7 3v12"/></svg>'
I_MENU = '<svg class="ic" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 4.5h12M3 9h12M3 13.5h8"/></svg>'
I_TUTOR = '<svg class="ic" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 4.2c0-1 .8-1.7 1.7-1.7h9.6c1 0 1.7.8 1.7 1.7v6c0 1-.8 1.7-1.7 1.7H8.2L5 14.6v-2.7h-.8c-1 0-1.7-.8-1.7-1.7z"/></svg>'
I_PEN = '<svg class="ic" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M11.8 3.2l3 3L6.5 14.5H3.5v-3z"/></svg>'
I_MARK = '<svg class="ic" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3.5 1.8h7v10.4L7 9.6l-3.5 2.6z"/></svg>'
I_BACK = '<svg class="ic" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M11 3.8 5.8 9l5.2 5.2"/></svg>'

def top(crumbs, mode='Learn', extra=''):
    c = ''.join(f'<a href="#">{x}</a><span class="sl">/</span>' for x in crumbs[:-1]) + f'<span class="here">{crumbs[-1]}</span>'
    cur = ' aria-current="page"'
    m = ''.join(f'<a href="#"{cur if x == mode else ""}>{x}</a>' for x in ['Learn', 'Practice', 'Notebook'])
    return (f'<header class="top"><button class="pill only-wide" aria-label="Hide outline">{I_RAIL}</button><button class="pill only-phone" aria-label="Contents">{I_MENU}</button>'
            f'<nav class="crumbs only-wide">{c}</nav><span class="spacer"></span>{extra}<div class="mode">{m}</div>'
            f'<button class="pill" aria-label="AI tutor">{I_TUTOR}<span class="only-wide">Tutor</span></button></header>')

def st(kind):
    return {'ok': '<span class="st ok"><i></i>Checked</span>', 'fix': '<span class="st fix"><i></i>Fix one thing</span>', 'no': '<span class="st no"><i></i>Not checked</span>'}[kind]

# ---------------- 1. writing a note on a slide + the check result ----------------
rail1 = (f'<nav class="rail"><a class="r-up" href="#">{I_BACK}All chapters</a><div class="r-ch"><b>Local Area Networks</b><span>Chapter 4</span></div>'
         '<a class="r-sec" href="#"><span>LANs and IEEE 802</span><span class="r-n">2 notes</span></a>'
         '<a class="r-sec cur" href="#"><span>The Ethernet frame</span><span class="r-n">3 notes</span></a>'
         '<a class="r-item" href="#">What Standard Ethernet promises</a><a class="r-item cur" href="#">The seven fields</a><a class="r-item" href="#">Change the data size, watch the padding</a>'
         '<a class="r-sec" href="#"><span>Addresses and ARP</span><span class="r-n">2 notes</span></a>'
         '<a class="r-sec" href="#"><span>Encoding and 10 Mbps cabling</span></a>'
         '<a class="r-sec" href="#"><span>Efficiency, Fast and Gigabit</span><span class="r-n">2 notes</span></a>'
         '<a class="r-sec" href="#"><span>Frame length and CSMA/CD</span><span class="r-n">1 note</span></a>'
         '<a class="r-sec" href="#"><span>Bridges and switches</span></a></nav>')
slide1 = ('<main class="main"><div class="n-slide">'
          f'<div class="n-top"><span class="n-eyebrow">The Ethernet frame</span><span class="tools"><button class="pill" aria-label="Mark for review">{I_MARK}</button><button class="pill on" aria-pressed="true">{I_PEN}<span>Notes</span><span class="cnt">2</span></button></span></div>'
          '<h1 class="n-h1">The seven fields</h1>'
          '<p class="n-p">Every Ethernet frame has the same seven fields. The first two only wake the receiver up and line up its clock; the frame itself starts at the destination address.</p>'
          '<table class="n-tbl"><tr><th>Field</th><th>Bytes</th></tr>'
          '<tr><td class="f">Preamble</td><td>7</td></tr><tr><td class="f">SFD</td><td>1</td></tr><tr><td>Destination address</td><td>6</td></tr><tr><td>Source address</td><td>6</td></tr>'
          '<tr><td>Type or length</td><td>2</td></tr><tr><td>Data and padding</td><td>46 to 1500</td></tr><tr><td>CRC</td><td>4</td></tr></table>'
          '<p class="remember"><span class="rl">Remember</span><span>Frame length counts destination + source + type + data + CRC only. Never the preamble or SFD.</span></p>'
          '</div></main>')
margin1 = ('<div class="shade"></div><aside class="margin" aria-label="My notes on this slide"><span class="grab"></span>'
           '<div class="m-head"><h2>My notes here</h2><span class="w">The Ethernet frame</span></div>'
           # checked ok note
           '<div class="note"><div class="cue"><span class="q">Q</span>Does the frame length include the preamble?</div>'
           '<div class="tx">No. Preamble and SFD are 8 bytes the physical layer adds to wake the receiver; the 64 to 1518 counts start at the destination address.</div>'
           f'<div class="meta">{st("ok")}<span>Idea</span></div></div>'
           # note with one flagged fact
           '<div class="note fixme"><div class="cue"><span class="q">Q</span>Why is the smallest data field 46 bytes?</div>'
           '<div class="tx">Smallest frame is 64 bytes and the rest of the frame is 18 bytes <span class="flag">counting the preamble</span>, so 64 &minus; 18 = 46 bytes of data at least.</div>'
           f'<div class="meta">{st("fix")}<span>Formula</span></div>'
           '<div class="why"><b>Tutor check.</b> Your arithmetic is right, but the 18 bytes do not include the preamble. They are destination 6 + source 6 + type 2 + CRC 4. The slide says the preamble and SFD are never counted. Please fix that part in your own words.</div>'
           f'<div class="fixrow"><button class="btn sm primary">{I_PEN}Fix it myself</button><button class="btn sm">Correct my wording</button><button class="link2">I am sure it is right</button></div>'
           '<div class="why" style="background:var(--card);border:1px solid var(--line)"><b>You asked for a correction.</b> Smallest change to your words:<br>'
           '<span class="fixrow"><span class="sug">the rest of the frame is 18 bytes <s>counting the preamble</s> <ins>(addresses, type and CRC)</ins></span></span></div>'
           '<div class="fixrow"><button class="btn sm primary">Accept</button><button class="btn sm">Reject</button></div>'
           '<div class="srcline">Checked against this slide and the chapter calculator. The check never changes your text.</div></div>'
           # compose
           '<div class="compose"><div class="kinds" role="group" aria-label="Kind of note"><button aria-pressed="true">Idea</button><button aria-pressed="false">Formula</button><button aria-pressed="false">Mistake I made</button></div>'
           '<div class="field"><label>In my words</label><div class="box tall">Biggest frame 1518 = 1500 data + the same 18 bytes. The cap is there so nobody holds the cable too long<span class="caret"></span></div></div>'
           '<div class="field"><label>My question for later (answered by the note)</label><div class="box ph">What makes up the 1518 maximum, and why have one?</div></div>'
           '<p class="tip">Try writing it with the slide out of sight. Recalling it is what makes it stick.</p>'
           '<div class="crow"><button class="btn sm">Save</button><button class="btn sm primary">Save and check</button></div></div>'
           # resurfaced from elsewhere
           '<div class="m-head" style="margin-top:6px"><h2>Linked from other slides</h2></div>'
           '<div class="note"><div class="tx">The 64 byte minimum is so the sender is still sending when the collision comes back. Otherwise it never hears it.</div>'
           f'<div class="meta">{st("ok")}<span>Frame length and CSMA/CD, Why a frame can\'t be too short</span></div></div>'
           '</aside>')
P1 = page('Mock: a note on a slide and its check', top(['ICS 343', 'Local Area Networks']) + f'<div class="layout nb3">{rail1}{slide1}{margin1}</div>')

# ---------------- 2. chapter notebook ----------------
rail2 = (f'<nav class="rail"><a class="r-up" href="#">{I_BACK}Course</a><div class="r-ch"><b>Notebook</b><span>ICS 343, 23 notes</span></div>'
         '<div class="search"><svg class="ic" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8" r="5"/><path d="M12 12l3.5 3.5"/></svg>Search my notes, in any words</div>'
         '<a class="r-sec" href="#"><span>Chapter 3, Data link</span><span class="r-n">14</span></a>'
         '<a class="r-sec cur" href="#"><span>Chapter 4, LANs</span><span class="r-n">9</span></a>'
         '<a class="r-item" href="#">LANs and IEEE 802</a><a class="r-item cur" href="#">The Ethernet frame</a><a class="r-item" href="#">Addresses and ARP</a><a class="r-item" href="#">Efficiency, Fast and Gigabit</a><a class="r-item" href="#">Frame length and CSMA/CD</a>'
         '<a class="r-sec" href="#"><span>Chapter 6, Devices and VLANs</span><span class="r-n">0</span></a>'
         '<div class="r-foot" style="margin-top:18px;font:500 14px var(--f-ui);color:var(--muted)">Across all chapters</div>'
         '<a class="r-item" href="#">Formulas, 6</a><a class="r-item" href="#">Mistakes I made, 3</a><a class="r-item" href="#">From the tutor (old), 3</a></nav>')

def row(cue, tx, s, extra=''):
    cc = f'<div class="cc">{cue}</div>' if cue else '<div class="cc none">No question yet. Add one to test yourself on this.</div>'
    return f'<div class="row">{cc}<div class="nn"><div class="tx">{tx}</div><div class="meta">{st(s)}{extra}</div></div></div>'

def frow(cue, expr, syms, when, ex, nw):
    sy = ''.join(f'<li><b>{a}</b> {b}</li>' for a, b in syms)
    body = (f'<div class="fm"><div class="fx">{expr}</div><ul class="fs">{sy}</ul>'
            f'<div class="fl"><span>Use it when</span>{when}</div><div class="fl"><span>Tiny example</span>{ex}</div><div class="fl"><span>Don\'t confuse with</span>{nw}</div></div>')
    return f'<div class="row"><div class="cc">{cue}</div><div class="nn">{body}<div class="meta">{st("ok")}<span class="kind">Formula</span><span>Example checked with the calculator</span></div></div></div>'

def pg(title, rows):
    return f'<div class="page"><div class="page-h"><span>{title}</span><a href="#">Open slide</a></div>{"".join(rows)}</div>'

main2 = ('<main class="main"><div class="col">'
         '<div class="nb-head"><h1 class="h1">Chapter 4 notebook</h1><p class="sub"><b>9</b> notes in your words, <b>7</b> checked, <b>1</b> to fix, <b>1</b> not checked</p></div>'
         '<div class="card hero test-card"><div><div class="t">Test me on Chapter 4</div><div class="w">Your notes stay covered. You answer your own question, then look. Mixed across sections; anything you miss comes back later in the same session.</div>'
         '<div class="tscope"><button aria-pressed="true">Chapter 4</button><button aria-pressed="false">Next exam: Ch 3, 4, 6</button><button aria-pressed="false">Formulas only</button></div></div>'
         '<div class="tc-act"><button class="btn primary">Start, 12 questions</button><button class="btn">Last look before the exam</button></div></div>'
         '<div class="seg2" role="group" aria-label="Show"><button aria-pressed="true">All<span class="n">9</span></button><button aria-pressed="false">Formulas<span class="n">2</span></button><button aria-pressed="false">Mistakes I made<span class="n">1</span></button><button aria-pressed="false">To fix<span class="n">1</span></button><button aria-pressed="false">Not checked<span class="n">1</span></button></div>'
         '<h2 class="sec-h">The Ethernet frame<span>3 notes</span></h2>'
         + pg('The seven fields', [
             row('Does the frame length include the preamble?', 'No. Preamble and SFD are 8 bytes the physical layer adds to wake the receiver; the 64 to 1518 counts start at the destination address.', 'ok'),
             row('Why is the smallest data field 46 bytes?', 'Smallest frame is 64 bytes and the rest of the frame is 18 bytes <span class="flag">counting the preamble</span>, so 64 &minus; 18 = 46 bytes of data at least.', 'fix', '<span class="kind">Formula</span>')])
         + pg('What Standard Ethernet promises', [row('', 'Ethernet finds errors with CRC-32 but throws the frame away. It never asks again, same as UDP.', 'ok')])
         + '<h2 class="sec-h">Addresses and ARP<span>2 notes</span></h2>'
         + pg('Unicast, multicast, broadcast', [row('How do I tell unicast from multicast by looking?', 'Look at the 2nd hex digit. Even means unicast, odd means multicast. All F is broadcast. A source is never multicast.', 'ok', '<span>Linked: Who keeps the frame?</span>')])
         + pg('Finding a MAC address from an IP', [row('Who gets the ARP reply?', 'I said the reply is broadcast too. Wrong: the request goes to everyone, the reply goes back only to the one who asked.', 'ok', '<span class="kind">Mistake I made</span>')])
         + '<h2 class="sec-h">Efficiency, Fast and Gigabit<span>2 notes</span></h2>'
         + pg('How much of the time is useful', [frow('Which formula when a cable gets longer or frames get shorter?', 'Efficiency = 1 / (1 + 6.4a)', [('a','propagation time / transmission time (no unit)'),('6.4','from CSMA/CD contention, just remember it')], 'When they ask how much of the time Ethernet carries useful data, or what happens if the cable is longer or the frame shorter.', 'a = 0.1 gives 1 / 1.64 = 0.61, so 61 percent.', 'Not the ALOHA throughput S = G e^-2G from Chapter 3.')])
         + pg('1 Gbps: this time the MAC changed', [row('What did Gigabit keep from Fast Ethernet?', 'Gigabit kept the same MAC as Fast Ethernet and only sped up the cable.', 'no')])
         + '<div class="sumcard"><b>Chapter 4 from memory</b><span>When you finish the chapter: close everything and write what you remember in a few lines. Then check it. This page keeps only what you wrote.</span></div>'
         '</div></main>')
P2 = page('Mock: chapter notebook', top(['ICS 343', 'Notebook'], mode='Notebook') + f'<div class="layout">{rail2}{main2}</div>')

# ---------------- 3. self-test ----------------
main3 = ('<main class="main"><div class="t-wrap">'
         f'<a class="back" href="#" style="font:600 15px var(--f-ui);color:var(--muted);display:inline-flex;gap:6px;align-items:center">{I_BACK}Chapter 4 notebook</a>'
         '<div class="t-meta"><span>Chapter 4, mixed, 4 of 12</span><span>3 knew, 1 coming back</span></div>'
         '<div class="dots"><i class="k"></i><i class="x"></i><i class="k"></i><i class="k"></i><i class="c"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'
         '<div class="cuecard"><span class="from">Which formula?</span><p class="qq">Which formula when a cable gets longer or frames get shorter?</p>'
         '<div class="say">Say the formula, what each letter means, and when you use it. Then look.</div>'
         '<div class="reveal"><span class="lab">What you wrote</span>'
         '<div class="fm"><div class="fx">Efficiency = 1 / (1 + 6.4a)</div><ul class="fs"><li><b>a</b> propagation time / transmission time (no unit)</li><li><b>6.4</b> from CSMA/CD contention, just remember it</li></ul>'
         '<div class="fl"><span>Use it when</span>They ask how much of the time Ethernet carries useful data, or what a longer cable or shorter frame does.</div>'
         '<div class="fl"><span>Tiny example</span>a = 0.1 gives 1 / 1.64 = 0.61, so 61 percent.</div></div>'
         '<span class="st ok" style="align-self:flex-start"><i></i>Checked</span></div>'
         '<div class="grade"><button class="btn amber">Not yet</button><button class="btn good">Knew it</button></div>'
         '<p class="after">Not yet: it comes back after a few other questions in this session. Nothing is scheduled for you; you start a session when you want one.</p></div>'
         '</div></main>')
P3 = page('Mock: test me from my notes', top(['ICS 343', 'Notebook', 'Test me'], mode='Notebook') + f'<div class="layout norail">{main3}</div>')

for n, h in [('note-on-slide', P1), ('notebook', P2), ('test-me', P3)]:
    assert chr(0x2014) not in h, n
    (HERE / f'{n}.html').write_text(h, encoding='utf-8')
print('ok')
