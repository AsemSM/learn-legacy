// Practice and slide keys computed with the test-graph engine. Run: node keys.js
const fs=require('fs'),path=require('path');
const TG=new Function(fs.readFileSync(path.join(__dirname,'../../../../systems/test-graph/engine.js'),'utf8')+'\nreturn TGE;')();
const F=p=>TG.fmt(p), L=a=>a.map(F).join(' ');
const s18={nodes:[0,1,2,3,4,5,6],edges:[[0,1],[0,2],[1,2],[2,3],[2,4],[3,6],[4,6],[4,5],[5,4]],init:[0],final:[6]};
console.log('s18 simple',TG.primeSteps(s18).count,'primes',L(TG.primePaths(s18)));
console.log('s18 EPC',TG.tr(s18,'EPC').map(t=>t.label).join(' '));
console.log('s18 PPC min',JSON.stringify(TG.minimumSize(s18,'PPC')));
const ppcT=[[0,1,2,3,6],[0,1,2,4,6],[0,2,3,6],[0,2,4,6],[0,1,2,4,5,4,6],[0,2,4,5,4,5,4,6]];
console.log('s18 PPC 6 tests',JSON.stringify(TG.satisfies(s18,ppcT,'PPC').missing),JSON.stringify(TG.minimal(s18,ppcT,'PPC')));
console.log('s18 NC slide',JSON.stringify(TG.satisfies(s18,[[0,1,2,3,6],[0,1,2,4,5,4,6]],'EC').missing));
console.log('s18 EPC slide',JSON.stringify(TG.satisfies(s18,[[0,1,2,3,6],[0,1,2,4,6],[0,2,3,6],[0,2,4,5,4,5,4,6]],'EPC').missing));
const ex5={nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,7],[2,3],[2,4],[3,2],[4,5],[4,6],[5,6],[6,1]],init:[1],final:[7]};
const P=[[1,2,4,5,6,1,7],[1,2,3,2,4,6,1,7],[1,2,3,2,4,5,6,1,7]];
console.log('7.2.2 Q5 EPC',TG.tr(ex5,'EPC').length,'missing',JSON.stringify(TG.satisfies(ex5,P,'EPC').missing));
console.log('Q5d',TG.tours([1,2,3,2,4,6,1,2,4,5,6,1,7],[3,2,4,5,6]));
console.log('Q5e PPC',TG.primePaths(ex5).length,L(TG.primePaths(ex5)));
console.log('Q5f NC p3',TG.satisfies(ex5,[P[2]],'NC').ok,'EC p3',TG.satisfies(ex5,[P[2]],'EC').ok,'EC p1p2',TG.satisfies(ex5,[P[0],P[1]],'EC').ok,'PPC all',TG.satisfies(ex5,P,'PPC').ok);
const ex4={nodes:[1,2,3,4],edges:[[1,2],[2,3],[3,2],[2,4]],init:[1],final:[4]};
console.log('Q4 EPC',TG.tr(ex4,'EPC').map(t=>t.label).join(' '),'[1,2,3,2,4] EPC missing',JSON.stringify(TG.satisfies(ex4,[[1,2,3,2,4]],'EPC').missing));
const ex7={nodes:[1,2,3],edges:[[1,2],[1,3],[2,1],[2,3],[3,1]],init:[1],final:[3]};
console.log('Q7 tests',[[1,2,3,1],[1,3,1,2,3],[1,2,3,1,2,1,3],[2,3,1,3],[1,2,3,2,3]].map(p=>TG.whyNotTestPath(ex7,p)).join(' | '));
console.log('Q7 tours [3,1,3] by p3',TG.tours([1,2,3,1,2,1,3],[3,1,3]));
const f72={nodes:[1,2,3,4,5,6,7,8,9,10],edges:[[1,4],[1,5],[2,5],[3,6],[3,7],[4,8],[5,8],[5,9],[6,2],[6,10],[7,10],[9,6]],init:[1,2,3],final:[8,9,10]};
console.log('Fig7.2 PPC',TG.primePaths(f72).length);
const gI={nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[2,3],[2,8],[3,4],[3,5],[4,3],[5,6],[5,7],[6,7],[7,2]],init:[1],final:[8],defs:{1:['x'],4:['x']},uses:{6:['x'],8:['x']}};
console.log('GraphI du',L(TG.duPaths(gI,'x')));
const gIII={nodes:[1,2,3,4,5,6],edges:[[1,2],[2,3],[3,4],[3,5],[4,5],[5,2],[2,6]],init:[1],final:[6],defs:{1:['x'],4:['x']},uses:{3:['x'],5:['x'],6:['x']}};
console.log('GraphIII du',L(TG.duPaths(gIII,'x')));
const stats={nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[2,3],[3,4],[4,3],[3,5],[5,6],[6,7],[7,6],[6,8]],init:[1],final:[8],
 defs:{1:['numbers','sum','length'],2:['i'],4:['sum','i'],5:['med','mean','varsum','i'],7:['varsum','i'],8:['var','sd']},
 uses:{4:['sum','numbers','i'],5:['numbers','length','sum'],7:['varsum','numbers','i','mean'],8:['varsum','length','mean','med','var','sd']},
 edgeUses:{'3,4':['i','length'],'3,5':['i','length'],'6,7':['i','length'],'6,8':['i','length']}};
