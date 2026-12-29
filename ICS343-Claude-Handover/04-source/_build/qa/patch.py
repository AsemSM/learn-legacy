import re
C='courses/net343/';S='systems/'
bad=[]
def ed(f,*prs):
    t=open(f,encoding='utf-8',newline='').read()
    for a,b,*n in prs:
        k=t.count(a); want=n[0] if n else 1
        if k!=want: bad.append((f,k,a[:70])); continue
        t=t.replace(a,b)
    open(f,'w',encoding='utf-8',newline='').write(t)
w=lambda c:C+c+'/widgets.js'; c=lambda x:C+x+'/content.js'
ed(c('ch7'),("Finding the best of several possible routes is ","Finding the best route is "))
ed(c('ch6'),("There the same thing happens again.","There it happens again."),("The cable that was added for safety has brought the network down.","The cable added for safety brought the network down."))
ed(c('ch2'),("Only two facts matter, how high it goes and how often.","Only two facts matter: how high and how often."),
 ("The damage, called '+ch2_tm('transmission impairment','impairment')+', comes in three forms. The first is loss.","The damage, '+ch2_tm('transmission impairment','impairment')+', has three forms. The first is loss."),
 ("<b>Along a path you simply add them:</b>","<b>Along a path, add them:</b>"),
 ("It also holds its level for the whole bit and does not return to zero in the middle. Codes that do this are called ","It holds its level for the whole bit and does not return to zero in the middle. Such codes are called "),
 ("what actually travels. The ratio '+ch2_R+' is the number of bits each signal element carries.","what travels. The ratio '+ch2_R+' is the number of bits per signal element."),
 ("every data bit is replaced by a row of shorter bits called chips","each data bit becomes a row of shorter bits called chips"),
 ("Such a device is a '+ch2_tm('packet switch')+', and it has four parts.","Such a device, a '+ch2_tm('packet switch')+', has four parts."))
ed(c('ch13'),("', and Bob lets her in too.'","' and gets in too.'"))
# ch7
ed(w('ch7'),(".ch7-fk.ch7-fk svg text.ch7-m{font-size:17px}}",".ch7-fk.ch7-fk svg text.ch7-m{font-size:17.6px}.ch7-fk.ch7-fk svg .ch7-pk text{font-size:17.6px}}',\n'.ch7-tab th:first-child,.ch7-tab td:first-child,.ch7-paper td:first-child,#ch7-knob .net-time-tab td:first-child,#ch7-total .net-time-tab td:first-child,#ch7-total .net-time-tab th:first-child{padding-left:8px}"),
 ("ch7_rt(60,140,'R3',bad?'hit':'','failed')","ch7_rt(60,140,bad?'':'R3',bad?'hit':'','failed')"),
 ("ch7_t(60,145,'R3','ch7-b'):''","ch7_t(60,145,'R3','ch7-b ko'):''"))
ed(S+'net-addr/figures.js',("else{t+='<span style=\"left:'+q[0]+'%\">'+lbl+'</span>';prev=q[0]+need}})","else{var nx=ticks[i+1],back=nx&&nx[0]<q[0]+need-1.5&&q[0]-need>=prev;t+='<span'+(back?' class=\"r\"':'')+' style=\"left:'+q[0]+'%\">'+lbl+'</span>';prev=q[0]+need}})"),
 ("ticks.forEach(function(q){var lbl","ticks.forEach(function(q,i){var lbl"))
t=open(S+'net-addr/figures.js',encoding='utf-8',newline='').read(); a=".net-addr-tab tr.no td{"; assert t.count(a)==1
t=t.replace(a,".net-addr-tab th:first-child,.net-addr-tab td:first-child{padding-left:8px}"+a); open(S+'net-addr/figures.js','w',encoding='utf-8',newline='').write(t)
# ch8
ed(S+'net-route/figures.js',("font-style:normal;font-size:12.5px","font-style:normal;font-size:13px"),
 ("<div class=\"sm net-route-bar\">'","<div class=\"sm net-route-bar'+(list.length>6?' net-route-many':'')+'\">'"),
 ("'@media (max-width:520px){.fk svg.net-route-svg text{","'@media (max-width:520px){.fk .sm.net-route-bar.net-route-many{gap:5px}.fk .sm.net-route-bar.net-route-many>span{flex:1 0 100%;text-align:center}.fk .sm.net-route-bar.net-route-many>button.net-route-b{padding:3px 6px;min-width:40px}.fk svg.net-route-svg text{"))
