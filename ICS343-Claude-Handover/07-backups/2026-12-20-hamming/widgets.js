/* ICS 343 Chapter 3B: models and hooks. Worksheets, strips and divisions come from systems/net-code (its README lists the options and
   the data-ln keys); the one-off drawings (cube, circles, the division by 7, the comparison) are here. Every figure opens on the
   course's own example, and every value shown is computed by net-code. */
var ch3b_NC=K.use('net-code'),ch3b_H=ch3b_NC.html;
if(!document.getElementById('ch3b-css')){var ch3b_st=document.createElement('style');ch3b_st.id='ch3b-css';ch3b_st.textContent=[
'.ch3b-why summary{cursor:pointer;font-weight:600;padding:6px 0;min-height:32px}.ch3b-why[open]{padding-bottom:8px}',
'.ch3b-tab td,.ch3b-tab th{vertical-align:top}',
'.ch3b-t{border-collapse:collapse;margin:0 auto;font:500 16px/1.35 var(--fk-f-mono);color:var(--fk-ink)}',
'.ch3b-t th{font:600 14px/1.3 var(--fk-f-label);color:var(--fk-ink2);text-align:left;padding:4px 14px 6px!important;border:0!important;border-bottom:1.5px solid var(--fk-ink)!important;background:none!important;vertical-align:bottom}',
'.ch3b-t td{padding:6px 14px!important;border:0!important;border-bottom:1px solid var(--fk-hair)!important;background:none}',
'.ch3b-t td.l{font-family:var(--fk-f-label)}.ch3b-t td.y{color:var(--fk-ok);font:600 15px/1.3 var(--fk-f-label)}.ch3b-t td.n{color:var(--fk-hit);font:600 15px/1.3 var(--fk-f-label)}',
'.ch3b-t td b.r{background:var(--fk-b-fill);padding:1px 2px}',
'.ch3b-t td i.h{font-style:normal;color:var(--fk-hit);font-weight:700;box-shadow:inset 0 -2px 0 var(--fk-hit)}',
'@media (max-width:520px){.ch3b-t td,.ch3b-t th{padding:5px 6px!important}.ch3b-t{font-size:14.5px}}',
'.ch3b-lane{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:4px 14px;align-items:center;margin:0 0 18px}',
'.ch3b-lane b{font:600 15px/1.2 var(--fk-f-label)}.ch3b-lane p{grid-column:2;margin:0;font:500 14.5px/1.3 var(--fk-f-label);color:var(--fk-hit)}',
'.ch3b-track{height:38px;border:1px solid var(--fk-ink2);position:relative;overflow:hidden;background:var(--fk-paper)}',
'.ch3b-noise{position:absolute;top:0;bottom:0;left:26%;width:40%;background:var(--fk-hit-fill);border:solid var(--fk-hit);border-width:0 2px}',
'.ch3b-inv{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0 0;align-items:center;font:500 14px var(--fk-f-label);color:var(--fk-ink2)}',
'.ch3b-inv span{font:500 16px/30px var(--fk-f-mono);border:1.5px dashed var(--fk-hit);color:var(--fk-hit);padding:0 9px}',
'.ch3b-cs{display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:7px 12px;max-width:460px;margin:0 auto}',
'.ch3b-cs i{display:flex;height:17px}.ch3b-cs i span{flex:1;border:1px solid var(--fk-ink2);border-left-width:0}.ch3b-cs i span:first-child{border-left-width:1px}.ch3b-cs i span.x{background:var(--fk-hit)}',
'.ch3b-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 22px}@media (max-width:520px){.ch3b-two{grid-template-columns:1fr}}',
'.ch3b-box{border-top:2px solid var(--fk-ink);padding:8px 2px 0}.ch3b-box h4{margin:0 0 8px;font:600 15px/1.2 var(--fk-f-label);color:var(--fk-ink)}',
'.ch3b-box pre{margin:0;font:500 16px/1.6 var(--fk-f-mono);color:var(--fk-ink);background:none;border:0;padding:0;white-space:pre}',
'.ch3b-box p{margin:8px 0 0;font:500 14.5px/1.4 var(--fk-f-label);color:var(--fk-ink2)}.ch3b-box p.ok{color:var(--fk-ok)}.ch3b-box p.no{color:var(--fk-hit)}',
'.ch3b-box pre em{font-style:normal;background:var(--fk-b-fill);font-weight:700}',
'.ch3b-nums{display:flex;gap:8px;justify-content:center;margin:0 0 16px}.ch3b-nums span{min-width:42px;text-align:center;font:600 18px/38px var(--fk-f-mono);border:1px solid var(--fk-ink2);background:var(--fk-a-fill)}.ch3b-nums span.c{background:var(--fk-b-fill);margin-left:8px}',
'.ch3b-zones{display:grid;grid-template-columns:8fr 2.6fr 6fr;margin:0 0 14px;font-family:var(--fk-f-label)}.ch3b-zones>div{padding:10px 8px;border:1px solid var(--fk-ink);border-left-width:0;text-align:center;font:500 14.5px/1.35 var(--fk-f-label);color:var(--fk-ink)}.ch3b-zones>div:first-child{border-left-width:1px;background:var(--fk-ok-fill)}.ch3b-zones>div:nth-child(2){background:var(--fk-hit-fill)}.ch3b-zones>div:nth-child(3){background:var(--fk-b-fill)}.ch3b-zones b{display:block;font-size:16px}',
'@media (max-width:520px){#ch3b-red svg .s,#ch3b-dmin svg .s,#ch3b-terr svg .s{font-size:19px}.ch3b-poly{--cp:43px}#ch3b-fec svg text{font-size:19.5px}#ch3b-dmin svg .b:not(.big),#ch3b-terr svg .b:not(.big){font-size:19.5px}#ch3b-std td:first-child{white-space:nowrap}}',
'@media (max-width:520px){.ch3b-zones{grid-template-columns:1fr}.ch3b-zones>div,.ch3b-zones>div:first-child{border-width:0 0 1px 1px;text-align:left}}',
'.ch3b-run{display:grid;grid-template-columns:22px repeat(7,var(--rc,27px));justify-content:center;align-items:center;font:500 18px/34px var(--fk-f-mono);color:var(--fk-ink)}.ch3b-run.full{--rc:36px;grid-template-columns:auto repeat(7,var(--rc)) auto;font-size:21px;line-height:42px}',
'.ch3b-run i{font-style:normal;text-align:center}.ch3b-run .l{font:500 15px/1 var(--fk-f-label);color:var(--fk-ink2);text-align:right;padding-right:9px}.ch3b-run .n{font:500 14.5px/1.25 var(--fk-f-label);color:var(--fk-ink2);padding-left:14px;max-width:150px}',
'.ch3b-run .e{background:var(--fk-b-fill)}.ch3b-run .d{color:var(--fk-a);background:var(--fk-a-fill);font-weight:700}.ch3b-run .v{visibility:hidden}.ch3b-run .o{border-top:1.5px solid var(--fk-ink2);margin-bottom:10px}.ch3b-run .g{color:var(--fk-ink2);opacity:.55}.ch3b-run .a{background:var(--fk-b-fill);font-weight:700}',
'@media (max-width:520px){.ch3b-run.full{--rc:34px;grid-template-columns:auto repeat(7,var(--rc))}.ch3b-run.full .n{display:none}}',
'.ch3b-xr{display:grid;grid-template-columns:26px repeat(4,72px);justify-content:center;align-items:center;row-gap:6px;text-align:center;font:600 28px/52px var(--fk-f-mono);color:var(--fk-ink)}.ch3b-xr i{font-style:normal}.ch3b-xr .sm{display:block;line-height:0}.ch3b-xr .o{border-top:2px solid var(--fk-ink)}.ch3b-xr .l{color:var(--fk-ink2)}.ch3b-xr small{font:500 14.5px/1.3 var(--fk-f-label);color:var(--fk-ink2)}.fk .ch3b-xr .sm>button{all:unset;box-sizing:border-box;display:inline-block;width:52px;height:52px;line-height:49px;border:1.5px solid var(--fk-ink2);cursor:pointer;text-align:center}.fk .ch3b-xr .sm>button:hover{background:var(--fk-a-fill)}.fk .ch3b-xr .sm>button:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}@media (max-width:520px){.ch3b-xr{grid-template-columns:22px repeat(4,64px)}}',
'.ch3b-job{text-align:center;font:500 15px/1.4 var(--fk-f-label);color:var(--fk-ink2)}.ch3b-job>p{margin:0 0 6px}.ch3b-cw{display:inline-flex;font:600 20px/36px var(--fk-f-mono);color:var(--fk-ink)}.ch3b-cw i{font-style:normal;width:28px;text-align:center}.ch3b-cw .r{background:var(--fk-b-fill)}.ch3b-cw .h{color:var(--fk-hit);box-shadow:inset 0 -3px 0 var(--fk-hit)}.ch3b-job>small{display:flex;width:196px;margin:2px auto 26px;font-size:14px}.ch3b-job>small span:first-child{width:112px}.ch3b-job>small span:last-child{width:84px}.ch3b-job .ch3b-box>b{display:block;font:700 24px/1.4 var(--fk-f-mono);color:var(--fk-ink)}.ch3b-job .ch3b-box .ok,.ch3b-job .ch3b-box .no{margin-top:2px;font-weight:600}',
'.ch3b-poly{display:grid;margin:0 auto;width:max-content;text-align:center}.ch3b-poly span{padding:4px 0}',
'.ch3b-poly .p{font:500 13.5px/1 var(--fk-f-label);color:var(--fk-ink2)}.ch3b-poly .b{font:600 18px/26px var(--fk-f-mono);border:1px solid var(--fk-ink2);border-right-width:0}.ch3b-poly .b.z{border-right-width:1px}.ch3b-poly .b.on{background:var(--fk-a-fill)}.ch3b-poly .a{color:var(--fk-ink2);font-size:14px;line-height:1}.ch3b-poly .t{font:600 18px/1.3 var(--fk-f-label)}'
].join('\n');document.head.appendChild(ch3b_st)}
function ch3b_g(id){return document.getElementById(id)}
function ch3b_fig(id,html,cap,max){return FIGK.figure(ch3b_g(id),{html:html,caption:cap||'',max:max||560})}
function ch3b_svg(id,vb,title,desc,max){var f=FIGK.figure(ch3b_g(id),{viewBox:vb,title:title,desc:desc,max:max||520});return f.svg}
/* a row of choices over a drawing: opts [[label, html or function]], opens on index i0 */
function ch3b_pick(id,opts,draw,i0,cap,max){ch3b_g(id).innerHTML='';var f=FIGK.figure(ch3b_g(id),{html:'<div class="sm net-code-pick">'+opts.map(function(o,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(i===i0)+'">'+o[0]+'</button>'}).join('')+'</div><div class="ch3b-d"></div>',caption:cap||'',max:max||560}),d=f.fig.querySelector('.ch3b-d'),B=[].slice.call(f.fig.querySelectorAll('.net-code-pick>button'));
  ch3b_NC.css();function go(i){B.forEach(function(b,k){b.setAttribute('aria-pressed',String(k===i))});draw(d,opts[i],i)}B.forEach(function(b,k){b.onclick=function(){go(k)}});go(i0);return f}
