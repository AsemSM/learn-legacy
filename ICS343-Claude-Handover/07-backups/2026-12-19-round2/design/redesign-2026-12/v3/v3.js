/* v3 mockups: ?look=paper|glass&theme=light|dark sets the theme engine classes; the shell (top bar, rail, bottom bar) is drawn from data attributes. */
(function(){
  var q=new URLSearchParams(location.search),root=document.documentElement;
  var look=q.get('look')||'paper',theme=q.get('theme')||'light';if(look==='liquid'||look==='work')theme='dark';
  if(look!=='paper')root.classList.add('look-'+look);
  root.setAttribute('data-theme',theme);
  var I={
    side:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="3.5" width="15" height="13" rx="2.5"/><path d="M7.5 3.5v13"/></svg>',
    menu:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 6h14M3 10h14M3 14h14"/></svg>',
    aa:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 15.5 6.5 5l4 10.5M4 12h5"/><path d="M15.5 15.5v-4.2a2.3 2.3 0 0 0-4.4-.9M15.5 13.4c-.6-.5-1.4-.7-2.2-.6-1.2.1-1.9.8-1.9 1.6 0 .9.8 1.4 1.8 1.3 1.2-.1 2.3-.9 2.3-2.3"/></svg>',
    chat:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 4.5h13v9h-7l-4 3v-3h-2z"/></svg>',
    search:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="m13 13 4 4"/></svg>'
  };
  var RAIL={
    rev:{h:'Revision: from test design to data flow',sub:'Chapter 1, 46 of 60 seen',secs:[['Why we test','4/4',1],['Faults and RIPR','4/4',1],['Test cases and MDTD','4/4',1],['Criteria and subsumption','4/4',1],['Testability','3/3',1],['Input space partitioning','9/9',1],['Graphs and paths','4/4',1],['Structural coverage','4/4',1],['Prime paths and touring','7/7',1],['Data flow','1/7',0,['Definitions, uses and du-pairs','Def-clear paths and du-paths','du(10, iSub): one def, eight du-paths','All-defs, all-uses, all-du-paths','Where data flow fits in subsumption'],0],['Graphs for source code','0/9',0]]},
    ch11:{h:'Logic coverage: when does each clause decide the predicate',sub:'Chapter 11, 35 of 39 seen',secs:[['Predicates and clauses','4/4',1],['Predicate and clause coverage','6/6',1],['Active clauses','6/6',1],['GACC, CACC and RACC','7/7',1],['Infeasibility and subsumption','4/4',1],['Determination by XOR','6/6',1],['Row pairs','1/5',0,['The tabular shortcut','The whole written procedure, done once','Check: the CACC pairs for b'],0]]},
    prac1:{h:'Practice',sub:'Chapter 1, 12 of 45 done',secs:[['Practice home','',0],['Revision: from test design to data flow','12/45',0,['Why we test','Faults and RIPR','Test cases and MDTD','Criteria and subsumption','Testability','Input space partitioning','Graphs and paths'],-1],['Logic coverage','3/17',0],['Problem sets','2/16',0]]},
    practice:{h:'Practice',sub:'62 questions, 16 problem sets',secs:[['Practice home','',0],['Revision','12/45',0],['Logic coverage','3/17',0],['Problem sets','2/16',0,['Exercise 8.1, question 1','Exercise 8.1, question 2','Exercise 8.1, question 3','Exercise 8.1, question 4 (i)','Exercise 8.1, question 4 (ii)'],3]]}
  };
  function rail(id){var r=RAIL[id];if(!r)return '';var h='<aside class="rail"><h2>'+r.h+'</h2><p class="sub">'+r.sub+'</p><div class="search">'+I.search+'Search the course</div><ul class="toc">';
    r.secs.forEach(function(s){h+='<li class="'+(s[2]?'done':'')+(s[3]?' open':'')+'"><span class="t">'+s[0]+'</span><span class="c">'+s[1]+'</span></li>';
      if(s[3]){h+='<ol>';s[3].forEach(function(t,i){h+='<li'+(i===s[4]?' aria-current="page"':'')+'>'+t+'</li>'});h+='</ol>'}});
    return h+'</ul></aside>'}
  document.addEventListener('DOMContentLoaded',function(){
    var app=document.querySelector('.app');if(!app)return;var d=app.dataset,main=app.querySelector('.main');
    var top='<header class="top"><span class="gl"><button class="icon" aria-label="Contents">'+(innerWidth<760?I.menu:I.side)+'</button></span><div class="crumb">'+d.crumb+'</div><div class="spacer"></div>'+
      (d.prog?'<div class="prog"><div class="bar"><i style="width:'+d.progw+'"></i></div><span>'+d.prog+'</span></div>':'')+
      '<nav class="modes gl"><a href="#"'+(d.mode==='learn'?' aria-current="page"':'')+'>Learn</a><a href="#"'+(d.mode==='practice'?' aria-current="page"':'')+'>Practice</a><a href="#">Notebook</a></nav>'+
      '<span class="gl"><button class="icon" aria-label="Look and text">'+I.aa+'</button><button class="icon" aria-label="Tutor">'+I.chat+'</button></span></header>';
    main.insertAdjacentHTML('beforebegin',top+rail(d.rail));
    if(d.next)app.insertAdjacentHTML('beforeend','<footer class="bottom"><div class="cap"><button class="btn wide">Back</button><span class="next-t">Next: <b>'+d.next+'</b></span><button class="btn primary wide">Next</button></div></footer>');
    if(!d.rail){app.style.gridTemplateColumns='1fr';main.style.gridColumn='1/-1'}
  });
})();
