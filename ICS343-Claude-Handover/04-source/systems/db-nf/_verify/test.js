/* node systems/db-nf/_verify/test.js [x]: chapter 7 facts, computed. x prints the verdict sentences. */
var X=require('../engine.js'),fs=require('fs'),path=require('path'),n=0,bad=0,say=process.argv[2]==='x';
function ok(c,m){n++;if(!c){bad++;console.log('FAIL',m)}}
function eq(a,b,m){a=JSON.stringify(a);b=JSON.stringify(b);ok(a===b,m+'\n  got  '+a+'\n  want '+b)}
/* the real chapter data: widgets.js is run with a recorder in place of the figures */
var AFTER={},CALL={},K={use:function(){return new Proxy({},{get:function(_,k){return function(h,o){CALL[h.id]={kind:k,o:o}}}})}},document={getElementById:function(id){return {id:id}}};
var T=new Function('K','AFTER','document',fs.readFileSync(path.join(__dirname,'../../../courses/db321/ch7/widgets.js'),'utf8')+';return {B:ch7_B,B2:ch7_B2,C:ch7_C,E:ch7_E,T:ch7_T,R:ch7_R,G:ch7_G,S:ch7_S}')(K,AFTER,document);
Object.keys(AFTER).forEach(function(k){AFTER[k]()});ok(Object.keys(CALL).length===Object.keys(AFTER).length,'every hook draws');
function ks(t){return X.keys(t).map(function(k){return k.slice().sort().join('+')}).sort()}
function top(t,pk){return X.highest(t,pk).form}
eq(ks(T.B),['FlightCode+PassengerNumber'],'Booking keys');eq(X.nonkey(T.B),['PassengerName','FareClass','BoardingZoneNumber'],'Booking non-key');ok(top(T.B)==='1','Booking first');ok(top(T.B2)==='2','Booking without the name: second');
eq(ks(T.E),['EmployeeID','LicenseNumber+PostalCode','LicenseNumber+State'],'Employee has three keys');eq(X.nonkey(T.E),['Name'],'Employee non-key');ok(X.judge(T.E,'3').ok&&!X.judge(T.E,'bc').ok,'Employee third, not Boyce-Codd');
eq(ks(T.C),['CourseCode','CourseName+DepartmentCode'],'Course keys');eq(X.nonkey(T.C),['DepartmentChair'],'Course non-key');ok(X.judge(T.C,'2',['CourseCode']).ok,'Course second with CourseCode');ok(!X.judge(T.C,'2',['DepartmentCode','CourseName']).ok,'Course not second with the pair');
[['CourseCode'],['DepartmentCode','CourseName']].forEach(function(p){ok(!X.judge(T.C,'3',p).ok&&!X.judge(T.C,'bc',p).ok,'Course third verdict does not depend on the primary key')});
eq(ks(T.T),['EmployeeID+ProjectName','EmployeeID+TaskName'],'EmployeeProjectTask keys');eq(X.nonkey(T.T),[],'no non-key column');ok(top(T.T)==='3','EmployeeProjectTask third');
eq(ks(T.R),['CourseNumber+StudentID+Term','RegistrationCode'],'Registration keys');ok(top(T.R)==='2','Registration second');ok(top(T.R,['StudentID','CourseNumber','Term'])==='1','Registration first with the other key');
ok(ks(T.S).indexOf('ProfessorID+StudentID+Term')>=0&&ks(T.S).length===2,'StudentCourse keys '+ks(T.S));ok(top(T.S)==='1','StudentCourse first');eq(ks(T.G),['PlateNumber+RepairDate','RepairID'],'Repair keys');
var Sh={name:'Shipment',cols:['T','O','P','PN','Sh','SN'],pk:['T'],rows:[],deps:['T -> O,P,Sh','O,P -> T','P -> PN','Sh -> SN']};ok(top(Sh)==='2'&&top(Sh,['O','P'])==='1','Shipment depends on the primary key');
ok(top({cols:['A','B','C','D'],pk:['A','B'],rows:[],deps:['A,B -> C','C -> D']})==='2','transitive');
var thru={cols:['A','B','C','D'],pk:['A','B'],rows:[],deps:['A -> C','C -> A','C -> D']},v=X.judge(thru,'2');ok(!v.ok&&v.breaks[0].l.join()==='A'&&v.breaks[0].r.join()==='D','a part decides D through a key column');
/* every rule of the chapter holds in its rows; keys are unique in the rows */
Object.keys(T).forEach(function(k){var t=T[k];X.deps(t).forEach(function(d){ok(X.holds(t,d),t.name+' rows break '+X.show(d))});X.keys(t).forEach(function(q){ok(!X.twins(t,q).length,t.name+' rows repeat '+q)});ok(X.keys(t).some(function(q){return q.slice().sort().join()===t.pk.slice().sort().join()}),t.name+' primary key is a candidate key')});
/* splits: nothing lost, nothing added, and the printed labels are the computed forms */
var L={'first normal form':'1','second normal form':'2','third normal form':'3','Boyce-Codd normal form':'bc'};
Object.keys(CALL).forEach(function(id){var c=CALL[id];if(c.kind!=='split')return;var st=X.stages(c.o),t=c.o.table;st.forEach(function(s,i){eq(X.reorder(X.joinAll(s.tables),t.cols).sort(),t.rows.slice().sort(),id+' stage '+i+' joins back');/* the last label may name a lower form than the one reached, which is still true */
    if(c.o.labels)ok(i===st.length-1?X.ORDER.indexOf(X.lowest(s.tables))>=X.ORDER.indexOf(L[c.o.labels[i]]):X.lowest(s.tables)===L[c.o.labels[i]],id+' stage '+i+' is '+X.lowest(s.tables)+', label '+c.o.labels[i])});
  if(id!=='ch7-second')ok(X.lowest(st[st.length-1].tables)==='bc',id+' ends in Boyce-Codd');if(say)console.log(id,JSON.stringify(st[st.length-1].tables.map(function(x){return [x.name,x.cols,x.pk,x.rows.length]})),JSON.stringify(X.links(st[st.length-1].tables)))});