tall=r"""   var narrow=window.innerWidth<=520;"""
timers_n="""   if(window.innerWidth<=520){var Y=function(t){return 22+t*1.05},h='<line x1="92" y1="10" x2="92" y2="432" stroke="var(--fk-ink)" stroke-width="1.6"/>';
    h+='<g data-ln="t:periodic">'+[0,30,60].map(function(t){return '<path d="M138 '+Y(t)+'H97m8 -4l-8 4l8 4" fill="none" stroke="var(--fk-a)" stroke-width="2"/>'}).join('')+ch8_t(148,Y(0)+5,'R2’s tables,',{a:'start',c:'a',w:600,s:16})+ch8_t(148,Y(0)+26,'every 25 to 35 s',{a:'start',c:'a',w:600,s:16})+'</g>'+ch8_t(148,Y(60)+3,'“N4, cost 2, by R2”',{a:'start',w:700,s:16});
    h+='<g data-ln="t:expiration"><rect x="98" y="'+Y(60)+'" width="30" height="'+180*1.05+'" fill="var(--fk-a-fill)" stroke="var(--fk-a)"/>'+ch8_t(148,Y(135),'expiration timer: 180 s',{a:'start',w:600,s:16})+'</g>'+ch8_t(148,Y(135)+24,'R2 is silent',{a:'start',c:'hit',w:600,s:16})+ch8_t(148,Y(135)+48,'still used',{a:'start',c:'ink2',s:16});
    h+='<g data-ln="t:garbage"><rect x="98" y="'+Y(240)+'" width="30" height="'+120*1.05+'" fill="var(--fk-hit-fill)" stroke="var(--fk-hit)"/>'+ch8_t(148,Y(290),'garbage: 120 s',{a:'start',w:600,s:16})+'</g>'+ch8_t(148,Y(290)+24,'advertised as 16',{a:'start',c:'hit',w:700,s:16})+ch8_t(148,Y(360)+5,'line removed',{a:'start',w:700,s:16});
    [[0,'0'],[60,'60'],[240,'240'],[360,'360 s']].forEach(function(t){h+='<line x1="84" y1="'+Y(t[0])+'" x2="128" y2="'+Y(t[0])+'" stroke="var(--fk-ink2)" stroke-dasharray="2 3"/>'+ch8_t(78,Y(t[0])+5,t[1],{a:'end',s:16})});
    ch8_fig('timers',ch8_svg('0 4 354 432',400,h,'The life of one route, time running down: refreshed, then silent for 180 seconds, then advertised as 16 for 120 seconds, then removed'),400);return}
"""
areas_n="""   var AT=ch8_tab(['Advertisement','Written by','Says'],ROWS,{cls:'ch8-wide'});
   if(window.innerWidth<=520){var h='<g data-ln="a1"><rect x="4" y="28" width="346" height="118" rx="8" fill="var(--fk-a-fill)" stroke="var(--fk-a)"/></g><g data-ln="a0"><rect x="4" y="164" width="346" height="110" rx="8" fill="none" stroke="var(--fk-ink2)"/></g><rect x="4" y="292" width="346" height="108" rx="8" fill="none" stroke="var(--fk-ink2)"/>';
    h+=ch8_t(10,20,'Area 1: the LSP is flooded here',{a:'start',w:700,c:'a',s:16})+ch8_t(12,184,'Area 0, the backbone',{a:'start',w:700,s:16})+ch8_t(12,314,'Area 2',{a:'start',w:700,s:16});
    h+=ln(44,98,140,60,'hit')+ln(44,98,140,122)+ln(140,60,140,122)+ln(140,60,250,155)+ln(140,122,250,155)+ln(250,155,250,283)+ln(250,155,172,220)+ln(250,283,172,220)+ln(172,220,80,220)+ln(250,283,120,350)+ln(250,283,240,372)+ln(120,350,240,372)+'<path d="M64 220H2m9 -5l-9 5l9 5" fill="none" stroke="var(--fk-ink)" stroke-width="1.6"/>';
    h+=ch8_t(74,66,'changed',{c:'hit',w:600})+rt(44,98,'K')+rt(140,60,'L')+rt(140,122,'M')+rt(250,155,'P','abr','mark')+rt(250,283,'Q','abr','mark')+rt(120,350,'T')+rt(240,372,'U')+rt(172,220,'V')+rt(80,220,'W','asbr');
    h+=ch8_t(258,224,'summary',{a:'start',c:'b',w:600})+ch8_t(272,182,'area border',{a:'start',s:14.5,c:'ink2'})+ch8_t(272,266,'area border',{a:'start',s:14.5,c:'ink2'})+ch8_t(10,208,'other',{a:'start',s:14.5})+ch8_t(10,240,'ASs',{a:'start',s:14.5})+ch8_t(50,260,'AS boundary router',{a:'start',s:14.5,c:'ink2'});
    ch8_fig('areas',ch8_svg('0 4 354 400',400,h,'An autonomous system with area 1 above, the backbone, area 0, in the middle, and area 2 below')+AT,640);return}
"""
f=w('ch8'); t=open(f,encoding='utf-8',newline='').read()
i=t.index("   b+='<line x1=\"16\" y1=\"92\""); t=t[:i]+timers_n+t[i:]
m=re.search(r"\['Router link','any router'.*?'one network outside the AS'\]",t,re.S); rows='['+m.group(0)+']'
i=t.index("   var b='<g data-ln=\"a1\">"); t=t[:i]+areas_n.replace('ROWS',rows)+t[i:]
j=t.index("+ch8_tab(['Advertisement'",t.index("'0 4 534 262'")); e=t.index("{cls:'ch8-wide'})",j)+len("{cls:'ch8-wide'})"); t=t[:j]+'+AT'+t[e:]
for a,b in [("'kept in reserve'","'in reserve'"),("ch8_t(76,58,'changed'","ch8_t(71,58,'changed'"),
 ("['Poisoned reverse','cost ∞','stays ∞',{h:'A tells B, both know',c:'net-route-wr'}]])","['Poisoned reverse','cost ∞','stays ∞',{h:'A tells B, both know',c:'net-route-wr'}]],{cls:'ch8-fold ch8-f3'})"),
 ("c:'net-route-wr'}]}))}ch8_R.wire(f,show)","c:'net-route-wr'}]}),{cls:'ch8-fold ch8-f5'})}ch8_R.wire(f,show)"),
 ("'.ch8-long .ch8-svg{min-width:520px}',","'.ch8-long .ch8-svg{min-width:520px}',\n'@media (max-width:520px){table.ch8-fold.ch8-fold,.ch8-fold tbody{display:block;width:100%}.ch8-fold tr{display:grid;border-bottom:1px solid var(--fk-hair);padding:3px 0}.ch8-f3 tr{grid-template-columns:1.15fr 1.1fr 1.1fr}.ch8-f5 tr{grid-template-columns:1.05fr .85fr 1fr 1.2fr 1fr}.fk table.fkt.net-route-t.ch8-fold td,.fk table.fkt.net-route-t.ch8-fold th{border:0;white-space:normal}.fk table.fkt.net-route-t.ch8-fold tr>:last-child{grid-column:1/-1;text-align:left;color:var(--fk-ink2);padding-top:0}.ch8-fold tr>th:last-child{display:none}}',")]:
    if t.count(a)!=1: bad.append((f,t.count(a),a[:60]))
    t=t.replace(a,b)