/* keep the keyboard on the bit that was pressed when a figure redraws */
function ch3b_bits(root,fn){[].forEach.call(root.querySelectorAll('button[data-b]'),function(b){b.onclick=function(){var k=b.dataset.b,had=document.activeElement===b;fn(k);if(had){var n=root.querySelector('button[data-b="'+k+'"]');if(n)n.focus()}}})}
function ch3b_say(h){return '<p class="net-code-say" aria-live="polite">'+h+'</p>'}
function ch3b_split(w,r,hit){var o='';for(var i=0;i<w.length;i++){var c=(hit||[]).indexOf(i+1)>=0?'<i class="h">'+w[i]+'</i>':w[i];o+=i===w.length-r?'<b class="r">'+c:c}return r?o+'</b>':o}
/* keys: <x>p1 <x>r1 ... the steps, kw the word, kr its last places, ka what is left; full: labels on both sides */
function ch3b_run(word,x,kw,kr,ka,full){var K=ch3b_NC.copies({dividend:word,div:'1011'}),n=word.length,h='';
  function row(l,w,cls,ln,note){h+='<span class="l" data-ln="'+ln+'n">'+l+'</span>'+w.split('').map(function(b,i){var c=cls(b,i);return '<i class="'+c[0]+'"'+(c[1]?' data-ln="'+c[1]+'"':'')+'>'+b+'</i>'}).join('')+(full?'<span class="n" data-ln="'+ln+'n">'+note+'</span>':'')}
  row(full?'start':'',word,function(b,i){return i>n-4?['e',kw+' '+kr]:['',kw+(full?'':' same')]},kw,'data and 3 empty places');
  K.steps.forEach(function(s,k){var p=x+'p'+(k+1),r=x+'r'+(k+1),z=k===K.steps.length-1,f=s.left.indexOf('1');
    row('⊕',s.copy,function(b,i){return i>=s.at&&i<s.at+4?['d'+(i===s.at?' f':''),p]:['v','']},p,k?'1011 under the next 1':'1011 under the first 1');
    row('=',s.left,function(b,i){return [(z&&i>n-4?'a':i<=s.at||f<0||i<f?'g':'')+' o',r+(z&&i>n-4?' '+ka:'')]},r,z?'that 1 is erased too':'the first 1 is erased')});
  return '<div class="ch3b-run'+(full?' full':'')+'">'+h+'</div>'}
var ch3b_N='http://www.w3.org/2000/svg',ch3b_B4=['1100111','1011101','0111001','0101001'];

