/* SWE 326 Chapter 1 (revision): models and hooks. Concept-section figures are one-offs drawn here (V model, MDTD flow,
   RIPR walk on the square/add example, pair-wise coverage grid, ISP counting table, ISP subsumption). Graph figures use
   the test-graph system at the professor's coordinates. Every figure opens complete on the professor's example. */
if(!document.getElementById('rev-css')){var rev_st=document.createElement('style');rev_st.id='rev-css';rev_st.textContent=[
'.rev-tab{font-size:14px;line-height:1.4;margin:0 0 12px}',
'.rev-eq{font:500 15.5px/1.5 var(--f-mono,ui-monospace,monospace);margin:.35em 0 .75em;padding:3px 0 3px 14px;border-left:3px solid var(--fk-a,#2d6593);overflow-wrap:anywhere}',
'.rev-eq+.rev-eq{margin-top:-.45em}',
'.rev-ex{font-size:.92em;margin:-.2em 0 .8em;padding-left:14px;color:var(--muted,#555)}',
'.rev-eq+.rev-ex{margin-top:-.6em}',
'ul.rev-nodes{list-style:none;padding:0;margin:.3em 0 .8em}',
'ul.rev-nodes li{margin:.15em 0;padding-left:14px;border-left:3px solid var(--fk-hair,#ccc);font-size:.95em}',
'ul.rev-nodes>li>b:first-child{display:inline-block;min-width:4.2em;margin-right:.3em}',
'.rev-tab td,.rev-tab th{padding:4px 8px;vertical-align:top}',
'.rev-tab code{font-size:12.5px}',
'.rev-cap{font-size:13px;margin:-4px 0 12px}',
'.rev-pre.wl-cv.cp{margin:0 0 12px}',
/* RIPR walk */
'.rev-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:center;margin:0 0 10px}',
'.rev-bar label{max-width:100%}','.rev-bar select{min-height:44px;font-size:15px;max-width:100%}',
'.rev-ladder{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;font-size:14.5px;line-height:1.4;margin:8px 0 0}',
'.rev-ladder .rev-st{font-weight:700;white-space:nowrap}',
'.rev-ladder .rev-st.y{color:var(--fk-ok,#2b7149)}.rev-ladder .rev-st.n{color:var(--fk-hit,#c0391f)}.rev-ladder .rev-st.d{color:var(--fk-ink2,#777);font-weight:400}',
'.rev-ladder .rev-w{min-width:0}',
'.rev-out{font-size:14.5px;text-align:center;margin:8px 0 0}',
/* pair-wise grid */
'.rev-pw{display:flex;flex-wrap:wrap;gap:14px 22px;justify-content:center;align-items:flex-start}',
'.rev-pw h4{font-size:14px;margin:0 0 6px;font-weight:600;text-align:center}',
'.rev-cfg{display:grid;grid-template-columns:repeat(2,auto);gap:6px}',
'.rev-cfg button{min-height:44px;min-width:86px;font:600 15px var(--f-mono,monospace);letter-spacing:.12em;border:1.5px solid var(--fk-hair,#bbb);background:var(--fk-paper,#fff);color:var(--fk-ink,#222);border-radius:6px;cursor:pointer}',
'.rev-cfg.rev-cfg.sm{display:grid;grid-template-columns:repeat(2,auto);gap:6px;max-width:none;margin:0}',
'.rev-cfg.rev-cfg.sm>button{all:revert;min-height:44px;min-width:86px;font:600 15px var(--f-mono,monospace);letter-spacing:.12em;border:1.5px solid var(--fk-hair,#bbb);background:var(--fk-paper,#fff);color:var(--fk-ink,#222);border-radius:6px;cursor:pointer;padding:0 8px;text-align:center}',
'.rev-cfg.rev-cfg.sm>button[aria-pressed=true],.rev-cfg button[aria-pressed=true]{background:var(--fk-ink,#222);color:var(--fk-paper,#fff);border-color:var(--fk-ink,#222)}',
'.rev-groups{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}',
'.rev-grp{display:grid;grid-template-columns:repeat(2,2.2em);gap:3px;padding:6px;border:1px solid var(--fk-hair,#ccc);border-radius:6px}',
'.rev-grp span{font:600 14px var(--f-mono,monospace);text-align:center;padding:3px 0;border:1px solid var(--fk-hair,#ccc);border-radius:3px}',
'.rev-grp span.on{background:var(--fk-mark,#f6c28b);border-color:var(--fk-ink2,#888)}',
'.rev-pct{font-size:15px;text-align:center;margin:8px 0 0;font-variant-numeric:tabular-nums}',
/* ISP counting table */
'.rev-isp-idm{font-size:13.5px;margin:0 0 8px}',
'.rev-isp-idm td,.rev-isp-idm th{padding:3px 6px}',
'.rev-formula{font-size:15px;text-align:center;margin:6px 0;font-variant-numeric:tabular-nums}',
'.rev-formula b{font-size:17px}',
'.rev-chips{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:6px 0 0}',
'.rev-chips code{font-size:12.5px;padding:3px 6px;border:1px solid var(--fk-hair,#ccc);border-radius:4px;white-space:nowrap}',
'.rev-chips code.base{border-color:var(--fk-ink,#222);font-weight:700}',
'.rev-chips code.dup{opacity:.45;text-decoration:line-through}',
'.rev-note{font-size:13.5px;text-align:center;margin:6px 0 0;color:var(--fk-ink2,#666)}',
'@media (max-width:520px){.rev-tab{font-size:13.5px}.rev-cfg button{min-width:74px}}'
].join('\n');document.head.appendChild(rev_st)}

/* ---------- small SVG helpers ---------- */
var rev_DEFS='<defs><marker id="rev-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fk-ink)"/></marker></defs>';
function rev_t(x,y,s,cls,anchor){return '<text x="'+x+'" y="'+y+'"'+(cls?' class="'+cls+'"':'')+' text-anchor="'+(anchor||'middle')+'">'+s+'</text>'}
function rev_lines(x,y,arr,cls,dy){return arr.map(function(s,i){return rev_t(x,y+i*(dy||18),s,cls)}).join('')}
function rev_arrow(d,dash){return '<path d="'+d+'" class="ink" marker-end="url(#rev-ah)"'+(dash?' stroke-dasharray="5 4"':'')+'/>'}
function rev_fig(id,o){var host=document.getElementById(id);if(!host)return null;
  var f=FIGK.figure(host,{viewBox:o.vb,max:o.max||520,title:o.title,desc:o.desc,caption:o.caption});
  f.svg.innerHTML+=rev_DEFS+o.svg;return f}

/* ---------- V model ---------- */
function rev_vmodel(){
  var L=[['Requirements','analysis'],['Architectural','design'],['Subsystem','design'],['Detailed','design'],['Implementation']];
  var R=[['Acceptance','test'],['System','test'],['Integration','test'],['Module','test'],['Unit','test']];
  var KL=['req','arch','sub','det','impl'],KR=['acc','sys','int','mod','unit'],w=140,h=46,svg='';
  for(var i=0;i<5;i++){var y=12+i*60,xl=8+i*28,xr=552-w-i*28;
    svg+='<g data-ln="v:'+KL[i]+'"><rect x="'+xl+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" class="dev"/>'+rev_lines(xl+w/2,y+(L[i].length>1?19:28),L[i],'',18)+'</g>';
    svg+='<g data-ln="v:'+KR[i]+'"><rect x="'+xr+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" class="dev"/>'+rev_lines(xr+w/2,y+19,R[i],'',18)+'</g>';
    if(i<4){svg+=rev_arrow('M'+(xl+w/2)+' '+(y+h)+'V'+(y+60));svg+=rev_arrow('M'+(xr+w/2-28)+' '+(y+60)+'V'+(y+h+2))}
    if(i<4)svg+='<path d="M'+(xl+w+6)+' '+(y+h/2)+'H'+(xr-8)+'" class="lead" stroke-dasharray="3 4" marker-end="url(#rev-ah)"/>';
  }
  svg+=rev_arrow('M'+(8+4*28+w)+' '+(12+4*60+h/2)+'H'+(552-w-4*28-2));
  svg+=rev_t(280,58,'test design','s')+rev_t(280,74,'information','s');
  rev_fig('rev-vmodel',{vb:'0 0 560 310',max:540,title:'The V model',desc:'Five development activities down the left (requirements analysis, architectural design, subsystem design, detailed design, implementation) each linked across to a test level up the right (acceptance, system, integration, module, unit test).',
    svg:svg,caption:'Each activity on the left hands test design information to the level on the right that will check its product.'})}

