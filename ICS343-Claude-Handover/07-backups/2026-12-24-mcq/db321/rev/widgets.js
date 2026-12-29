/* ICS 321 Review: figures, drawn by the systems of the chapters */
var rev_D=K.use('db-kit'),rev_N=K.use('db-nf'),rev_S=K.use('db-store'),rev_X=K.use('db-tx');
if(!document.getElementById('rev-css')){var rev_st=document.createElement('style');rev_st.id='rev-css';rev_st.textContent='.rev-fig{min-width:0}';document.head.appendChild(rev_st)}
function rev_go(id,sys,kind,o){return function(){var h=document.getElementById('rev-'+id);if(!h)return;if(sys===rev_S)sys.figure(h,Object.assign({kind:kind},o));else sys[kind](h,o)}}
var rev_ARR={entities:[{name:'Flight',attrs:['FlightNumber R','DepartureTime'],pk:['FlightNumber']},{name:'Airport',attrs:['AirportCode R','AirportName'],pk:['AirportCode']}],rels:[{a:'Flight',b:'Airport',name:'ArrivesAt',am:'many',ar:false,bm:'one',br:true,prefix:'Arrival'}]},
 rev_E={name:'Employee',cols:['EmployeeID','LicenseNumber','State','Name','PostalCode'],pk:['EmployeeID'],rows:[['489','AB7325','IL','Lisa Ellison','60415-1922'],['517','N3259211','CA','Sam Snead','94015-1648'],['600','B16629045','CA','Malia Efrenza','94015-1648'],['777','8242103','TX','Nadia Shah','78758-4414'],['929','8242103','NY','Maria Rodriguez','10028-4316'],['933','AX493200','NY','Jiho Chen','10028-4316']],deps:['EmployeeID -> LicenseNumber,State,Name,PostalCode','LicenseNumber,State -> EmployeeID','PostalCode -> State']},
 rev_KEYS=[{name:'RewardsPassenger',cols:['PassengerNumber','EliteStatus'],pk:['PassengerNumber'],rows:[['31','GLD'],['44','SLV']]},{name:'Task',cols:['ProjectCode','TaskNumber','TaskName'],pk:['ProjectCode','TaskNumber'],rows:[['P7','1','Draw plan'],['P7','2','Order steel']]},{name:'Enrolment',cols:['StudentID','CourseCode','Grade'],pk:['StudentID','CourseCode'],rows:[['8013','MATH240','B'],['8013','ARTS11','A']]}];
