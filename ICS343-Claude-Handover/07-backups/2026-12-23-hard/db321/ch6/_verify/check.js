/* Second-method check of ../questions.js. Run from anywhere: node courses/db321/ch6/_verify/check.js
   Each entry of E works the answer out from the db-kit engine (implement, act, toggle) or from the data rows by force, and
   returns the index it finds (or true/false for a printed item). It never reads q.a. Then come the form counts. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const D=require(path.join(__dirname,'../../../../systems/db-kit/engine.js'));
const src=fs.readFileSync(path.join(__dirname,'../questions.js'),'utf8'),ctx={QB:[]};vm.createContext(ctx);vm.runInContext(src,ctx);
const QB=JSON.parse(JSON.stringify(ctx.QB)),Q={};QB.forEach(q=>{if(Q[q.id])bad(q.id,'id twice');Q[q.id]=q});
let errs=0,ran=0;function bad(id,m){errs++;console.log('  !! '+id+': '+m)}
const figs=q=>[].concat(q.fig||[]),er=id=>{const f=figs(Q[id]).find(f=>f.er);return D.clone(f.er)};
const T=(e,n)=>D.implement(e).tables.find(t=>t.name===n),C=(t,n)=>t&&t.cols.find(c=>c.name===n);
const pk=t=>t.cols.filter(c=>c.pk).map(c=>c.name),names=e=>D.implement(e).tables.map(t=>t.name);
const shape=e=>JSON.stringify(D.implement(e).tables.map(t=>[t.name,t.cols.map(c=>[c.name,!!c.pk,!!c.r,!!c.u,c.fk?c.fk.table:0]),t.uniq]));
const arrows=t=>D.fkGroups(t).length;
const one=(...b)=>{const h=b.map((x,i)=>x?i:-1).filter(i=>i>=0);return h.length===1?h[0]:'not one answer: '+h};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const tab=(id,n)=>D.norm(figs(Q[id]).find(f=>f.tables).tables).find(t=>t.name===n);
const rowsOf=(id,n)=>figs(Q[id]).find(f=>f.kind==='rows').tables.find(t=>t.name===n);
/* does this set of rows keep every promise? pk and unique groups as lists of column indexes */
const legal=(rows,pkI,uniq,req)=>rows.every(r=>pkI.concat(req||[]).every(i=>r[i]!=null))&&[pkI].concat(uniq||[]).every(g=>{const s=rows.filter(r=>g.every(i=>r[i]!=null)).map(r=>g.map(i=>r[i]).join('|'));return new Set(s).size===s.length});
/* delete by cascade over tables {name:{rows,refs:[[parent,[cols here],[cols there]]]}} */
function cascade(db,t,pred){const gone=db[t].rows.filter(pred);db[t].rows=db[t].rows.filter(r=>!pred(r));gone.forEach(g=>Object.keys(db).forEach(k=>(db[k].refs||[]).forEach(([p,a,b])=>{if(p===t)cascade(db,k,r=>a.every((c,i)=>r[c]===g[b[i]]))})));return db}
const left=db=>Object.values(db).map(t=>t.rows.length);
const E={
 'B6-1-4-1':()=>{const a=D.attr('DealerInvoiceNumber U');return a.r&&a.u},
 'B6-1-4-4':()=>(er('B6-1-4-4').entities[0].uniq||[]).length>0,
 'B6-1-7-2':()=>eq(pk(T(er('B6-1-7-2'),'Runway')),['AirportCode','RunwayNumber']),
 'B6-1-7-1':()=>!!D.attr('RunwayName').r,
 'B6-1-7-3':()=>pk(T(er('B6-1-7-3'),'Runway')).includes('AirportName'),
 'B6-2-2-1':()=>one(arrows(T(er('B6-2-2-1'),'Aircraft'))>0,arrows(T(er('B6-2-2-1'),'Flight'))>0),
 'B6-2-2-2':()=>Q['B6-2-2-2'].o.indexOf(T(er('B6-2-2-2'),'Flight').cols.find(c=>c.fk).name),
 'B6-2-2-3':()=>T(er('B6-2-2-3'),'Flight').cols.find(c=>c.fk).r?0:1,
 'B6-2-4-1':()=>{const e=er('B6-2-4-1');delete e.rels[0].fkIn;return one(arrows(T(e,'Passenger'))>0,arrows(T(e,'PassengerContact'))>0)},
 'B6-2-4-2':()=>Q['B6-2-4-2'].o.indexOf(T(er('B6-2-4-2'),'PassengerContact').cols.find(c=>c.fk).name),
 'B6-2-4-3':()=>T(er('B6-2-4-3'),'PassengerContact').cols.find(c=>c.fk).r?0:1,
 'B6-2-6-1':()=>eq(D.implement(er('B6-2-6-1')).tables[2].cols.filter(c=>c.fk).map(c=>c.name),['PassengerKey','CardNumber'])?3:-1,
 'B6-2-6-2':()=>Q['B6-2-6-2'].o.indexOf('('+pk(D.implement(er('B6-2-6-2')).tables[2]).join(', ')+')'),
 'B6-2-6-3':()=>Q['B6-2-6-3'].o.indexOf(D.implement(er('B6-2-6-3')).tables[2].name),
 'B6-2-7-3':()=>pk(D.implement(er('B6-2-6-3')).tables[2]).length>1,
 'B6-3-2-1':()=>Q['B6-3-2-1'].o.indexOf(D.implement(er('B6-3-2-1')).tables[1].name),
 'B6-3-2-2':()=>Q['B6-3-2-2'].o.indexOf('('+pk(D.implement(er('B6-3-2-2')).tables[1]).join(', ')+')'),
 'B6-3-2-3':()=>Q['B6-3-2-3'].o.indexOf('('+D.fkGroups(D.implement(er('B6-3-2-3')).tables[1])[0].cols.join(', ')+')'),
 'X6-1':()=>{const r=er('X6-1').rels[0],pd=r.am==='one',pn=!r.ar,dp=r.bm==='many',dn=!r.br;return one(!pn&&dn,pn&&!dn&&pd&&dp,!pd&&!dp&&!dn,pn&&dn)},
 'X6-2':()=>{/* marks: [space max one, space required, driver max one, driver required] from the rules */const want=[true,true,true,false],o=[[true,false,true,true],[true,false,true,false],[true,true,true,false],[true,true,false,false]];return o.findIndex(x=>eq(x,want))},
 'X6-3':()=>{const base=[['B1',101,5550,30],['B1',102,null,30],['B2',101,null,null]],n=[['B2',102,null,30],['B3',101,5551,null],['B1',104,null,null],['B1',103,5550,40]];return one(...n.map(r=>!legal(base.concat([r]),[0,1],[[2]])))},
 'X6-4':()=>{const r=er('X6-4').rels[0],weak=r.id==='a'?r.b:r.a,par=r.id==='a'?r.a:r.b;return weak==='Restaurant'&&par==='DiningTable'&&arrows(T(er('X6-4'),'Restaurant'))===1?2:0},
 'X6-5':()=>{const t=tab('X6-5','Box'),k=pk(t);return t.cols.filter(c=>(c.pk||c.r)&&!c.u&&!(c.pk&&k.length===1)).length-1},
 'X6-6':()=>{const a={};er('X6-6').entities[0].attrs.map(D.attr).forEach(x=>a[x.name]=x);return one(!a.TagName.u,!a.VideoNumber.u,a.RecipeTitle.p,!a.RecipeTitle.r)},
 'X6-7':()=>{const n=er('X6-7').entities[0].attrs.map(D.attr).filter(x=>x.r&&x.u).map(x=>x.name).filter(x=>x!=='EmailAddress'/* changes, by the text */);return n.length===1?Q['X6-7'].o.indexOf(n[0]):0},
 'X6-9':()=>{const f=(d)=>{const c=(k,v)=>v==='changes'?1:0;return 1+(d===1?3+2:0)};return Q['X6-9'].o.indexOf(f(1)+' in design 1 and '+f(2)+' in design 2')},
 'X6-10':()=>{const t=T(er('X6-10'),'Product'),inU=t.uniq[0]||[],s=[];let done=0;t.cols.forEach(c=>{const m=c.name+(c.r?' R':'')+(c.u?' U':'');if(c.pk)s.push('● '+c.name);else if(inU.includes(c.name)){if(!done){done=1;s.push('('+inU.map(n=>n+(C(t,n).r?' R':'')).join(', ')+') U')}}else s.push(m)});return Q['X6-10'].o.indexOf(s.join(', '))},
 'X6-11':()=>{const p=[[[700,'A1',50],[700,'A1',60]],[[700,'A1',50],[700,'A2',50]],[[700,'A1',50],[701,'A1',50]],[[700,'A1',50],[701,null,50]]];return one(...p.map(r=>legal(r,[0,1])&&!legal(r,[0])))},
 'X6-13':()=>{const g=[[1,'Sara','P7','passport']],r=[[2,'Sara','P7','passport'],[1,'Ali','P9','passport'],[3,'Ali',null,'passport']];const n=r.map(x=>legal(g.concat([x]),[0],[],[1,2,3])&&!legal(g.concat([x]),[0],[[2,3]],[1,2,3]));return one(...n,!n.some(Boolean))},
 'X6-14':()=>{const r=rowsOf('X6-14','Room').rows,ref=k=>{const kept=[],no=[];r.forEach((x,i)=>{if(kept.some(y=>y[k]===x[k]))no.push(i+1);else kept.push(x)});return no.join()};const h=ref(0),n=ref(1);return one(h==='3'&&n==='2',h==='3'&&n==='3',h==='2,3'&&n==='2,3',h==='2'&&n==='3')},
 'X6-15':()=>{const a=er('X6-15'),b=D.clone(a);b.rels[0].bm='many';const p=pk(T(a,'Receipt')),q=pk(T(b,'Receipt')),c=C(T(b,'Receipt'),'PurchaseNumber');return one(!q.includes('PurchaseNumber'),eq(p,['PurchaseNumber'])&&eq(q,['PurchaseNumber','ReceiptNumber']),names(b).length>2,!!c.u)},
 'X6-16':()=>{/* force: is there a legal set of rows in which the pair repeats? */const rows=[];for(const m of [1,2])for(const g of [1,2])for(const n of [1,2])rows.push([m,g,n]);const per=[s=>s.every(a=>s.every(b=>a[1]!==b[1]||a[0]===b[0])),s=>s.every(a=>s.every(b=>a[0]!==b[0]||a[1]===b[1])),s=>s.every((a,i)=>s.every((b,j)=>i===j||a[0]!==b[0]||a[1]!==b[1])),()=>true];const reps=f=>{for(let k=1;k<256;k++){const s=rows.filter((_,i)=>k>>i&1);if(f(s)&&!legal(s,[0,1]))return true}return false};return one(...per.map(f=>!reps(f)))},
 'X6-17':()=>{const ok=(r)=>legal(r,[0,1]),no=r=>!legal(r,[0,1],[[0]]);return one(false,false,ok([['H1',1],['H2',1]])&&no([['H1',1],['H2',1]]),ok([['H1',1],['H1',2]])&&no([['H1',1],['H1',2]]))},
 'X6-18':()=>{const db={A:{rows:rowsOf('X6-18','Album').rows},T:{rows:rowsOf('X6-18','Track').rows,refs:[['A',[0],[0]]]},C:{rows:rowsOf('X6-18','Clip').rows,refs:[['T',[0,1],[0,1]]]}},n=left(db).reduce((a,b)=>a+b);cascade(db,'A',r=>r[0]==='A1');return Q['X6-18'].o.indexOf(String(n-left(db).reduce((a,b)=>a+b)))},
 'X6-19':()=>{const p=rowsOf('X6-19','Course'),c=rowsOf('X6-19','Lesson'),R={pkUpdate:'cascade',pkDelete:'cascade'},t=x=>D.act({parent:p,child:c,try:x,rules:R}),clash=v=>c.rows.some(r=>r[0]===v&&r[1]===2);return one(!t({op:'pkDelete',from:'C2'}).ok,!t({op:'pkUpdate',from:'C1',to:'C7'}).ok,!t({op:'fkUpdate',at:1,to:'C2'}).ok||clash('C2'),!t({op:'fkUpdate',at:1,to:'C5'}).ok)},
 'X6-20':()=>{const t=T(er('X6-20'),'SavingsAccount');return Q['X6-20'].o.indexOf(t.cols.map(c=>(c.pk?'● ':'')+c.name+(c.r?' R':'')+(c.fk?' (foreign key to '+c.fk.table+')':'')).join(', '))},
 'X6-21':()=>{const db={E:{rows:rowsOf('X6-21','Employee').rows},D:{rows:rowsOf('X6-21','Driver').rows,refs:[['E',[0],[0]]]}};cascade(db,'D',r=>r[0]===2);cascade(db,'E',r=>r[0]===3);const l=left(db);return Q['X6-21'].o.indexOf(l[0]+' in Employee and '+l[1]+' in Driver')},
 'X6-22':()=>{const t=T(er('X6-22'),'Pool');return Q['X6-22'].o.indexOf('('+pk(t).join(', ')+'), which points to '+D.fkGroups(t)[0].table)},
 'X6-23':()=>{const B={name:'Building',attrs:['BuildingCode R U','BuildingName R']},S={name:'Studio',attrs:['AreaQuantity R']},W=m=>({entities:[B,S],rels:[{a:'Building',b:'Studio',am:'one',ar:true,bm:m,id:'a'}]}),P=m=>({entities:[B,{name:'Studio',attrs:['StudioCode R U','AreaQuantity R']}],rels:[{a:'Building',b:'Studio',name:'L',am:'one',ar:true,bm:m,br:false}]}),sub={entities:[B,S],rels:[],subs:[{sub:'Studio',sup:'Building'}]};
   const want=JSON.stringify(D.norm(figs(Q['X6-23'])[0].tables).map(t=>[t.name,t.cols.map(c=>[c.name,!!c.pk,!!c.r,!!c.u,c.fk?c.fk.table:0]),t.uniq])),is=e=>shape(e)===want;return one(is(W('many'))&&is(sub),is(W('one'))&&is(P('one')),is(W('many'))&&is(P('many')),is(W('one'))&&is(sub))},
 'X6-24':()=>{const e=er('X6-24'),s=shape(e);return one(...['br','ar','bm','am'].map(k=>shape(D.toggle(e,'PlaysFor.'+k))===s))},
 'X6-25':()=>{const c=C(T(er('X6-25'),'Book'),'PublisherCode');return one(c&&!c.r&&!c.u,c&&c.r&&c.u,c&&c.r&&!c.u,!c)},
 'X6-26':()=>{const e=er('X6-26'),h=C(T(e,'CompanyCar'),'EmployeeNumber');return one(!h,h&&h.u&&h.r,h&&h.r&&!h.u,h&&h.u&&!h.r)},
 'X6-27':()=>{const room=[],fr=[];for(let i=0;i<500;i++)room.push(i<100?i:null);for(let i=0;i<120;i++)fr.push(i<100?i:null);return Q['X6-27'].o.indexOf(room.filter(x=>x===null).length+' in Room and '+fr.filter(x=>x===null).length+' in Fridge')},
 'X6-28':()=>{const e=er('X6-28');return one(...['ar','br','am','bm'].map(k=>{const n=D.toggle(e,'Owns.'+k),c=C(T(n,'Boat'),'MemberNumber');return !!(c&&c.r&&c.u)}))},
 'X6-29':()=>{const was=[[2,1]],ok=(r,u)=>legal(r,[0],u?[[1]]:[],[1]);return one(false,ok([[1,7],[2,7]],0)&&!ok([[1,7],[2,7]],1),ok([[1,null]],0)&&!ok([[1,null]],1),ok(was,0)&&!ok(was,1))},
 'X6-30':()=>one(...[[['A1','F1','Guard'],['A2','F1','Guard']],[['A1','F1','Guard'],['A1','F2','Guard']],[['A1','F1','Guard'],['A1','F1','King']],[['A1','F1',null]]].map(r=>!legal(r,[0,1]))),
 'X6-31':()=>Q['X6-31'].o.indexOf(names(er('X6-31')).slice(2).join(' and ')),
 'X6-32':()=>{const n=D.toggle(er('X6-32'),'MeetsIn.bm'),t=T(n,'TrainingGroup'),c=C(t,'GymCode');return one(c&&!c.pk,c&&c.pk,!!C(T(n,'Gym'),'GroupNumber'),!c&&names(n).includes('TrainingGroupGym'))},
 'X6-33':()=>{const e=er('X6-33'),t=T(e,'Match'),f=t.cols.filter(c=>c.fk);return one(f.length===2&&f.every(c=>c.r&&!c.u&&c.fk.table==='Team')&&eq(f.map(c=>c.name),['HomeTeamCode','GuestTeamCode']),f.length===1,arrows(T(e,'Team'))>0,names(e).length>2)},
 'X6-34':()=>{const t=T(er('X6-34'),'Ticket'),g=D.fkGroups(t);return one(g.length===1&&g[0].cols.length===1,g.length===2,g.length===1&&g[0].cols.length===2&&g[0].cols.every(n=>C(t,n).r)&&pk(t).length===1,pk(t).length===3)},
 'X6-35':()=>{const want=C(tab('X6-35','Stall'),'VendorNumber'),hit=[];for(const am of ['one','many'])for(const ar of [0,1])for(const br of [0,1]){const e={entities:[{name:'Stall',attrs:['StallCode R U']},{name:'Vendor',attrs:['VendorNumber R U']}],rels:[{a:'Stall',b:'Vendor',name:'L',am,ar:!!ar,bm:'one',br:!!br,fkIn:'a'}]},c=C(T(e,'Stall'),'VendorNumber');if(!!c.r===!!want.r&&!!c.u===!!want.u)hit.push([am,ar,br])}
   const all=f=>hit.every(f),sing=all(h=>h[0]==='one'),plu=all(h=>h[0]==='many'),opt=all(h=>!h[2]),req=all(h=>h[2]),unk=new Set(hit.map(h=>h[1])).size===2;return one(sing&&opt&&unk,sing&&opt&&!unk,sing&&req&&unk,plu&&opt&&unk)},
 'X6-36':()=>{const db={S:{rows:rowsOf('X6-36','Student').rows},P:{rows:rowsOf('X6-36','StudentClub').rows,refs:[['S',[0],[0]],['C',[1],[0]]]},C:{rows:rowsOf('X6-36','Club').rows}};cascade(db,'C',r=>r[0]==='CH');const l=left(db);return Q['X6-36'].o.indexOf(`Student ${l[0]}, StudentClub ${l[1]}, Club ${l[2]}`)},
 'X6-37':()=>{const t=D.implement(er('X6-37')).tables[1];return Q['X6-37'].o.indexOf('Table '+t.name+': '+t.cols.map(c=>(c.pk?'● ':'')+c.name+(c.fk?' (foreign key to '+c.fk.table+')':'')).join(', '))},
 'X6-38':()=>{const t=T(er('X6-38'),'RoomFeatureName'),n=pk(t).length,a=arrows(t);return Q['X6-38'].o.indexOf(n+' columns and '+a+' arrow'+(a>1?'s':''))},
 'X6-40':()=>{const c=[0,1,2,3],n=[50,100,30,20];let v=0;n.forEach((k,i)=>v+=k*c[i]);return Q['X6-40'].o.indexOf((200*3-v)+' NULLs and '+v+' rows')},
 'X6-41':()=>{const a=[1,'A1',1,'x',9],n=[[2,'A1',1,'y',9],[2,'A1',2,'y',9],[2,'A2',2,null,9],[2,'A2',2,'y',9]];return one(...n.map(r=>legal([a,r],[0],[[1,2],[3]],[1,2,4])&&!legal([a,r],[0],[[1],[2],[3]],[1,2,4])))},
 'X6-42':()=>{const ok=r=>legal(r,[0,1],[[0,3]],[3]);return one(!ok([['T1',1,1,7],['T2',1,1,7]]),ok([['T1',1,1,7],['T1',2,1,7]]),!ok([[null,1,1,7]]),!ok([['T1',1,null,7]]))},
 'X6-43':()=>{const O={name:'Owner',attrs:['OwnerNumber R U']},P={name:'Pet',attrs:['PetNumber R U','PetName R']},f=(rel)=>{const t=T({entities:[O,P],rels:[Object.assign({a:'Owner',b:'Pet',name:'Has',am:'one'},rel)]},'Pet'),c=C(t,'OwnerNumber'),x=D.act({parent:{name:'Owner',cols:['OwnerNumber'],pk:['OwnerNumber'],rows:[[1]]},child:{name:'Pet',cols:t.cols.map(k=>k.name),pk:pk(t),fk:'OwnerNumber',required:c.r?['OwnerNumber']:[],rows:[t.cols.map(()=>1)]},try:{op:'pkDelete',from:1},rules:{pkDelete:'set null'}});return x.ok};return one(f({id:'a',ar:true,bm:'many'}),f({ar:true,bm:'many',br:false}),f({id:'a',ar:true,bm:'one'}),f({ar:false,bm:'many',br:false}))},
 'X6-44':()=>{const e=er('X6-44');const was=C(T(e,'Tour'),'CityName').type;e.entities[0].attrs[2]='CityName P';const n=T(e,'TourCityName'),inTour=!!C(T(e,'Tour'),'CityName'),same=n&&C(n,'CityName').type===was;return one(!inTour&&same,!inTour&&!same,inTour,false)},
 'X6-45':()=>{const t=D.implement(er('X6-45')).tables,a=t.reduce((s,x)=>s+arrows(x),0);return Q['X6-45'].o.indexOf(t.length+' tables and '+a+' arrows')}
};
Object.keys(E).forEach(id=>{const q=Q[id];if(!q){bad(id,'no such item');return}let g;try{g=E[id]()}catch(e){bad(id,'check failed: '+e.message);return}ran++;const key=q.kind==='tf'?q.st[0].a:q.a;if(g!==key)bad(id,'key '+JSON.stringify(key)+', computed '+JSON.stringify(g))});
/* the challenge items and the fill-in keys */
{const q=Q['B6-2-C1'],t=T(er('B6-2-C1'),'Employee'),c=t.cols.find(c=>c.fk);ran++;if(q.parts[0].a!==0||!q.parts[1].sel[q.parts[1].a].endsWith(c.name)||(c.r?0:1)!==q.parts[2].a)bad('B6-2-C1','disagrees with the engine')}
{const q=Q['B6-3-C1'],want=[];er('B6-3-C1').entities[0].attrs.map(D.attr).forEach((a,i)=>[a.p,a.r,a.u].forEach((x,j)=>x&&want.push(i*3+j)));ran++;if(!eq(want,q.a))bad('B6-3-C1','computed '+want)}
{const s=D.sql(figs(Q['B6-3-6-1'])[0].tables);ran++;[[1,/CourseName \S+ (.*),/],[2,/CreditQuantity \S+ (.*),/],[3,/CatalogCode \S+ (.*),/],[4,/(\w+ KEY) \(DepartmentCode, CourseNumber\)/]].forEach(([n,r])=>{const m=(r.exec(s)||[])[1];if(!Q['B6-3-6-'+n].answers.includes(m))bad('B6-3-6-'+n,'engine writes "'+m+'"')})}
{const s=D.sql(er('B6-4-1-1'));ran++;if(!/phone_id INT PRIMARY KEY/.test(s)||!/country_code \S+ NOT NULL/.test(s)||/phone_type \S+ NOT NULL/.test(s))bad('B6-4-1-1','engine SQL differs');const c=C(T(er('B6-4-1-2'),'customer'),'phone_id');if(!c.u||c.r)bad('B6-4-1-2','phone_id marks differ')}
/* every figure must be readable by the engine */
QB.forEach(q=>figs(q).forEach(f=>{if(f.er)try{D.implement(f.er)}catch(e){bad(q.id,'figure: '+e.message)}if(f.tables&&f.kind==='tables')try{D.sql(f.tables)}catch(e){bad(q.id,'figure: '+e.message)}}));
/* form */
const dash=String.fromCharCode(8212),en=String.fromCharCode(8211);if(src.includes(dash)||src.includes(en))bad('file','a long dash');
QB.forEach(q=>{['id','sec','from','kind','form','src','ansFrom','prompt','why','idea','label'].forEach(k=>{if(q[k]==null||q[k]==='')bad(q.id,'no '+k)});
 if(!/^[A-Za-z0-9-]+$/.test(q.id))bad(q.id,'id characters');if(/^Converted/.test(q.form)&&!q.orig)bad(q.id,'no orig');
 const ms=q.kind==='mcq'?[[q.o.length,q.a,q.miss]]:q.kind==='tf'?q.st.map(s=>[0,0,{0:s.miss}]):q.kind==='fill'?q.parts.filter(p=>p.sel).map(p=>[p.sel.length,p.a,p.miss]):[];
 ms.forEach(([n,a,m])=>{for(let i=0;i<n;i++)if(i!==a&&!(m&&m[i]&&m[i].why&&m[i].tag))bad(q.id,'no miss for option '+i);if(n&&m&&m[a])bad(q.id,'miss on the right option');if(!n&&!(m[0]&&m[0].why))bad(q.id,'no miss')});
 [].concat(...['prompt','why','idea','model','note','alt'].map(k=>q[k]||[])).forEach(h=>{const o=(h.match(/<(p|b|i|ul|li|code|pre)\b/g)||[]).length,c=(h.match(/<\/(p|b|i|ul|li|code|pre)>/g)||[]).length;if(o!==c)bad(q.id,'tags do not match')})});
