/* test-graph engine checks against the book (Ammann and Offutt 2nd ed.), deck 4 to 7 and the authors' student solutions.
   run: node systems/test-graph/_verify/engine.test.js     (prints PASS/FAIL per check, exits 1 on any failure) */
var fs=require('fs'),path=require('path');
var T=new Function(fs.readFileSync(path.join(__dirname,'..','engine.js'),'utf8')+'\nreturn TGE;')();
var pass=0,failN=0;
function S(x){return JSON.stringify(x)}
function setOf(list){return list.map(function(p){return Array.isArray(p)?S(p.map(String)):String(p)}).sort()}
function eq(name,got,want){var ok=S(got)===S(want);if(ok)pass++;else failN++;console.log((ok?'PASS ':'FAIL ')+name+(ok?'':'\n   got  '+S(got)+'\n   want '+S(want)))}
function same(name,got,want){eq(name,setOf(got),setOf(want))}
function P(s){return T.parsePaths(s)}

/* ---------- deck 4 s24/s25: the professor's prime path example ---------- */
var D4=T.graph({nodes:[0,1,2,3,4,5,6],edges:[[0,1],[0,2],[1,2],[2,3],[2,4],[3,6],[4,6],[4,5],[5,4]],init:[0],final:[6]});
var st=T.primeSteps(D4);
eq('D04 s23: 38 simple paths',st.count,38);
eq('D04 s25: 9 prime paths',st.primes.length,9);
same('D04 s25: the prime paths',st.primes,P('[0,1,2,3,6] [0,1,2,4,5] [0,1,2,4,6] [0,2,3,6] [0,2,4,5] [0,2,4,6] [5,4,6] [4,5,4] [5,4,5]'));
function table(st){return st.levels.map(function(l){return l.rows.map(function(r){return T.fmt(r.path)+(r.mark?' '+r.mark:'')})})}
eq('D04 s24: the table with ! and * exactly as the slide',table(st),[
 ['[0]','[1]','[2]','[3]','[4]','[5]','[6] !'],
 ['[0, 1]','[0, 2]','[1, 2]','[2, 3]','[2, 4]','[3, 6] !','[4, 6] !','[4, 5]','[5, 4]'],
 ['[0, 1, 2]','[0, 2, 3]','[0, 2, 4]','[1, 2, 3]','[1, 2, 4]','[2, 3, 6] !','[2, 4, 6] !','[2, 4, 5] !','[4, 5, 4] *','[5, 4, 6] !','[5, 4, 5] *'],
 ['[0, 1, 2, 3]','[0, 1, 2, 4]','[0, 2, 3, 6] !','[0, 2, 4, 6] !','[0, 2, 4, 5] !','[1, 2, 3, 6] !','[1, 2, 4, 6] !','[1, 2, 4, 5] !'],
 ['[0, 1, 2, 3, 6] !','[0, 1, 2, 4, 6] !','[0, 1, 2, 4, 5] !']]);
/* the slide prints len 3 rows [1,2,4,5] before [1,2,4,6]; the table order follows edge order (4,6) before (4,5) as in its len 1 and 2 columns */
eq('D04 s18: NC TR',T.tr(D4,'NC').map(function(t){return t.label}),['0','1','2','3','4','5','6']);
same('D04 s18: EC TR',T.tr(D4,'EC').map(function(t){return t.path}),P('(0,1) (0,2) (1,2) (2,3) (2,4) (3,6) (4,5) (4,6) (5,4)'));
same('D04 s18: EPC TR',T.tr(D4,'EPC').map(function(t){return t.path}),P('[0,1,2], [0,2,3], [0,2,4], [1,2,3], [1,2,4], [2,3,6],[2,4,5], [2,4,6], [4,5,4], [5,4,5], [5,4,6]'));
eq('D04 s18: NC tests',T.satisfies(D4,'[0,1,2,3,6] [0,1,2,4,5,4,6]','NC').ok,true);
eq('D04 s18: EC tests',T.satisfies(D4,'[0,1,2,3,6] [0,2,4,5,4,6]','EC').ok,true);
eq('D04 s18: EPC tests',T.satisfies(D4,'[0,1,2,3,6] [0,1,2,4,6] [0,2,3,6] [0,2,4,5,4,5,4,6]','EPC').ok,true);
eq('D04 s18: EC tests miss EPC',T.satisfies(D4,'[0,1,2,3,6] [0,2,4,5,4,6]','EPC').missing,['[0, 2, 3]','[1, 2, 4]','[2, 4, 6]','[5, 4, 5]']);
/* D04 s20: the four-node loop graph */
var D4b=T.graph({nodes:[0,1,2,3],edges:[[0,1],[0,2],[1,3],[2,3],[3,0]],init:[0],final:[3]});
eq('D04 s20: 23 simple paths',T.simplePaths(D4b).length,23);
same('D04 s20: 8 prime paths',T.primePaths(D4b),P('[0,1,3,0] [0,2,3,0] [1,3,0,1] [2,3,0,2] [3,0,1,3] [3,0,2,3] [1,3,0,2] [2,3,0,1]'));
/* D04 s22: self-loop, PPC does not subsume EPC */
var D4c=T.graph({nodes:[0,1,2],edges:[[0,1],[1,1],[1,2]],init:[0],final:[2]});
same('D04 s22: self-loop primes',T.primePaths(D4c),P('[0,1,2] [1,1]'));
eq('D04 s22: PPC tests can miss EPC [1,1,1]',T.satisfies(D4c,'[0,1,2] [0,1,1,2]','EPC').missing,['[1, 1, 1]']);
eq('D04 s22: ... while meeting PPC',T.satisfies(D4c,'[0,1,2] [0,1,1,2]','PPC').ok,true);

