/* ICS 343 Chapter 8: figures. The graph, the Dijkstra table, the rounds and the four-AS internet come from systems/net-route
   (the slides' layouts, letters and costs); one-off figures are here. Every number is computed by that engine. */
var ch8_R=K.use('net-route'),ch8_F=ch8_R.fmt;
if(!document.getElementById('ch8-css')){var ch8_st=document.createElement('style');ch8_st.id='ch8-css';ch8_st.textContent=[
'[data-set^="ch8-dijkstra"] .np-t th,[data-set^="ch8-dijkstra"] .np-t td,[data-set="ch8-long-1"] .np-t th,[data-set="ch8-long-1"] .np-t td{padding-left:6px;padding-right:6px}',
'.ch8-nv.ch8-nv td{visibility:hidden}table.ch8-db.ch8-db.ch8-db.ch8-db td,table.ch8-db.ch8-db.ch8-db.ch8-db th{text-align:center;min-width:34px;white-space:normal}table.ch8-db.ch8-db.ch8-db.ch8-db td{height:58px}','.ch8-qa summary{cursor:pointer;font-weight:600;min-height:30px}.ch8-qa p{margin:4px 0 8px}',
'.ch8-ol{margin:4px 0 12px;padding-left:1.4em}.ch8-ol li{margin:5px 0}',
'.ch8-qt{margin:8px 0 10px;font-size:15px}.ch8-qt td,.ch8-qt th{padding:4px 12px 4px 0}',
'.ch8-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px 22px;align-items:start}',
'table.ch8-wide.ch8-wide.ch8-wide.ch8-wide td,table.ch8-wide.ch8-wide.ch8-wide.ch8-wide th{white-space:normal;text-align:left;font-size:14px;line-height:1.35;vertical-align:top}',
'table.ch8-wide.ch8-wide.ch8-wide.ch8-wide td:first-child{font-weight:600}',
'.ch8-svg text{font-family:var(--fk-f-label);fill:var(--fk-ink)}',
'.ch8-svg{display:block;width:100%;height:auto;margin:0 auto}',
'.ch8-long .ch8-svg{min-width:520px}',
'@media (max-width:520px){table.ch8-fold.ch8-fold,.ch8-fold tbody{display:block;width:100%}.ch8-fold tr{display:grid;border-bottom:1px solid var(--fk-hair);padding:3px 0}.ch8-f3 tr{grid-template-columns:1.15fr 1.1fr 1.1fr}.ch8-f5 tr{grid-template-columns:1.05fr .85fr 1fr 1.2fr 1fr}table.ch8-fold.ch8-fold.ch8-fold.ch8-fold td,table.ch8-fold.ch8-fold.ch8-fold.ch8-fold th{border:0;white-space:normal}table.ch8-fold.ch8-fold.ch8-fold.ch8-fold tr>:last-child{grid-column:1/-1;text-align:left;color:var(--fk-ink2);padding-top:0}.ch8-fold tr>th:last-child{display:none}}','@media (max-width:520px){.ch8-join .ch8-svg text{font-size:17.5px!important}}'
].join('\n');document.head.appendChild(ch8_st)}
function ch8_el(id){return document.getElementById('ch8-'+id)}
function ch8_svg(vb,max,body,label){return '<svg class="ch8-svg" viewBox="'+vb+'" style="max-width:'+max+'px" role="img" aria-label="'+label+'">'+body+'</svg>'}
function ch8_t(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||'middle')+'" style="font-size:'+(o.s||15)+'px;font-weight:'+(o.w||400)+(o.c?';fill:var(--fk-'+o.c+')':'')+'"'+(o.ln?' data-ln="'+o.ln+'"':'')+'>'+s+'</text>'}
var ch8_tab=ch8_R.tab;