open(f,'w',encoding='utf-8',newline='').write(t)
# ch3a
ed(w('ch3a'),("ch3a_t(x+17,120,'header','s')+ch3a_t(x+145,120,'trailer','s')","ch3a_t(x+17,124,'header','s')+ch3a_t(x+145,124,'trailer','s')"),("ch3a_t(x+81,102,n,'b')","ch3a_t(x+81,98,n,'b')"),("M176 84C182","M176 78C182"),("344 56 362 84","344 54 362 78"),
 ("M323 72V122","M323 72V132"),("ch3a_t(314,94,","ch3a_t(314,92,"),("ch3a_t(0,112,'Small frames: one of them goes again','b','start')","ch3a_t(0,122,'Small frames: one of them goes again','b ko','start')"),("ch3a_r(i*26,124,","ch3a_r(i*26,134,"),("M317 134l12 20M329 134l-12 20","M317 144l12 20M329 144l-12 20"),("ch3a_svg(524,172,","ch3a_svg(524,182,"))
# ch3b
ed(w('ch3b'),("T(v,82,260,'the link, with noise','s')","T(v,82,277,'the link, with noise','s')"),("'0 0 400 330'","'0 0 400 290'"),("#ch3b-fec svg text{font-size:19px}}","#ch3b-fec svg text{font-size:19.5px}#ch3b-dmin svg .b:not(.big),#ch3b-terr svg .b:not(.big){font-size:19.5px}#ch3b-std td:first-child{white-space:nowrap}}"),
 ("<th>codeword m + r</th><th>2<sup>r</sup> and m + r + 1</th>","<th>codeword <span style=\"white-space:nowrap\">m + r</span></th><th>2<sup>r</sup> and <span style=\"white-space:nowrap\">m + r + 1</span></th>"))
