# Builds the quick-check prototypes: v0 (current layout rebuilt), v1 inline stack, v2 grid + band, v3 answer list.
# Each file = the build's own stylesheet + font link + shell (top bar, sidebar, nav) from shell.json,
# the real check from check.json, and a small runtime with the engine's retry rule.
# URL params for measuring: ?state=before|retry|right|wrong  &a=3 (test only: swaps options so the answer is D)
import json, pathlib
HERE = pathlib.Path(__file__).parent
SH = json.loads((HERE/'shell.json').read_text(encoding='utf8'))
CK = json.loads((HERE/'check.json').read_text(encoding='utf8'))
META = {'n': 1, 'tot': 13, 'sec': 'LANs and IEEE 802'}

RUNTIME = r"""
var D=__DATA__,M=__META__,L='ABCDEFGH',P=new URLSearchParams(location.search);
if(P.get('a')==='3'&&D.a===1){var t=D.o[1];D.o[1]=D.o[3];D.o[3]=t;var w=D.whyNot,nw={};Object.keys(w).forEach(function(k){nw[k==='3'?'1':k]=w[k]});D.whyNot=nw;D.a=3}
var st={ans:null,miss:null,hint:false,marked:false};
(function(){var s=P.get('state');var wr=(D.a+1)%D.o.length,wr2=(D.a+2)%D.o.length;
  if(s==='retry')st.miss=wr;if(s==='right'){st.miss=wr;st.ans=D.a}if(s==='right1')st.ans=D.a;if(s==='wrong'){st.miss=wr;st.ans=wr2}})();
var slide=document.getElementById('slide');
function pick(j){if(st.ans!==null)return;if(j!==D.a&&st.miss===null&&D.o.length>2){st.miss=j;render();return}st.ans=j;render(true)}
function head(){var ok=st.ans===D.a;return ok?(st.miss!==null?'Correct on the second try.':'Correct.'):'Not quite. The answer is '+L[D.a]+'.'}
function others(){return Object.keys(D.whyNot||{}).filter(function(k){return +k!==D.a})}
function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
function markBtn(){return '<button class="pill mark-ic" id="markBtn" aria-pressed="'+st.marked+'" title="Mark for review"><svg width="14" height="14" viewBox="0 0 14 14" fill="'+(st.marked?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 1.5h8v11l-4-3-4 3z"/></svg><span class="sr">Mark for review</span></button>'}
function src(){return '<p class="q-src"><span class="q-src-l">Source</span> '+D.src+'</p>'}
function render(justAnswered){
  slide.className='slide';slide.innerHTML=V.render();
  slide.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){pick(+b.dataset.j)}});
  var hb=document.getElementById('hintBtn');if(hb)hb.onclick=function(){st.hint=true;render()};
  var mb=document.getElementById('markBtn');if(mb)mb.onclick=function(){st.marked=!st.marked;render()};
  var nx=document.getElementById('next'),nn=document.getElementById('nextName');
  if(V.navContinue&&st.ans!==null){nx.textContent='Continue';nn.textContent='Next: Practice from the book'}else nx.textContent='Next';
  ['cont','next'].forEach(function(id){var b=document.getElementById(id);if(b)b.onclick=function(){document.body.setAttribute('data-continued','1')}});
  if(V.after)V.after(justAnswered);
}
"""