Object.assign(AFTER,{
 ch8_start:function(){ch8_R.figure(ch8_el('start'),{show:'graphs',one:true,max:400,list:[
   {label:'What router A sees at power-on',G:{edges:'A-B 2, A-D 3',nodes:['A','B','D','C','E','F','G'],pos:ch8_R.G7.pos},root:'A',inn:['B','D'],tree:[['A','B'],['A','D']],flat:true,pad:true},
   Object.assign({label:'What it must work out',G:'G7'},ch8_R.treeState(ch8_R.graph(ch8_R.G7),'A'))]})},

 /* 1 the best route */
 ch8_hop:function(){ch8_R.board(ch8_el('hop'),{G:'G7',gw:'54%',state:{alt:[['A','B'],['B','E'],['E','F']],inn:['A','B','E','F'],noCost:true},title:'A packet goes from A to B to E to F',
   html:ch8_tab(['Router','Destination','Send to'],[['A','server at F','B'],['B','server at F','E'],['E','server at F','F'],['F','server at F','its own network']])})},
 ch8_wg:function(){var L=[['A','B','E'],['A','D','E'],['B','C','G'],['B','E','F','G']],G=ch8_R.graph(ch8_R.G7);
   var B=ch8_R.board(ch8_el('wg'),{G:'G7',stack:true,over:ch8_R.bar(L.map(function(p){return p.join(' → ')}),0),html:'<p class="net-route-say" aria-live="polite"></p>',max:620});
   function show(i){var p=L[i],c=[],e=[];for(var k=1;k<p.length;k++){c.push(ch8_R.cost(G,p[k-1],p[k]));e.push([p[k-1],p[k]])}B.paint({alt:e,inn:p});B.R.querySelector('.net-route-say').innerHTML='<b>'+c.join(' + ')+' = '+ch8_R.pathCost(G,p)+'</b>'}
   ch8_R.wire(B.fig,show);show(0)},
 ch8_tree:function(){var G=ch8_R.graph(ch8_R.G7),B=ch8_R.board(ch8_el('tree'),{G:'G7',stack:true,over:ch8_R.bar(G.nodes,0,'Root'),max:600,html:'<p class="net-route-say" style="font-size:14.5px">The number beside each router is its cost from the root.</p>'});
   function show(i){B.paint(ch8_R.treeState(G,G.nodes[i]))}ch8_R.wire(B.fig,show);show(0)},
 ch8_table:function(){var G=ch8_R.graph(ch8_R.G7);ch8_R.board(ch8_el('table'),{G:'G7',gw:'52%',state:ch8_R.treeState(G,'A'),title:'The least-cost tree of A',
   html:ch8_tab(['To','Cost','Next hop'],ch8_R.table(G,'A').filter(function(r){return r.next}).map(function(r){return [r.dest,r.cost,r.next]}),{title:'Forwarding table of A'})})},

 /* 2 distance vector */
 ch8_boot:function(){ch8_R.vectorsFig(ch8_el('boot'),{G:'G7',at:0,fixed:true,stack:true,max:560,state:{maxW:380,root:'A',tree:[['A','B'],['A','D']],flat:true}})},
 ch8_bf:function(){var G=ch8_R.graph(ch8_R.G7),D={};['A','C','E'].forEach(function(v){D[v]=ch8_R.tree(G,v).D.F});var b=ch8_R.bellman(G,'B','F',D);
   ch8_R.board(ch8_el('bf'),{G:'G7',stack:true,max:560,state:{maxW:440,root:'B',now:'F',alt:[['B','A'],['B','C'],['B','E']],costs:{A:'8',C:'4',E:'2'}},title:'B, its three neighbors, and their claims for F',
    html:ch8_tab(['Neighbor','Link','Claim for F','Total'],b.terms.map(function(t){return {cells:[t.v,t.link,t.d,{h:t.link+' + '+t.d+' = '+t.sum,c:t.v===b.next?'net-route-ch':''}]}}))})},
 /* one update, as it is written: the columns arrive one after another */
 ch8_upd:function(){var G=ch8_R.graph(ch8_R.G7),s=ch8_R.dvInit(G),M=[],D=s.D.B,N=s.N.B;[['A',2],['E',4]].forEach(function(m){var r=ch8_R.receive({x:'B',D:D,N:N,w:m[0],c:m[1],V:s.D[m[0]]});M.push({w:m[0],c:m[1],V:s.D[m[0]],r:r,N0:N});D=r.D;N=r.N});
   var L=['B alone','A’s vector arrives','Add the link','Keep the smaller','E’s vector arrives'],B=ch8_R.board(ch8_el('upd'),{G:'G7',stack:true,max:600,state:{maxW:360},over:ch8_R.bar(L,4),title:'B and its neighbors'}),bl={h:'&ensp;'};
   function cost(v,n){return ch8_F(v)+(n?'<i class="net-route-p">'+n+'</i>':'')}
   function show(k){var m=M[k===4?1:0],st=k===4?3:k,min=function(h,on){return on?'<span class="net-route-min">'+h+'</span>':h};
     B.paint(k?{root:'B',now:m.w,alt:[[m.w,'B']]}:{root:'B',tree:[['B','A'],['B','C'],['B','E']],flat:true});
     B.R.innerHTML=ch8_tab(['To','Old B',m.w+' says',m.c+' + '+m.w+' says','New B'],m.r.rows.map(function(q){var self=q.y==='B',won=q.now!==q.old,old=ch8_F(q.old);return [q.y,{h:min(cost(q.old,m.N0[q.y]),st>=3&&!won&&q.old<ch8_R.INF)},st>=1?ch8_F(m.V[q.y]):bl,st>=2?{h:self?'&ndash;':min(ch8_F(m.c+m.V[q.y]),st>=3&&won)}:bl,st>=3?{h:cost(q.now,m.r.N[q.y]),c:won?'net-route-ch':''}:bl]}))}
   ch8_R.wire(B.fig,show);show(4)},
 ch8_rounds:function(){ch8_R.vectorsFig(ch8_el('rounds'),{G:'G7',stack:true,max:560,state:{maxW:320},trace:{x:'A',y:'G'}})},

 /* 3 when a link fails */
 ch8_fail:function(){ch8_R.failFig(ch8_el('fail'),{G:'GH',link:'A-C',dest:'C',gw:'46%'})},
 ch8_cti:function(){var C=ch8_R.countToInfinity(),end=C.findIndex(function(r){return r.A===ch8_R.INF&&r.B===ch8_R.INF}),T=[['Before the failure','B’s way to X goes through A.'],['The link to X fails','A sees the dead link and writes ∞. B has heard nothing yet.'],['B tells A: 2','A adds its link, 1 + 2 = 3, and points to B.'],['A tells B: 3','B’s next hop is A, so B must accept: 1 + 3 = 4.'],['B tells A: 4','A’s next hop is B, so A must accept: 1 + 4 = 5.']];
   ch8_script('cti',{G:{nodes:['X','A','B'],edges:'X-A 1, A-B 1',pos:{X:[0,0],A:[100,0],B:[200,0]}},stack:true,max:560,head:['Step','What happens','A to X','B to X'],title:'X is cut off; A and B point at each other',
    steps:C.slice(0,5).map(function(r,i){return {say:T[i][1],row:[{h:T[i][0],c:'net-route-wr'},{h:ch8_F(r.A),c:r.who==='A'?'net-route-ch':i===1?'net-route-bad':''},{h:ch8_F(r.B),c:r.who==='B'?'net-route-ch':''}],
      st:{cut:i?['X-A']:[],costs:{A:ch8_F(r.A),B:ch8_F(r.B)},now:r.who==='A'||r.who==='B'?r.who:null,next:i===0?{A:'X',B:'A'}:i===1?{B:'A'}:{A:'B',B:'A'},loop:i>1?['A','B']:[]}}}),
    more:[['…',{h:'and so on, one step at a time',c:'net-route-wr'},'…','…'],[String(end),{h:'both costs have reached 16',c:'net-route-wr'},{h:'∞',c:'net-route-bad'},{h:'∞',c:'net-route-bad'}]]})},
 ch8_sh:function(){ch8_R.board(ch8_el('sh'),{G:{nodes:['X','A','B'],edges:'X-A 1, A-B 1',pos:{X:[0,0],A:[100,0],B:[200,0]}},stack:true,max:600,state:{cut:['X-A'],pad:true},title:'X, A and B after the link to X fails',
   html:ch8_tab(['Rule','B sends to A about X','A records for X','Then'],[
    ['Plain',{h:'cost 2',c:'net-route-bad'},{h:'3, next hop B',c:'net-route-bad'},{h:'the count begins',c:'net-route-wr'}],
    ['Split horizon','nothing','stays ∞',{h:'A tells B, both know',c:'net-route-wr'}],
    ['Poisoned reverse','cost ∞','stays ∞',{h:'A tells B, both know',c:'net-route-wr'}]],{cls:'ch8-fold ch8-f3'})})},
 ch8_tri:function(){var G={nodes:['X','A','B','C'],edges:'X-A 1, A-B 1, A-C 1, B-C 1',pos:{X:[0,50],A:[86,50],B:[180,0],C:[180,100]}},I=ch8_R.INF,
    S=ch8_R.messages({G:G,mode:'poison',inf:16,state:{A:{X:[I,null]},B:{X:[2,'A']},C:{X:[2,'A']}},script:['A>B','C>B','B>A','A>C','C>B']}),T=['X is cut off','A tells B: ∞','C tells B: 2','B tells A: 3','A tells C: 4','C tells B: 5'],Y=['A knows. B and C still point to A.','B’s next hop was A, so B gives X up. The same message to C is late.','C’s next hop is A, so it may tell B its cost. B records 1 + 2 = 3.','B’s next hop is C, so it may tell A. A records 1 + 3 = 4.','A’s next hop is B, so it may tell C. C must accept 1 + 4 = 5.','C’s next hop is A, so it may tell B. B must accept 1 + 5 = 6.'];
   ch8_script('tri',{G:G,gw:'42%',head:['Step','Message','A','B','C'],cap:'Cost to X at each router',title:'Three routers point at each other in a ring',steps:S.map(function(s,i){var c=function(x){return {h:ch8_F(s.D[x].X),c:s.to===x?'net-route-ch':''}},N={};['A','B','C'].forEach(function(x){if(s.D[x].X<I)N[x]=s.N[x].X});
     return {say:Y[i],row:[T[i],c('A'),c('B'),c('C')],st:{cut:['A-X'],next:N,loop:i>2?['A','B','C']:[],now:s.to||null}}}),more:[['…','and so on','…','…','…']]})},

 /* 4 link state */
 ch8_flood:function(){var G=ch8_R.graph(ch8_R.G7),f=ch8_R.flood(G,'D'),w=f.wave,Y=['D writes its packet.','D sends a copy on both of its links.','A passes it on to B, and E to B and F. B keeps the first copy and drops the second.','B passes it to C and E, and F to C and G. C keeps one copy, and E has the packet already. Now everyone has it.','The copies still on their way meet routers that have it already. All are dropped, and it is quiet.'];
   var B=ch8_R.board(ch8_el('flood'),{G:'G7',gw:'56%',over:ch8_R.bar(['Start','1 link','2 links','3 links','End'],3,'D’s packet after'),title:'How far D’s packet has gone',html:ch8_tab(['Router','What its packet says'],G.nodes.map(function(n){return [n,{h:ch8_R.lsp(G,n).map(function(p){return p[0]+' '+p[1]}).join(',&ensp;'),c:n==='D'?'net-route-ch':''}]})),below:'<p class="net-route-say" aria-live="polite" style="min-height:3.2em"></p>'});
   function show(k){var c={};G.nodes.forEach(function(n){if(n!=='D'&&w[n]<=k)c[n]=String(w[n])});B.paint({root:'D',costs:c,inn:G.nodes.filter(function(n){return w[n]<=k}),alt:f.sends.filter(function(s){return s.hop===k&&!s.drop}).map(function(s){return [s.from,s.to]}),ten:f.sends.filter(function(s){return s.hop===k&&s.drop}).map(function(s){return [s.from,s.to]})});B.fig.querySelector('.net-route-say').textContent=Y[k]}
   ch8_R.wire(B.fig,show);show(3)},
 ch8_lsdb:function(){var G=ch8_R.graph(ch8_R.G7),m=ch8_R.lsdb(G);ch8_R.board(ch8_el('lsdb'),{G:'G7',stack:true,max:560,state:{maxW:380},html:ch8_tab([''].concat(G.nodes),m.map(function(r,i){return [G.nodes[i]].concat(r.map(function(v){return ch8_F(v)}))}),{title:'Link-state database'})})},
 ch8_dij:function(){ch8_R.dijkstraFig(ch8_el('dij'),{G:'G7',from:'A',stack:true,max:620,maxW:380})},
 ch8_dijc:function(){ch8_R.dijkstraFig(ch8_el('dijc'),{G:'G7',from:'C',stack:true,max:620,maxW:380})},
 ch8_why:function(){var G=ch8_R.graph(ch8_R.G7),r=ch8_R.dijkstra(G,'A'),s0=ch8_R.dijkstraState(r,4,G),Z=[
    {n:'F',det:[['C','G'],['G','F']],rows:[['Straight from E','6 + 2 = 8'],['First out to G, then back','10 + 1 = 11']],say:'<b>8 is final.</b> Every other way to F must first step outside, and the cheapest step costs 10 already.'},
    {n:'G',det:[['E','F'],['F','G']],rows:[['Straight from C','7 + 3 = 10'],['First out to F, then on','8 + 1 = 9']],say:'<b>10 is not final.</b> F is closer than G, so a way through F can still be cheaper, and it is.'}];
   var B=ch8_R.board(ch8_el('why'),{G:'G7',stack:true,max:560,state:{maxW:430},over:ch8_R.bar(['F, at 8','G, at 10'],0,'Let this one join:'),title:'The tree after C has joined, with F and G outside',html:'<div class="ch8-v"></div><p class="net-route-say" aria-live="polite" style="min-height:3.2em"></p>'});
   function show(i){var z=Z[i];B.paint(Object.assign({},s0,{now:z.n,alt:z.det,ten:[i?['C','G']:['E','F']],dim:true}));B.R.querySelector('.ch8-v').innerHTML=ch8_tab(['A way to '+z.n+' from the tree','Cost'],z.rows.map(function(q,j){return [{h:q[0],c:'net-route-wr'},{h:q[1],c:j===i?'net-route-ch':''}]}));B.R.querySelector('.net-route-say').innerHTML=z.say}
   ch8_R.wire(B.fig,show);show(0)},
 ch8_dijx:function(){ch8_R.dijkstraFig(ch8_el('dijx'),{G:'GX',from:'A',stack:true,max:620,maxW:380})},
 ch8_pred:function(){var G=ch8_R.graph(ch8_R.GX),r=ch8_R.dijkstra(G,'A'),t=ch8_R.table(G,'A');ch8_R.board(ch8_el('pred'),{G:'GX',stack:true,max:560,state:Object.assign({maxW:420},ch8_R.treeState(G,'A')),title:'The least-cost tree of A',
    html:ch8_tab(['To','Cost, from','Path read back','Next hop'],t.filter(function(q){return q.next}).map(function(q){return [q.dest,q.cost+'<i class="net-route-p">'+r.P[q.dest]+'</i>',q.path.slice().reverse().join(' ← '),q.next]}))})},
 ch8_cmp:function(){ch8_fig('cmp',ch8_tab(['','Distance vector','Link state'],[
    ['Sends','its cost to every destination','its own links only'],['To','its neighbors','every router, by flooding'],['Calculates with','Bellman-Ford, on claims','Dijkstra, on the full map'],
    ['After a failure','many rounds, loops possible','one flood, one calculation'],['Stores','one line per destination','every link of the network'],['Work','small, at each message','larger, at each change']],{cls:'ch8-wide'}),640)},

 /* 5 path vector */
 ch8_pv:function(){var G=ch8_R.graph(ch8_P5),P=ch8_R.pvInit(G);ch8_R.board(ch8_el('pv'),{G:ch8_P5,stack:true,max:560,state:{noCost:true,maxW:380},title:'Five routers, no link costs',html:ch8_tab(['To'].concat(G.nodes),G.nodes.map(function(y){return [y].concat(G.nodes.map(function(x){return P[x][y].join(', ')||'&ensp;'}))}),{title:'Path vectors at power-on'})})},
 ch8_pvu:function(){var G=ch8_R.graph(ch8_P5),P=ch8_R.pvInit(G),a=ch8_R.pvReceive(G,P,'C','B'),b=ch8_R.pvReceive(G,a.P,'C','D'),M=[['B',a],['D',b]],W={loop:'C is on it: drop',empty:'nothing offered',keep:'not shorter: keep','new':'new',shorter:'shorter',policy:''};
   var B=ch8_R.board(ch8_el('pvu'),{G:ch8_P5,stack:true,max:620,state:{noCost:true,maxW:360},over:ch8_R.bar(['B’s vector arrives','D’s vector arrives'],0),title:'C and its neighbors'});
   function show(i){var m=M[i];B.paint({noCost:true,root:'C',now:m[0],alt:[[m[0],'C']]});B.R.innerHTML=ch8_tab(['To','Old C',m[0],'C + '+m[0],'New C',''],m[1].rows.map(function(q){return [q.y,q.old.join(', ')||'&ensp;',q.got.join(', ')||'&ensp;',{h:q.cand.join(', ')||'&ensp;',c:q.why==='loop'?'net-route-bad':''},{h:q.now.join(', ')||'&ensp;',c:q.now!==q.old?'net-route-ch':''},{h:q.y==='C'&&q.why==='loop'?W.loop:W[q.why],c:'net-route-wr'}]}))}
   ch8_R.wire(B.fig,show);show(0)},
 ch8_pol:function(){var G=ch8_R.graph(ch8_P5),V=[{},{E:['C']},{E:['B']}],B=ch8_R.board(ch8_el('pol'),{G:ch8_P5,gw:'50%',state:{noCost:true},over:'<div data-ln="pol">'+ch8_R.bar(['Fewest nodes','Never through C','Never through B'],1)+'</div>',title:'The paths E uses'});
   function show(i){var P=ch8_R.pvStable(G,V[i]).E,e={},L=[],inn=[];G.nodes.forEach(function(y){var p=P[y];if(p.length)inn.push(y);for(var k=1;k<p.length;k++){var q=p[k-1]+p[k];if(!e[q]){e[q]=1;L.push([p[k-1],p[k]])}}});
     B.paint({noCost:true,root:'E',tree:L,inn:inn,dim:true});B.R.innerHTML=ch8_tab(['To','Path from E'],G.nodes.map(function(y){return [y,P[y].length?P[y].join(', '):{h:'no acceptable path',c:'net-route-bad'}]}))}
   ch8_R.wire(B.fig,show);show(1)},

 /* 6 RIP and OSPF */
 ch8_as:function(){ch8_R.internet(ch8_el('as'),{})},
 ch8_rip:function(){var t=ch8_R.netTables(ch8_CH);ch8_R.chain(ch8_el('rip'),{max:640,spans:[{from:'R3',to:'N4',text:'1 hop: N4'},{from:'R2',to:'N4',text:'2 hops: N3, N4'},{from:'R1',to:'N4',text:'3 hops: N2, N3, N4'}],html:'<div style="margin-top:14px">'+ch8_tab(['Network','Next router','Cost in hops'],ch8_nets(t.R1),{title:'RIP table of R1'})+'</div>'})},
 ch8_ripu:function(){var I=ch8_R.INF,o1={N1:[1,''],N2:[1,''],N3:[1,'']},a=ch8_R.ripReceive(o1,'R2',{N3:[1,''],N4:[1,''],N5:[1,'']}),b=ch8_R.ripReceive(a.table,'R2',{N3:[1,''],N4:[I,''],N5:[1,'']}),M=[[o1,{N3:1,N4:1,N5:1},a],[a.table,{N3:1,N4:I,N5:1},b]],W={'new':'new: add',better:'lower: take',keep:'not lower: keep',absent:'not mentioned: keep','same-next':'same next router: accept'};
   function r16(v){return v===I?'16':String(v)}function rt(c,n){return r16(c)+(n?', by '+n:'')}
   ch8_fig('ripu',ch8_R.bar(['First message','N4 is lost'],0)+'<div class="ch8-v"></div>',680,function(f){function show(i){var m=M[i];f.querySelector('.ch8-v').innerHTML=ch8_tab(['Network','Old R1','R2 sends','Received (+1)','New R1','Why'],m[2].rows.map(function(q){var o=m[0][q.y],s=m[1][q.y],n=m[2].table[q.y];return [q.y,o?rt(o[0],o[1]):'&ensp;',s==null?'&ensp;':r16(s),s==null?'&ensp;':(s===I?'16':s+1)+', by R2',{h:rt(n[0],n[1]),c:q.why==='new'||q.why==='same-next'&&q.now!==q.old?'net-route-ch':''},{h:W[q.why==='same-next'&&q.now===q.old?'keep':q.why],c:'net-route-wr'}]}),{cls:'ch8-fold ch8-f5'})}ch8_R.wire(f,show);show(0)})},
 ch8_timers:function(){var X=function(t){return 24+t*1.35},b='',i,ar=function(x){return '<path d="M'+x+' 62v26m-4 -8l4 8l4 -8" fill="none" stroke="var(--fk-a)" stroke-width="2"/>'};
   if(window.innerWidth<=520){var Y=function(t){return 22+t*1.05},h='<line x1="92" y1="10" x2="92" y2="432" stroke="var(--fk-ink)" stroke-width="1.6"/>';
    h+='<g data-ln="t:periodic">'+[0,30,60].map(function(t){return '<path d="M138 '+Y(t)+'H97m8 -4l-8 4l8 4" fill="none" stroke="var(--fk-a)" stroke-width="2"/>'}).join('')+ch8_t(148,Y(0)+5,'R2’s tables,',{a:'start',c:'a',w:600,s:16})+ch8_t(148,Y(0)+26,'every 25 to 35 s',{a:'start',c:'a',w:600,s:16})+'</g>'+ch8_t(148,Y(60)+3,'“N4, cost 2, by R2”',{a:'start',w:700,s:16});
    h+='<g data-ln="t:expiration"><rect x="98" y="'+Y(60)+'" width="30" height="'+180*1.05+'" fill="var(--fk-a-fill)" stroke="var(--fk-a)"/>'+ch8_t(148,Y(135),'expiration timer: 180 s',{a:'start',w:600,s:16})+'</g>'+ch8_t(148,Y(135)+24,'R2 is silent',{a:'start',c:'hit',w:600,s:16})+ch8_t(148,Y(135)+48,'still used',{a:'start',c:'ink2',s:16});
    h+='<g data-ln="t:garbage"><rect x="98" y="'+Y(240)+'" width="30" height="'+120*1.05+'" fill="var(--fk-hit-fill)" stroke="var(--fk-hit)"/>'+ch8_t(148,Y(290),'garbage: 120 s',{a:'start',w:600,s:16})+'</g>'+ch8_t(148,Y(290)+24,'advertised as 16',{a:'start',c:'hit',w:700,s:16})+ch8_t(148,Y(360)+5,'line removed',{a:'start',w:700,s:16});
    [[0,'0'],[60,'60'],[240,'240'],[360,'360 s']].forEach(function(t){h+='<line x1="84" y1="'+Y(t[0])+'" x2="128" y2="'+Y(t[0])+'" stroke="var(--fk-ink2)" stroke-dasharray="2 3"/>'+ch8_t(78,Y(t[0])+5,t[1],{a:'end',s:16})});
    ch8_fig('timers',ch8_svg('0 4 354 432',400,h,'The life of one route, time running down: refreshed, then silent for 180 seconds, then advertised as 16 for 120 seconds, then removed'),400);return}
   b+='<line x1="16" y1="92" x2="566" y2="92" stroke="var(--fk-ink)" stroke-width="1.6"/>';
   b+='<g data-ln="t:periodic">'+[0,30,60].map(function(t){return ar(X(t))}).join('')+ch8_t(X(0)-8,50,'R2’s tables, every 25 to 35 s',{a:'start',c:'a',w:600})+'</g>';
   b+='<g data-ln="t:expiration"><rect x="'+X(60)+'" y="98" width="'+(180*1.35)+'" height="28" fill="var(--fk-a-fill)" stroke="var(--fk-a)"/>'+ch8_t(X(150),117,'expiration timer: 180 s',{w:600})+'</g>';
   b+='<g data-ln="t:garbage"><rect x="'+X(240)+'" y="98" width="'+(120*1.35)+'" height="28" fill="var(--fk-hit-fill)" stroke="var(--fk-hit)"/>'+ch8_t(X(300),117,'garbage: 120 s',{w:600})+'</g>';
   [[0,'0'],[60,'60'],[240,'240'],[360,'360 s']].forEach(function(t){b+='<line x1="'+X(t[0])+'" y1="88" x2="'+X(t[0])+'" y2="144" stroke="var(--fk-ink2)" stroke-dasharray="2 3"/>'+ch8_t(X(t[0]),160,t[1])});
   b+=ch8_t(X(150),78,'R2 is silent',{c:'hit',w:600});
   b+=ch8_t(X(60),186,'“N4, cost 2, by R2”',{w:700})+ch8_t(X(150),186,'still used',{c:'ink2'})+ch8_t(X(300),186,'advertised as 16',{w:700,c:'hit'})+ch8_t(X(360)+8,206,'line removed',{w:700,a:'end'});
   ch8_fig('timers','<div class="net-route-tw ch8-long">'+ch8_svg('0 30 580 184',720,b,'The life of one route: refreshed, then silent for 180 seconds, then advertised as 16 for 120 seconds, then removed')+'</div>',740)},
 ch8_ospf:function(){var t=ch8_R.netTables(ch8_CH,{N1:4,N2:5,N3:3,N4:4}),u=ch8_R.netTables(ch8_CH);ch8_R.chain(ch8_el('ospf'),{max:640,costs:[4,5,3,4],spans:[{from:'R3',to:'N4',text:'4'},{from:'R2',to:'N4',text:'3 + 4 = 7'},{from:'R1',to:'N4',text:'5 + 3 + 4 = 12'}],
   html:'<div style="margin-top:14px">'+ch8_tab(['Network','Next router','OSPF cost','RIP hops'],['N1','N2','N3','N4'].map(function(n){return [n,t.R1[n][1]||'direct',t.R1[n][0],u.R1[n][0]]}),{title:'Table of R1'})+'</div>'})},
 /* one drawing for wide and narrow screens: only the places differ. Each step adds who has heard, and the advertisement that told them. */
 ch8_areas:function(){var nar=window.innerWidth<=520,
   P=nar?{K:[44,98],L:[140,60],M:[140,122],P:[250,155],Q:[250,283],T:[120,350],U:[240,372],V:[172,220],W:[80,220]}:{K:[44,84],L:[118,60],M:[118,112],P:[200,149],Q:[330,149],T:[400,70],U:[482,100],V:[262,208],W:[440,208]},
   E=['KM1','LM1','LP1','MP1','PQ2','PV2','QV2','VW2','QT3','QU3','TU3'],IN={K:0,L:0,M:1,P:1,Q:2,V:2,W:2,T:3,U:3},C=['','a','b','b','ok'],
   AD=[['Router link','any router, here K and L','my links, and their costs',1],['Network link','one router of a LAN','the routers on this LAN',1],['Summary link to network','area border router','a network of another area, and its cost',2],['Summary link to AS','AS boundary router','the way to other ASs',4],['External link','AS boundary router','one network outside the AS',4]],
   SAY=['The link between K and L changes. So far only its two ends know.','K and L flood their router links. Every router of area 1 corrects its map, P too.','P tells the backbone one thing: this network is reached at this cost.','Q passes a summary on. T and U learn the cost, not the map of area 1.','W hears of networks outside the AS and announces them to the backbone.'];
   function draw(k){var s='',fz=nar?16:15,area=function(x,y,w,h,ln,st,c){return '<g data-ln="'+ln+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" style="fill:'+(k>=st?'var(--fk-'+c+'-fill)':'none')+';stroke:var(--fk-'+(k>=st?c:'ink2')+')"/></g>'},
      line=function(a,b,c,w,d){return '<line x1="'+P[a][0]+'" y1="'+P[a][1]+'" x2="'+P[b][0]+'" y2="'+P[b][1]+'" style="stroke:var(--fk-'+c+');stroke-width:'+w+(d?';stroke-dasharray:4 5':'')+'"/>'},O={a:'start',w:700,s:fz},N={s:nar?15:14,c:'ink2'},NS={a:'start',s:15,c:'ink2'},out='fill:none;stroke:var(--fk-'+(k===4?'ok':'ink')+');stroke-width:'+(k===4?3:1.6);
     s+=nar?area(4,28,346,118,'a1',1,'a')+area(4,164,346,110,'a0',2,'b')+area(4,292,346,108,'a2',3,'b')+ch8_t(10,20,'Area 1',O)+ch8_t(12,184,'Area 0, the backbone',O)+ch8_t(12,314,'Area 2',O):area(6,28,250,112,'a1',1,'a')+area(274,28,250,112,'a2',3,'b')+area(6,158,518,84,'a0',2,'b')+ch8_t(16,22,'Area 1',O)+ch8_t(284,22,'Area 2',O)+ch8_t(16,260,'Area 0, the backbone',O);
     s+=line('K','L','hit',3,true)+E.map(function(e){var st=+e[2],hot=st===k||(k===4&&st===2);return line(e[0],e[1],hot?C[k]:'ink',hot?3.6:1.5)}).join('')+'<path d="'+(nar?'M64 220H2m9 -5l-9 5l9 5':'M456 208h78m-9 -5l9 5l-9 5')+'" style="'+out+'"/>';
     Object.keys(P).forEach(function(n){var on=IN[n]<=k,c=k===4&&n==='W'?'ok':IN[n]<2?'a':'b',ln=n==='P'||n==='Q'?' data-ln="abr"':n==='W'?' data-ln="asbr"':'',ci='<circle cx="'+P[n][0]+'" cy="'+P[n][1]+'" r="15" style="';s+='<g'+ln+'>'+ci+'fill:var(--fk-paper,#fff)"/>'+ci+'fill:'+(on?'var(--fk-'+c+'-fill)':'none')+';stroke:var(--fk-'+(on?c:'ink2')+');stroke-width:'+(on?2.4:1.6)+'"/>'+ch8_t(P[n][0],P[n][1]+5,n,{w:700,s:fz})+'</g>'});
     s+=nar?ch8_t(74,66,'changed',{c:'hit',w:600})+ch8_t(272,182,'area border',NS)+ch8_t(272,266,'area border',NS)+ch8_t(10,208,'other',NS)+ch8_t(10,240,'ASs',NS)+ch8_t(50,260,'AS boundary router',NS):ch8_t(71,58,'changed',{c:'hit',w:600,s:14})+ch8_t(528,194,'other ASs',{a:'end',s:14})+ch8_t(176,182,'area border',N)+ch8_t(372,182,'area border',N)+ch8_t(440,238,'AS boundary router',N);
     return (nar?ch8_svg('0 4 354 400',400,s,'An autonomous system with area 1 above, the backbone in the middle, and area 2 below'):'<div class="net-route-tw ch8-long">'+ch8_svg('0 4 534 262',540,s,'An autonomous system with area 1, area 2 and the backbone, area 0')+'</div>')+'<p class="net-route-say" aria-live="polite" style="margin-bottom:6px">'+SAY[k]+'</p>'+
      ch8_tab(['Advertisement','Written by','Says'],AD.map(function(r){return {attr:(k>=r[3]?'':'class="ch8-nv"'),cells:r.slice(0,3).map(function(x){return {h:x,c:r[3]===k?'net-route-ch':''}})}}),{cls:'ch8-wide'})}
   ch8_fig('areas',ch8_R.bar(['The change','Area 1','Backbone','Area 2','Other ASs'],4)+'<div class="ch8-v"></div>',640,function(f){function show(k){f.querySelector('.ch8-v').innerHTML=draw(k)}ch8_R.wire(f,show);show(4)})},
 ch8_join:function(){var G=ch8_R.graph(ch8_R.G7),M=[['Hello','r'],['Database description','l'],['Link-state request','r'],['Link-state update','l'],['Link-state acknowledgment','r']],DB=['','listed','asked for',null,null],st=window.innerWidth<=520?35:46,H=46+st*5;
   function draw(k){var b='<line x1="70" y1="46" x2="70" y2="'+H+'" stroke="var(--fk-ink2)" stroke-width="1.5"/><line x1="390" y1="46" x2="390" y2="'+H+'" stroke="var(--fk-ink2)" stroke-width="1.5"/>'+ch8_t(70,34,'New router',{w:700,s:16})+ch8_t(390,34,'Its neighbor',{w:700,s:16});
     M.forEach(function(m,i){if(i>k)return;var y=(st>40?72:66)+i*st,r=m[1]==='r',c=i<k?'ink2':r?'a':'b',x1=r?74:386,x2=r?386:74,d=r?-1:1;b+='<g data-ln="m:'+(i+1)+'"><path d="M'+x1+' '+y+'L'+x2+' '+(y+12)+'m'+(d*9)+' -5L'+x2+' '+(y+12)+'l'+(d*9)+' 5" fill="none" stroke="var(--fk-'+c+')" stroke-width="'+(i<k?1.6:3)+'"/>'+ch8_t(230,y-4,(i+1)+'. '+m[0],{w:i<k?500:700})+'</g>'});
     return '<div class="ch8-join">'+ch8_svg('0 14 460 '+(H-10),500,b,'Messages between a new router and its neighbor')+'</div><div data-ln="db">'+ch8_tab(G.nodes.map(function(n){return 'From '+n}),[G.nodes.map(function(n){return {h:k===0?'&ensp;':DB[k]!=null?DB[k]:ch8_R.lsp(G,n).map(function(p){return p[0]+'&nbsp;'+p[1]}).join('<br>'),c:k===3?'net-route-ch':''}})],{title:'The new router’s database: '+['empty','an outline, no contents','still no contents','complete','complete, and confirmed'][k],cls:'ch8-db'})+'</div>'}
   ch8_fig('join',ch8_R.bar(['Hello','Description','Request','Update','Acknowledgment'],4)+'<div class="ch8-v"></div>',600,function(f){function show(k){f.querySelector('.ch8-v').innerHTML=draw(k)}ch8_R.wire(f,show);show(4)})},

 /* 7 BGP */
 ch8_ebgp:function(){ch8_R.internet(ch8_el('ebgp'),{sessions:'ebgp',maxW:470,now:['R1','R5','R2','R6','R4','R9'],html:ch8_tab(['','From, to','Networks','Next','AS path'],[['1','R1 to R5','N1 to N4','R1','AS1'],['2','R5 to R1','N8, N9','R5','AS2'],['3','R2 to R6','N1 to N4','R2','AS1'],['4','R6 to R2','N10 to N12','R6','AS3'],['5','R4 to R9','N1 to N4','R4','AS1'],['6','R9 to R4','N13 to N15','R9','AS4']])})},
 ch8_ibgp:function(){var T=[['R2','R6','AS1, AS3',0],['R1','R2','AS1, AS3',1],['R3','R2','AS1, AS3',1],['R4','R1','AS1, AS3',1],['R5','R1','AS2, AS1, AS3',2],['R9','R4','AS4, AS1, AS3',2]],AR=[[['R6','R2']],[['R2','R1'],['R2','R3'],['R2','R4']],[['R1','R5'],['R4','R9']]],
    SAY=['eBGP, over the border: “N10 to N12, path AS3.” R2 puts its own AS in front.','iBGP, inside AS1: the news has not left the AS, so the path stays the same.','eBGP again: each new AS puts its own name in front.'];
   var f=ch8_R.internet(ch8_el('ibgp'),{sessions:'ibgp',maxW:470,over:ch8_R.bar(['R6 tells R2','R2 tells its AS','R1 and R4 tell their neighbors'],2),html:'<p class="net-route-say" aria-live="polite" style="min-height:1.6em;margin:4px auto 8px"></p><div class="ch8-v"></div>'});
   function show(k){f.paint({arrows:AR[k],now:['R6'].concat(T.filter(function(r){return r[3]<=k}).map(function(r){return r[0]}))});f.R.querySelector('.net-route-say').textContent=SAY[k];
     f.R.querySelector('.ch8-v').innerHTML=ch8_tab(['Router','Path to N10 to N12','Next router'],T.map(function(r){return {attr:r[3]<=k?'':'class="ch8-nv"',cells:[r[0],{h:r[2],c:r[3]===k?'net-route-ch':''},r[1]]}}))}
   ch8_R.wire(f.fig,show);show(2)},
 ch8_paths:function(){var A='N1,N2,N3,N4',B='N8,N9',C='N10,N11,N12',D='N13,N14,N15',T={R1:[[B,'R5','AS1, AS2'],[C,'R2','AS1, AS3'],[D,'R4','AS1, AS4']],R2:[[B,'R1','AS1, AS2'],[C,'R6','AS1, AS3'],[D,'R1','AS1, AS4']],R3:[[B,'R2','AS1, AS2'],[C,'R2','AS1, AS3'],[D,'R4','AS1, AS4']],R4:[[B,'R1','AS1, AS2'],[C,'R1','AS1, AS3'],[D,'R9','AS1, AS4']],R5:[[A,'R1','AS2, AS1'],[C,'R1','AS2, AS1, AS3'],[D,'R1','AS2, AS1, AS4']],R6:[[A,'R2','AS3, AS1'],[B,'R2','AS3, AS1, AS2'],[D,'R2','AS3, AS1, AS4']],R7:0,R8:0,R9:[[A,'R4','AS4, AS1'],[B,'R4','AS4, AS1, AS2'],[C,'R4','AS4, AS1, AS3']]},ks=Object.keys(T);
   T.R7=T.R8=T.R6.map(function(r){return [r[0],'R6',r[2]]});
   var f=ch8_R.internet(ch8_el('paths'),{maxW:470,over:ch8_R.bar(ks,4,'Path table of'),html:'<div class="ch8-v" style="margin-top:8px"></div>'});
   function show(i){f.paint({now:[ks[i]]});f.R.querySelector('.ch8-v').innerHTML=ch8_tab(['Networks','Next router','AS path'],T[ks[i]].map(function(r){return [r[0].replace(/,/g,', '),r[1],r[2]]}),{title:'Path table of '+ks[i]})}ch8_R.wire(f.fig,show);show(4)},
 /* a packet from R7 to N14, with the whole forwarding table of the router it is at (the slides' tables); a 1 at the end = copied in from BGP */
 ch8_inj:function(){var dr='direct',X={R7:[['N10, N12',dr,1],['N11','R6',2],['0','R6',2,1]],R6:[['N10, N11',dr,1],['N12','R7',2],['0','R2',1,1]],R2:[['N1',dr,1],['N4','R3',2],['N8, N9','R1',2,1],['N10, N11, N12','R6',1,1],['N13, N14, N15','R3',3,1]],R3:[['N1','R2',2],['N4',dr,1],['N8, N9','R2',3,1],['N10, N11, N12','R2',2,1],['N13, N14, N15','R4',2,1]],R4:[['N1','R1',2],['N4',dr,1],['N8, N9','R1',2,1],['N10, N11, N12','R3',3,1],['N13, N14, N15','R9',1,1]],R9:[['N13, N14, N15',dr,1],['0','R4',1,1]]},
    ks=Object.keys(X),use=[2,2,4,4,4,0],SAY=['N14 has no line of its own, so the default line is used: to R6.','Again the default line: to R2, out of AS3.','R2 has a line for N14: to R3.','R3 has a line for N14: to R4.','To R9, over the border into AS4.','N14 is attached to R9. The packet has arrived.'];
   var f=ch8_R.internet(ch8_el('inj'),{maxW:450,over:ch8_R.bar(ks,2,'The packet for N14 is at'),html:'<p class="net-route-say" aria-live="polite" style="min-height:1.6em;margin:2px auto 8px"></p><div class="ch8-v" style="min-height:196px"></div>'});
   function show(i){f.paint({hot:ks.slice(0,i+2),now:[ks[i]]});f.R.querySelector('.net-route-say').textContent=SAY[i];f.R.querySelector('.ch8-v').innerHTML=ch8_tab(['To','Next router','Cost','Comes from'],X[ks[i]].map(function(r,j){return {cells:[{h:j===use[i]?'<span class="net-route-min">'+r[0]+'</span>':r[0]},r[1],String(r[2]),{h:r[3]?'BGP':'RIP',c:r[3]?'net-route-ch':''}]}}),{title:'Forwarding table of '+ks[i]+', in a '+(i<2||i===5?'stub':'transient')+' AS'})}
   ch8_R.wire(f.fig,show);show(2)},
 ch8_choice:function(){var r=[{path:['AS2','AS6','AS5'],pref:400},{path:['AS3','AS5'],pref:300},{path:['AS4','AS5'],pref:50}],b=ch8_R.bgpBest('AS1',r).best;
   ch8_fig('choice',ch8_tab(['AS path','LOCAL-PREF','Path length',''],r.map(function(q,i){return {cells:[q.path.join(', '),{h:String(q.pref),c:i===b?'net-route-ch':''},q.path.length+' ASs',{h:i===b?'chosen':'in reserve',c:i===b?'net-route-ch':'net-route-inf'}]}}),{title:'AS1’s routes to a network in AS5'})+
    '<div style="height:18px"></div>'+ch8_tab(['Test, in this order','Keep'],[['1. Loop','only paths without AS1'],['2. LOCAL-PREF','the highest'],['3. AS path','the shortest'],['4. MULT-EXIT-DISC','the lowest']],{title:'How BGP decides'}),600)},
 ch8_three:function(){ch8_fig('three',ch8_tab(['','RIP','OSPF','BGP'],[
    ['Works','inside an AS','inside an AS','between ASs'],['Algorithm','distance vector','link state','path vector'],['Sends','its table of costs','its own links','networks with their AS paths'],['To','neighbors','its whole area','its session partners'],['Best is','fewest hops, at most 15','lowest sum of costs','policy first, then shortest AS path'],['Loops','possible','no lasting ones: one shared map','no: own AS on the path, drop it'],['Carried in','UDP, port 520','IP, protocol 89','TCP, port 179']],{cls:'ch8-wide'}),760)},
});
var ch8_P5={edges:'A-B 1, B-C 1, B-D 1, C-D 1, C-E 1, D-E 1',pos:{A:[0,52],B:[78,52],C:[160,0],D:[160,104],E:[238,52]}},ch8_CH={N1:['R1'],N2:['R1','R2'],N3:['R2','R3'],N4:['R3']};
function ch8_nets(t){return Object.keys(t).map(function(n){return [n,t[n][1]||'direct',t[n][0]]})}
/* a story told by messages: one row per step, the graph shows the routers at that step. Opens with every row in view. */
function ch8_script(id,o){var L=o.steps.length-1,B=ch8_R.board(ch8_el(id),{G:o.G,gw:o.gw,stack:o.stack,max:o.max,state:{pad:true},title:o.title,
   html:ch8_tab(o.head,o.steps.map(function(s,i){return {attr:'data-k="'+i+'"',cells:[{h:ch8_R.cellBtn(i,i===L)}].concat(s.row)}}).concat(o.more.map(function(r){return {attr:'data-k="99"',cells:r}})),{title:o.cap}),below:'<p class="net-route-say" aria-live="polite" style="min-height:3.2em"></p>'}),say=B.fig.querySelector('.net-route-say');
  function show(k){B.paint(o.steps[k].st);say.textContent=o.steps[k].say}
  ch8_R.wire(B.R,function(k){show(k);ch8_R.rowsTo(B.R,k===L?99:k)});show(L);return B}
/* a figure made of HTML only, on the figure kit */
function ch8_fig(id,html,max,fn){ch8_R.css();var F=window.FIGK.figure(ch8_el(id),{html:html,max:max||640});if(fn)fn(F.fig);return F}

/* calculator ops for the tutor */
function ch8_g(a){if(!a||!a.graph)throw Error('Give graph, for example "A-B 2, B-C 5, A-D 3".');return ch8_R.graph(a.graph)}
function ch8_out(d){var o={};Object.keys(d).forEach(function(k){o[k]=d[k]&&typeof d[k]==='object'?ch8_out(d[k]):d[k]===ch8_R.INF?'∞':d[k]});return o}
var OPS={};
OPS.dijkstra=function(a){var r=ch8_R.dijkstra(ch8_g(a),String(a.from||'A'));return {order:r.order,steps:r.rows.map(function(w){return {added:w.added,costs:ch8_out(w.D),from:ch8_out(w.P)}}),table:ch8_R.table(ch8_g(a),r.from).map(function(t){return {to:t.dest,cost:ch8_F(t.cost),next:t.next||'-',path:t.path.join('-')}})}};
OPS.dijkstra.doc='{graph:"A-B 2, B-C 5", from:"A"} -> order, the table at each step (costs and predecessors), the forwarding table. Ties: alphabetical.';
OPS.dijkstra.examples=[{args:{graph:'S-A 3, S-R 4, R-A 2, R-B 3, A-B 5, A-C 2, B-C 4',from:'S'},out:{order:['S','A','R','C','B']}}];
OPS.rounds=function(a){var g=ch8_g(a),o=a.to?{dests:[String(a.to)]}:{};if(a.mode)o.mode=a.mode;var r=a.fail?ch8_R.failure(g,a.fail,o):ch8_R.dvRounds(g,o);return {rounds:r.rounds.slice(0,12).map(function(w){return {round:w.k,cost:ch8_out(a.to?g.nodes.reduce(function(q,n){q[n]=w.D[n][a.to];return q},{}):w.D),changed:w.changed.map(function(c){return c.x+' to '+c.y+': '+ch8_F(c.old)+' -> '+ch8_F(c.now)+(c.next?' via '+c.next:'')})}}),stableAfter:r.stable}};
OPS.rounds.doc='{graph, to?:"C", fail?:"A-C", mode?:"plain"|"split"|"poison"} -> distance vector in synchronous rounds (each round uses only the vectors of the round before). With fail, it starts from the stable network and that link breaks.';
OPS.rounds.examples=[{args:{graph:'S-A 3, S-R 4, R-A 2, R-B 3, A-B 5, A-C 2, B-C 4',to:'C',fail:'A-C'},out:{stableAfter:4}}];