ed(S+'net-code/figures.js',(".net-code-say code{",".net-code-say code{white-space:nowrap;"),("[aria-pressed=true]{border-color:var(--fk-ink);box-shadow:inset 0 0 0 1px var(--fk-ink);","[aria-pressed=true]{border-color:var(--fk-a);box-shadow:inset 0 0 0 1px var(--fk-a);"))
# ch4
L="Kt.el('path',{d:'M'+xe+' 34V204','class':'lead',style:'stroke-dasharray:4 4'},s);"
D="    if(d)Kt.el('path',{d:'M'+X(d)+' 4V'+(y+2),'class':'w hit'},s);return y+30"
ed(w('ch4'),(L,""),("    Kt.text(s,x0,20,'News of a collision: out and back','b');","    "+L+"Kt.text(s,x0,20,'News of a collision: out and back','b');"),("'25.6 μs, finished too early','t-hit')","'25.6 μs, finished too early','t-hit ko')"),
 (D,"    return y+30"),("    o.rows.forEach(function(r){var ok=!d||","    if(d)Kt.el('path',{d:'M'+X(d)+' 4V'+(y+o.rows.length*52+2),'class':'w hit'},s);\n    o.rows.forEach(function(r){var ok=!d||"),("y+14,r[1],'s')","y+14,r[1],'s ko')"))
# ch6
ed(w('ch6'),("lw=W<420?78:110","lw=W<420?76:110,gp=W<420?2:5"),("x=lw+i*cw+5,","x=lw+i*cw+gp,"),("{x:x,y:y,width:cw-10,height:b[1]*H-8","{x:x,y:y,width:cw-2*gp,height:b[1]*H-8"),("Kt.text(g,x+(cw-10)/2,y+24,b[0]","Kt.text(g,x+cw/2-gp,y+24,b[0]"))
ed(S+'net-switch/figures.js',("font-size:13.5px;padding:0 0 3px;","font-size:13.5px;padding:0 8px 3px;"),("border-radius:8px;background:var(--fk-paper);color:var(--fk-ink);font:600 14.5px/38px","border-radius:8px;color:var(--fk-ink);font:600 14.5px/38px"))
# ch2
ed(w('ch2'),("G.T(W/2,224,'1 link, 4 channels'","G.T(W/2,224,W<420?'4 channels':'1 link, 4 channels'"),("'Shannon ceiling: '+c+' Mbps'","(W<420?'Ceiling: ':'Shannon ceiling: ')+c+' Mbps'"))
# ch13
ed(w('ch13'),("var two=o.sub!=null,r=(o.c&&o.c!=='dev'?","var two=!!o.sub,r=("),("fill=\"var(--fk-paper)\"/>':'')+'<rect x=\"'+x+'\" y=\"'+y+'\" width=\"'+w+'\" height=\"'+h+'\" rx=","fill=\"var(--fk-paper)\"/>')+'<rect x=\"'+x+'\" y=\"'+y+'\" width=\"'+w+'\" height=\"'+h+'\" rx="),
 ("P(6,y+16,'Alice','',{h:40})+P(388,y+16,'Bob','',{h:40})","P(6,y+16,'Alice','',{h:40,w:66})+P(408,y+16,'Bob','',{h:40,w:66})"),
 ("A(92,y+36,208,y+36,{no:1})+A(272,y+36,386,y+36,{no:1,dash:1}):A(92,y+36,386,y+36)","A(72,y+36,212,y+36,{no:1})+A(268,y+36,406,y+36,{no:1,dash:1}):A(72,y+36,406,y+36)"),
 ("B(208,y+20,64,32,'Eve'","B(212,y+20,56,32,'Eve'"),("T(150,y+28,left,'s')+T(330,y+28,right","T(142,y+28,left,'s')+T(337,y+28,right"),
 ("T(192,260,'56-bit key','s')+A(192,247,192,240)","T(192,268,'56-bit key','s')+A(192,252,192,240)"),
 ("B(6,y,172,40,e?","B(6,y,196,40,e?"),("A(178,y+20,244,y+20)","A(202,y+20,244,y+20)"),
 ("['R2',266,50],['mail server',330,88],['Bob',432,44]","['R2',262,46],['mail server',322,102],['Bob',438,40]"),("bar(72,121,291,","bar(72,121,285,"),("bar(142,41,374,","bar(142,41,373,"),("bar(212,41,454,","bar(212,41,458,"),
 ("'<mark>'+c+'</mark>'","'<b>'+c+'</b>'"),(".ch13-dg mark{background:var(--fk-mark);color:inherit;padding:0}",".ch13-dg b{background:var(--fk-mark);font-weight:600}"),
 (".ch13-fk.ch13-fk svg .s{font-size:17.6px}}",".ch13-fk.ch13-fk svg .s,.ch13-fk.ch13-fk svg .n{font-size:17.8px}.ch13-fk svg tspan[font-size]{font-size:15px}}',\n'.ch13-t small{font-size:13px;line-height:1.3}"))
ed(w('rev'),(".rev-host code{",".rev-host code{white-space:nowrap;"))
print('BAD',bad)