/* ---------- MDTD flow ---------- */
function rev_mdtd(){
  var svg='<path d="M8 232H592" class="hair" stroke-dasharray="6 5"/>'+
    '<g data-ln="md:design">'+rev_t(14,222,'design abstraction level','s','start')+'</g><g data-ln="md:implevel">'+rev_t(14,252,'implementation abstraction level','s','start')+'</g>';
  var N={art:[62,168,['software','artifact']],mod:[150,40,['model /','structure']],tr:[300,40,['test','requirements']],ref:[480,40,['refined requirements','/ test specs']],
    inp:[530,168,['input','values']],tc:[500,300,['test','cases']],ts:[372,300,['test','scripts']],res:[240,300,['test','results']],pf:[90,300,['pass /','fail']]};
  for(var k in N)svg+='<g data-ln="md:'+k+'">'+rev_lines(N[k][0],N[k][1],N[k][2],'b',18)+'</g>';
  svg+=rev_arrow('M66 150Q80 90 120 62')+'<g data-ln="md:analysis">'+rev_t(58,106,'analysis','n','end')+'</g>'+
    rev_arrow('M198 46H246')+'<g data-ln="md:criterion">'+rev_t(222,30,'criterion','n')+'</g>'+
    rev_arrow('M358 46H400')+rev_t(380,30,'refine','n')+
    rev_arrow('M500 66Q536 100 530 146')+rev_t(556,110,'generate','n','end')+
    rev_arrow('M530 190Q540 250 520 282')+rev_t(512,226,'prefix,','n ko','end')+rev_t(512,242,'postfix,','n ko','end')+rev_t(512,258,'expected','n ko','end')+
    rev_arrow('M468 306H414')+rev_t(442,330,'automate','n')+
    rev_arrow('M332 306H284')+rev_t(308,330,'execute','n')+
    rev_arrow('M198 306H128')+rev_t(164,330,'evaluate','n')+
    '<path d="M100 166Q210 150 290 66" class="ink" stroke-dasharray="5 4" marker-end="url(#rev-ah)"/>'+'<g data-ln="md:human">'+rev_t(232,134,'human-based','n')+'</g>';
  rev_fig('rev-mdtd',{vb:'0 0 600 340',max:560,title:'Model-driven test design',desc:'Software artifact, analysis to a model or structure, a criterion to test requirements, refine to refined requirements and test specs, generate input values, add prefix, postfix and expected values to get test cases, automate to test scripts, execute to test results, evaluate to pass or fail. Human-based design goes from the artifact straight to test requirements. The top half is the design abstraction level, the bottom half the implementation abstraction level.',
    svg:svg,caption:'Criteria-based design goes through a model; human-based design (dashed) reaches the test requirements directly.'})}

/* ---------- RIPR walk on the square/add example ---------- */
var rev_RIPR_IN=[
 {lab:'x = 0',x:0,a:null,b:null},
 {lab:'x = 2',x:2,a:null,b:null},
 {lab:'x = 3, a = b = 10',x:3,a:10,b:10},
 {lab:'x = 3, a = b = 2',x:3,a:2,b:2},
 {lab:'x = 3, a = b = 2, output unchecked',x:3,a:2,b:2,blind:true}];
function rev_ripr(){var host=document.getElementById('rev-ripr');if(!host)return;
  var f=FIGK.figure(host,{html:'<div class="rev-list sm" role="group" aria-label="Test input">'+rev_RIPR_IN.map(function(v,k){return '<button type="button" aria-pressed="false" data-i="'+k+'">'+v.lab+'</button>'}).join('')+'</div>'+
    '<div class="rev-code"></div><div class="rev-out" aria-live="polite"></div><div class="rev-ladder"></div>',
    caption:'The faulty line is marked. Each input stops at a different RIPR condition; the last one shows a failure nobody sees.'});
  var cur=3,code=host.querySelector('.rev-code'),out=host.querySelector('.rev-out'),lad=host.querySelector('.rev-ladder'),RK={Reachability:'reach',Infection:'infect',Propagation:'prop',Revealability:'reveal'};
  function row(ok,name,why){var c=ok===true?'y':ok===false?'n':'d';return '<span data-ln="ripr:'+RK[name]+'" class="rev-st '+c+'">'+(ok===true?'yes':ok===false?'no':'not reached')+' · '+name+'</span><span class="rev-w">'+why+'</span>'}
  function draw(){[].forEach.call(host.querySelectorAll('.rev-list button'),function(b){b.setAttribute('aria-pressed',+b.dataset.i===cur?'true':'false')});
    var v=rev_RIPR_IN[cur],reach=v.x!==0,r2=v.x===0?0:v.x*2,good=v.x*v.x,inf=reach&&r2!==good;
    var hasAB=v.a!==null,r1=hasAB?v.a+v.b:null,outF=hasAB?Math.max(r1,r2):null,outC=hasAB?Math.max(r1,good):null,prop=inf&&hasAB&&outF!==outC;
    code.innerHTML=rev_code(rev_SQUARE,reach?[4]:[2]).replace('<pre ','<pre data-ln="ripr:code" ');
    out.innerHTML=hasAB?'r1 = '+r1+', r2 = '+r2+(inf?' (correct: '+good+')':'')+'. The program uses <b>'+outF+'</b>; a correct program would use <b>'+outC+'</b>.':'square('+v.x+') returns '+r2+'; the correct value is '+good+'. (a and b do not matter here.)';
    var h=row(reach,'Reachability',reach?'<code>return x*2;</code> runs, since x is not 0.':'x is 0, so <code>return 0;</code> runs and the faulty line is skipped.');
    h+=reach?row(inf,'Infection',inf?'After the line, r2 is '+r2+' where the correct state holds '+good+'.':'2*2 and 2*2 are both 4: the state is still correct.'):row(null,'Infection','');
    h+=inf?row(prop,'Propagation',prop?'The wrong '+r2+' is the larger value, so the output is wrong.':'r1 = '+r1+' is larger than both '+r2+' and '+good+', so the output is right.'):row(null,'Propagation','');
    h+=prop?row(!v.blind,'Revealability',v.blind?'The output is wrong, but the test never compares it with the expected '+outC+'.':'The test compares the output with the expected '+outC+' and sees the failure.'):row(null,'Revealability','');
    lad.innerHTML=h}
  [].forEach.call(host.querySelectorAll('.rev-list button'),function(b){b.onclick=function(){cur=+b.dataset.i;draw()}});draw()}

/* ---------- pair-wise coverage grid ([A,B], [J,K], [Y,Z]) ---------- */
function rev_pairs(){var host=document.getElementById('rev-pairs');if(!host)return;
  var CF=[];['A','B'].forEach(function(a){['J','K'].forEach(function(b){['Y','Z'].forEach(function(c){CF.push(a+b+c)})})});
  var on={AJY:1,AKZ:1,BJZ:1,BKY:1};
  var G=[[0,1],[0,2],[1,2]],V=[['A','B'],['J','K'],['Y','Z']];
  FIGK.figure(host,{html:'<div class="rev-pw"><div><h4>Test configurations</h4><div class="rev-cfg sm">'+CF.map(function(c){return '<button type="button" data-c="'+c+'" aria-pressed="false">'+c+'</button>'}).join('')+'</div></div>'+
    '<div><h4>Interaction elements (pairs)</h4><div class="rev-groups"></div><div class="rev-pct" aria-live="polite"></div></div></div>',
    caption:'Opens on four tests that cover all 12 pairs. Click a configuration to add or remove it; try the two Each Choice tests AJY and BKZ alone.'});
  var grp=host.querySelector('.rev-groups'),pct=host.querySelector('.rev-pct');
  function draw(){var n=0,h='';
    G.forEach(function(g){h+='<div class="rev-grp" data-ln="pw:'+V[g[0]].join('')+' pw:'+V[g[1]].join('')+' pw:'+V[g[0]].join('')+'-'+V[g[1]].join('')+'">';V[g[0]].forEach(function(p){V[g[1]].forEach(function(q){
      var hit=Object.keys(on).some(function(c){return c.indexOf(p)>=0&&c.indexOf(q)>=0});if(hit)n++;
      h+='<span class="'+(hit?'on':'')+'">'+p+'</span><span class="'+(hit?'on':'')+'">'+q+'</span>'})});h+='</div>'});
    grp.innerHTML=h;var t=Object.keys(on).length;
    pct.innerHTML=t+' test'+(t===1?'':'s')+' · degree 2 coverage: <b>'+n+' / 12 = '+Math.round(n*100/12)+'%</b>';
    [].forEach.call(host.querySelectorAll('.rev-cfg button'),function(b){b.setAttribute('aria-pressed',on[b.dataset.c]?'true':'false')})}
  [].forEach.call(host.querySelectorAll('.rev-cfg button'),function(b){b.onclick=function(){var c=b.dataset.c;if(on[c])delete on[c];else on[c]=1;draw()}});
  draw()}