/* ---------- book Figure 7.10 (section 7.2.1 text) ---------- */
var F710=T.graph({nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,5],[2,3],[2,6],[3,4],[4,2],[5,5],[5,7],[6,7]],init:[1],final:[7]});
var s7=T.primeSteps(F710);
eq('Fig 7.10: 32 simple paths',s7.count,32);
eq('Fig 7.10: len 1 rows and marks',table(s7)[1],['[1, 2]','[1, 5]','[2, 3]','[2, 6]','[3, 4]','[4, 2]','[5, 5] *','[5, 7] !','[6, 7] !']);
eq('Fig 7.10: len 2 rows and marks',table(s7)[2],['[1, 2, 3]','[1, 2, 6]','[1, 5, 7] !','[2, 3, 4]','[2, 6, 7] !','[3, 4, 2]','[4, 2, 3]','[4, 2, 6]']);
eq('Fig 7.10: len 3 rows and marks',table(s7)[3],['[1, 2, 3, 4] !','[1, 2, 6, 7] !','[2, 3, 4, 2] *','[3, 4, 2, 3] *','[3, 4, 2, 6]','[4, 2, 3, 4] *','[4, 2, 6, 7] !']);
eq('Fig 7.10: len 4 (book prints no !; the rule and deck 4 give !)',table(s7)[4],['[3, 4, 2, 6, 7] !']);
eq('Fig 7.10: the eight prime paths in table order',s7.primes.map(T.fmt),['[5, 5]','[1, 5, 7]','[1, 2, 3, 4]','[1, 2, 6, 7]','[2, 3, 4, 2]','[3, 4, 2, 3]','[4, 2, 3, 4]','[3, 4, 2, 6, 7]']);
var tp710='[1,2,6,7] [1,2,3,4,2,3,4,2,6,7] [1,5,7] [1,5,5,7]';
eq('Fig 7.10: the four test paths meet PPC',T.satisfies(F710,tp710,'PPC').ok,true);
eq('Fig 7.10: the five test paths are not minimal (1 can go)',T.minimal(F710,'[1,2,3,4,2,6,7] '+tp710.replace('[1,2,6,7]','[1,2,6,7]'),'PPC').removable,[0]);
eq('Fig 7.10: the four are minimal',T.minimal(F710,tp710,'PPC').minimal,true);
eq('Fig 7.10: touring the loop once omits [3,4,2,3] and [4,2,3,4]',T.satisfies(F710,'[1,2,3,4,2,6,7] [1,2,6,7] [1,5,7] [1,5,5,7]','PPC').missing,['[3, 4, 2, 3]','[4, 2, 3, 4]']);
eq('Fig 7.10: minimum PPC size is 4',T.minimumSize(F710,'PPC').size,4);

/* ---------- 7.1 Q1 to Q3 and 7.2.2 Q6 (Figure 7.2) ---------- */
var F72=T.graph({nodes:[1,2,3,4,5,6,7,8,9,10],edges:[[1,4],[1,5],[2,5],[3,6],[3,7],[4,8],[5,8],[5,9],[6,2],[6,10],[7,10],[9,6]],init:[1,2,3],final:[8,9,10]});
eq('7.1 Q1: |E| = 12',F72.edges.length,12);
eq('Fig 7.2 path examples are paths',['1,4,8','2,5,9,6,2','3,7,10'].map(function(s){return T.isPath(F72,s.split(',').map(Number))}),[true,true,true]);
eq('Fig 7.2 invalid path examples',['1,8','4,5','3,7,9'].map(function(s){return T.whyNotPath(F72,s.split(',').map(Number))}),['There is no edge from 1 to 8.','There is no edge from 4 to 5.','There is no edge from 7 to 9.']);
eq('7.1 Q2: [2,5,9,5] is not a test path (it is not even a path)',T.whyNotTestPath(F72,[2,5,9,5]),'There is no edge from 9 to 5.');
eq('7.1 Q2 sol: [5,9,5,10] is not a path at all (errata)',T.isPath(F72,[5,9,5,10]),false);
eq('7.1 Q3: the listed test paths are test paths',P('[1,4,8] [1,5,8] [1,5,9] [1,5,9,6,2,5,9] [1,5,9,6,10] [2,5,9] [2,5,9,6,2,5,9] [2,5,9,6,10] [3,6,10] [3,6,2,5,9] [3,6,2,5,9,6,2,5,9] [3,7,10]').every(function(p){return T.isTestPath(F72,p)}),true);
same('7.2.2 Q6a: TR PPC (14 prime paths)',T.primePaths(F72),P('[1, 4, 8], [1, 5, 8], [1, 5, 9, 6, 2], [1, 5, 9, 6, 10], [2, 5, 9, 6, 2], [2, 5, 9, 6, 10],[3, 6, 2, 5, 8], [3, 6, 2, 5, 9], [3, 6, 10], [3, 7, 10], [5, 9, 6, 2, 5], [6, 2, 5, 9, 6], [9, 6, 2, 5, 8], [9, 6, 2, 5, 9]'));
same('7.2.2 Q6a: TR EC',T.tr(F72,'EC').map(function(t){return t.path}),P('(1, 4), (1, 5), (2, 5), (3, 6), (3, 7), (4, 8), (5, 8), (5, 9), (6, 2), (6, 10), (7, 10),(9, 6)'));
eq('7.2.2 Q6a: TR NC',T.tr(F72,'NC').length,10);