var m=CALL['ch7-denorm'].o;eq(X.reorder(X.joinAll(m.parts),m.into.cols).sort(),m.into.rows.slice().sort(),'merge gives the wide table');
var w=CALL['ch7-lossy'].o,z=X.lossy(w.table,w.left,w.right);ok(z.wrong.length>0&&z.rows.length-z.wrong.length===w.table.rows.length,'the wrong split keeps every true row and adds false ones');if(say)console.log('lossy',JSON.stringify(z));
/* rows against arrows */
ok(!X.holds(T.B,'BoardingZoneNumber -> FareClass')&&X.holds(T.B,'PassengerName -> PassengerNumber')&&!X.promised(T.B,'PassengerName -> PassengerNumber'),'name to number: in the rows, not promised');
ok(!X.holds(T.B,'PassengerNumber -> FareClass')&&!X.holds(T.B,'FlightCode -> FareClass')&&X.holds(T.B,'PassengerNumber,FlightCode -> FareClass'),'two on the left');
var E2=X.split(T.E,{dep:'PostalCode -> State',to:'Zip'}).rest;eq(ks(E2),['EmployeeID','LicenseNumber+PostalCode'],'Employee without State');ok(top(E2)==='bc','Employee without State is Boyce-Codd');
/* the ladder, all combinations */
function lad(on){return {name:'T',cols:['A','B','C','D'],pk:['A','B'],rows:[],deps:['A,B -> C,D'].concat(on)}}
var A=['B -> D','C -> D','D -> B'];eq(A.map(function(a){return top(lad([a]))}),['1','2','3'],'one arrow at a time');ok(top(lad([]))==='bc','no extra arrow');
for(var q=0;q<8;q++){var on=A.filter(function(_,i){return q>>i&1}),h=X.highest(lad(on));if(say)console.log(on.join('; ')||'none','=>',h.form,'keys',ks(lad(on)).join(' '))}
if(say)[[T.C,'2',['DepartmentCode','CourseName']],[T.C,'3'],[T.E,'3'],[T.E,'bc'],[T.B,'2']].forEach(function(a){X.judge.apply(null,a).items.forEach(function(i){console.log(a[1],X.show(i),'|',i.state,'|',i.why)})});
console.log('db-nf: '+(n-bad)+' of '+n+' checks ok');process.exit(bad?1:0);