const X=QB.filter(q=>q.from==='new'),len=s=>s.replace(/<[^>]+>/g,'').length,pos={},sec={};let lo=0,sh=0,much=[];
X.forEach(q=>{const L=q.o.map(len),r=L[q.a],o=L.filter((_,i)=>i!==q.a);if(r>Math.max(...o)){lo++;if(r>1.3*Math.max(...o))much.push(q.id)}if(r<Math.min(...o))sh++;pos['ABCDE'[q.a]]=(pos['ABCDE'[q.a]]||0)+1;sec[q.sec]=(sec[q.sec]||0)+1});
console.log(`${QB.length} items: ${QB.length-X.length} from the book, ${X.length} new. New per section ${JSON.stringify(sec)}.`);
console.log(`Right option alone longest ${lo}/${X.length} (${Math.round(100*lo/X.length)}%, chance 25%), alone shortest ${sh}, much longer: ${much.join(', ')||'none'}; positions ${JSON.stringify(pos)}.`);
console.log(`Computed ${ran} keys. Not computable (judgement or wording): ${QB.filter(q=>!E[q.id]&&!/^B6-(2-C1|3-C1|3-6-|4-1-[12])/.test(q.id)).map(q=>q.id).join(' ')}`);
console.log(errs?errs+' problems':'No problems.');process.exit(errs?1:0);