/* ---------- 7.2.2 Q4, Q5, Q7 ---------- */
var Q4=T.graph({nodes:[1,2,3,4],edges:[[1,2],[2,3],[3,2],[2,4]],init:[1],final:[4]});
eq('7.2.2 Q4c: [1,2,3,2,4] meets EC',T.satisfies(Q4,'[1,2,3,2,4]','EC').ok,true);
eq('7.2.2 Q4c: ... but not EPC: [3,2,3] missing (the solution names only it; [1,2,4] is missing too)',T.satisfies(Q4,'[1,2,3,2,4]','EPC').missing,['[1, 2, 4]','[3, 2, 3]']);
eq('7.2.2 Q4d: EPC test paths',T.satisfies(Q4,'[1,2,4] [1,2,3,2,3,2,4]','EPC').ok,true);
var Q5=T.graph({nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,7],[2,3],[2,4],[3,2],[4,5],[4,6],[5,6],[6,1]],init:[1],final:[7]});
eq('7.2.2 Q5b: 12 edge pairs (hint)',T.tr(Q5,'EPC').filter(function(t){return t.path.length===3}).length,12);
eq('7.2.2 Q5d: [3,2,4,5,6] toured with a sidetrip',T.tours([1,2,3,2,4,6,1,2,4,5,6,1,7],[3,2,4,5,6]),'sidetrip');
var Q7=T.graph({nodes:[1,2,3],edges:[[1,2],[1,3],[2,1],[2,3],[3,1]],init:[1],final:[3]});
eq('7.2.2 Q7a: test paths',['1,2,3,1','1,3,1,2,3','1,2,3,1,2,1,3','2,3,1,3','1,2,3,2,3'].map(function(s){return T.isTestPath(Q7,s.split(',').map(Number))}),[false,true,true,false,false]);
eq('7.2.2 Q7a: why p1, p4, p5 fail',[[1,2,3,1],[2,3,1,3],[1,2,3,2,3]].map(function(p){return T.whyNotTestPath(Q7,p)}),['A test path ends at a final node; 1 is not final.','A test path starts at an initial node; 2 is not initial.','There is no edge from 3 to 2.']);
same('7.2.2 Q7b: the eight edge pairs',T.tr(Q7,'EPC').map(function(t){return t.path}),P('[1, 2, 1], [1, 2, 3], [1, 3, 1], [2, 1, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 1, 3]'));
eq('7.2.2 Q7c: p2, p3 miss [2,1,2] and [3,1,3]',T.satisfies(Q7,'[1,3,1,2,3] [1,2,3,1,2,1,3]','EPC').missing,['[2, 1, 2]','[3, 1, 3]']);
eq('7.2.2 Q7d: p3 tours [3,1,3] with a sidetrip, not directly',T.tours([1,2,3,1,2,1,3],[3,1,3]),'sidetrip');

/* ---------- 7.2.3 Q1 Graph I and Graph III (data flow) ---------- */
var GI=T.graph({nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[2,3],[2,8],[3,4],[3,5],[4,3],[5,6],[5,7],[6,7],[7,2]],init:[1],final:[8],defs:{1:['x'],4:['x']},uses:{6:['x'],8:['x']}});
var duI=T.duPaths(GI,'x');
same('7.2.3 Graph I (b): the 5 du-paths',duI,P('[1, 2, 8] [1, 2, 3, 5, 6] [4, 3, 5, 6] [4, 3, 5, 7, 2, 8] [4, 3, 5, 6, 7, 2, 8]'));
var tI=P('[1,2,8] [1,2,3,5,7,2,8] [1,2,3,5,6,7,2,8] [1,2,3,4,3,5,7,2,8] [1,2,3,4,3,4,3,5,6,7,2,8] [1,2,3,4,3,5,7,2,3,5,6,7,2,8]');
var names={'[1, 2, 8]':'i','[1, 2, 3, 5, 6]':'ii','[4, 3, 5, 6]':'iii','[4, 3, 5, 7, 2, 8]':'iv','[4, 3, 5, 6, 7, 2, 8]':'v'};
var tab=tI.map(function(p){var d=[],s=[];duI.forEach(function(q){var h=T.tours(p,q,{G:GI,v:'x'});if(h==='direct')d.push(names[T.fmt(q)]);if(h==='sidetrip')s.push(names[T.fmt(q)])});return (d.sort().join(',')+' | '+s.sort().join(',')).trim()});
eq('7.2.3 Graph I (c) table (direct | with sidetrip)',tab,['i |','| i','ii | i','iv |','iii,v |','| iii,iv,v']);
function sub(idx){return idx.map(function(i){return tI[i-1]})}
function minimalSets(G,tests,crit,o){var n=tests.length,out=[];for(var m=1;m<(1<<n);m++){var pick=[];for(var i=0;i<n;i++)if(m&(1<<i))pick.push(i);
  var r=T.minimal(G,pick.map(function(i){return tests[i]}),crit,o);if(r.ok&&r.minimal)out.push(pick.map(function(i){return 't'+(i+1)}).join(','))}return out}