Object.assign(AFTER,{
ch3b_burst:function(){var s='0100010001000011',r='0101110101000011';ch3b_fig('ch3b-burst',ch3b_H.strip({numbers:'left',numbersTop:true,moves:[4,5,8],burst:{from:4,to:8,text:'burst, 5 bits long'},
  rows:[{label:'sent',word:s,key:'tx'},{label:'received',word:r,key:'rx',roles:{4:'hit',5:'hit',8:'hit'}}]}),'Sixteen bits as sent and as received.',620)},

ch3b_rate:function(){function ticks(n){var o='';for(var i=1;i<n;i++)o+='<line x1="'+(100*i/n)+'%" x2="'+(100*i/n)+'%" y1="0" y2="100%" stroke="currentColor" stroke-width="1"/>';return '<svg width="100%" height="100%" style="max-width:none;position:absolute;inset:0;color:var(--fk-ink2)" aria-hidden="true">'+o+'</svg>'}
  ch3b_pick('ch3b-rate',[['Noise of 1/100 s',.01],['Noise of 2 ms',.002]],function(d,o){var T=o[1],f=function(R){return ch3b_NC.noise({rate:R,seconds:T}).bits.toLocaleString('en-US')};
   d.innerHTML='<div class="ch3b-lane" data-ln="rate:1"><b>1 kbps</b><div class="ch3b-track">'+ticks(T===.01?25:5)+'<div class="ch3b-noise"></div></div><p>the noise covers '+f(1e3)+' bits</p></div>'+
   '<div class="ch3b-lane" data-ln="rate:2"><b>1 Mbps</b><div class="ch3b-track"><div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,var(--fk-ink2) 0 1px,transparent 1px 3px);opacity:.55"></div><div class="ch3b-noise"></div></div><p>the same noise covers '+f(1e6)+' bits</p></div>'+
   '<table class="ch3b-t"><tr><th>data rate</th><th>bits hit by '+(T===.01?'1/100 s':'2 ms')+' of noise</th></tr>'+[[1500,'1500 bps'],[12e3,'12 kbps'],[100e3,'100 kbps'],[100e6,'100 Mbps']].map(function(r){return '<tr><td>'+r[1]+'</td><td>'+f(r[0])+'</td></tr>'}).join('')+'</table>'},0,'Time runs to the right. One cell is one bit.')},

ch3b_red:function(){var v=ch3b_svg('ch3b-red','0 0 400 290','Redundant bits at the sender and the receiver','The sender computes 3 redundant bits from 8 data bits and sends both. The receiver checks them: if they agree the data goes on, if not it is rejected.',500),el=FIGK.el,T=FIGK.text,D='10110010',R='101';
  function box(x,y,w,h,ln,fill){var g=el('g',{'data-ln':ln||null},v);el('rect',{x:x,y:y,width:w,height:h,fill:fill||'var(--fk-paper)',stroke:'var(--fk-ink)','stroke-width':1.2},g);return g}
  function bits(x,y,red,t){var g=box(x,y,92,30,'data','var(--fk-a-fill)');T(g,x+46,y+20,D,'mono','middle');if(red){g=box(x+92,y,44,30,'red','var(--fk-b-fill)');T(g,x+114,y+20,R,'mono b','middle')}if(t)T(v,x,y-7,t,'s')}
  T(v,6,18,'Sender','b');T(v,226,18,'Receiver','b');
  bits(6,52,false,'data');FIGK.arrow(v,52,84,52,132);T(v,60,104,'compute','s');bits(6,136,true,'');T(v,60,126,'redundant bits','s');
  bits(226,224,true,'');T(v,284,216,'what arrives','s');el('path',{d:'M74 168V239H218',fill:'none',stroke:'var(--fk-ink)','stroke-width':1.4},v);FIGK.arrow(v,206,239,224,239,'var(--fk-ink)',1.4);T(v,82,277,'the link, with noise','s');
  var g=el('g',{'data-ln':'ok'},v);el('path',{d:'M272 130L318 156L272 182L226 156Z',fill:'var(--fk-paper)',stroke:'var(--fk-ink)','stroke-width':1.4},g);T(g,272,161,'agree?','','middle');FIGK.arrow(v,272,222,272,184);
  g=el('g',{'data-ln':'yes'},v);FIGK.arrow(g,272,128,272,86);T(g,280,112,'yes','b');bits(226,52,false,'');T(v,226,45,'data, passed on','s');
  g=el('g',{'data-ln':'no'},v);FIGK.arrow(g,320,156,350,156,'var(--fk-hit)',1.6);T(g,324,147,'no','b');T(g,354,161,'reject','b')},

ch3b_cases:function(){function strip(a){var o='<i>';for(var i=0;i<8;i++)o+='<span'+(a.indexOf(i)>=0?' class="x"':'')+'></span>';return o+'</i>'}
  ch3b_pick('ch3b-cases',[['One wrong bit',1],['Two wrong bits',2]],function(d,o){var L=[],i,j;for(i=0;i<8;i++){if(o[1]===1)L.push([i]);else for(j=i+1;j<8;j++)L.push([i,j])}
   d.innerHTML='<div class="ch3b-cs" data-ln="cases">'+L.map(strip).join('')+'</div>'+ch3b_say(L.length+' places the '+(o[1]===1?'wrong bit':'two wrong bits')+' could be.')},1,'Each small strip is the same 8-bit unit. Dark cells are the wrong bits.')},

ch3b_code:function(){ch3b_fig('ch3b-code','<table class="ch3b-t"><tr><th>dataword<br>k = 2 bits</th><th>codeword<br>n = 3 bits</th></tr>'+['00','01','10','11'].map(function(d){var c=ch3b_NC.parity({data:d}).codeword;return '<tr><td data-ln="dw">'+d+'</td><td data-ln="cw">'+c.slice(0,2)+'<b class="r" data-ln="red">'+c[2]+'</b></td></tr>'}).join('')+'</table>'+
  '<div class="ch3b-inv" data-ln="inv">never sent:'+['001','010','100','111'].map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>','The last bit of each codeword is the redundant bit.',420)},

ch3b_cube:function(){var P={},V=['000','011','101','110'],W=3;ch3b_NC.css();
  ['000','001','010','011','100','101','110','111'].forEach(function(c){var a=+c[0],b=+c[1],z=+c[2];P[c]=[90+z*190+a*78,268-b*180-a*58]});
  ch3b_pick('ch3b-cube',[['One bit changes',['011','111']],['Two bits change',['011','001','000']]],function(d,o){d.innerHTML='<svg viewBox="0 0 460 310" role="img" aria-label="Cube of all 3-bit patterns"></svg>'+ch3b_say(o[1].length===2?'<code>111</code> is not a codeword: the receiver discards it.':'<code>000</code> is a codeword: the receiver accepts it and reads <code>00</code>.');
   var v=d.querySelector('svg'),el=FIGK.el,w=o[1],k=Object.keys(P),i,j;
   for(i=0;i<8;i++)for(j=i+1;j<8;j++)if(ch3b_NC.distance({x:k[i],y:k[j]}).d===1){var A=P[k[i]],B=P[k[j]];el('path',{d:'M'+A+'L'+B,stroke:'var(--fk-ink2)','stroke-width':1.3,opacity:.65},v)}
   for(i=1;i<w.length;i++){var a=P[w[i-1]],b=P[w[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;FIGK.arrow(v,a[0]+ux*27,a[1]+uy*27,b[0]-ux*28,b[1]-uy*28,'var(--fk-hit)',W)}
   k.forEach(function(c){var ok=V.indexOf(c)>=0,g=el('g',{'data-ln':'n:'+c+(ok?' valid':' empty')},v),last=c===w[w.length-1];el('circle',{cx:P[c][0],cy:P[c][1],r:25,fill:'var(--fk-paper)'},g);el('circle',{cx:P[c][0],cy:P[c][1],r:25,fill:ok?'var(--fk-a-fill)':'var(--fk-paper)',stroke:last?'var(--fk-hit)':ok?'var(--fk-a)':'var(--fk-ink2)','stroke-width':last||ok?2.6:1.2,'stroke-dasharray':ok?null:'4 4'},g);FIGK.text(g,P[c][0],P[c][1]+6,c,'mono'+(ok?' b':''),'middle')})},0,'Filled corners with a solid ring are codewords; empty, dashed corners are invalid patterns.',500)},

ch3b_dist:function(){ch3b_pick('ch3b-dist',[['Two 5-bit words',['10101','11110']],['Two codewords of the 3-bit code',['000','011']]],function(d,o){var r=ch3b_NC.distance({x:o[1][0],y:o[1][1]}),R={};r.xor.split('').forEach(function(c,i){if(c==='1')R[i+1]='hit'});
   d.innerHTML=ch3b_H.strip({rows:[{label:'x',word:o[1][0]},{label:'y',word:o[1][1]},{label:'x ⊕ y',word:r.xor,roles:R}]})+ch3b_say(r.d+' ones, so the words differ in '+r.d+' positions: <code>d = '+r.d+'</code>.')},0,'A 1 in the last row marks a position where the two words differ.',460)},

ch3b_dmin:function(){ch3b_circles('ch3b-dmin','s',false)},
ch3b_terr:function(){ch3b_circles('ch3b-terr','t',true)},

ch3b_lin:function(){var C=['000','011','101','110'];ch3b_fig('ch3b-lin','<table class="ch3b-t"><tr><th>codeword</th><th data-ln="ones">number of 1s</th></tr>'+C.map(function(c){var n=c.replace(/0/g,'').length;return '<tr data-ln="row:'+c+'"><td>'+c+'</td><td data-ln="ones">'+(n?n:'0, not counted')+'</td></tr>'}).join('')+'</table>'+
  ch3b_H.strip({rows:[{label:'',word:'011'},{label:'⊕',word:'101'},{label:'=',word:'110',roles:{1:'dat',2:'dat',3:'dat'}}]}),'All codewords of the 3-bit code, and the XOR of two of them.',400);ch3b_g('ch3b-lin').querySelector('.net-code').style.marginTop='18px'},

ch3b_par:function(){var rx='10111';function draw(){var tx='10111',h=[],i,r=ch3b_NC.parityCheck({word:rx}),R={};for(i=0;i<5;i++)if(rx[i]!==tx[i]){h.push(i+1);R[i+1]='hit'}
   var html=ch3b_H.strip({rows:[{label:'sent',word:tx,split:1,key:'tx',note:'three 1s in the data, so the parity bit is 1'}]})+'<div style="text-align:center;font:500 14px var(--fk-f-label);color:var(--fk-ink2);margin:8px 0">received; press a bit to flip it</div>'+
    '<div class="net-code" style="--nb:46px"><div class="net-code-blk sm" style="grid-template-columns:repeat(5,max-content)">'+rx.split('').map(function(b,k){return '<button type="button" class="net-code-c '+(h.indexOf(k+1)>=0?'net-code-hit':k===4?'net-code-red':'net-code-dat')+'" data-b="'+(k+1)+'" data-ln="rx rx:'+(k+1)+'" aria-label="bit '+(k+1)+', '+b+'" style="outline-offset:-1px;box-shadow:inset 0 0 0 1px var(--fk-ink2)">'+b+'</button>'}).join('')+'</div></div>'+
    '<div data-ln="syn">'+ch3b_say(r.ones+' ones: '+(r.accept?'even':'odd')+'. Syndrome <code>'+r.syndrome+'</code>. '+(r.accept?'Accept the data <code>'+r.data+'</code>'+(h.length?', which is wrong.':'.'):'Discard.'))+'</div>';
   ch3b_g('ch3b-par').innerHTML='';ch3b_fig('ch3b-par',html,'The last bit is the parity bit.',520);ch3b_bits(ch3b_g('ch3b-par'),function(k){rx=ch3b_NC.flip({word:rx,pos:+k,from:'left'}).word;draw()})}draw()},

ch3b_five:function(){var C=[['No error',[]],['One data bit wrong',[3]],['Only the parity bit wrong',[5]],['Two bits wrong',[1,5]],['Three bits wrong',[1,2,3]]];
  ch3b_fig('ch3b-five','<table class="ch3b-t"><tr><th>what happens</th><th>received</th><th>1s</th><th>syndrome</th><th>receiver</th></tr>'+C.map(function(c,i){var w=c[1].length?ch3b_NC.flip({word:'10111',pos:c[1],from:'left'}).word:'10111',r=ch3b_NC.parityCheck({word:w}),bad=r.accept&&c[1].length;return '<tr data-ln="case:'+(i+1)+'"><td class="l">'+c[0]+'</td><td>'+ch3b_split(w,1,c[1])+'</td><td>'+r.ones+'</td><td>'+r.syndrome+'</td><td class="'+(bad?'n':'y')+'">'+(r.accept?'accepts '+r.data+(bad?', wrong':''):'discards')+'</td></tr>'}).join('')+'</table>','The codeword 10111 sent five times. Underlined bits changed on the way.',640)},

ch3b_2d:function(){ch3b_fig('ch3b-2d',ch3b_H.block({block:ch3b_NC.parity2d({rows:ch3b_B4}).block,labels:true}),'Data on the left of the line and above it, parity bits in the last column and the last row.',560)},

ch3b_2dx:function(){var B0=ch3b_NC.parity2d({rows:ch3b_B4}).block,sets=[['One wrong bit',[[2,3]]],['Three wrong bits',[[1,2],[2,4],[3,4]]],['A rectangle',[[1,2],[1,5],[3,2],[3,5]]]],cur;
  ch3b_pick('ch3b-2dx',sets,function(d,o){cur=o[1].map(function(x){return x.slice()});(function draw(){var B=B0.slice();cur.forEach(function(x){B[x[0]-1]=ch3b_NC.flip({word:B[x[0]-1],pos:x[1],from:'left'}).word});var r=ch3b_NC.check2d({block:B});
    d.innerHTML=ch3b_H.block({block:B,hit:cur,check:true,flip:true})+ch3b_say(!cur.length?'Every row and column is even: no error.':r.at?'One odd row and one odd column: the bit in row '+r.at.row+', column '+r.at.col+'.'+(cur.length>1?' Here that is the wrong place to repair.':''):r.detected?'The error is detected, but the odd rows and columns do not point at one bit.':'Every row and column is even. The receiver accepts, and '+cur.length+' bits are wrong.');
    ch3b_bits(d,function(k){var p=k.split(',').map(Number),i=-1;cur.forEach(function(x,n){if(x[0]===p[0]&&x[1]===p[1])i=n});if(i<0)cur.push(p);else cur.splice(i,1);draw()})})()},0,'',560)},

ch3b_job:function(){var C=ch3b_NC.crc({data:'1001',div:'1011'}).codeword,bad=ch3b_NC.flip({word:C,pos:4,from:'left'}).word,s=function(x){return ch3b_NC.crcCheck({word:x,div:'1011'}).syndrome},sp=function(x,h){return '<div class="ch3b-cw">'+x.split('').map(function(b,i){return '<i class="'+(i>3?'r':'')+(h===i+1?' h':'')+'"'+(i>3&&!h?' data-ln="red"':'')+'>'+b+'</i>'}).join('')+'</div>'};
  ch3b_fig('ch3b-job','<div class="ch3b-job"><p>The sender sends</p><div data-ln="tx">'+sp(C)+'</div><small><span>data</span><span>check bits</span></small><div class="ch3b-two">'+
   '<div class="ch3b-box" data-ln="ok"><h4>Arrives unchanged</h4>'+sp(C)+'<p>the recipe ends in</p><b>'+s(C)+'</b><p class="ok">keep 1001</p></div>'+
   '<div class="ch3b-box" data-ln="bad"><h4>One bit changed</h4>'+sp(bad,4)+'<p>the recipe ends in</p><b>'+s(bad)+'</b><p class="no">throw it away</p></div></div></div>','',560)},

ch3b_xor:function(){var T='1001',D='1011';(function draw(){ch3b_g('ch3b-xor').innerHTML='';var row=function(l,w,f){return '<span class="l">'+l+'</span>'+w.split('').map(f).join('')},R=T.split('').map(function(b,i){return b===D[i]?'0':'1'}).join(''),k=function(i){return 'col:'+(i+1)+' '+(T[i]===D[i]?'same':'diff')};
  ch3b_fig('ch3b-xor','<div class="ch3b-xr">'+row('',T,function(b,i){return '<span class="sm"><button type="button" data-b="'+i+'" data-ln="'+k(i)+'" aria-label="bit '+(i+1)+', '+b+'">'+b+'</button></span>'})+row('⊕',D,function(b,i){return '<i data-ln="'+k(i)+'">'+b+'</i>'})+row('=',R,function(b,i){return '<i class="o" data-ln="'+k(i)+'">'+b+'</i>'})+row('',T,function(b,i){return '<small>'+(b===D[i]?'same':'different')+'</small>'})+'</div>','Press a bit in the top row to change it.',440);
  ch3b_bits(ch3b_g('ch3b-xor'),function(i){T=T.split('').map(function(b,n){return n===+i?(b==='1'?'0':'1'):b}).join('');draw()})})()},

/* the recipe as rows: the word, then the divisor under the first 1 and the XOR, until it no longer fits */
ch3b_off:function(){ch3b_fig('ch3b-off',ch3b_run('1001000','','w','room','ans',true),'Data 1001, divisor 1011.',560)},

ch3b_why:function(){ch3b_fig('ch3b-why','<div class="ch3b-two ch3b-duo"><div class="ch3b-box"><h4>Sender: empty places</h4>'+ch3b_run('1001000','s','sw','sr','sa')+'</div><div class="ch3b-box"><h4>Receiver: 110 in them</h4>'+ch3b_run('1001110','r','rw','rr','ra')+'</div></div>','1011 goes under the same places on both sides. Only the last three places differ.',600)},

ch3b_tx:function(){ch3b_fig('ch3b-tx',ch3b_H.division({data:'1001',div:'1011',notes:true}),'Dataword 1001, divisor 1011. Green bits are the ones brought down.',600)},

ch3b_rx:function(){var tx='1001110',rx='1000110';(function draw(){var h=[],i,r=ch3b_NC.crcCheck({word:rx,div:'1011'});for(i=0;i<7;i++)if(rx[i]!==tx[i])h.push(i+1);ch3b_g('ch3b-rx').innerHTML='';
   ch3b_fig('ch3b-rx','<div class="net-code" style="--nb:44px"><div class="net-code-blk sm" style="grid-template-columns:repeat(7,max-content)">'+rx.split('').map(function(b,k){return '<button type="button" class="net-code-c '+(h.indexOf(k+1)>=0?'net-code-hit':k>3?'net-code-red':'net-code-dat')+'" data-b="'+(k+1)+'"'+(h.indexOf(k+1)>=0?' data-ln="hit"':'')+' aria-label="received bit '+(k+1)+', '+b+'" style="box-shadow:inset 0 0 0 '+(h.indexOf(k+1)>=0?'2px var(--fk-hit)':'1px var(--fk-ink2)')+'">'+b+'</button>'}).join('')+'</div></div>'+
    '<p style="text-align:center;margin:6px 0 10px;font:500 14px var(--fk-f-label);color:var(--fk-ink2)">the received word; press a bit to flip it</p>'+ch3b_H.division({dividend:rx,div:'1011',hit:h})+
    ch3b_say('Syndrome <code>'+r.syndrome+'</code>: '+(r.accept?'accept the data <code>'+r.data+'</code>'+(h.length?', although it is wrong.':'.'):'discard.')),'',560);
   ch3b_bits(ch3b_g('ch3b-rx'),function(k){rx=ch3b_NC.flip({word:rx,pos:+k,from:'left'}).word;draw()})})()},

ch3b_cyc:function(){var c=[],i,at=1,W=['1011000'];for(i=0;i<16;i++)c.push(ch3b_NC.crc({data:('000'+i.toString(2)).slice(-4),div:'1011'}));for(i=0;i<6;i++)W.push(ch3b_NC.rotate({word:W[i]}).word);
  var f=ch3b_fig('ch3b-cyc','<div class="ch3b-d"></div><div class="sm net-code-pick" style="margin:10px auto"><button type="button">Rotate one place</button></div><div class="ch3b-e"></div>','Divisor 1011. The last three bits of each codeword are the remainder.',520),d=f.fig.querySelector('.ch3b-d'),e=f.fig.querySelector('.ch3b-e');ch3b_NC.css();
  function draw(){var now=W[at%7],was=W[(at+6)%7];function row(x){var on=x.codeword===now||x.codeword===was;return '<td style="color:var(--fk-ink2)">'+x.data+'</td><td data-ln="cw:'+x.codeword+'"'+(on?' style="box-shadow:inset 0 0 0 2px var('+(x.codeword===now?'--fk-a)':'--fk-hair)')+'"':'')+'>'+ch3b_split(x.codeword,3)+'</td>'}
   d.innerHTML=ch3b_H.strip({rows:[{label:'codeword',word:was,roles:{1:'dat'}},{label:'rotated',word:now,roles:{7:'dat'}}]}).replace(/net-code-dat" data-ln="/g,'net-code-dat" data-ln="mv ');
   var h='';for(i=0;i<8;i++)h+='<tr>'+row(c[i])+row(c[i+8])+'</tr>';e.innerHTML='<table class="ch3b-t"><tr><th>data</th><th>codeword</th><th>data</th><th>codeword</th></tr>'+h+'</table>'}
  f.fig.querySelector('.net-code-pick button').onclick=function(){at++;draw()};draw()},

ch3b_poly:function(){ch3b_pick('ch3b-poly',[['1000011','1000011'],['1011, the divisor','1011'],['1001000','1001000']],function(d,o){var w=o[1],n=w.length,p=ch3b_NC.poly({bits:w}),h='',i;for(i=0;i<n;i++)h+='<span class="p" data-ln="pos">'+(n-1-i)+'</span>';for(i=0;i<n;i++)h+='<span class="b'+(w[i]==='1'?' on':'')+(i===n-1?' z':'')+'">'+w[i]+'</span>';
   for(i=0;i<n;i++)h+='<span class="a">'+(w[i]==='1'?'↓':'')+'</span>';for(i=0;i<n;i++)h+='<span class="t" data-ln="term">'+(w[i]==='1'?ch3b_NC.poly({bits:'1'+new Array(n-i).join('0')}).poly:'')+'</span>';
   d.innerHTML='<div class="ch3b-poly" style="grid-template-columns:repeat('+n+',var(--cp,52px))">'+h+'</div>'+ch3b_say('<code>'+w+'</code> = '+p.poly+', degree '+p.degree+'.')},0,'Positions above the bits, powers of x below the 1s.',480)},

ch3b_pdiv:function(){ch3b_pick('ch3b-pdiv',[['Powers of x','p'],['Bits','b']],function(d,o){d.innerHTML=o[1]==='p'?ch3b_H.polydiv({data:'1001',div:'1011'}):ch3b_H.division({data:'1001',div:'1011'})},0,'Dataword 1001 divided by 1011, the same work in two notations.',640)},

ch3b_ep:function(){var g='10011',c=ch3b_NC.crc({data:'110111',div:g});ch3b_pick('ch3b-ep',[['One wrong bit',[5]],['Pattern 10011',[3,6,7]],['Pattern 10001',[3,7]]],function(d,o){var f=ch3b_NC.flip({word:c.codeword,pos:o[1],from:'left'}),s=ch3b_NC.crcCheck({word:f.word,div:g}),se=ch3b_NC.crcCheck({word:f.error,div:g}),R={};o[1].forEach(function(i){R[i]='hit'});
   d.innerHTML=ch3b_H.strip({rows:[{label:'codeword sent',word:c.codeword,split:4,key:'cw'},{label:'error pattern e',word:f.error,roles:R,key:'e'},{label:'received',word:f.word,roles:R,key:'rx'}]})+
    '<table class="ch3b-t" style="margin-top:16px"><tr><th>divide by 10011</th><th>what is left</th></tr><tr data-ln="sc"><td class="l">the codeword</td><td>0000</td></tr><tr data-ln="se"><td class="l">e alone</td><td>'+se.syndrome+'</td></tr><tr data-ln="syn"><td class="l">the received word</td><td><b>'+s.syndrome+'</b>, '+(s.accept?'accepted':'discarded')+'</td></tr></table>'},0,'Divisor 10011, so there are 4 redundant bits.',560)},

ch3b_gen:function(){var G=['101','100','1','10111','101101','111','10011'];var e=ch3b_NC.copies({dividend:'10011001',div:'101101'});ch3b_fig('ch3b-gen',ch3b_H.strip({rows:e.steps.map(function(x,i){return {label:'copy '+(i+1),word:x.copy.split('').map(function(b,j){return j<x.at||j>x.at+5?' ':b}).join(''),key:'cp'}}).concat([{label:'together',word:e.dividend,roles:{1:'ends',8:'ends'},key:'sum'}])}).replace(/class="([^"]*)net-code-ends" data-ln="/g,'class="$1net-code-hit" data-ln="ends ')+'<table style="margin-top:16px" class="ch3b-t"><tr><th>divisor</th><th data-ln="ones">number of 1s</th><th>catches every single error</th><th>catches every odd number</th></tr>'+G.map(function(g){var q=ch3b_NC.generator({div:g});return '<tr data-ln="g:'+g+'"><td>'+g+'</td><td data-ln="ones">'+q.terms+'</td><td class="'+(q.single?'y':'n')+'">'+(q.single?'yes':g==='1'?'no, only one bit':'no, ends in 0')+'</td><td class="'+(q.qualified&&q.odd?'y':'n')+'">'+(!q.qualified?'not usable':q.odd?'yes':'no')+'</td></tr>'}).join('')+'</table>','',620)},

ch3b_br:function(){ch3b_pick('ch3b-br',[['CRC-8',8],['CRC-32',32]],function(d,o){var r=o[1];function m(p){return '(½)<sup>'+p+'</sup>'}function sh(L){var x=ch3b_NC.burstChance({r:r,L:L});return r===8?x.detect.toFixed(3):'all but about '+Math.round(x.miss*1e12)+' in a million million'}
   d.innerHTML='<div class="ch3b-zones"><div data-ln="z:1"><b>up to '+r+' bits</b>always caught</div><div data-ln="z:2"><b>'+(r+1)+' bits</b>missed '+m(r-1)+'</div><div data-ln="z:3"><b>'+(r+2)+' bits or more</b>missed '+m(r)+'</div></div>'+
    '<table class="ch3b-t"><tr><th>burst length L</th><th>rule</th><th>chance of being caught</th></tr>'+(r===8?[6,9,15]:[16,33,55]).map(function(L){var x=ch3b_NC.burstChance({r:r,L:L});return '<tr><td>'+L+'</td><td class="l">'+x.rule+'</td><td class="l">'+(x.miss?'1 − '+m(x.L===r+1?r-1:r)+(r===8?' = ':', ')+sh(L):'1, always')+'</td></tr>'}).join('')+'</table>'},0,'Burst length grows to the right. r is the number of redundant bits.',600)},

ch3b_std:function(){ch3b_fig('ch3b-std','<table class="ch3b-t"><tr><th>name</th><th>redundant bits</th><th data-ln="dv">bits in the divisor</th><th>used in</th></tr>'+[[8,'ATM headers'],[10,'ATM data'],[16,'HDLC'],[32,'LANs']].map(function(x){return '<tr data-ln="std:'+x[0]+'"'+(x[0]===32?' style="background:var(--fk-a-fill)"':'')+'><td>CRC-'+x[0]+'</td><td>'+x[0]+'</td><td data-ln="dv">'+(x[0]+1)+'</td><td class="l">'+x[1]+'</td></tr>'}).join('')+'</table>','ATM and HDLC are other link technologies. Here they are only names in a table.',560)},

ch3b_cs4:function(){var D=[7,11,12,0,6];function side(w,tx){var r=ch3b_NC[tx?'checksum':'checksumCheck']({words:w,bits:4}),x=r.wraps[0],b=function(v,n){return ('00000000'+v.toString(2)).slice(-n)},P=tx?'tx':'rx',o=tx?r.checksum:r.result;
   return '<div class="ch3b-box"><h4>'+(tx?'Sender':'Receiver')+'</h4><pre><span data-at="'+(tx?1:4)+'" data-ln="'+P+':1">sum  '+r.raw+' = <em>'+b(x.carry,2)+'</em>'+b(x.low,4)+'</span>\n<span data-at="'+(tx?2:5)+'" data-ln="'+P+':2">wrap <em>'+b(x.carry,2)+'</em> + '+b(x.low,4)+'\n     = '+b(r.sum,4)+' ('+r.sum+')</span>\n<span data-at="'+(tx?3:6)+'" data-ln="'+P+':3">flip = '+b(o,4)+' ('+o+')</span></pre><p data-at="'+(tx?3:6)+'"'+(tx?'>'+o+' is the checksum':' class="ok">complement 0: accept')+'</p></div>'}
  ch3b_fig('ch3b-cs4','<div class="ch3b-nums">'+D.map(function(d){return '<span data-ln="data">'+d+'</span>'}).join('')+'<span class="c" data-at="3" data-ln="tx:3">9</span></div><div class="ch3b-two">'+side(D,true)+side(D.concat([9]),false)+'</div>','',560);var q=ch3b_g('ch3b-cs4').querySelector('.fk'),P=[].slice.call(q.querySelectorAll('[data-at]')),b=document.createElement('div');q.insertBefore(b,q.querySelector('figcaption'));
  K.use('net-time').play(b,{moments:[{t:0,say:'Five 4-bit numbers are ready to go.'},{t:1,say:'Added up they give 36. That needs six bits, two more than a number has.'},{t:2,say:'The two extra bits 10 go back in at the right end: 10 + 0100 = 0110.'},{t:3,say:'Flip every bit: 1001, which is 9. It travels with the numbers.'},{t:4,say:'The receiver adds all six: 36 + 9 = 45, again six bits.'},{t:5,say:'Wrapped, the sum is all 1s, because 9 is exactly what 6 lacks to 15.'},{t:6,say:'Flipped, all 1s become 0000: accept.'},{t:7,say:'Five 4-bit numbers and their checksum, the last box.'}],glide:function(){return 60},paint:function(t){P.forEach(function(e){e.style.visibility=+e.getAttribute('data-at')<=t+1e-6?'':'hidden'})}})},

ch3b_cs16:function(){ch3b_fig('ch3b-cs16',ch3b_H.sum({words:['3456','ABCC','02BC','EEEE']}),'Four 16-bit words in hexadecimal. The small red digits are the carries.',460)},

ch3b_csrx:function(){var W=[['No error',['3456','ABCC','02BC','EEEE','2E32'],[]],['Item 2 damaged',['3456','ABCE','02BC','EEEE','2E32'],[2]],['Items 2 and 3 damaged',['3456','ABCE','02BA','EEEE','2E32'],[2,3]]];
  ch3b_pick('ch3b-csrx',W,function(d,o){var r=ch3b_NC.checksumCheck({words:o[1]});d.innerHTML=ch3b_H.sum({words:o[1],rx:true,changed:o[2],labels:['item 1','item 2','item 3','item 4','checksum']})+ch3b_say(r.accept?(o[2].length?'Complement 0000: accepted, although two words are wrong.':'Complement 0000: accept.'):'Complement '+r.resultHex+': the error is detected.')},0,'',480)},

ch3b_fec:function(){var v=ch3b_svg('ch3b-fec','0 0 520 300','Asking again compared with repairing on arrival','On the left a damaged frame is asked for again, which costs two more trips. On the right the receiver repairs it on arrival.',560),el=FIGK.el,T=FIGK.text;
  function pair(x,t,ln){var g=el('g',{'data-ln':ln,'data-grow':1},v);T(g,x+85,20,t,'b','middle');T(g,x,44,'sender','s','middle');T(g,x+170,44,'receiver','s','middle');el('path',{d:'M'+x+' 52V290M'+(x+170)+' 52V290',stroke:'var(--fk-ink)','stroke-width':1.3},g);return g}
  function m(g,x,y,dir,t,c){FIGK.arrow(g,dir>0?x+2:x+168,y,dir>0?x+168:x+2,y+54,c||'var(--fk-ink)',1.6);T(g,x+85,y+20,t,'s','middle').setAttribute('transform','rotate('+(dir>0?18:-18)+' '+(x+85)+' '+(y+27)+')')}
  var a=pair(44,'Ask again','arq');m(a,44,62,1,'frame, damaged','var(--fk-hit)');m(a,44,128,-1,'send it again');m(a,44,194,1,'frame, again');el('path',{d:'M222 116V248',stroke:'var(--fk-hit)','stroke-width':3},a);T(a,226,186,'waiting','s');
  var b=pair(316,'Repair it (FEC)','fec');m(b,316,62,1,'frame, damaged','var(--fk-hit)');el('circle',{cx:486,cy:118,r:7,fill:'var(--fk-ok)'},b);T(b,478,142,'repaired here','b','end');v.setAttribute('data-play','y 0 1 520 300');var h=ch3b_g('ch3b-fec').querySelector('.fk'),N=K.use('net-time'),bx=document.createElement('div');h.insertBefore(bx,h.querySelector('figcaption'));
  N.play(bx,{moments:[{t:62,say:'The same frame leaves on both sides at the same moment.'},{t:117,say:'Both receivers find the damage. The right one has enough spare bits to repair it, so its picture is ready now.'},{t:183,say:'On the left a message has to travel back first.'},{t:249,say:'Then the frame makes the whole trip again. Two trips later than on the right.'},{t:300,say:'Asking again costs a trip back and a trip forth. Repairing costs no extra trip.'}],paint:N.paintTime(v,300)})},

ch3b_sp:function(){ch3b_g('ch3b-sp').innerHTML='';var f=ch3b_fig('ch3b-sp','<div class="ch3b-d"></div>','Each column is the position in binary: 1 means that this check includes the position.',600),d=f.fig.querySelector('.ch3b-d');(function draw(q){var L=[8,4,2,1].filter(function(c){return q&c}),b=('000'+q.toString(2)).slice(-4);d.innerHTML=ch3b_H.spell({n:11,at:q,flip:true})+ch3b_say('Bit '+q+' is wrong: '+(L.length>1?'checks '+L.slice(0,-1).join(', ')+' and '+L[L.length-1]+' fail':'only check '+L[0]+' fails')+'. From the top: <code>'+b+'</code> = '+q+'.');ch3b_bits(d,function(k){draw(+k)})})(7)},

ch3b_ov:function(){ch3b_fig('ch3b-ov',ch3b_H.hamming({word:'00000000000',names:true,label:'bit'}),'An 11-bit codeword. Each lower row shows the positions that one parity bit looks after.',600)},

ch3b_size:function(){ch3b_fig('ch3b-size','<table class="ch3b-t"><tr><th data-ln="mm">data bits m</th><th>parity bits r</th><th>codeword <span style="white-space:nowrap">m + r</span></th><th>2<sup>r</sup> and <span style="white-space:nowrap">m + r + 1</span></th></tr>'+[1,2,3,4,5,6,7,10].map(function(m){var z=ch3b_NC.hamSize({m:m});return '<tr data-ln="sz:'+m+'"'+(m===7?' style="background:var(--fk-a-fill)"':'')+'><td data-ln="mm">'+m+'</td><td>'+z.r+'</td><td>'+z.n+'</td><td>'+Math.pow(2,z.r)+' ≥ '+(z.n+1)+'</td></tr>'}).join('')+'</table>','The smallest r that satisfies the rule, for a few sizes.',540)},

ch3b_htx:function(){ch3b_fig('ch3b-htx',ch3b_H.hamming({data:'1001101'}),'Data 1001101. The parity bit of each group is the shaded cell in its row.',640)},

ch3b_hrx:function(){var tx='10011100101',rx='10010100101';(function draw(){var h=[],p;for(p=1;p<=11;p++)if(rx[11-p]!==tx[11-p])h.push(p);var r=ch3b_NC.hamCheck({word:rx});ch3b_g('ch3b-hrx').innerHTML='';
   ch3b_fig('ch3b-hrx',ch3b_H.hamming({word:rx,hit:h,flip:true})+'<div data-ln="syn">'+ch3b_say('P<sub>8</sub> P<sub>4</sub> P<sub>2</sub> P<sub>1</sub> = <code>'+r.syndrome+'</code> = '+r.position+'. '+(r.position===0?(h.length?'No error found, but '+h.length+' bits are wrong.':'No error.'):r.position>11?'There is no position '+r.position+': more than one bit is wrong.':h.length===1?'Flip bit '+r.position+', and the word is repaired.':'The receiver would flip bit '+r.position+', which was '+(h.indexOf(r.position)>=0?'one of the wrong ones.':'correct.')))+'</div>','Outlined in red: the bits that changed on the way.',640);
   ch3b_bits(ch3b_g('ch3b-hrx'),function(k){rx=ch3b_NC.flip({word:rx,pos:+k}).word;draw()})})()},

ch3b_cmp:function(){var D='101101011',G='10011',N=ch3b_NC,par=N.parity({data:D}).codeword,blk=N.parity2d({rows:['101','101','011']}).block,crc=N.crc({data:D,div:G}).codeword,ham=N.hamEncode({data:D}).codeword,dp=[];
  for(var p=ham.length;p>=1;p--)if((p&(p-1))!==0)dp.push(p); /* Hamming position of data bit i */
  ch3b_pick('ch3b-cmp',[['One wrong bit',[5]],['Two neighbours',[4,5]],['Pattern 10011',[3,6,7]]],function(d,o){var H=o[1],R={},b=blk.slice();H.forEach(function(i){R[i]='hit';b[Math.floor((i-1)/3)]=N.flip({word:b[Math.floor((i-1)/3)],pos:(i-1)%3+1,from:'left'}).word});
   var a=N.parityCheck({word:N.flip({word:par,pos:H,from:'left'}).word}),c=N.check2d({block:b}),e=N.crcCheck({word:N.flip({word:crc,pos:H,from:'left'}).word,div:G}),w=N.flip({word:ham,pos:H.map(function(i){return dp[i-1]})}).word,h=N.hamCheck({word:w});
   function row(i,n,bits,ok,t){return '<tr data-ln="meth:'+i+'"><td class="l">'+n+'</td><td>'+bits+'</td><td class="'+(ok?'y':'n')+'">'+t+'</td></tr>'}
   d.innerHTML=ch3b_H.strip({rows:[{label:'data sent',word:D},{label:'data received',word:N.flip({word:D,pos:H,from:'left'}).word,roles:R}]})+'<table class="ch3b-t" style="margin-top:16px"><tr><th>method</th><th>extra bits</th><th>what the receiver does</th></tr>'+
    row(1,'even parity',1,!a.accept,a.accept?'accepts wrong data':'detects the error')+row(2,'2D parity, 3 rows of 3',7,c.detected,c.at&&H.length===1?'detects and locates it':c.detected?'detects the error':'accepts wrong data')+
    row(3,'CRC, divisor 10011',4,!e.accept,e.accept?'accepts wrong data':'detects the error')+row(4,'Hamming code',4,h.data===D,h.data===D?'repairs the bit':h.position===0?'accepts wrong data':h.position>h.n?'sees an error, cannot repair it':'flips a wrong position')+'</table>'},1,'Nine data bits, the same bits damaged for every method.',600)}
});

/* codewords as centres of circles: one circle of radius s (detection) or two of radius t (correction) */
function ch3b_circles(id,sym,two){var opts=[1,2,3];
  ch3b_pick(id,opts.map(function(n){return [sym+' = '+n,n]}),function(d,o){var n=o[1],dm=two?2*n+1:n+1,step=Math.min(two?54:74,470/(dm+(two?2*n:n)),120/n),R=n*step,x=two?250-dm*step/2:(500-R-dm*step)/2+R,y=145,X=x+dm*step,el=FIGK.el,T=FIGK.text;
   d.innerHTML='<svg viewBox="0 0 500 300" role="img" aria-label="'+(two?'Two circles of radius '+n+' that do not touch':'A circle of radius '+n+' with the next codeword outside it')+'"></svg>'+ch3b_say(two?'Correct '+n+(n===1?' error':' errors')+': the distance must be 2 × '+n+' + 1 = '+dm+'.':'Detect '+n+(n===1?' error':' errors')+': the distance must be '+n+' + 1 = '+dm+'.');var v=d.querySelector('svg');
   function circ(cx,ln,lab){var g=el('g',{'data-ln':ln},v);el('circle',{cx:cx,cy:y,r:R,fill:'var(--fk-a-fill)',stroke:'var(--fk-a)','stroke-width':1.6,'data-ln':'rad'},g);el('rect',{x:cx-9,y:y-9,width:18,height:18,fill:'var(--fk-ink)'},g);T(g,cx,y-16,lab,'b big','middle')}
   if(!two)circ(x,'x','x');else{circ(x,'x','x');circ(X,'y','y')}
   if(!two){var g=el('g',{'data-ln':'y'},v);el('rect',{x:X-9,y:y-9,width:18,height:18,fill:'var(--fk-ink)'},g);T(g,X,y-16,'y','b big','middle')}
   for(var i=1;i<dm;i++)el('circle',{cx:x+i*step,cy:y,r:5,fill:'var(--fk-paper)',stroke:'var(--fk-hit)','stroke-width':2},v);
   el('path',{d:'M'+x+' '+(y+14)+'V'+(y+118)+'M'+X+' '+(y+14)+'V'+(y+118),stroke:'var(--fk-ink2)','stroke-dasharray':'4 4'},v);
   var q=el('g',{'data-ln':'gap'},v);FIGK.arrow(q,x+4,y+112,X-2,y+112,'var(--fk-ink)',1.4);FIGK.arrow(q,X-4,y+112,x+2,y+112,'var(--fk-ink)',1.4);T(q,(x+X)/2,y+134,'distance '+dm,'b','middle');
   var rr=el('g',{'data-ln':'rad'},v);T(rr,x,y-R-9,'radius '+sym,'s','middle')},0,two?'Black squares are codewords. Rings on the line are the words between them, one flipped bit apart.':'Black squares are two codewords. Rings on the line are the words between them, one flipped bit apart.',500)}

/* calculator ops for the tutor */
var OPS={};
['noise','burst','distance','dmin','linear','parity','parityCheck','parity2d','check2d','crc','crcCheck','poly','polyDivide','generator','burstChance','checksum','checksumCheck','hamSize','hamEncode','hamCheck','flip'].forEach(function(k){OPS[k]=function(a){return ch3b_NC[k](a)}});
