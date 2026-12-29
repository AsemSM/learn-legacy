"""Past finals into Practice: one file per chapter, courses/net343/<ch>/finals.js. Wording as printed; answers as solved and checked;
figures: clean printed crops as images, the rest rebuilt in the same layout (tables, graphs, labelled boxes). Never a student's handwriting."""
import json, sys, os, io, base64, re, html
from PIL import Image
F = sys.argv[1]; R = sys.argv[2]          # fin folder, 04-source folder
TERM_OF = {}                               # page -> term, filled below
for pg in range(1, 41): TERM_OF[pg] = '231' if pg <= 10 else '232' if pg <= 16 else ('241' if 23 <= pg <= 28 else None)
def img(path, w=760):
    im = Image.open(path).convert('L'); im.thumbnail((w, 2000)); b = io.BytesIO(); im.save(b, 'JPEG', quality=68, optimize=True)
    return '<img class="fx-fig" alt="figure from the exam" src="data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode() + '">'
CLEAN = 'A014 A024 A031 A033 A034 A047 A053 A054 A055 A056 A057 A058 A059 B013 B019 B020 B033 B043 B044 B070 B071'.split()
def table(head, rows, cls=''):
    t = '<table class="plain fx-tab' + (' ' + cls if cls else '') + '"><tr>' + ''.join('<th>' + h + '</th>' for h in head) + '</tr>'
    return t + ''.join('<tr>' + ''.join('<td>' + (c if c != '' else '&nbsp;') + '</td>' for c in r) + '</tr>' for r in rows) + '</table>'
def graph(nodes, edges, w=420, h=260):
    s = f'<svg class="fx-g" viewBox="0 0 {w} {h}" width="{w}" role="img" aria-label="network graph">'
    P = {k: (x * (w - 60) + 30, y * (h - 60) + 30) for k, (x, y) in nodes.items()}
    for a, b, c in edges:
        (x1, y1), (x2, y2) = P[a], P[b]; s += f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="currentColor" stroke-width="1.6"/>'
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2; s += f'<text x="{mx+7}" y="{my-6}" font-size="15" fill="currentColor">{c}</text>'
    for k, (x, y) in P.items():
        s += f'<circle cx="{x}" cy="{y}" r="16" fill="#fff" stroke="currentColor" stroke-width="1.6"/><text x="{x}" y="{y+5}" font-size="15" text-anchor="middle" fill="currentColor">{k}</text>'
    return s + '</svg>'
def boxes(rows):
    """a figure of labelled boxes, row by row; '' is a blank to fill in, shown as an empty numbered box"""
    n = [0]; out = '<div class="fx-boxes">'
    for label, cells in rows:
        out += '<div class="fx-row"><span class="fx-rl">' + label + '</span>'
        for c in cells:
            if c == '': n[0] += 1; out += f'<span class="fx-b fx-blank">({n[0]})</span>'
            else: out += '<span class="fx-b">' + c + '</span>'
        out += '</div>'
    return out + '</div>'

def svg(w,h,body):return f'<svg class="fx-g" viewBox="0 0 {w} {h}" width="{w}" role="img" aria-label="figure from the exam" font-family="Times New Roman,serif" font-size="13"><defs><marker id="fxa" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0L8,4L0,8z" fill="currentColor"/></marker></defs>'+body+'</svg>'
def RB(x,y,w,h,t='',fill='none',dash=False,col='currentColor',fs=13):
    r=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="currentColor" stroke-width="1.2"'+(' stroke-dasharray="4 3"' if dash else '')+'/>'
    for k,line in enumerate(t.split('|') if t else []):r+=f'<text x="{x+w/2}" y="{y+h/2+4-(len(t.split("|"))-1)*7+k*14}" text-anchor="middle" font-size="{fs}" fill="{col}">{line}</text>'
    return r
def A(x1,y1,x2,y2,dash=False):return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="currentColor" stroke-width="1.2" marker-end="url(#fxa)"'+(' stroke-dasharray="3 3"' if dash else '')+'/>'
def T(x,y,t,a='middle',fs=13,b=False):return f'<text x="{x}" y="{y}" text-anchor="{a}" font-size="{fs}"'+(' font-weight="bold"' if b else '')+f' fill="currentColor">{t}</text>'
def BL(x,y,w,h,n):return RB(x,y,w,h,f'({n})',fill='none',dash=True)
G='#9a9a9a';D='#4a4a4a'