same('7.2.3 Graph I (d): minimal all-defs sets (direct)',minimalSets(GI,tI,'ADC',{v:'x'}),['t1,t4','t1,t5','t3,t4','t3,t5']);
same('7.2.3 Graph I (e): minimal all-uses sets (direct)',minimalSets(GI,tI,'AUC',{v:'x'}),['t1,t3,t5']);
same('7.2.3 Graph I (f): minimal all-du-paths sets (direct)',minimalSets(GI,tI,'ADUPC',{v:'x'}),['t1,t3,t4,t5']);
var GIII=T.graph({nodes:[1,2,3,4,5,6],edges:[[1,2],[2,3],[3,4],[3,5],[4,5],[5,2],[2,6]],init:[1],final:[6],defs:{1:['x'],4:['x']},uses:{3:['x'],5:['x'],6:['x']}});
var du3=T.duPaths(GIII,'x');
same('7.2.3 Graph III (b): the 6 du-paths',du3,P('[1, 2, 3] [1, 2, 3, 5] [1, 2, 6] [4, 5] [4, 5, 2, 3] [4, 5, 2, 6]'));
var n3={'[1, 2, 3]':'i','[1, 2, 3, 5]':'ii','[1, 2, 6]':'iii','[4, 5]':'iv','[4, 5, 2, 3]':'v','[4, 5, 2, 6]':'vi'};
var t3=P('[1,2,3,5,2,6] [1,2,3,4,5,2,6]');
eq('7.2.3 Graph III (c) table',t3.map(function(p){var d=[],s=[];du3.forEach(function(q){var h=T.tours(p,q,{G:GIII,v:'x'});if(h==='direct')d.push(n3[T.fmt(q)]);if(h==='sidetrip')s.push(n3[T.fmt(q)])});return (d.join(', ')+' | '+s.join(', ')).trim()}),['i, ii | iii','i, iv, vi |']);
eq('7.2.3 Graph III (c): t2 does not tour iii with a sidetrip (def at 4)',T.tours([1,2,3,4,5,2,6],[1,2,6],{G:GIII,v:'x'}),null);
eq('7.2.3 Graph III (c): structurally it is a sidetrip',T.tours([1,2,3,4,5,2,6],[1,2,6]),'sidetrip');
eq('7.2.3 Graph III (d): {t2} meets all-defs',T.minimal(GIII,[t3[1]],'ADC',{v:'x'}),{minimal:true,ok:true,removable:[],missing:[]});
eq('7.2.3 Graph III (e): all-uses unsatisfiable with t1, t2 (iii, v missing)',T.satisfies(GIII,t3,'AUC',{v:'x'}).missing,['(1, 6)','(4, 3)']);
eq('7.2.3 Graph III (e): the four-path set meets all-uses',T.satisfies(GIII,t3.concat(P('[1,2,6] [1,2,3,4,5,2,3,5,2,6]')),'AUC',{v:'x'}).ok,true);
eq('7.2.3 Graph III (f): ADUPC TR = AUC TR (one du-path per pair)',T.tr(GIII,'ADUPC',{v:'x'}).length,T.tr(GIII,'AUC',{v:'x'}).length);
/* Graph II: the use of x at 3 precedes its def */
var GII=T.graph({nodes:[1,2,3,4,5,6],edges:[[1,2],[2,3],[2,6],[3,4],[3,5],[4,5],[5,2]],init:[1],final:[6],defs:{1:['x'],3:['x']},uses:{3:['x'],6:['x']}});
same('7.2.3 Graph II (b): du-paths (worked here, instructor-only key)',T.duPaths(GII,'x'),P('[1,2,3] [1,2,6] [3,4,5,2,3] [3,5,2,3] [3,4,5,2,6] [3,5,2,6]'));

/* ---------- 7.3: patternIndex (Tables 7.1 to 7.3) ---------- */
var PI=T.graph({nodes:[1,2,3,4,5,6,7,8,9,10,11],edges:[[1,2],[2,3],[3,4],[3,11],[4,5],[4,10],[5,6],[6,7],[6,10],[7,8],[7,9],[8,10],[9,6],[10,3]],init:[1],final:[11],
  defs:{1:['subject','pattern'],2:['NOTFOUND','isPat','iSub','rtnIndex','subjectLen','patternLen'],5:['rtnIndex','isPat','iPat'],8:['rtnIndex','isPat'],9:['iPat'],10:['iSub']},
  uses:{2:['subject','pattern'],5:['iSub'],8:['NOTFOUND'],9:['iPat'],10:['iSub'],11:['rtnIndex']},
  edgeUses:{'3,4':['iSub','patternLen','subjectLen','isPat'],'3,11':['iSub','patternLen','subjectLen','isPat'],'4,5':['subject','iSub','pattern'],'4,10':['subject','iSub','pattern'],
    '6,7':['iPat','patternLen'],'6,10':['iPat','patternLen'],'7,8':['subject','iSub','iPat','pattern'],'7,9':['subject','iSub','iPat','pattern']}});