V0 = r"""
var V={render:function(){var h='<div class="slide-top"><span class="eyebrow amber">Quick check '+M.n+' of '+M.tot+' · '+M.sec+'</span><div class="dots" aria-label="Quick checks so far in this chapter">';
  for(var d=0;d<M.tot;d++)h+='<span class="'+(d===0&&st.ans!==null?(st.ans===D.a&&st.miss===null?'ok':'no'):'')+(d===0?' cur':'')+'"></span>';
  h+='</div>'+__NOTES__+'</div><div class="qwrap"><div style="display:flex;flex-direction:column;gap:16px;min-width:0"><h1>'+D.q+'</h1>'+src()+'<div class="opts" role="group" aria-label="Answer options">';
  D.o.forEach(function(o,j){var cls='',tg='',dis=st.ans!==null;
    if(st.ans===null){if(j===st.miss){cls=' wrong';tg='Not this one';dis=true}}
    else{cls=j===D.a?' right':(j===st.ans||j===st.miss)?' wrong':'';tg=j===D.a?'Correct answer':j===st.ans?'Your answer':j===st.miss?'First try':''}
    h+='<button class="opt'+cls+'" data-j="'+j+'"'+(dis?' disabled':'')+'><span class="let">'+L[j]+'</span><span>'+o+'</span><span class="tg">'+tg+'</span></button>'});
  h+='</div>'+(st.ans===null?(st.miss!==null?'<p class="retry-msg" role="status"><span class="no-t">Not quite, one more try.</span></p>':'<p class="muted" style="font-size:14px">Pick an answer to see the explanation.</p>'):'')+'</div><aside aria-live="polite" style="display:flex;flex-direction:column;gap:12px;min-width:0">';
  if(st.ans===null){if(D.hint)h+=st.hint?'<div class="hint"><span class="lbl">Hint</span><p>'+D.hint+'</p></div>':'<button class="hint-btn" id="hintBtn" type="button">Show hint</button>'}
  else{var ok=st.ans===D.a;h+='<div class="fb '+(ok?'ok':'no')+'"><span class="h"><i class="fi" aria-hidden="true">'+(ok?'✓':'✗')+'</i>'+head()+'</span><p class="why">'+cap(D.why)+'</p>';
    var ot=others();if(ot.length)h+='<div class="others"><span class="lbl">Why not the others</span>'+ot.map(function(k){return '<span style="font-size:14px"><b>'+L[+k]+'</b> '+D.whyNot[k]+'</span>'}).join('')+'</div>';
    h+='</div><div class="ctl"><button id="cont" class="go">Continue</button><button id="askWhy" class="ghost" type="button">Ask the tutor why</button>'+markBtn()+'</div>'}
  return h+'</aside></div>'}};
"""

# shared header for v1-v3: plain "Check 1 of 13" text, section name in muted, notes + mark on the right
HEAD = r"""function qtop(){return '<div class="qtop"><p class="qcount"><span class="qn">Check '+M.n+' of '+M.tot+'</span><span class="qs">'+M.sec+'</span></p><div class="qtools">'+__NOTES__+markBtn()+'</div></div>'}
function hint(){if(!D.hint||st.ans!==null)return '';return '<details class="qhint"'+(st.hint?' open':'')+'><summary id="hintSum">Show a hint</summary><p>'+D.hint+'</p></details>'}
function opt(j,o,extra){var cls='',tg='',dis=st.ans!==null;
  if(st.ans===null){if(j===st.miss){cls=' wrong';tg='Not this one';dis=true}}
  else{cls=j===D.a?' right':(j===st.ans||j===st.miss)?' wrong':' rest';tg=j===D.a?'Correct answer':j===st.ans?'Your answer':j===st.miss?'First try':''}
  return '<button class="opt'+cls+'" data-j="'+j+'"'+(dis?' disabled':'')+'><span class="let">'+L[j]+'</span><span class="ot">'+o+(extra||'')+'</span><span class="tg">'+tg+'</span></button>'}
function status(){if(st.ans===null)return st.miss!==null?'<p class="qstat no" role="status">Not quite, one more try.</p>':'';var ok=st.ans===D.a;return '<p class="qstat '+(ok?'ok':'no')+'" role="status"><i class="fi" aria-hidden="true">'+(ok?'✓':'✗')+'</i>'+head()+'</p>'}
"""

COMMON_CSS = """
.qtop{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;margin-bottom:-8px}
.qcount{margin:0;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;font:600 14.5px/1.3 var(--f-ui);color:var(--ink);font-variant-numeric:tabular-nums}
.qcount .qs{font-weight:400;color:var(--muted)}
.qtools{display:flex;gap:4px;align-items:center}
.qtop .qtools .pill{height:44px;min-height:44px;min-width:44px;padding:0 12px;font-size:14px;color:var(--muted);border-color:transparent!important;background:transparent;box-shadow:none}
.qtop .qtools .pill:hover{color:var(--ink);background:var(--soft)}
.qtop .qtools .pill[aria-pressed="true"]{color:var(--amber-ink);background:var(--amber-soft)}
.qq h1{font-size:clamp(24px,3vw,30px);line-height:1.28;letter-spacing:-.01em;max-width:24em}
.qq h1+.q-src{margin-top:-8px}
.qhint{font-family:var(--f-ui)}
.qhint summary{list-style:none;display:inline-flex;align-items:center;min-height:44px;padding:0 2px;font:500 14.5px/1.3 var(--f-ui);color:var(--muted);cursor:pointer;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:4px}
.qhint summary::-webkit-details-marker{display:none}
.qhint summary:hover{color:var(--ink)}
.qhint[open] summary{color:var(--ink);text-decoration:none}
.qhint p{margin:0 0 4px;padding:12px 16px;border-left:3px solid var(--amber-line);background:var(--soft);border-radius:0 10px 10px 0;font:400 16px/1.55 var(--f-read);color:var(--text);max-width:62ch}
.qstat{margin:0;display:flex;align-items:center;gap:10px;font:700 17px/1.3 var(--f-ui)}
.qstat.ok{color:var(--good)} .qstat.no{color:var(--bad)}
.qstat.ok .fi{background:var(--good)} .qstat.no .fi{background:var(--bad)}
.opt .ot{display:flex;flex-direction:column;gap:4px;min-width:0}
.opt.rest{opacity:1!important;border-color:var(--line)}
.opt.rest .ot>span:first-child,.opt.rest>.ot{color:var(--muted)}
.qask{align-self:flex-start;min-height:44px;padding:0 4px;border:0;background:none;color:var(--accent);font:600 14.5px/1.3 var(--f-ui);cursor:pointer;text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--accent-line)}
.qask:hover{color:var(--ink)}
"""