Object.assign(AFTER,{
rev_start:rev_go('start',rev_D,'rows',{tables:[{name:'Which word fits?',cols:['The case','One word','The other'],rows:[['A price is read twice and has changed','nonrepeatable read','phantom read'],['The index is on the sort column','primary index','primary key'],['A changed block is not on the disk yet','dirty block','dirty read'],['The arrow starts at a part of the key','breaks second form','breaks third form']],hit:[[0,1],[1,1],[2,1],[3,1]]}],say:'The marked word is the right one each time. The other is just as familiar.'}),
rev_fkkey:rev_go('fkkey',rev_D,'rows',{vary:[
 {label:'Whole key',tables:[{name:'Passenger',cols:['PassengerNumber','FullName'],pk:['PassengerNumber'],rows:[['31','Sara Ali'],['44','Omar Nasser']]},Object.assign({hit:[[0,0],[1,0]]},rev_KEYS[0])],say:'Each number can stand here only once, so a passenger has at most one row.'},
 {label:'With a column',tables:[{name:'Project',cols:['ProjectCode','ProjectName'],pk:['ProjectCode'],rows:[['P7','Bridge']]},Object.assign({hit:[[0,0],[1,0]]},rev_KEYS[1])],say:'P7 may repeat, and TaskNumber tells its tasks apart.'},
 {label:'Two foreign keys',tables:[Object.assign({hit:[[0,0],[1,0],[0,1],[1,1]]},rev_KEYS[2])],say:'Each row joins one student with one course. Grade depends on both and stays out of the key.'}]}),
rev_marks:rev_go('marks',rev_D,'bridge',{er:rev_ARR,edit:['ArrivesAt.am','ArrivesAt.bm','ArrivesAt.ar','ArrivesAt.br'],show:['tables']}),
rev_delete:rev_go('delete',rev_D,'rows',{vary:[
 {label:'Restrict',tables:[{name:'Airport',cols:['AirportCode'],pk:['AirportCode'],rows:[['DMM'],['RUH']],hit:[[0,0]]},{name:'Flight',cols:['FlightNumber','ArrivalAirportCode'],pk:['FlightNumber'],rows:[['501','DMM'],['620','RUH'],['77','DMM'],['91','DMM']]}],say:'Refused. DMM and all flights stay.'},
 {label:'Cascade',tables:[{name:'Airport',cols:['AirportCode'],pk:['AirportCode'],rows:[['DMM'],['RUH']],cut:[0]},{name:'Flight',cols:['FlightNumber','ArrivalAirportCode'],pk:['FlightNumber'],rows:[['501','DMM'],['620','RUH'],['77','DMM'],['91','DMM']],cut:[0,2,3]}],say:'DMM is deleted, and its three flights with it.'},
 {label:'Set null',tables:[{name:'Airport',cols:['AirportCode'],pk:['AirportCode'],rows:[['DMM'],['RUH']],cut:[0]},{name:'Flight',cols:['FlightNumber','ArrivalAirportCode'],pk:['FlightNumber'],rows:[['501','NULL'],['620','RUH'],['77','NULL'],['91','NULL']],hit:[[0,1],[2,1],[3,1]]}],say:'DMM is deleted. The flights stay without an airport.'}]}),
rev_arrow:rev_go('arrow',rev_N,'ladder',{cols:['A','B','C','D'],pk:['A','B'],toggles:['B -> D','C -> D','D -> B'],on:[]}),
rev_keys:rev_go('keys',rev_N,'keyparts',{tables:[rev_E],open:0}),
rev_axes:rev_go('axes',rev_S,'index',{on:'Airport',views:['dense','sparse']}),
rev_calc:rev_go('calc',rev_S,'cost',{rows:2e6,rowBytes:200,entry:20,blockBytes:8000}),
rev_primary:rev_go('primary',rev_S,'explain',{sql:'EXPLAIN SELECT Name FROM Member\nWHERE MemberID = (SELECT MemberID FROM Loan WHERE LoanID = 7);',sizes:{Member:500,Loan:9000},rows:[{select_type:'PRIMARY',table:'Member',type:'const',possible_keys:'PRIMARY',key:'PRIMARY',ref:'const',rows:'1',filtered:'100.00'},{select_type:'SUBQUERY',table:'Loan',type:'const',possible_keys:'PRIMARY',key:'PRIMARY',ref:'const',rows:'1',filtered:'100.00'}]}),
rev_timeline:rev_go('timeline',rev_X,'schedule',{init:{Price:900},reads:true,vary:[
 {label:'Dirty',ops:['T1: write Price = 800','T2: read Price','T1: rollback','T2: commit']},
 {label:'Nonrepeatable',ops:['T2: read Price','T1: write Price = 800','T1: commit','T2: read Price','T2: commit']},
 {label:'Strict',ops:['T1: write Price = 800','T1: commit','T2: read Price','T2: commit']}]}),
rev_pay:rev_go('pay',rev_X,'locks',{init:{X:1,Y:2},ops:['T1: read X','T2: read Y','T1: Y = X','T1: write Y','T2: X = Y','T2: write X','T1: commit','T2: commit'],ways:['strict','snapshot'],open:0,graph:true}),
rev_back:rev_go('back',rev_X,'log',{init:{X:9,Y:4},parts:['schedule','log'],ops:['T2: read Y','T1: read X','T2: Y = Y + 2','T2: write Y','save','T1: X = X / 3','T1: write X','T2: commit','crash']}),
rev_words:rev_go('words',rev_D,'rows',{tables:[{name:'One word, two meanings',cols:['Word','First meaning','Second meaning'],rows:[['cardinality','marks at the end of a line','different values in a column'],['dirty','read before the commit','block not on the disk yet'],['strict','locks kept to the end','no use of uncommitted data'],['consistent','all rules hold','two systems will agree']]}]}),
rev_numbers:rev_go('numbers',rev_D,'rows',{tables:[{name:'Sizes',cols:['Piece','Belongs to','Size'],rows:[['sector','magnetic disk','512 bytes or 4 KB'],['page','flash memory','2 to 16 KB'],['block','database','2 to 64 KB']]},{name:'Times',cols:['Medium','First byte','One gigabyte'],rows:[['flash memory','20 to 100 µs','about 1 s'],['magnetic disk','5,000 to 10,000 µs','5 to 20 s']]}]})
});

/* Fast revision: hide the answers of a table, tap a cell to see it */
if(!window.revHide){window.revHide=1;document.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('.d-hide,.d-cov td:not(:first-child)');if(!x)return;
 if(x.tagName==='TD'){x.classList.toggle('on');return}
 var on=x.getAttribute('aria-pressed')!=='true';x.setAttribute('aria-pressed',String(on));x.textContent=on?'Show the answers':'Hide the answers';
 x.parentNode.querySelectorAll('.d-t').forEach(function(t){t.classList.toggle('d-cov',on);t.querySelectorAll('td.on').forEach(function(c){c.classList.remove('on')})})})}