var T73={NOTFOUND:'[2,3,4,5,6,7,8]',rtnIndex:'[2,3,11] [5,6,10,3,11] [8,10,3,11]',
  iSub:'[2,3,4] [2,3,4,5] [2,3,4,5,6,7,8] [2,3,4,5,6,7,9] [2,3,4,5,6,10] [2,3,4,5,6,7,8,10] [2,3,4,10] [2,3,11] [10,3,4] [10,3,4,5] [10,3,4,5,6,7,8] [10,3,4,5,6,7,9] [10,3,4,5,6,10] [10,3,4,5,6,7,8,10] [10,3,4,10] [10,3,11]',
  iPat:'[5,6,7] [5,6,10] [5,6,7,8] [5,6,7,9] [9,6,7] [9,6,10] [9,6,7,8] [9,6,7,9]',isPat:'[2,3,4] [2,3,11] [5,6,10,3,4] [5,6,10,3,11] [8,10,3,4] [8,10,3,11]',
  subject:'[1,2] [1,2,3,4,5] [1,2,3,4,10] [1,2,3,4,5,6,7,8] [1,2,3,4,5,6,7,9]',pattern:'[1,2] [1,2,3,4,5] [1,2,3,4,10] [1,2,3,4,5,6,7,8] [1,2,3,4,5,6,7,9]',
  subjectLen:'[2,3,4] [2,3,11]',patternLen:'[2,3,4] [2,3,11] [2,3,4,5,6,7] [2,3,4,5,6,10]'};
Object.keys(T73).forEach(function(v){same('7.3 Table 7.3 du-paths of '+v,T.duPaths(PI,v),P(T73[v]))});
same('7.3 deck 5 s09: du(10, 10, iSub)',T.duPairs(PI,'iSub').filter(function(p){return p.def===10&&p.use===10})[0].paths,P('[10, 3, 4, 5, 6, 10] [10, 3, 4, 5, 6, 7, 8, 10] [10, 3, 4, 10]'));
var tests73=P('[1,2,3,4,10,3,4,10,3,4,10,3,4,5,6,7,8,10,3,4,10,3,4,10,3,4,10,3,4,5,6,7,9,6,10,3,11] [1,2,3,4,10,3,4,10,3,4,10,3,4,10,3,4,10,3,4,10,3,4,10,3,11] [1,2,3,11]');
function mark(p,q,v){var h=T.tours(p,q,{G:PI,v:v});if(h==='direct')return '+';if(h==='sidetrip')return '+!';return T.tours(p,q)==='sidetrip'?'-!':'-'}
var rows=[['iSub','[10,3,4,5,6,7,9]'],['iSub','[10,3,4,5,6,10]'],['iSub','[10,3,4,5,6,7,8,10]'],['iSub','[10,3,4,10]'],['iSub','[10,3,11]'],['isPat','[2,3,4]'],['isPat','[2,3,11]'],['isPat','[5,6,10,3,4]'],['isPat','[5,6,10,3,11]'],['isPat','[8,10,3,4]'],['isPat','[8,10,3,11]']];
eq('7.3 Q5b: the +, +!, -!, - table',rows.map(function(r){var q=P(r[1])[0];return tests73.map(function(p){return mark(p,q,r[0])}).join(' ')}),
  ['+ - -','+! - -','+ - -','+ + -','+ + -','+ + -','-! +! +','- - -','+! - -','+ - -','-! - -']);
var all73=tests73.concat(P('[1,2,3,4,10,3,4,5,6,10,3,11] [1,2,3,4,5,6,10,3,11] [1,2,3,4,5,6,7,8,10,3,11]'));
var nm=['t1','t2','t3','(ab, b)','(ab, a)','(ab, ac)'];
function minSets(G,tests,crit,o,names){var n=tests.length,out=[];for(var m=1;m<(1<<n);m++){var pick=[];for(var i=0;i<n;i++)if(m&(1<<i))pick.push(i);
  var r=T.minimal(G,pick.map(function(i){return tests[i]}),crit,o);if(r.ok&&r.minimal)out.push(pick.map(function(i){return names[i]}).join(', '))}return out}
var feasible=T.tr(PI,'ADUPC',{v:'isPat'}).filter(function(t){return T.fmt(t.path)!=='[5, 6, 10, 3, 4]'});
same('7.3 Q5e: minimal all-defs sets for isPat',minSets(PI,all73,T.tr(PI,'ADC',{v:'isPat'}).map(function(t){return {label:t.label,v:'isPat',paths:t.paths.filter(function(p){return T.fmt(p)!=='[5, 6, 10, 3, 4]'})}}),{},nm),['t1, (ab, b)','t1, (ab, a)','(ab, b), (ab, ac)','(ab, a), (ab, ac)']);
same('7.3 Q5f: minimal all-uses sets for isPat (feasible du-paths)',minSets(PI,all73,feasible,{},nm),['t1, t3, (ab, b), (ab, ac)','t1, t3, (ab, a), (ab, ac)']);
eq('7.3 Q5g: for isPat, AUC TR count = ADUPC TR count',T.tr(PI,'AUC',{v:'isPat'}).length===T.tr(PI,'ADUPC',{v:'isPat'}).length,true);
eq('7.3 Q5g: for iSub they differ (a pair with several du-paths)',T.tr(PI,'AUC',{v:'iSub'}).some(function(t){return t.paths.length>1}),true);
var t74=P('[1,2,3,11] [1,2,3,4,5,6,10,3,11] [1,2,3,4,5,6,7,9,6,10,3,11] [1,2,3,4,5,6,7,8,10,3,11] [1,2,3,4,10,3,4,5,6,10,3,11] [1,2,3,4,10,3,4,10,3,11] [1,2,3,4,5,6,7,9,6,7,9,6,10,3,11] [1,2,3,4,5,6,7,9,6,7,8,10,3,11] [1,2,3,4,5,6,7,8,10,3,4,10,3,11] [1,2,3,4,10,3,4,5,6,7,8,10,3,11] [1,2,3,4,10,3,4,5,6,7,9,6,10,3,11]');
var allDU=[];T.vars(PI).forEach(function(v){T.tr(PI,'ADUPC',{v:v}).forEach(function(t){allDU.push(t)})});
eq('7.3 Table 7.4: the 11 tests tour every du-path except [5,6,10,3,4] (isPat)',T.satisfies(PI,t74,allDU).missing,['isPat: [5, 6, 10, 3, 4]'].map(function(x){return x.replace('isPat: ','')}));