V1_CSS = """
.slide:has(.qq){max-width:720px}
.qq{display:flex;flex-direction:column;gap:16px}
.qq .opts{gap:10px}
.qfb{display:flex;flex-direction:column;gap:12px;padding:18px 20px;border-radius:14px;border:1px solid var(--line);background:var(--card)}
.qfb.ok{border-color:var(--good-line)} .qfb.no{border-color:var(--bad-line)}
.qfb .why{margin:0;font:400 17px/1.62 var(--f-read);color:var(--text);max-width:64ch}
.qfb .why b{font-weight:740;color:var(--bold)}
.qfb ul{margin:0;padding:12px 0 0;list-style:none;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:6px;font:400 15px/1.5 var(--f-read);color:var(--text);max-width:64ch}
.qfb ul .lbl{display:block;margin-bottom:2px}
.qfb ul b{font-family:var(--f-ui);font-weight:700;color:var(--ink);margin-right:6px}
"""
V1 = r"""
var V={navContinue:true,render:function(){var h=qtop()+'<div class="qq"><h1>'+D.q+'</h1>'+src()+hint()+'<div class="opts" role="group" aria-label="Answer options">';
  D.o.forEach(function(o,j){h+=opt(j,o)});h+='</div>'+status();
  if(st.ans!==null){var ot=others();h+='<div class="qfb '+(st.ans===D.a?'ok':'no')+'" aria-live="polite"><p class="why">'+cap(D.why)+'</p>'+
    (ot.length?'<ul><li class="lbl">Why not the others</li>'+ot.map(function(k){return '<li><b>'+L[+k]+'</b>'+D.whyNot[k]+'</li>'}).join('')+'</ul>':'')+
    '<button class="qask" id="askWhy" type="button">Ask the tutor why</button></div>'}
  return h+'</div>'},
  after:function(){var s=document.getElementById('hintSum');if(s)s.parentNode.ontoggle=function(){st.hint=this.open}}};
"""

V2_CSS = """
.slide:has(.qg){max-width:960px}
.qg{display:flex;flex-direction:column;gap:16px}
.qg .opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.qg .opt{min-height:64px}
@media (max-width:760px){.qg .opts{grid-template-columns:1fr}}
.qband{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px 32px;padding:20px 22px;border-radius:14px;border:1px solid var(--line);background:var(--card)}
.qband.ok{border-color:var(--good-line)} .qband.no{border-color:var(--bad-line)}
@media (max-width:760px){.qband{grid-template-columns:1fr;padding:16px 18px;gap:14px}}
.qband .col{display:flex;flex-direction:column;gap:10px;min-width:0}
.qband .why{margin:0;font:400 17px/1.62 var(--f-read);color:var(--text)}
.qband .why b{font-weight:740;color:var(--bold)}
.qband .wn{display:flex;flex-direction:column;gap:6px;font:400 15px/1.5 var(--f-read);color:var(--text)}
.qband .wn b{font-family:var(--f-ui);font-weight:700;color:var(--ink);margin-right:6px}
.qband .row{grid-column:1/-1;display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding-top:14px;border-top:1px solid var(--line)}
.qband .row .go{min-height:46px;padding:0 28px;border-radius:10px;border:1px solid var(--fill);background:var(--fill);color:var(--fill-ink);font:600 15.5px/1 var(--f-ui);cursor:pointer}
.qband .row .go:hover{background:var(--fill-hover)}
@media (max-width:899px){.qband .row .go{display:none}.qband .row{padding-top:10px}}
"""
V2 = r"""
var V={navContinue:true,render:function(){var h=qtop()+'<div class="qg qq"><h1>'+D.q+'</h1>'+src()+hint()+'<div class="opts" role="group" aria-label="Answer options">';
  D.o.forEach(function(o,j){h+=opt(j,o)});h+='</div>';
  if(st.ans===null)h+=status();
  else{var ot=others();h+='<div class="qband '+(st.ans===D.a?'ok':'no')+'" aria-live="polite"><div class="col">'+status()+'<p class="why">'+cap(D.why)+'</p></div>'+
    (ot.length?'<div class="col"><span class="lbl">Why not the others</span><div class="wn">'+ot.map(function(k){return '<span><b>'+L[+k]+'</b>'+D.whyNot[k]+'</span>'}).join('')+'</div></div>':'')+
    '<div class="row"><button class="go" id="cont" type="button">Continue</button><button class="qask" id="askWhy" type="button">Ask the tutor why</button></div></div>'}
  return h+'</div>'}};
"""