/* ---------- ISP counting table on the file-upload IDM ---------- */
var rev_IDM=[{n:'C1: File size',b:['S&lt;1 MB','1 MB≤S≤10 MB','S&gt;10 MB'],k:['small','mid','big']},
  {n:'C2: Extension',b:['.pdf','.jpg','All other'],k:['pdf','jpg','other']},
  {n:'C3: Source',b:['Local drive','Cloud storage'],k:['local','cloud']}];
function rev_tc(t){return '('+t.map(function(v,i){return rev_IDM[i].k[v]}).join(', ')+')'}
function rev_ispSets(){var all=[];for(var a=0;a<3;a++)for(var b=0;b<3;b++)for(var c=0;c<2;c++)all.push([a,b,c]);
  var base=[1,0,0],bc=[base];rev_IDM.forEach(function(ch,i){ch.b.forEach(function(_,k){if(k!==base[i]){var t=base.slice();t[i]=k;bc.push(t)}})});
  var bases=[[1,0,0],[1,1,0]],mbc=[],seen={};
  bases.forEach(function(B){var list=[B];rev_IDM.forEach(function(ch,i){ch.b.forEach(function(_,k){var isBase=bases.some(function(x){return x[i]===k});if(!isBase){var t=B.slice();t[i]=k;list.push(t)}})});
    list.forEach(function(t){var key=t.join();mbc.push({t:t,dup:!!seen[key],base:t===B});seen[key]=1})});
  return {
   ACoC:{f:'∏ B<sub>i</sub> = 3 × 3 × 2',n:18,tests:all.map(function(t){return {t:t}}),note:'Every combination of one block from each characteristic. t-Wise with t = 3 is the same set.'},
   EC:{f:'max B<sub>i</sub> = max(3, 3, 2)',n:3,tests:[[0,0,0],[1,1,1],[2,2,0]].map(function(t){return {t:t}}),note:'Each block appears in at least one test; how blocks are combined is left free.'},
   PW:{f:'max B<sub>i</sub> × second max = 3 × 3',n:9,tests:[[0,0,0],[0,1,1],[0,2,0],[1,0,1],[1,1,0],[1,2,1],[2,0,0],[2,1,1],[2,2,1]].map(function(t){return {t:t}}),note:'21 pairs (9 size-extension, 6 size-source, 6 extension-source); these 9 tests cover all of them.'},
   BC:{f:'1 + Σ(B<sub>i</sub> − 1) = 1 + 2 + 2 + 1',n:6,tests:bc.map(function(t,i){return {t:t,base:i===0}}),note:'Base choices (bold): 1 MB≤S≤10 MB, .pdf, local drive. Each other test changes exactly one characteristic.'},
   MBC:{f:'M + Σ M(B<sub>i</sub> − m<sub>i</sub>) = 2 + 2(3−1) + 2(3−2) + 2(2−1)',n:10,tests:mbc,note:'Two base choices for the extension (.pdf and .jpg), so M = 2 base tests. The formula gives 10; one test repeats (struck out), so 9 distinct tests: the formula is an upper bound.'}}}
function rev_isp(){var host=document.getElementById('rev-isp');if(!host)return;var SETS=rev_ispSets();
  var names={ACoC:'All Combinations (ACoC)',EC:'Each Choice (EC)',PW:'Pair-Wise (PW)',BC:'Base Choice (BC)',MBC:'Multiple Base Choice (MBC)'};
  FIGK.figure(host,{html:rev_tab(['Characteristic','Block 1','Block 2','Block 3'],rev_IDM.map(function(c){return [c.n,c.b[0],c.b[1],c.b[2]||'']}),'rev-isp-idm')+
    '<div class="rev-bar"><label>Criterion <select class="in">'+Object.keys(names).map(function(k){return '<option value="'+k+'">'+names[k]+'</option>'}).join('')+'</select></label></div>'+
    '<div class="rev-formula" aria-live="polite"></div><div class="rev-chips"></div><div class="rev-note"></div>',
    caption:'One IDM, five criteria. Each test is written (size, extension, source).'});
  var sel=host.querySelector('select'),fo=host.querySelector('.rev-formula'),ch=host.querySelector('.rev-chips'),no=host.querySelector('.rev-note');sel.value='BC';
  function draw(){var S=SETS[sel.value];fo.innerHTML=S.f+' = <b>'+S.n+' tests</b>';
    ch.innerHTML=S.tests.map(function(x){return '<code class="'+(x.base?'base ':'')+(x.dup?'dup':'')+'">'+rev_tc(x.t)+'</code>'}).join('');no.innerHTML=S.note}
  sel.onchange=draw;draw()}

/* ---------- ISP subsumption ---------- */
function rev_ispsub(){
  function box(x,y,a,b){return '<g data-ln="crit:'+b+'"><rect x="'+(x-78)+'" y="'+y+'" width="156" height="50" rx="5" class="dev"/>'+rev_t(x,y+21,a,'')+rev_t(x,y+41,b,'b')+'</g>'}
  var svg=box(250,8,'All Combinations','AC')+box(110,98,'t-Wise','TW')+box(390,98,'Multiple Base Choice','MBC')+box(110,188,'Pair-Wise','PW')+box(390,188,'Base Choice','BC')+box(250,278,'Each Choice','EC')+
    rev_arrow('M220 58L140 96')+rev_arrow('M280 58L360 96')+rev_arrow('M110 148V186')+rev_arrow('M390 148V186')+rev_arrow('M140 238L220 276')+rev_arrow('M360 238L280 276');
  rev_fig('rev-ispsub',{vb:'0 0 500 336',max:460,title:'Subsumption among input space criteria',desc:'All Combinations subsumes t-Wise and Multiple Base Choice. t-Wise subsumes Pair-Wise. Multiple Base Choice subsumes Base Choice. Pair-Wise and Base Choice both subsume Each Choice.',
    svg:svg,caption:'An arrow points from the stronger criterion to the one it subsumes. There is no arrow between Pair-Wise and Base Choice.'})}

/* ================= graph sections: the professor's graphs at his layout, on the test-graph system ================= */
var rev_TG=K.use('test-graph');
if(!document.getElementById('rev-css2')){var rev_st2=document.createElement('style');rev_st2.id='rev-css2';rev_st2.textContent=[
'.rev-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 10px;align-items:start}',
'.rev-g3 [class~=fk]{margin:0}',
'@media (max-width:640px){.rev-g3{grid-template-columns:1fr}}',
'.rev-list{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0 0}',
'.rev-list button{min-height:44px;padding:0 10px;font:600 13.5px var(--f-mono,monospace);border:1.5px solid var(--fk-hair,#bbb);background:var(--fk-paper,#fff);color:var(--fk-ink,#222);border-radius:6px;cursor:pointer}',
'.rev-list button[aria-pressed=true]{border-color:var(--fk-a,#2d6593);background:var(--fk-a-fill,#dfeaf3)}',
'.rev-grp-h{font-size:13.5px;font-weight:600;text-align:center;margin:10px 0 0}',
'.rev-say{font-size:14.5px;text-align:center;margin:8px 0 0;min-height:2.8em}',
'.rev-two{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;font-size:13.5px}',
'.rev-two code{font-size:12.5px}',
'.rev-two h4{font-size:13.5px;margin:0 0 4px}',
'.rev-two .rev-bad{color:var(--fk-hit,#c0391f);font-weight:600}',
'.rev-codefig{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:8px;align-items:start}',
'.rev-codefig .wl-cv.cp.rev-pre{margin:0}.rev-codefig .rev-pre pre.wl-pre{font-size:12.5px}',
'.rev-codefig [class~=fk]{margin:0}',
'.rev-codefig.rev-even{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}',
'.rev-codefig.rev-codel{grid-template-columns:minmax(0,max-content) minmax(190px,1fr)}',
/* code + CFG slides: below 1550px wide the side panel is too narrow for the code, so the figure moves under the prose at full width (as ch7-full; attribute selectors so the rule is owned by .rev-codel) */
'@media (min-width:1000px) and (max-width:1549px){html[class~=lay-wide] [class~=slide]:has(>[class~=panel] .rev-codel){display:block!important}html[class~=lay-wide] [class~=slide]>[class~=panel]:has(.rev-codel){position:static!important;max-height:none!important;overflow:visible!important;margin-top:18px}html[class~=lay-wide] [class~=slide]:has(>[class~=panel] .rev-codel)>[class~=card] [class~=body]{max-width:75ch}}',
'@media (max-width:760px){.rev-codefig,.rev-codefig.rev-even,.rev-codefig.rev-codel{grid-template-columns:1fr}}'
].join('\n');document.head.appendChild(rev_st2)}