/* ---------- 7.3 Q6: fmtRewrap has 403 prime paths ---------- */
var FMT=T.graph({nodes:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],edges:[[1,2],[2,3],[2,19],[3,4],[3,5],[4,10],[5,6],[5,7],[6,10],[7,8],[7,9],[8,10],[9,10],[10,11],[10,12],[10,13],[10,16],[10,17],[11,18],[12,18],[13,14],[13,15],[14,18],[15,18],[16,17],[17,18],[18,2]],init:[1],final:[19]});
eq('7.3 Q6c: NC has 19 nodes',T.tr(FMT,'NC').length,19);
eq('7.3 Q6c: EC has 27 edges',T.tr(FMT,'EC').length,27);
eq('7.3 Q6c: fmtRewrap has 403 prime paths',T.primePaths(FMT).length,403);
eq('7.3 Q6b: [1,2,19] is a test path',T.isTestPath(FMT,[1,2,19]),true);

/* ---------- deck 6: Stats ---------- */
var ST=T.graph({nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[2,3],[3,4],[4,3],[3,5],[5,6],[6,7],[7,6],[6,8]],init:[1],final:[8],
  defs:{1:['numbers','sum','length'],2:['i'],4:['sum','i'],5:['med','mean','varsum','i'],7:['varsum','i'],8:['var','sd']},
  uses:{4:['sum','numbers','i'],5:['numbers','length','sum'],7:['varsum','numbers','i','mean'],8:['varsum','length','mean','med']},
  edgeUses:{'3,4':['i','length'],'3,5':['i','length'],'6,7':['i','length'],'6,8':['i','length']}});
var D6={numbers:'(1, 4) (1, 5) (1, 7)',length:'(1, 5) (1, 8) (1, (3,4)) (1, (3,5)) (1, (6,7)) (1, (6,8))',med:'(5, 8)',mean:'(5, 7) (5, 8)',sum:'(1, 4) (1, 5) (4, 4) (4, 5)',varsum:'(5, 7) (5, 8) (7, 7) (7, 8)',
  i:'(2, 4) (2, (3,4)) (2, (3,5)) (4, 4) (4, (3,4)) (4, (3,5)) (5, 7) (5, (6,7)) (5, (6,8)) (7, 7) (7, (6,7)) (7, (6,8))'};
function pairs(s){return s.match(/\(\d+, (\(\d+,\d+\)|\d+)\)/g)}
Object.keys(D6).forEach(function(v){same('D06 s11: du-pairs of '+v,T.duPairs(ST,v).map(function(p){return p.label}),pairs(D6[v]))});
eq('D06 s12: every du-pair has exactly the slide\'s one du-path',T.vars(ST).every(function(v){return T.duPairs(ST,v).every(function(p){return p.paths.length===1})}),true);
same('D06 s12: du-paths of i',T.duPaths(ST,'i'),P('[2,3,4] [2,3,5] [4,3,4] [4,3,5] [5,6,7] [5,6,8] [7,6,7] [7,6,8]'));
same('D06 s12: du-paths of length',T.duPaths(ST,'length'),P('[1,2,3,5] [1,2,3,5,6,8] [1,2,3,4] [1,2,3,5,6,7]'));
var uniq={};T.vars(ST).forEach(function(v){T.duPaths(ST,v).forEach(function(p){uniq[T.fmt(p)]=1})});
eq('D06 s13: 12 unique du-paths',Object.keys(uniq).length,12);
eq('D06 s12: var and sd have no du-pairs (local uses at 8)',[T.duPairs(ST,'var').length,T.duPairs(ST,'sd').length],[0,0]);

/* ---------- 7.3 Q1 (instructor-only key: worked here) ---------- */
var Q31=T.graph({nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,3],[2,4],[3,4],[4,5],[4,6],[5,7],[6,7]],init:[1],final:[7],defs:{1:['w'],2:['w'],3:['w'],5:['x'],6:['x']},uses:{1:['x'],2:['w'],3:['w'],7:['w','x']},edgeUses:{'1,2':['m'],'1,3':['m'],'4,5':['y'],'4,6':['y']}});
same('7.3 Q1e: du-paths of w',T.duPaths(Q31,'w'),P('[1,2] [1,3] [2,4,5,7] [2,4,6,7] [3,4,5,7] [3,4,6,7]'));
eq('7.3 Q1d: no du-path for w from 1 to 7',T.duPairs(Q31,'w').filter(function(p){return p.def===1&&p.use===7}).length,0);
same('7.3 Q1e: du-paths of x',T.duPaths(Q31,'x'),P('[5,7] [6,7]'));