V3_CSS = """
.slide:has(.ql){max-width:720px}
.ql{display:flex;flex-direction:column;gap:16px}
.ql .opts{gap:10px}
.ql .opt.right,.ql .opt.wrong,.ql .opt.rest{align-items:flex-start}
.ql .opt.right .let,.ql .opt.wrong .let,.ql .opt.rest .let{margin-top:1px}
.ql .opt.right .tg,.ql .opt.wrong .tg{padding-top:6px}
.ql .opt .ex{display:block;font:400 15px/1.5 var(--f-read);color:var(--text);font-weight:400}
.ql .opt.right .ex{font-size:16.5px;line-height:1.6;color:var(--text)}
.ql .opt .ex b{font-weight:740;color:var(--bold)}
.ql .opt.rest .let{opacity:.7}
.ql .opt:disabled:not(.right):not(.wrong){opacity:1}
.ql .opt.rest .ex{color:var(--text)}
.ql .opt .ot{max-width:64ch}
.ql .opt.rest{background:transparent}
@media (max-width:640px){.ql .opt .tg{display:none}.ql .opt.right .ot>.lab::after{content:" (correct)";color:var(--good);font-weight:600}.ql .opt.wrong .ot>.lab::after{content:" (your pick)";color:var(--bad);font-weight:600}}
"""
V3 = r"""
var V={navContinue:true,render:function(){var h=qtop()+'<div class="ql qq"><h1>'+D.q+'</h1>'+src()+hint()+status()+'<div class="opts" role="group" aria-label="Answer options" aria-live="polite">';
  D.o.forEach(function(o,j){var ex='';if(st.ans!==null){ex=j===D.a?cap(D.why):(D.whyNot&&D.whyNot[j]?D.whyNot[j]:'');ex=ex?'<span class="ex">'+ex+'</span>':''}
    h+=opt(j,st.ans!==null?'<span class="lab">'+o+'</span>':o,ex)});
  h+='</div>';if(st.ans!==null)h+='<button class="qask" id="askWhy" type="button">Ask the tutor why</button>';
  return h+'</div>'}};
"""

VARIANTS = [
    ('v0-current', 'Quick check, current layout (baseline)', '', V0, ''),
    ('v1-inline', 'Quick check, v1 inline stack', COMMON_CSS + V1_CSS, V1, HEAD),
    ('v2-grid', 'Quick check, v2 grid and band', COMMON_CSS + V2_CSS, V2, HEAD),
    ('v3-answer-list', 'Quick check, v3 answer list explains itself', COMMON_CSS + V3_CSS, V3, HEAD),
]

for slug, title, css, vjs, headjs in VARIANTS:
    rt = RUNTIME.replace('__DATA__', json.dumps(CK)).replace('__META__', json.dumps(META))
    notes = json.dumps(SH['notes'])
    js = rt + headjs.replace('__NOTES__', notes) + vjs.replace('__NOTES__', notes) + '\nrender();\n'
    doc = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<!-- prototype: stylesheet and shell copied from _build/ics343/index.html by snapshot_shell.py; variant CSS below -->
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
{SH['fonts']}
<style>{SH['style']}</style>
<style>/* variant {slug} */{css}</style>
</head>
<body>
{SH['top']}
<div class="layout">{SH['side']}<main class="main"><article id="slide" class="slide"></article></main></div>
{SH['nav']}
<script>{js}</script>
</body>
</html>"""
    (HERE/f'{slug}.html').write_text(doc, encoding='utf8')
    print(slug, len(doc))