let all=[];for(const v of TG.vars(stats)){const pr=TG.duPairs(stats,v);console.log('stats',v,pr.map(p=>p.label+'='+p.paths.map(F).join('/')).join(' '));pr.forEach(p=>p.paths.forEach(q=>all.push(F(q))))}
console.log('stats du-paths total',all.length,'unique',new Set(all).size,[...new Set(all)].join(' '));
console.log('stats PPC',L(TG.primePaths(stats)),'EPC',TG.tr(stats,'EPC').length);
const wx={nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,3],[2,4],[3,4],[4,5],[4,6],[5,7],[6,7]],init:[1],final:[7],defs:{1:['w'],2:['w'],3:['w'],5:['x'],6:['x']},uses:{1:['x'],2:['w'],3:['w'],7:['w','x']},edgeUses:{'1,2':['m'],'1,3':['m'],'4,5':['y'],'4,6':['y']}};
console.log('7.3 Q1 w',L(TG.duPaths(wx,'w')),'x',L(TG.duPaths(wx,'x')));
const X={nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,3],[2,4],[3,4],[4,5],[4,6],[5,7],[6,7]],init:[1],final:[7],defs:{1:['X'],5:['Z'],6:['Z']},uses:{5:['X'],6:['X']}};
['ADC','AUC','ADUPC'].forEach(c=>console.log('X',c,TG.tr(X,c,{v:'X'}).map(t=>t.label+':'+t.paths.map(F).join('/')).join(' ; ')));
const pi={nodes:[1,2,3,4,5,6,7,8,9,10,11],edges:[[1,2],[2,3],[3,4],[3,11],[4,5],[4,10],[5,6],[6,7],[6,10],[7,8],[7,9],[8,10],[9,6],[10,3]],init:[1],final:[11],
 defs:{1:['subject','pattern'],2:['NOTFOUND','isPat','iSub','rtnIndex','subjectLen','patternLen'],5:['rtnIndex','isPat','iPat'],8:['rtnIndex','isPat'],9:['iPat'],10:['iSub']},
 uses:{2:['subject','pattern'],5:['iSub'],8:['NOTFOUND'],9:['iPat'],10:['iSub'],11:['rtnIndex']},
 edgeUses:{'3,4':['iSub','patternLen','subjectLen','isPat'],'3,11':['iSub','patternLen','subjectLen','isPat'],'4,5':['subject','iSub','pattern'],'4,10':['subject','iSub','pattern'],'6,7':['iPat','patternLen'],'6,10':['iPat','patternLen'],'7,8':['subject','iSub','iPat','pattern'],'7,9':['subject','iSub','iPat','pattern']}};
console.log('pi iSub from 10',TG.duPairs(pi,'iSub').filter(p=>p.def==10).map(p=>p.label+'='+p.paths.map(F).join('/')).join(' '));
console.log('pi isPat',TG.duPairs(pi,'isPat').map(p=>p.label+'='+p.paths.map(F).join('/')).join(' '));