/* ---------- 7.4 Q3: f1 to f6 call graph ---------- */
var CG=T.graph({nodes:['f1','f2','f3','f4','f5','f6'],edges:[['f1','f2'],['f1','f3'],['f2','f3'],['f3','f4'],['f3','f5'],['f4','f6'],['f5','f6']],init:['f1'],final:['f2','f6']});
var tq=T.parsePaths('t1: [f1, f3, f5, f6]\nt2: [f1, f3, f4, f6]\nt3: [f1, f2]\nt4: [f1, f3, f4, f6]\nt5: [f1, f2, f3, f4, f6]',CG);
eq('7.4 Q3b: the five paths are test paths',tq.every(function(p){return T.isTestPath(CG,p)}),true);
same('7.4 Q3c: minimal NC sets',minSets(CG,tq,'NC',{},['t1','t2','t3','t4','t5']),['t1, t2, t3','t1, t3, t4','t1, t5']);
same('7.4 Q3d: minimal EC sets',minSets(CG,tq,'EC',{},['t1','t2','t3','t4','t5']),['t1, t5']);
same('7.4 Q3e: the 4 prime paths',T.primePaths(CG),T.parsePaths('[f1, f2, f3, f4, f6] , [f1, f2, f3, f5, f6] , [f1, f3, f4, f6] , [f1, f3, f5, f6]',CG));
eq('7.4 Q3e: [f1,f2,f3,f5,f6] is the one not covered',T.satisfies(CG,tq,'PPC').missing,['[f1, f2, f3, f5, f6]']);

/* ---------- 7.4 coupling: deck 7 s08 / Figure 7.31, Quadratic (Figure 7.32), trash/takeOut (Q4) ---------- */
var c831=T.coupling({units:{A:{nodes:[1,2,3,4],edges:[[1,2],[2,3],[2,4],[3,4]],init:[1],final:[4],defs:{1:['X'],2:['X'],3:['X']}},
  B:{nodes:[10,11,12,13],edges:[[10,11],[10,12],[11,13],[12,13]],init:[10],final:[13],defs:{10:['y']},uses:{11:['y'],12:['y'],13:['y']}}},
  calls:[{caller:'A',node:4,callee:'B',actuals:['X'],formals:['y']}]});
eq('D07 s08 example 2: last-defs 2, 3',c831.lastDefs.map(function(d){return d.node}),[2,3]);
eq('D07 s08 example 2: first-uses 11, 12',c831.firstUses.map(function(d){return d.node}),[11,12]);
var QM={nodes:[12,16,17,18,22,23,24,25,30,31,32,34,35,37,39,40],edges:[[12,16],[12,30],[16,17],[17,18],[18,34],[16,22],[17,22],[18,22],[22,23],[23,24],[24,25],[25,34],[30,31],[31,32],[32,34],[34,35],[35,37],[35,39],[37,40],[39,40]],init:[12],final:[40],
  defs:{16:['X'],17:['Y'],18:['Z'],23:['X'],24:['Y'],25:['Z'],30:['X'],31:['Y'],32:['Z'],34:['ok']},uses:{35:['ok'],37:['Root1','Root2']}};
var QR={nodes:[43,47,48,50,51,53,54,55,56],edges:[[43,47],[47,48],[48,50],[48,53],[50,51],[53,54],[54,55],[55,56]],init:[43],final:[51,56],
  defs:{43:['A','B','C'],47:['D'],50:['Result'],53:['Root1'],54:['Root2'],55:['Result']},uses:{47:['A','B','C'],48:['D'],51:['Result'],53:['A','B','D'],54:['A','B','D'],56:['Result']}};
var cq=T.coupling({units:{main:QM,Root:QR},calls:[{caller:'main',node:34,callee:'Root',actuals:['X','Y','Z'],formals:['A','B','C'],returns:{from:'Result',to:'ok'}}],globals:['Root1','Root2']});
same('7.4 Quadratic: the 13 coupling du-pairs (book text, arrows for its dashes)',cq.pairs.map(function(p){return p.label}),[
 '(main(), X, 16) → (Root(), A, 47)','(main(), Y, 17) → (Root(), B, 47)','(main(), Z, 18) → (Root(), C, 47)','(main(), X, 23) → (Root(), A, 47)','(main(), Y, 24) → (Root(), B, 47)',
 '(main(), Z, 25) → (Root(), C, 47)','(main(), X, 30) → (Root(), A, 47)','(main(), Y, 31) → (Root(), B, 47)','(main(), Z, 32) → (Root(), C, 47)',
 '(Root(), Root1, 53) → (main(), Root1, 37)','(Root(), Root2, 54) → (main(), Root2, 37)','(Root(), Result, 50) → (main(), ok, 35)','(Root(), Result, 55) → (main(), ok, 35)']);
var TR4={nodes:[1,5,6,7,8,9,11,12,13],edges:[[1,5],[5,6],[6,7],[6,8],[7,8],[8,9],[8,11],[9,12],[11,12],[12,13]],init:[1],final:[13],defs:{1:['x'],5:['m'],7:['m'],9:['n'],11:['n'],12:['o']},uses:{6:['x'],8:['x'],9:['m'],11:['m'],12:['m','n'],13:['o']}};
var TO4={nodes:[15,19,20,21,23,24],edges:[[15,19],[19,20],[20,21],[20,23],[21,24],[23,24]],init:[15],final:[24],defs:{15:['a','b'],19:['d'],21:['e'],23:['e']},uses:{19:['a'],20:['a'],21:['b','d'],23:['b','d'],24:['e']}};
var c4=T.coupling({units:{trash:TR4,takeOut:TO4},calls:[{caller:'trash',node:12,callee:'takeOut',actuals:['m','n'],formals:['a','b'],returns:{from:'e',to:'o'}}]});
eq('7.4 Q4b: last-defs (worked here; instructor-only key)',c4.lastDefs.map(function(d){return d.v+'@'+d.node}),['m@5','m@7','n@9','n@11','e@21','e@23']);
eq('7.4 Q4b: first-uses',c4.firstUses.map(function(d){return d.v+'@'+d.node}),['a@19','b@21','b@23','o@13']);
eq('7.4 Q4b: 8 coupling du-pairs',c4.pairs.length,8);
eq('7.4 Q4: (trash, n, 9) to (takeOut, b, 23) is a structural pair (infeasible by the code: x > 5 makes m = 4 > 0)',c4.pairs.some(function(p){return p.label==='(trash(), n, 9) → (takeOut(), b, 23)'}),true);