var rev_G={
 a:{G:{nodes:[0,1,2,3],edges:[[0,1],[0,2],[1,3],[2,3]],init:[0],final:[3]},L:{0:[75,40],1:[30,130],2:[120,130],3:[75,220]}},
 b:{G:{nodes:[0,1,2,3,4,5,6,7,8,9],edges:[[0,3],[0,4],[1,4],[1,5],[2,5],[2,6],[3,7],[4,7],[4,8],[5,8],[5,9],[6,9]],init:[0,1,2],final:[7,8,9]},
    L:{0:[70,40],1:[190,40],2:[310,40],3:[10,140],4:[130,140],5:[250,140],6:[370,140],7:[70,240],8:[190,240],9:[310,240]}},
 c:{G:{nodes:[0,1,2,3],edges:[[0,1],[0,2],[1,3],[2,3]],init:[],final:[3]},L:{0:[75,40],1:[30,130],2:[120,130],3:[75,220]}},
 p10:{G:{nodes:[0,1,2,3,4,5,6,7,8,9],edges:[[0,3],[0,4],[1,4],[2,5],[2,6],[3,7],[4,7],[4,8],[5,1],[5,9],[6,9],[8,5]],init:[0,1,2],final:[7,8,9]},
    L:{0:[70,40],1:[190,40],2:[310,40],3:[10,140],4:[130,140],5:[250,140],6:[370,140],7:[70,240],8:[190,240],9:[310,240]}},
 dd:{G:{nodes:[0,1,2,3,4,5,6],edges:[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6]],init:[0],final:[6]},L:{0:[0,60],1:[60,20],2:[60,100],3:[120,60],4:[180,20],5:[180,100],6:[240,60]},o:{initDir:{0:'left'}}},
 nc:{G:{nodes:[0,1,2],edges:[[0,1],[0,2],[1,2]],init:[0],final:[2]},L:{0:[60,20],1:[10,80],2:[60,140]}},
 s18:{G:{nodes:[0,1,2,3,4,5,6],edges:[[0,1],[0,2],[1,2],[2,3],[2,4],[3,6],[4,6],[4,5],[5,4]],init:[0],final:[6]},L:{0:[60,20],1:[15,80],2:[60,140],3:[20,210],4:[100,210],5:[140,265],6:[60,285]}},
 s20:{G:{nodes:[0,1,2,3],edges:[[0,1],[0,2],[1,3],[2,3],[3,0]],init:[0],final:[]},L:{0:[100,30],1:[40,90],2:[160,90],3:[100,150]}},
 self:{G:{nodes:[0,1,2],edges:[[0,1],[1,1],[1,2]],init:[0],final:[2]},L:{0:[0,0],1:[0,70],2:[0,140]}},
 tour:{G:{nodes:[0,1,2,3,4,5],edges:[[0,1],[1,2],[2,4],[4,5],[2,3],[3,2],[3,4]],init:[0],final:[5]},L:{0:[0,0],1:[70,0],2:[140,0],4:[210,0],5:[280,0],3:[140,75]},o:{initDir:{0:'left'}}},
 x:{G:{nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,3],[2,4],[3,4],[4,5],[4,6],[5,7],[6,7]],init:[1],final:[7],defs:{1:['X'],5:['Z'],6:['Z']},uses:{5:['X'],6:['X']},
    labels:{1:'X = 42',5:'Z = X*2',6:'Z = X-8'}},L:{1:[0,60],2:[60,20],3:[60,100],4:[120,60],5:[180,20],6:[180,100],7:[240,60]},o:{initDir:{1:'left'},noteSide:{1:'left'}}},
 pi:{G:{nodes:[1,2,3,4,5,6,7,8,9,10,11],edges:[[1,2],[2,3],[3,4],[3,11],[4,5],[4,10],[5,6],[6,7],[6,10],[7,8],[7,9],[8,10],[9,6],[10,3]],init:[1],final:[11],
    defs:{1:['subject','pattern'],2:['NOTFOUND','isPat','iSub','rtnIndex','subjectLen','patternLen'],5:['rtnIndex','isPat','iPat'],8:['rtnIndex','isPat'],9:['iPat'],10:['iSub']},
    uses:{2:['subject','pattern'],5:['iSub'],8:['NOTFOUND'],9:['iPat'],10:['iSub'],11:['rtnIndex']},
    edgeUses:{'3,4':['iSub','patternLen','subjectLen','isPat'],'3,11':['iSub','patternLen','subjectLen','isPat'],'4,5':['subject','iSub','pattern'],'4,10':['subject','iSub','pattern'],
      '6,7':['iPat','patternLen'],'6,10':['iPat','patternLen'],'7,8':['subject','iSub','iPat','pattern'],'7,9':['subject','iSub','iPat','pattern']}},
    L:{1:[200,0],2:[200,60],3:[200,125],4:[240,190],5:[300,250],6:[300,315],7:[350,380],8:[300,450],9:[410,450],10:[180,450],11:[70,450]}},
 st:{G:{nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[2,3],[3,4],[4,3],[3,5],[5,6],[6,7],[7,6],[6,8]],init:[1],final:[8],
    defs:{1:['numbers','sum','length'],2:['i'],4:['sum','i'],5:['med','mean','varsum','i'],7:['varsum','i'],8:['var','sd']},
    uses:{4:['sum','numbers','i'],5:['numbers','length','sum'],7:['varsum','numbers','i','mean'],8:['varsum','length','mean','med','var','sd']},
    edgeUses:{'3,4':['i','length'],'3,5':['i','length'],'6,7':['i','length'],'6,8':['i','length']}},
    L:{1:[0,0],2:[0,60],3:[0,125],4:[-60,190],5:[55,190],6:[55,260],7:[-5,330],8:[115,330]}},
 wx:{G:{nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,3],[2,4],[3,4],[4,5],[4,6],[5,7],[6,7]],init:[1],final:[7],
    defs:{1:['w'],2:['w'],3:['w'],5:['x'],6:['x']},uses:{1:['x'],2:['w'],3:['w'],7:['w','x']},edgeUses:{'1,2':['m'],'1,3':['m'],'4,5':['y'],'4,6':['y']},
    edgeLabels:{'1,2':'m > 0','1,3':'m <= 0','4,5':'y <= 10','4,6':'y > 10'}},L:{1:[60,0],2:[0,70],3:[120,70],4:[60,140],5:[0,210],6:[120,210],7:[60,280]}}
};
function rev_go(k,extra){var g=rev_G[k];return Object.assign({G:g.G,layout:g.L},g.o||{},extra||{})}
function rev_host(id){return document.getElementById(id)}
function rev_select(id,label,opts,val){return '<div class="rev-bar"><label>'+label+' <select class="in" id="'+id+'">'+opts.map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>'}).join('')+'</select></label></div>'}

/* three example graphs */
function rev_g3(){var h=rev_host('rev-g3');if(!h)return;h.innerHTML='<div class="rev-g3"><div id="rev-g3a" data-ln="g3:a"></div><div id="rev-g3b" data-ln="g3:b"></div><div id="rev-g3c" data-ln="g3:c"></div></div>';
  rev_TG.figure('rev-g3a',rev_go('a',{title:'One initial node',caption:'N<sub>0</sub> = {0}, N<sub>f</sub> = {3}',max:180}));
  rev_TG.figure('rev-g3b',rev_go('b',{title:'Three initial nodes',caption:'N<sub>0</sub> = {0, 1, 2}, N<sub>f</sub> = {7, 8, 9}',max:300}));
  rev_TG.figure('rev-g3c',rev_go('c',{title:'No initial node',caption:'N<sub>0</sub> = { }, N<sub>f</sub> = {3}: not valid',max:180}))}

/* paths and reach */
function rev_g10(){var h=rev_host('rev-g10');if(!h)return;
  var O=[['p1','Path [0, 3, 7]'],['p2','Path [1, 4, 8, 5, 1]'],['p3','Path [2, 6, 9]'],['r0','Reach (0)'],['r02','Reach ({0, 2})'],['r26','Reach ([2, 6])']];
  h.innerHTML=rev_select('rev-g10s','Show',O)+'<div id="rev-g10f"></div><p class="rev-say" aria-live="polite"></p>';
  var F=rev_TG.figure('rev-g10f',rev_go('p10',{title:'Paths and reach',caption:'Initial nodes 0, 1, 2; final nodes 7, 8, 9. Pick a path or a reach set to light it up.',max:420})),sel=rev_host('rev-g10s'),say=h.querySelector('.rev-say');
  var D={p1:{hl:{path:[0,3,7],role:'a'},t:'A path of length 2: two edges, (0, 3) and (3, 7).'},p2:{hl:{path:[1,4,8,5,1],role:'a'},t:'A path of length 4 that ends where it started.'},p3:{hl:{path:[2,6,9],role:'a'},t:'A path from an initial node to a final node: also a test path.'},
    r0:{hl:{nodes:[0,3,4,7,8,5,1,9],edges:[[0,3],[0,4],[3,7],[4,7],[4,8],[8,5],[5,1],[5,9],[1,4]],role:'b'},t:'Reach (0) = {0, 3, 4, 7, 8, 5, 1, 9}: every node except 2 and 6.'},
    r02:{hl:{nodes:[0,1,2,3,4,5,6,7,8,9],role:'b'},t:'Reach ({0, 2}) = G: from 0 and 2 together, every node can be reached.'},r26:{hl:{nodes:[2,6,9],edges:[[2,6],[6,9]],role:'b'},t:'Reach ([2, 6]) = {2, 6, 9}: only what lies after the path.'}};
  function draw(){var d=D[sel.value];F.set(d.hl);say.innerHTML=d.t}sel.value='p2';sel.onchange=draw;draw()}

/* double diamond: test paths, visits and tours */
function rev_gdd(){var h=rev_host('rev-gdd');if(!h)return;
  var P=[[0,1,3,4,6],[0,1,3,5,6],[0,2,3,4,6],[0,2,3,5,6]];
  h.innerHTML=rev_select('rev-gdds','Test path',P.map(function(p,i){return [i,rev_TG.fmt(p)]}))+'<div id="rev-gddf"></div><p class="rev-say" aria-live="polite"></p>';
  var F=rev_TG.figure('rev-gddf',rev_go('dd',{title:'The double-diamond graph',caption:'A SESE graph: N<sub>0</sub> = {0}, N<sub>f</sub> = {6}. It has exactly four test paths.',max:440})),sel=rev_host('rev-gdds'),say=h.querySelector('.rev-say');
  function draw(){var p=P[+sel.value];F.set({path:p,role:'a'});F.walk(p);
    say.innerHTML='Visits nodes '+p.join(', ')+'. Tours subpaths such as '+rev_TG.fmt(p.slice(0,3))+', '+rev_TG.fmt(p.slice(1,4))+' and '+rev_TG.fmt(p.slice(1))+'.'}
  sel.value='0';sel.onchange=draw;draw()}

/* matrix with a criterion select (each criterion keeps its own test paths, as the slides give them) */
function rev_mx(hostId,gk,opts,first,extra){var h=rev_host(hostId);if(!h)return;
  h.innerHTML=rev_select(hostId+'-s','Criterion',opts.map(function(o){return [o.c,o.n]}))+'<div id="'+hostId+'-m"></div>';
  var sel=rev_host(hostId+'-s');
  function draw(){var o=opts.filter(function(x){return x.c===sel.value})[0];
    rev_TG.matrix(hostId+'-m',rev_go(gk,Object.assign({tests:o.tests,crit:o.crit||o.c,names:o.names,v:o.v,caption:o.cap,graphWidth:o.gw||'36%',maxH:190},extra||{})))}
  sel.value=first;sel.onchange=draw;draw()}
function rev_gnc(){rev_mx('rev-gnc','nc',[
  {c:'NC',n:'Node Coverage',tests:[[0,1,2]],cap:'One test path visits every node. Click a column heading to leave a test out.'},
  {c:'EC',n:'Edge Coverage',tests:[[0,1,2],[0,2]],cap:'[0, 1, 2] alone misses (0, 2). Leave out [0, 2] to see EC fail while NC still holds.'}],'EC')}
function rev_gs18(){rev_mx('rev-gs18','s18',[
  {c:'NC',n:'Node Coverage (7 TRs)',tests:[[0,1,2,3,6],[0,1,2,4,5,4,6]],cap:''},
  {c:'EC',n:'Edge Coverage (9 TRs)',tests:[[0,1,2,3,6],[0,2,4,5,4,6]],cap:''},
  {c:'EPC',n:'Edge-Pair Coverage (11 TRs)',tests:[[0,1,2,3,6],[0,1,2,4,6],[0,2,3,6],[0,2,4,5,4,5,4,6]],cap:''}],'EPC')}
function rev_gppc(){var T=[[0,1,2,3,6],[0,1,2,4,6],[0,2,3,6],[0,2,4,6],[0,1,2,4,5,4,6],[0,2,4,5,4,5,4,6]];
  var h=rev_host('rev-gppc');if(!h)return;rev_TG.matrix('rev-gppc',rev_go('s18',{tests:T,crit:'PPC',graphWidth:'34%',maxH:190,caption:''}))}

/* loops: simple and prime paths */
function rev_gs20(){var h=rev_host('rev-gs20');if(!h)return;var P=rev_TG.primePaths(rev_G.s20.G);
  h.innerHTML='<div id="rev-gs20f"></div><p class="rev-grp-h">The 8 prime paths (click one)</p><div class="rev-list sm">'+P.map(function(p,i){return '<button type="button" aria-pressed="false" data-i="'+i+'">'+rev_TG.fmt(p)+'</button>'}).join('')+'</div><p class="rev-say" aria-live="polite"></p>';
  var F=rev_TG.figure('rev-gs20f',rev_go('s20',{title:'A graph made of two loops',caption:'23 simple paths: 4 of length 0, 5 of length 1, 6 of length 2, 8 of length 3. Only the 8 of length 3 are prime.',max:300})),say=h.querySelector('.rev-say'),cur=-1;
  function draw(){[].forEach.call(h.querySelectorAll('.rev-list button'),function(b){b.setAttribute('aria-pressed',+b.dataset.i===cur?'true':'false')});
    if(cur<0){F.set(null);say.innerHTML='Each loop read from each of its nodes is its own prime path.';return}
    var p=P[cur];F.set({path:p,role:'a'});say.innerHTML=rev_TG.fmt(p)+(p[0]===p[p.length-1]?' is a cycle: simple, since only the first and last node repeat, and no longer simple path contains it.':' cannot grow: the next node would be '+p[1]+' (already inside) and the one before would be '+p[p.length-2]+'.')}
  [].forEach.call(h.querySelectorAll('.rev-list button'),function(b){b.onclick=function(){cur=cur===+b.dataset.i?-1:+b.dataset.i;draw()}});draw()}

/* prime path stepper */
function rev_gstep(){var h=rev_host('rev-gstep');if(!h)return;rev_TG.primeStepper('rev-gstep',rev_go('s18',{graphWidth:'30%',maxH:150,caption:'Click a path to see why.'}));
  [].forEach.call(h.querySelectorAll('.test-graph-row'),function(r){r.setAttribute('data-ln','pp:'+r.textContent.replace(/[\s!*]/g,''))})}

/* touring */
function rev_gtour(){if(!rev_host('rev-gtour'))return;rev_TG.tourFigure('rev-gtour',rev_go('tour',{req:[0,1,2,4,5],paths:[[0,1,2,4,5],[0,1,2,3,2,4,5],[0,1,2,3,4,5]],
  caption:'The required prime path [0, 1, 2, 4, 5] is marked; the test path is drawn over it. Only the detour skips the edge (2, 4).'}));
  ['direct','sidetrip','detour'].forEach(function(k,i){var b=rev_host('rev-gtour').querySelectorAll('.test-graph-sm3>div')[i];if(b)b.setAttribute('data-ln','tour:'+k)})}

/* self-loop: EPC vs PPC */
function rev_gself(){var h=rev_host('rev-gself');if(!h)return;var G=rev_G.self.G,epc=rev_TG.tr(G,'EPC').map(function(t){return t.path}),pp=rev_TG.primePaths(G);
  function simple(p){var s={};for(var i=0;i<p.length;i++){if(s[p[i]]&&!(i===p.length-1&&p[i]===p[0]))return false;s[p[i]]=1}return true}
  h.innerHTML='<div class="rev-codefig"><div id="rev-gselff"></div><div class="rev-two"><div><h4>EPC: '+epc.length+' TRs</h4>'+epc.map(function(p){var bad=!pp.some(function(q){return rev_TG.fmt(q).indexOf(rev_TG.fmt(p).slice(1,-1))>=0});return '<div'+(bad?' class="rev-bad"':'')+'><code>'+rev_TG.fmt(p)+'</code>'+(bad&&!simple(p)?' not simple':'')+'</div>'}).join('')+'</div>'+
    '<div><h4>PPC: '+pp.length+' TRs</h4>'+pp.map(function(p){return '<div><code>'+rev_TG.fmt(p)+'</code></div>'}).join('')+'</div></div></div>';
  rev_TG.figure('rev-gselff',rev_go('self',{title:'A graph with a self-loop',caption:'Node 1 has a self-loop.',max:200}))}

/* subsumption charts (static) */
function rev_subsume(id,full){
  function box(x,y,a,b){return '<g data-ln="crit:'+b+'"><rect x="'+(x-70)+'" y="'+y+'" width="140" height="48" rx="5" class="dev"/>'+rev_t(x,y+20,a,'s')+rev_t(x,y+40,b,'b')+'</g>'}
  var sx=full?440:200,ex=full?sx-150:sx-140,svg=box(sx,8,'Complete Path','CPC')+box(sx,96,'Prime Path','PPC')+box(ex,184,'Edge-Pair','EPC')+box(sx,272,'Edge','EC')+box(sx,360,'Node','NC')+
    rev_arrow('M'+sx+' 56V94')+rev_arrow('M'+(sx-40)+' 56L'+(ex+10)+' 182')+rev_arrow('M'+(ex+30)+' 232L'+(sx-40)+' 270')+rev_arrow('M'+sx+' 144V270')+rev_arrow('M'+sx+' 320V358');
  if(full)svg+=box(100,184,'All-du-Paths','ADUPC')+box(100,272,'All-Uses','AUC')+box(100,360,'All-Defs','ADC')+
    rev_arrow('M'+(sx-70)+' 120Q140 110 110 182')+rev_arrow('M100 232V270')+rev_arrow('M100 320V358')+rev_arrow('M170 300L'+(sx-72)+' 298');
  rev_fig(id,{vb:(full?'0 0 530 416':'0 0 290 416'),max:full?440:270,title:'Subsumption among graph coverage criteria',
    desc:full?'CPC subsumes PPC and EPC. PPC subsumes ADUPC and EC. EPC subsumes EC. ADUPC subsumes AUC, AUC subsumes ADC and EC, EC subsumes NC.':'CPC subsumes PPC and EPC. PPC and EPC each subsume EC. EC subsumes NC.',
    svg:svg,caption:full?'Data flow joins the chart: PPC subsumes ADUPC, and AUC subsumes EC.':'An arrow points to the criterion that is subsumed. No arrow joins PPC and EPC.'})}
function rev_gsub1(){rev_subsume('rev-gsub1',false)}
function rev_gsub2(){rev_subsume('rev-gsub2',true)}

/* data flow: X example */
function rev_gx(){var h=rev_host('rev-gx');if(!h)return;
  h.innerHTML='<div id="rev-gxf"></div>';
  rev_TG.figure('rev-gxf',rev_go('x',{title:'Defs and uses of X',caption:'Blue: def of X. Amber: uses of X.',max:460,highlight:[{nodes:[1],role:'a'},{nodes:[5,6],role:'b'}]}))}
/* the four du-paths of X, one button each */
function rev_gxdu(){var h=rev_host('rev-gxdu');if(!h)return;var G=rev_G.x.G,list=[];
  rev_TG.duPairs(G,'X').forEach(function(p){p.paths.forEach(function(q){list.push(q)})});
  h.innerHTML='<div id="rev-gxduf"></div><p class="rev-grp-h">du-paths of X: click one</p><div class="rev-list sm">'+list.map(function(q,i){return '<button type="button" aria-pressed="false" data-i="'+i+'">'+rev_TG.fmt(q)+'</button>'}).join('')+'</div><p class="rev-say" aria-live="polite"></p>';
  var F=rev_TG.figure('rev-gxduf',rev_go('x',{title:'du-paths of X',caption:'',max:440})),say=h.querySelector('.rev-say'),cur=0;
  function draw(){[].forEach.call(h.querySelectorAll('.rev-list button'),function(b){b.setAttribute('aria-pressed',+b.dataset.i===cur?'true':'false')});
    var q=list[cur],u=q[q.length-1],mid=q.slice(1,-1);F.set([{path:q,role:'a'}]);
    say.innerHTML=rev_TG.fmt(q)+': def-clear, in du(1, '+u+', X)'}
  [].forEach.call(h.querySelectorAll('.rev-list button'),function(b){b.onclick=function(){cur=+b.dataset.i;draw()}});draw()}
/* patternIndex node by node: the statements of a node, its def and use sets */
var rev_PIN={1:['(subject, pattern)  // parameters'],2:['NOTFOUND = -1;  iSub = 0;','rtnIndex = NOTFOUND;  isPat = false;','subjectLen = subject.length();','patternLen = pattern.length();'],
  3:['while (iSub + patternLen - 1 < subjectLen','       && isPat == false)'],4:['if (subject.charAt (iSub) ==','    pattern.charAt (0))'],5:['rtnIndex = iSub;  isPat = true;','iPat = 1;'],
  6:['while (iPat < patternLen)'],7:['if (subject.charAt (iSub + iPat) !=','    pattern.charAt (iPat))'],8:['rtnIndex = NOTFOUND;','isPat = false;  break;'],9:['iPat++;'],10:['iSub++;'],11:['return (rtnIndex);']};
function rev_gpid(){var h=rev_host('rev-gpid');if(!h)return;var G=rev_G.pi.G,lines=[],at={},gut={};
  /* the gutter shows the CFG node number on the first line of each node, blank on its continuation lines */
  Object.keys(rev_PIN).forEach(function(n){rev_PIN[n].forEach(function(t,k){at[lines.length]=+n;gut[lines.length+1]=k?'':n;lines.push(t)})});
  h.innerHTML='<div class="rev-codefig rev-codel"><div class="rev-gpidc"></div><div id="rev-gpidf"></div></div><div class="rev-list sm">'+G.nodes.map(function(n){return '<button type="button" aria-pressed="false" data-n="'+n+'">'+n+'</button>'}).join('')+'</div><p class="rev-say" aria-live="polite"></p>';
  var F=rev_TG.figure('rev-gpidf',rev_go('pi',{title:'patternIndex control flow graph',caption:'',max:300,maxH:400})),say=h.querySelector('.rev-say'),cur=10;
  function set(a){return '{'+a.join(', ')+'}'}
  function draw(){[].forEach.call(h.querySelectorAll('.rev-list button'),function(b){b.setAttribute('aria-pressed',+b.dataset.n===cur?'true':'false')});
    var hl=[];lines.forEach(function(l,i){if(at[i]===cur)hl.push(i)});h.querySelector('.rev-gpidc').innerHTML=rev_code(lines,hl,{gut:gut,nums:true,key:false});
    var d=G.defs[cur]||[],u=G.uses[cur]||[],out=Object.keys(G.edgeUses).filter(function(k){return +k.split(',')[0]===cur});
    F.set([{nodes:[cur],edges:out.map(function(k){return k.split(',').map(Number)}),role:'a'}]);
    var t='def('+cur+') = '+set(d)+(u.length?'&emsp; use('+cur+') = '+set(u):'');
    if(out.length)t+='<br>'+out.map(function(k){return 'use('+k.replace(',',', ')+')'}).join(' = ')+' = '+set(G.edgeUses[out[0]]);
    say.innerHTML=t}
  [].forEach.call(h.querySelectorAll('.rev-list button'),function(b){b.onclick=function(){cur=+b.dataset.n;draw()}});draw()}
function rev_gxc(){rev_mx('rev-gxc','x',[
  {c:'ADC',n:'All-defs (ADC)',v:'X',tests:[[1,2,4,5,7]],cap:'One def of X, so one du-path to any use is enough.'},
  {c:'AUC',n:'All-uses (AUC)',v:'X',tests:[[1,2,4,5,7],[1,2,4,6,7]],cap:'Two def-use pairs, (1, 5) and (1, 6): one du-path each.'}],'ADC',{graphWidth:'42%'})}
function rev_gxc2(){rev_mx('rev-gxc2','x',[
  {c:'ADC',n:'All-defs (ADC)',v:'X',tests:[[1,2,4,5,7]],cap:'One def of X, so one du-path to any use is enough.'},
  {c:'AUC',n:'All-uses (AUC)',v:'X',tests:[[1,2,4,5,7],[1,2,4,6,7]],cap:'Two def-use pairs, (1, 5) and (1, 6): one du-path each.'},
  {c:'ADUPC',n:'All-du-paths (ADUPC)',v:'X',tests:[[1,2,4,5,7],[1,3,4,5,7],[1,2,4,6,7],[1,3,4,6,7]],cap:'Every du-path: two to each use, four in all.'}],'ADUPC',{graphWidth:'42%'})}

/* patternIndex: def-clear walk of isPat, and du(10, iSub) */
function rev_gpi(){if(!rev_host('rev-gpi'))return;rev_TG.dataflow('rev-gpi',rev_go('pi',{v:'isPat',path:[1,2,3,4,5,6,7,8,10,3,11],graphWidth:'46%',maxH:240,
  caption:'isPat defined at 5 is overwritten at 8 before any use.'}))}
function rev_gpi2(){var h=rev_host('rev-gpi2');if(!h)return;var G=rev_G.pi.G,pr=rev_TG.duPairs(G,'iSub').filter(function(p){return p.def===10||p.def==='10'}),seen={},list=[];
  pr.forEach(function(p){var at=p.at==='edge'?'edge ('+[].concat(p.use).join(', ')+')':'node '+p.use;p.paths.forEach(function(q){var k=rev_TG.fmt(q);if(!seen[k]){seen[k]={p:q,use:q[q.length-1],at:[]};list.push(seen[k])}if(seen[k].at.indexOf(at)<0)seen[k].at.push(at)})});
  h.innerHTML='<div id="rev-gpi2f"></div><p class="rev-grp-h">du(10, iSub): click a du-path</p><div class="rev-list sm">'+list.map(function(x,i){return '<button type="button" aria-pressed="false" data-i="'+i+'">'+rev_TG.fmt(x.p)+'</button>'}).join('')+'</div><p class="rev-say" aria-live="polite"></p>';
  var F=rev_TG.figure('rev-gpi2f',rev_go('pi',{title:'patternIndex control flow graph',caption:'',max:360,maxH:330})),say=h.querySelector('.rev-say'),cur=0;
  function draw(){[].forEach.call(h.querySelectorAll('.rev-list button'),function(b){b.setAttribute('aria-pressed',+b.dataset.i===cur?'true':'false')});
    var x=list[cur],n=list.filter(function(y){return y.use===x.use}).length;F.set([{path:x.p,role:'a'},{nodes:[10],role:'b'}]);
    say.innerHTML=rev_TG.fmt(x.p)+' reaches the use of iSub at '+x.at.join(' and at ')+'. It ends at node '+x.use+', so it is filed in du(10, '+x.use+', iSub), which has '+n+' path'+(n>1?'s':'')+'.'}
  [].forEach.call(h.querySelectorAll('.rev-list button'),function(b){b.onclick=function(){cur=+b.dataset.i;draw()}});draw()}

/* CFG fragments: if, while, switch */
var rev_CFG={
 'if':{code:['if (x < y)','{','   y = 0;','   x = x + 1;','}'],G:{nodes:[1,2,3],edges:[[1,2],[1,3],[2,3]],init:[1],final:[3],labels:{2:'y = 0\nx = x + 1'},edgeLabels:{'1,2':'x < y','1,3':'x >= y'}},L:{1:[0,0],2:[-50,70],3:[0,140]},o:{noteSide:{2:'left'}},
   say:'Three nodes. x &lt; y visits all of them but never takes (1, 3): node coverage without edge coverage.'},
 'while':{code:['x = 0;','while (x < y)','{','   y = f (x, y);','   x = x + 1;','}'],G:{nodes:[1,2,3,4],edges:[[1,2],[2,3],[3,2],[2,4]],init:[1],final:[4],labels:{1:'x = 0',3:'y = f(x,y)\nx = x + 1'},edgeLabels:{'2,3':'x < y','2,4':'x >= y'}},L:{1:[0,0],2:[0,70],3:[-50,140],4:[50,140]},o:{noteSide:{3:'left'}},
   say:'Node 2 is the loop test. The body (3) goes back to 2, not to 1: x = 0 runs once.'},
 'switch':{code:['read ( c ) ;','switch ( c )','{','  case \'N\':','    y = 25;','    break;','  case \'Y\':','    y = 50;','    break;','  default:','    y = 0;','    break;','}','print (y);'],
   G:{nodes:[1,2,3,4,5],edges:[[1,2],[1,3],[1,4],[2,5],[3,5],[4,5]],init:[1],final:[5],labels:{1:'read (c);',5:'print (y);'},edgeLabels:{'1,2':"c == 'N'",'1,3':"c == 'Y'",'1,4':'default'}},L:{1:[0,0],2:[-80,90],3:[0,90],4:[80,90],5:[0,180]},
   say:'One node branches three ways. Each break jumps to node 5; without the break in case \'N\', node 2 would go to 3 instead.'}};
function rev_cfgfig(id,opts,first){var h=rev_host(id);if(!h)return;
  h.innerHTML=(opts.length>1?rev_select(id+'-s','Structure',opts):'')+'<div class="rev-codefig rev-codel"><div class="rev-gcfgc"></div><div id="'+id+'-f"></div></div><p class="rev-say" aria-live="polite"></p>';
  var sel=rev_host(id+'-s');
  function draw(){var k=sel?sel.value:first,c=rev_CFG[k];h.querySelector('.rev-gcfgc').innerHTML=rev_code(c.code);
    rev_TG.figure(id+'-f',Object.assign({G:c.G,layout:c.L,title:'CFG for the '+k+' structure',caption:'',max:260},c.o||{}));h.querySelector('.rev-say').innerHTML=c.say}
  if(sel){sel.value=first;sel.onchange=draw}draw()}
function rev_gcfg(){rev_cfgfig('rev-gcfg',[['if','if without else']],'if')}
function rev_gcfg2(){rev_cfgfig('rev-gcfg2',[['while','while loop'],['switch','switch with breaks']],'while')}

/* computeStats: code to nodes */
var rev_STATN={1:{l:[0,2,5],t:'Node 1: the parameter numbers, length = numbers.length and sum = 0.'},2:{l:[6],t:'Node 2: the first loop\'s initialization, i = 0.'},3:{l:[6],t:'Node 3: the loop test, i &lt; length. Its edges (3, 4) and (3, 5) use i and length.'},
  4:{l:[8,6],t:'Node 4: the body sum += numbers[i] together with the increment i++.'},5:{l:[10,11,12,13],t:'Node 5: med, mean, varsum = 0 and the second loop\'s i = 0, which always run together.'},
  6:{l:[13],t:'Node 6: the second loop test, i &lt; length.'},7:{l:[15,13],t:'Node 7: the body varsum = ... together with i++.'},8:{l:[17,18,19,20,21,22,23],t:'Node 8: var, sd and the five prints.'}};
function rev_gstats(){var h=rev_host('rev-gstats');if(!h)return;
  h.innerHTML=rev_select('rev-gstatss','Node',[['all','All nodes']].concat([1,2,3,4,5,6,7,8].map(function(n){return [n,'Node '+n]})))+'<div class="rev-codefig rev-codel"><div class="rev-gstc"></div><div id="rev-gstatsf"></div></div><p class="rev-say" aria-live="polite"></p>';
  var F=rev_TG.figure('rev-gstatsf',rev_go('st',{title:'CFG for computeStats',caption:'',max:250})),sel=rev_host('rev-gstatss');
  function draw(){var v=sel.value,n=rev_STATN[v];h.querySelector('.rev-gstc').innerHTML=rev_code(rev_STATS,n?n.l:[]);
    F.set(n?{nodes:[+v],role:'a'}:null);h.querySelector('.rev-say').innerHTML=n?n.t:'8 nodes, 9 edges. Pick a node to see which statements it holds.'}
  sel.value='all';sel.onchange=draw;draw()}
function rev_gstats2(){rev_mx('rev-gstats2','st',[
  {c:'EC',n:'Edge Coverage (9 TRs)',tests:[[1,2,3,4,3,5,6,7,6,8]],names:['i'],cap:''},
  {c:'EPC',n:'Edge-Pair Coverage (12 TRs)',tests:[[1,2,3,4,3,5,6,7,6,8],[1,2,3,5,6,8],[1,2,3,4,3,4,3,5,6,7,6,7,6,8]],names:['i','ii','iii'],cap:''},
  {c:'PPC',n:'Prime Path Coverage (10 TRs)',tests:[[1,2,3,4,3,5,6,7,6,8],[1,2,3,4,3,4,3,5,6,7,6,7,6,8],[1,2,3,4,3,5,6,8],[1,2,3,5,6,7,6,8],[1,2,3,5,6,8]],names:['i','ii','iii','iv','v'],cap:''}],'PPC',{graphWidth:'30%'})}

/* computeStats: defs, uses and du-pairs per variable */
function rev_gstats3(){var h=rev_host('rev-gstats3');if(!h)return;var G=rev_G.st.G,V=['numbers','length','sum','i','med','mean','varsum','var','sd'];
  h.innerHTML=rev_select('rev-gst3s','Variable',V.map(function(v){return [v,v]}))+'<div class="rev-codefig"><div id="rev-gst3f"></div><div class="rev-gst3t"></div></div>';
  var F=rev_TG.figure('rev-gst3f',rev_go('st',{title:'computeStats: where the variable is defined and used',caption:'Blue: defs. Amber: uses.',max:230,
    edgeLabels:{'3,4':'i, length','3,5':'i, length','6,7':'i, length','6,8':'i, length'}})),sel=rev_host('rev-gst3s');
  function draw(){var v=sel.value,d=[],u=[],ue=[];G.nodes.forEach(function(n){if((G.defs[n]||[]).indexOf(v)>=0)d.push(n);if((G.uses[n]||[]).indexOf(v)>=0)u.push(n)});
    Object.keys(G.edgeUses).forEach(function(k){if(G.edgeUses[k].indexOf(v)>=0)ue.push(k.split(',').map(Number))});
    F.set([{nodes:u,edges:ue,role:'b'},{nodes:d,role:'a'}]);var pr=rev_TG.duPairs(G,v);
    h.querySelector('.rev-gst3t').innerHTML=rev_tab(['du-pair','du-path'],pr.length?pr.map(function(p){return [p.label,p.paths.map(rev_TG.fmt).join('<br>')]}):[['none','local use only (node 8)']])+
      rev_cap('Defined at '+d.join(', ')+'; used at '+(u.length?'node '+u.join(', '):'')+(u.length&&ue.length?' and ':'')+(ue.length?'edges '+ue.map(function(e){return '('+e.join(',')+')'}).join(', '):'')+'.')}
  sel.value='length';sel.onchange=draw;draw()}

/* computeStats: the 12 distinct du-paths in three groups */
function rev_gstats4(){var h=rev_host('rev-gstats4');if(!h)return;
  var GR=[['Expect a loop not to be entered (4)',[[1,2,3,5],[1,2,3,5,6,8],[2,3,5],[5,6,8]]],['Require at least one iteration (6)',[[1,2,3,4],[1,2,3,5,6,7],[2,3,4],[4,3,5],[5,6,7],[7,6,8]]],['Require at least two iterations (2)',[[4,3,4],[7,6,7]]]];
  var all=[];h.innerHTML='<div class="rev-codefig"><div id="rev-gst4f"></div><div>'+GR.map(function(g){return '<p class="rev-grp-h">'+g[0]+'</p><div class="rev-list sm">'+g[1].map(function(p){all.push(p);return '<button type="button" aria-pressed="false" data-i="'+(all.length-1)+'">'+rev_TG.fmt(p)+'</button>'}).join('')+'</div>'}).join('')+'</div></div>';
  var F=rev_TG.figure('rev-gst4f',rev_go('st',{title:'computeStats',caption:'Click a du-path to see it on the graph.',max:220})),cur=-1;
  [].forEach.call(h.querySelectorAll('.rev-list button'),function(b){b.onclick=function(){cur=cur===+b.dataset.i?-1:+b.dataset.i;
    [].forEach.call(h.querySelectorAll('.rev-list button'),function(x){x.setAttribute('aria-pressed',+x.dataset.i===cur?'true':'false')});F.set(cur<0?null:{path:all[cur],role:'a'})}})}

/* worked example: w and x */
function rev_gwx(){var h=rev_host('rev-gwx');if(!h)return;
  h.innerHTML=rev_select('rev-gwxs','Show',[['w','Follow w along [1, 2, 4, 5, 7]'],['x','Follow x along [1, 3, 4, 6, 7]']])+'<div id="rev-gwxf"></div>';
  var sel=rev_host('rev-gwxs');
  function draw(){var v=sel.value;
    rev_TG.dataflow('rev-gwxf',rev_go('wx',{v:v,path:v==='w'?[1,2,4,5,7]:[1,3,4,6,7],graphWidth:'46%',maxH:260,caption:v==='w'?'w: the def at 1 is replaced at 2.':'x: the def at 6 reaches 7.'}))}
  sel.value='w';sel.onchange=draw;draw()}
/* worked example part 1: the fragment beside its CFG, with the defs (blue) and uses (amber) of w */
function rev_gwx1(){var h=rev_host('rev-gwx1');if(!h)return;
  h.innerHTML='<div class="rev-codefig rev-codel"><div class="rev-gwx1c"></div><div id="rev-gwx1f"></div></div>';
  h.querySelector('.rev-gwx1c').innerHTML=rev_code(rev_WX);
  rev_TG.figure('rev-gwx1f',rev_go('wx',{title:'CFG of the fragment, with w marked',caption:'Blue: defs of w. Amber: its use at 7.',max:250,maxH:330,
    highlight:[{nodes:[7],role:'b'},{nodes:[1,2,3],role:'a'}]}))}

Object.assign(AFTER,{
  rev_vmodel:function(){rev_vmodel()},
  rev_mdtd:function(){rev_mdtd()},
  rev_ripr:function(){rev_ripr()},
  rev_pairs:function(){rev_pairs()},
  rev_isp:function(){rev_isp()},
  rev_ispsub:function(){rev_ispsub()},
  rev_g3:function(){rev_g3()},
  rev_g10:function(){rev_g10()},
  rev_gdd:function(){rev_gdd()},
  rev_gnc:function(){rev_gnc()},
  rev_gs18:function(){rev_gs18()},
  rev_gs20:function(){rev_gs20()},
  rev_gstep:function(){rev_gstep()},
  rev_gppc:function(){rev_gppc()},
  rev_gtour:function(){rev_gtour()},
  rev_gself:function(){rev_gself()},
  rev_gsub1:function(){rev_gsub1()},
  rev_gx:function(){rev_gx()},
  rev_gpi:function(){rev_gpi()},
  rev_gpi2:function(){rev_gpi2()},
  rev_gxc:function(){rev_gxc()},
  rev_gxc2:function(){rev_gxc2()},
  rev_gxdu:function(){rev_gxdu()},
  rev_gpid:function(){rev_gpid()},
  rev_gcfg2:function(){rev_gcfg2()},
  rev_gwx1:function(){rev_gwx1()},
  rev_gsub2:function(){rev_gsub2()},
  rev_gcfg:function(){rev_gcfg()},
  rev_gstats:function(){rev_gstats()},
  rev_gstats2:function(){rev_gstats2()},
  rev_gstats3:function(){rev_gstats3()},
  rev_gstats4:function(){rev_gstats4()},
  rev_gwx:function(){rev_gwx()}
});