FW = table(['Interface', 'Source IP', 'Source Port', 'Destination IP', 'Destination port'], [['1', '192.0.2.0', '*', '*', '*'], ['1', '*', '*', '*', '22'], ['1', '*', '*', '203.0.113.10', '*'], ['2', '10.0.0.5', '*', '*', '443']])
FWFIG = '<p class="fx-cap">Internet, interface 1, packet filter firewall, interface 2, site</p>' + FW
FIG = {
 'B008': ('img', 'A033'),
 'B050': ('img', 'ASNET'), 'A088': ('img', 'ASNET'),
 'A083': table(['Answer', 'Description'], [['', 'The layer responsible for routing the packet from its source to the destination.'], ['', 'A network-layer service in which all the packets in the message follow the same nodes, and the packets arrive in order at the destination.'], ['', 'The time a packet waits in input and output queues in a router.'], ['', 'The number of bits passing through a point in a network in a second.'], ['', 'When a signal, simple or composite, travels through a medium, it loses some of its energy in overcoming the resistance of the medium.']]),
 'B014': table(['Destination', 'Cost', 'Next hop'], [[x, '', ''] for x in 'ABCDEF']),
 'B015': table(['Case 1', 'Case 2'], [['1011 ) 1001110 &larr; Codeword', '1011 ) 1000110 &larr; Codeword']]),
 'B016': table(['', 'Case 1', 'Case 2'], [["What's the Remainder?", '', '']]),
 'B017': table(['', 'Case 1', 'Case 2'], [['Accepted / Discarded?', '', '']]),
 'B053': table(['Networks', 'Next', 'Path'], [['N8, N9', 'R5', 'AS1, AS2'], ['N10, N11, N12', '', ''], ['N13, N14, N15', '', '']]),
 'B049': graph({'A': (0, 0), 'B': (1, 0), 'D': (.5, .45), 'C': (0, .8), 'E': (1, .8), 'F': (.5, 1)}, [('A', 'B', 4), ('A', 'D', 5), ('A', 'C', 2), ('B', 'D', 6), ('B', 'E', 6), ('C', 'D', 3), ('D', 'E', 2), ('D', 'F', 2), ('C', 'F', 4), ('E', 'F', 3)]),
 'A087': graph({'A': (0, .05), 'D': (.45, .05), 'E': (.95, .05), 'B': (0, .95), 'C': (.45, .95), 'F': (.95, .6)}, [('A', 'D', 3), ('D', 'E', 5), ('A', 'B', 2), ('B', 'C', 5), ('C', 'F', 4), ('E', 'F', 2), ('B', 'E', 4)]),
 'A089': graph({'A': (0, .3), 'B': (.45, 0), 'C': (.95, .3), 'D': (0, 1), 'E': (.45, 1), 'F': (.95, 1)}, [('A', 'B', 5), ('A', 'C', 8), ('B', 'C', 2), ('B', 'D', 7), ('B', 'E', 5), ('C', 'E', 2), ('C', 'F', 3), ('D', 'E', 4), ('E', 'F', 3)]),
 'B028': graph({'A': (0, .1), 'B': (.33, .1), 'C': (.66, .1), 'G': (1, .5), 'D': (0, .9), 'E': (.33, .9), 'F': (.66, .9)}, [('A', 'B', 2), ('B', 'C', 5), ('A', 'D', 3), ('B', 'E', 4), ('C', 'F', 4), ('D', 'E', 5), ('E', 'F', 2), ('F', 'G', 1), ('C', 'G', 3)]),
 'A082': table(['Network', 'Vulnerable time'], [['pure ALOHA network?', ''], ['slotted ALOHA network?', ''], ['CSMA network?', '']]),
 'A081': table(['State', 'Event', 'ssthresh', 'cwnd'], [['SS', '', '6', '4'], ['', '1st duplicate ACK', '', ''], ['', '2nd duplicate ACK', '', ''], ['', '3rd duplicate ACK', '', ''], ['', 'time-out', '', ''], ['', '1st ACK', '', ''], ['', '2nd ACK', '', ''], ['', 'time-out', '', '']]),
#old A106 '<p class="fx-cap">Three sources, each on a 4 Mbps link to R1; R1 to R2: main link, 6 Mbps; R2 to three destinations, each on a 4 Mbps link.</p>',
#old B073 boxes([('Alice', ['Message', 'Hash function', 'Digest (sent)']), ('Channel', ['', 'channel']), ('Bob', ['Message M', '', 'Created: ']), ('Bob', ['Digest (received)', 'Same?', 'yes: ', 'no: '])]),
#old B074 boxes([('Transport mode packet', ['', '', 'TCP', 'Data']), ('Original packet', ['IP', 'TCP', 'Data']), ('Tunnel mode packet', ['', '', 'IP', 'TCP', ''])]),
#old B075 boxes([('', ['Application layer']), ('SSL', ['', '', '']), ('SSL', ['']), ('', ['Transport layer'])]),
#old B054 '<p class="fx-cap">envelopedData: the content (any type) goes through a symmetric-key cipher with a session key and becomes the encrypted content. The session key goes through a public-key cipher once for each recipient R1 to RN (encrypted with the public key of that recipient). Each recipient entry holds: recipient identification, public-key certificate, encrypted session key.</p>',

 'B073': svg(660,250, T(24,16,'Alice','start',13,True)+RB(10,24,150,180)+RB(40,34,60,24,'Message')+A(70,58,70,80)+RB(30,80,80,30,'Hash|function')+A(70,110,70,128)+RB(30,128,80,22,'Digest',fill='#b5b5b5')+T(70,166,'Sent')
   +A(100,46,430,46)+BL(190,22,80,22,1)+T(300,38,'channel','start')
   +RB(150,180,270,18,'Channel immune to change',fill='#e0e0e0',fs=12)+A(110,139,450,139)
   +T(636,16,'Bob','end',13,True)+RB(420,24,230,200)+RB(430,34,70,24,'Message M')+A(465,58,465,80)+BL(430,80,80,26,2)+A(510,93,540,93)+BL(540,80,80,26,3)+T(580,74,'Created')
   +RB(450,128,70,22,'Digest',fill='#b5b5b5')+T(485,166,'Received')+f'<path d="M560 125 L575 140 L560 155 L545 140 Z" fill="#555" stroke="currentColor"/>'+A(520,139,545,139)+A(580,106,567,128)
   +A(560,155,560,182)+T(548,172,'[yes]','end',11)+BL(525,182,70,24,4)+A(575,140,600,140)+T(590,132,'[no]','middle',11)+BL(600,128,50,24,5)
   +RB(596,96,50,20,'Same?',fs=11)),
 'B074': svg(620,190, BL(70,10,46,26,1)+BL(118,10,46,26,2)+RB(166,10,46,26,'',fill=D)+RB(212,10,150,26,'Data',fill=G)+T(500,28,'Transport Mode Packet','middle',12)
   +RB(166,80,46,26,'',fill=D)+RB(212,80,40,26,'',fill=D)+RB(252,80,110,26,'Data',fill=G)+T(500,98,'Original Packet','middle',12)
   +A(189,80,100,38)+A(232,80,232,38)+A(300,80,300,38)
   +BL(20,150,46,26,3)+BL(68,150,46,26,4)+RB(116,150,46,26,'',fill=D)+RB(162,150,46,26,'',fill=D)+BL(208,150,154,26,5)+T(500,168,'Tunnel Mode Packet','middle',12)
   +A(189,106,139,148)+A(232,106,185,148)+A(300,106,285,148)),
 'B075': svg(560,250, RB(40,8,480,30,'Application layer',fill='#1e1e1e',col='#fff')+T(14,135,'SSL','start',13)+f'<path d="M30 60 L22 60 L22 200 L30 200" fill="none" stroke="currentColor"/>'
   +RB(40,58,140,48,'',fill=G)+BL(52,62,116,22,1)+T(110,100,'Protocol')+RB(200,58,140,48,'',fill=G)+BL(212,62,116,22,2)+T(270,100,'Protocol')+RB(360,58,140,48,'',fill=G)+BL(372,62,116,22,3)+T(430,100,'Protocol')
   +A(110,38,110,58)+A(270,38,270,58)+A(430,38,430,58)+A(510,38,510,150)
   +RB(40,150,480,40,'',fill=G)+BL(200,156,110,26,4)+T(345,174,'Protocol','start')+A(110,106,110,150)+A(270,106,270,150)+A(430,106,430,150)
   +RB(40,212,480,30,'Transport layer',fill='#1e1e1e',col='#fff')+A(280,190,280,212)),
 'A106': svg(560,200, ''.join(RB(10,20+k*60,60,34,'Source',fs=12)+A(70,37+k*60,150,100) for k in range(3))+T(100,24,'TR: 4 Mbps','middle',11)
   +f'<circle cx="170" cy="100" r="18" fill="#9ab" stroke="currentColor"/>'+T(170,72,'R1')+f'<line x1="188" y1="100" x2="372" y2="100" stroke="currentColor" stroke-width="3"/>'+T(280,92,'TR: 6 Mbps')+T(280,118,'Main link')
   +f'<circle cx="390" cy="100" r="18" fill="#9ab" stroke="currentColor"/>'+T(390,72,'R2')+''.join(A(408,100,488,37+k*60)+RB(490,20+k*60,64,34,'Destination',fs=11) for k in range(3))+T(452,24,'TR: 4 Mbps','middle',11)),
 'B054': svg(640,240, RB(14,170,110,46,'Content|(any type)',fill='#e0e0e0',fs=12)+A(124,193,190,193)+RB(190,178,120,30,'Symmetric-key|cipher',fs=12)+A(310,193,420,193)
   +RB(160,80,46,46,'Session|key',fs=11)+A(183,126,250,178)+A(206,90,250,60)+A(206,116,250,140)
   +RB(250,42,100,34,'Public-key|cipher',fs=12)+T(232,40,'R1','middle',11)+RB(250,124,100,34,'Public-key|cipher',fs=12)+T(232,122,'RN','middle',11)+T(300,104,'...')
   +A(350,59,420,59)+A(350,141,420,141)+RB(410,20,220,210)+RB(420,30,200,58,'Recipient identification|Public-key certificate|Encrypted session key',fill='#e0e0e0',fs=11)+T(520,106,'...')
   +RB(420,112,200,58,'Recipient identification|Public-key certificate|Encrypted session key',fill='#e0e0e0',fs=11)+RB(420,178,200,40,'Encrypted|content',fill='#e0e0e0',fs=12)+T(520,238,'envelopedData','middle',12)),
 'B027': '<p class="fx-cap">Alice: the message M and a shared secret key K go into a hash, which gives the MAC; M + MAC are sent over an insecure channel to Bob.</p>',
}
for k in 'B062 B063 B064 B065 B066 B067 B068 B069'.split(): FIG[k] = FWFIG
SKIP_FIG = {'A051', 'A052', 'B021', 'B018'}   # the scanned area is the student's answer, not a figure of the question
def figure(key):
    if key in SKIP_FIG: return ''
    if key in CLEAN: return img(f'{F}/figs/{key}.jpg')
    v = FIG.get(key)
    if v is None: return None
    if isinstance(v, tuple): return img(f'{F}/figs/{v[1]}.jpg')
    return v