/* ---------- checkPaths, parsePaths, compareGraphs ---------- */
eq('parsePaths forms',T.parsePaths('[1,2,3]\n1 2 3\n1-2-3; 4,5'),[[1,2,3],[1,2,3],[1,2,3],[4,5]]);
eq('parsePaths labels and arrows',T.parsePaths('t1 = [1, 2]\nt2: 3 → 4 -> 5'),[[1,2],[3,4,5]]);
var ck=T.checkPaths(F710,'[5,5] [1,5,7] [1,2,3,4] [1,2,6,7] [2,3,4,2] [3,4,2,3] [4,2,3,4] [3,4,2,6,7]','PPC');
eq('checkPaths: the book key passes',ck.ok,true);
eq('checkPaths: any order passes',T.checkPaths(F710,'[3,4,2,6,7] [4,2,3,4] [3,4,2,3] [2,3,4,2] [1,2,6,7] [1,2,3,4] [1,5,7] [5,5]','PPC').ok,true);
eq('checkPaths: no edge',T.checkPaths(F710,'[4,2,3,4] [1,4,2]','PPC').messages[0].msg,'There is no edge from 1 to 4.');
eq('checkPaths: repeat',T.checkPaths(F710,'[2,3,4,2,3]','PPC').text,'[2, 3, 4, 2, 3]: Node 2 repeats inside the path.');
eq('checkPaths: extend at end',T.checkPaths(F710,'[3,4,2,6]','PPC').text,'[3, 4, 2, 6]: This path can still be extended at its end: [3, 4, 2, 6, 7] is still a simple path.');
eq('checkPaths: extend at start',T.checkPaths(F710,'[4,2,6,7]','PPC').text,'[4, 2, 6, 7]: This path can still be extended at its start: [3, 4, 2, 6, 7] is still a simple path.');
eq('checkPaths: subpath of a listed path',T.checkPaths(F710,'[2,6,7] [1,2,6,7]','PPC').text,'[2, 6, 7]: [2, 6, 7] is a subpath of [1, 2, 6, 7], so it is not prime.');
eq('checkPaths: missing prime by start node',T.checkPaths(F710,'[5,5] [1,5,7] [1,2,3,4] [1,2,6,7] [2,3,4,2] [3,4,2,3] [3,4,2,6,7]','PPC').text,'[4, 2, 3, 4] is missing: a loop is listed once from every node on it.');
eq('checkPaths: missing non-loop',T.checkPaths(F710,'[5,5] [1,2,3,4] [1,2,6,7] [2,3,4,2] [3,4,2,3] [4,2,3,4] [3,4,2,6,7]','PPC').text,'A prime path starting at 1 is missing.');
eq('checkPaths: du-path not def-clear',T.checkPaths(GI,'[1,2,3,4,3,5,6]','du',{v:'x'}).text,'[1, 2, 3, 4, 3, 5, 6]: Node 3 repeats inside the path.');
eq('checkPaths: du-path redefined',T.checkPaths(GIII,'[1,2,3,4,5]','du',{v:'x'}).text,'[1, 2, 3, 4, 5]: x is defined again at node 4, so the path is not def-clear.');
eq('checkPaths: EC',T.checkPaths(Q4,'(1,2) (2,3) (3,2)','EC').text,'An edge leaving 2 is missing.');
var key={nodes:[1,2,3,4],edges:[[1,2],[2,3],[3,2],[2,4]],init:[1],final:[4]};
eq('compareGraphs: same graph',T.compareGraphs(key,key).ok,true);
eq('compareGraphs: messages',T.compareGraphs(key,{nodes:[1,2,3,4],edges:[[1,2],[2,3],[2,4]],init:[1],final:[3]}).messages,['An edge is missing: from 3 to 2.','4 should be a final node.','3 is not a final node.']);
eq('compareGraphs: unnumbered isomorphic',T.compareGraphs(key,{nodes:['a','b','c','d'],edges:[['a','b'],['b','c'],['c','b'],['b','d']],init:['a'],final:['d']},{numbered:false}).ok,true);
var g2=T.compareGraphs({nodes:[1,2,3,4],edges:[[1,2],[2,3],[3,4]],init:[1],final:[4]},{nodes:[1,2,4],edges:[[1,2],[2,4]],init:[1],final:[4]});
eq('compareGraphs: grouping (merged node)',g2.messages,['Node 3 is missing: in the key, 2 goes to 3 and then to 4. Its statements may be merged into 2 or 4.']);
var g3=T.compareGraphs({nodes:[1,2,3],edges:[[1,2],[2,3]],init:[1],final:[3]},{nodes:['x','y','z','w'],edges:[['x','y'],['y','w'],['w','z']],init:['x'],final:['z']},{numbered:false});
eq('compareGraphs: unnumbered extra node',g3.messages,['Your node w is extra: in the key, 2 goes straight to 3, so those statements form one node.']);

console.log('\n'+pass+' passed, '+failN+' failed');
process.exit(failN?1:0);