out, missing, n = {}, [], 0
for half in 'AB':
    raw = open(f'{F}/out/{half}.jsonl', encoding='utf-8').read().splitlines(); sol = [json.loads(x) for x in open(f'{F}/out/{half}.solved.jsonl', encoding='utf-8').read().splitlines() if x.strip()]
    S = {s['i']: s for s in sol}
    for i, line in enumerate(raw, 1):
        o = json.loads(line); s = S.get(i)
        if not s: missing.append(f'{half}{i}: no solution'); continue
        key = f'{half}{i:03d}'; fig = figure(key) if o.get('fig') else ''
        if fig is None: missing.append(f'{key}: figure needed'); fig = ''
        term = o.get('term') or TERM_OF.get(o['page'])
        ch = s['ch'] if s.get('in') else 'rev'
        q = (('<p>' + html.escape(o['ctx']) + '</p>') if o.get('ctx') else '') + '<p>' + o['q'].replace('\n', '<br>') + '</p>' + fig
        it = {'id': f"F{term or 'x'}-{half}{i}", 'from': 'past', 'sec': max(1, int(s.get('sec') or 1)), 'imp': 1,
              'keyWhy': 'Past final' + (f', term {term}' if term else '') + ('' if s.get('in') else ' (not on this final)'),
              'src': 'Final exam' + (f' T{term}' if term else '') + f", {o.get('part') or ''} {o.get('n') or ''}".rstrip(), 'form': 'Original: ' + {'mcq': 'multiple choice', 'tf': 'true or false', 'fill': 'fill in the blank', 'written': 'written answer'}.get(o['kind'], o['kind']),
              'ansFrom': 'sol' if o['page'] <= 10 else 'ours', 'prompt': q, 'why': s.get('why') or '', 'exam': 'Past final' + (f', term {term}' if term else '')}
        if o['kind'] in ('mcq', 'tf') and o.get('o'):
            a = s.get('a'); it['kind'] = 'mcq' if not isinstance(a, list) else 'multi'; it['o'] = o['o']; it['a'] = a
            if a is None: missing.append(f'{key}: no answer'); continue
        else:
            it['kind'] = 'written'; it['model'] = s.get('model') or ('<p>' + html.escape(str(s.get('a'))) + '</p>' if s.get('a') else '')
            if not it['model']: missing.append(f'{key}: no model answer'); continue
        out.setdefault(ch, []).append(it); n += 1
for ch, L in out.items():
    p = f'{R}/courses/net343/{ch}/finals.js'
    with open(p, 'w', encoding='utf-8', newline='\n') as f:
        f.write('/* Past final exam questions (2026-12-21), wording as printed. Answers solved and checked; the scans stay private. Built by a script from the exam transcription. */\nQB.push(\n' + ',\n'.join(json.dumps(x, ensure_ascii=False) for x in L) + '\n);\n')
    print(ch, len(L))
print('items', n, '| not added:', len(missing)); print('\n'.join(missing))
