/* node systems/db-kit/_verify/test.js : every static figure of chapter 6 from its ER data, the SQL, all 16 mark combinations, data rows */
const E=require('../engine.js'),as=require('assert');let n=0;const eq=(a,b,m)=>{n++;as.deepStrictEqual(a,b,m)},ok=(x,m)=>{n++;as.ok(x,m)};
// '*Name' = primary key, flags, '>Table.Column' = foreign key, [a,b]U = bracket
const show=er=>{const o={};E.implement(er).tables.forEach(t=>{o[t.name]=t.cols.map(c=>(c.pk?'*':'')+c.name+(c.r?' R':'')+(c.u?' U':'')+(c.fk?' >'+c.fk.table+'.'+c.fk.col+(c.fk.onDelete?' '+c.fk.onDelete+'/'+c.fk.onUpdate:''):'')).concat(t.uniq.map(u=>'['+u+']U'))});return o};
const CC=' CASCADE/CASCADE',Airport={name:'Airport',attrs:['AirportCode R U','AirportName']},Fl={name:'Flight',attrs:['FlightNumber R','AirlineCode R','DepartureTime'],uniq:[['FlightNumber','AirlineCode']]};
// 6.1.1 Part (primary key drawn first, R and U gone, the other marks stay)
eq(show({entities:[{name:'Part',attrs:['PartName R U','PartCode R','PartSize R','PartNumber R U'],uniq:[['PartCode','PartSize']]}]}),{Part:['*PartNumber','PartName R U','PartCode R','PartSize R','[PartCode,PartSize]U']});
// 6.1.3 Passenger, artificial key
eq(show({entities:[{name:'Passenger',pk:['PassengerKey'],attrs:['FullName R','RewardsNumber U','IdentificationNumber R','IdentificationType R'],uniq:[['IdentificationNumber','IdentificationType']]}]}),{Passenger:['*PassengerKey','FullName R','RewardsNumber U','IdentificationNumber R','IdentificationType R','[IdentificationNumber,IdentificationType]U']});
eq(show({entities:[{name:'Visitor',attrs:['FullName R']}]}),{Visitor:['*VisitorKey','FullName R']});
// 6.1.5 Project and Task, plural then singular
const task=m=>({entities:[{name:'Project',attrs:['ProjectCode R U','ProjectName R']},{name:'Task',attrs:['TaskNumber R','TaskName R']}],rels:[{a:'Project',b:'Task',id:'a',bm:m}]});
eq(show(task('many')),{Project:['*ProjectCode','ProjectName R'],Task:['*ProjectCode >Project.ProjectCode'+CC,'*TaskNumber','TaskName R']});
eq(show(task('one')).Task,['*ProjectCode >Project.ProjectCode'+CC,'TaskNumber R','TaskName R']);eq(show(task()).Task,show(task('many')).Task);
// 6.1.6 Booking with and without the third column
const book=x=>({entities:[{name:'Flight',attrs:['FlightCode R U','AirlineCode R']},{name:'Booking',attrs:['FareClass R']},{name:'Passenger',attrs:['PassengerKey R U','PassengerName R']}],rels:[{a:'Flight',b:'Booking',id:'a',bm:'many'},{a:'Booking',b:'Passenger',id:'b',am:'many',extraKey:x}]});
eq(show(book('BookingNumber')),{Flight:['*FlightCode','AirlineCode R'],Booking:['*FlightCode >Flight.FlightCode'+CC,'*PassengerKey >Passenger.PassengerKey'+CC,'*BookingNumber','FareClass R'],Passenger:['*PassengerKey','PassengerName R']});
eq(show(book()).Booking,['*FlightCode >Flight.FlightCode'+CC,'*PassengerKey >Passenger.PassengerKey'+CC,'FareClass R']);
// 6.1.7 Runway
eq(show({entities:[Airport,{name:'Runway',attrs:['RunwayNumber R','RunwayName','LengthMeters R','DirectionCode R','FederalRunwayCode R U']}],rels:[{a:'Airport',b:'Runway',id:'a',bm:'many'}]}).Runway.slice(0,2),['*AirportCode >Airport.AirportCode'+CC,'*RunwayNumber']);
// a weak parent: Bed copies the whole key of Room as one foreign key, whatever the order of the entities
for(const f of [x=>x,x=>x.reverse()]){const ch={entities:f([{name:'Building',attrs:['BuildingCode R U']},{name:'Room',attrs:['RoomNumber R']},{name:'Bed',attrs:['BedNumber R','BedType']}]),rels:[{a:'Building',b:'Room',id:'a',bm:'many'},{a:'Room',b:'Bed',id:'a',bm:'many'}]};
  eq(show(ch).Bed,['*BuildingCode >Room.BuildingCode'+CC,'*RoomNumber >Room.RoomNumber'+CC,'*BedNumber','BedType']);const bed=E.implement(ch).tables.find(t=>t.name==='Bed');eq(E.fkGroups(bed).map(g=>[g.cols,g.refs]),[[['BuildingCode','RoomNumber'],['BuildingCode','RoomNumber']]]);
  ok(E.sql(ch).includes('FOREIGN KEY (BuildingCode, RoomNumber)\n    REFERENCES Room(BuildingCode, RoomNumber)'))}
// 6.1.8 subtype, and a subtype of a subtype
eq(show({entities:[{name:'Passenger',attrs:['PassengerKey R U','FullName R','RewardsNumber U']},{name:'RewardsPassenger',attrs:['EliteStatusCode R','MileageQuantity R']}],subs:[{sub:'RewardsPassenger',sup:'Passenger'}]}),{Passenger:['*PassengerKey','FullName R','RewardsNumber U'],RewardsPassenger:['*PassengerKey >Passenger.PassengerKey'+CC,'EliteStatusCode R','MileageQuantity R']});
eq(show({entities:[{name:'C',attrs:[]},{name:'B',attrs:[]},{name:'A',attrs:['AID R U']}],subs:[{sub:'C',sup:'B'},{sub:'B',sup:'A'}]}).C,['*AID >B.AID'+CC]);
// 6.2.1 many-one, from either end, and the optional case
const arr={entities:[Fl,Airport],rels:[{a:'Flight',b:'Airport',name:'ArrivesAt',am:'many',ar:false,bm:'one',br:true,prefix:'Arrival'}]};
eq(show(arr),{Flight:['*FlightNumber','*AirlineCode','DepartureTime','ArrivalAirportCode R >Airport.AirportCode'],Airport:['*AirportCode','AirportName']});
// 6.2.2 AssignedTo: Aircraft optional
eq(show({entities:[{name:'Aircraft',attrs:['AircraftCode R U','AircraftType']},Fl],rels:[{a:'Aircraft',b:'Flight',name:'AssignedTo',am:'one',ar:false,bm:'many',br:false,prefix:'Assigned'}]}).Flight[3],'AssignedAircraftCode >Aircraft.AircraftCode');
// 6.2.3 one-one (fkIn given and worked out), 6.2.4 PassengerContact
const addr=f=>({entities:[Airport,{name:'Address',attrs:['AddressID R U','StreetName','CityName','PostalCode']}],rels:[{a:'Airport',b:'Address',name:'LocatedAt',am:'one',ar:false,bm:'one',br:true,prefix:'Airport',fkIn:f}]});
eq(show(addr('a')),{Airport:['*AirportCode','AirportName','AirportAddressID R U >Address.AddressID'],Address:['*AddressID','StreetName','CityName','PostalCode']});eq(show(addr()),show(addr('a')));
eq(show({entities:[{name:'Passenger',attrs:['PassengerKey R U','PassengerName']},{name:'PassengerContact',attrs:['ContactNumber R U','ContactName','ContactPhoneNumber']}],rels:[{a:'Passenger',b:'PassengerContact',name:'Provides',am:'one',ar:true,bm:'one',br:false}]}).PassengerContact[3],'PassengerKey R U >Passenger.PassengerKey');
// 6.2.5 many-many with an attribute, 6.2.6 credit cards
eq(show({entities:[{name:'Airline',attrs:['AirlineCode R U','AirlineName']},{name:'Flight',attrs:['FlightID R U','FlightDuration']}],rels:[{a:'Airline',b:'Flight',name:'Schedules',am:'many',bm:'many',attrs:['AirlineFlightNumber']}]}),{Airline:['*AirlineCode','AirlineName'],Flight:['*FlightID','FlightDuration'],AirlineFlight:['*AirlineCode >Airline.AirlineCode'+CC,'*FlightID >Flight.FlightID'+CC,'AirlineFlightNumber']});
eq(Object.keys(show({entities:[{name:'Passenger',attrs:['PassengerKey R U']},{name:'CreditCard',attrs:['CardNumber R U']}],rels:[{a:'Passenger',b:'CreditCard',name:'Owns',am:'many',ar:true,bm:'many',br:false}]})),['Passenger','CreditCard','PassengerCreditCard']);
// 6.2.1 challenge
eq(show({entities:[{name:'Employee',attrs:['EmployeeID R U']},{name:'Department',attrs:['DepartmentName R U']}],rels:[{a:'Employee',b:'Department',name:'IsAssignedTo',am:'many',ar:true,bm:'one',br:false,prefix:'Assigned'}]}).Employee[1],'AssignedDepartmentName >Department.DepartmentName');
// 6.3.1 plural attribute, both designs, and 6.3.2 with a composite key
const meal=x=>({entities:[Object.assign({name:'Flight',attrs:['FlightNumber R U','AirlineCode','DepartureTime','MealType P']},x)]});
eq(show(meal({names:{MealType:'FlightMeal'}})),{Flight:['*FlightNumber','AirlineCode','DepartureTime'],FlightMeal:['*FlightNumber >Flight.FlightNumber'+CC,'*MealType']});eq(Object.keys(show(meal()))[1],'FlightMealType');
eq(show(meal({fixed:{MealType:3}})),{Flight:['*FlightNumber','AirlineCode','DepartureTime','Meal1Type','Meal2Type','Meal3Type']});
const bu={entities:[{name:'Booking',attrs:['FlightNumber R','PassengerKey R','SeatNumber','UpdateTime P'],uniq:[['FlightNumber','PassengerKey']],types:{UpdateTime:'DATETIME'}}]};
eq(show(bu).BookingUpdateTime,['*FlightNumber >Booking.FlightNumber'+CC,'*PassengerKey >Booking.PassengerKey'+CC,'*UpdateTime']);
ok(/FOREIGN KEY \(FlightNumber, PassengerKey\)\n    REFERENCES Booking\(FlightNumber, PassengerKey\)/.test(E.sql(bu)));ok(/UpdateTime DATETIME/.test(E.sql(bu)));
// self relationships never repeat a column name
const emp=m=>show({entities:[{name:'Employee',attrs:['EmployeeID R U']}],rels:[{a:'Employee',b:'Employee',name:'Manages',am:'many',bm:m}]});
eq(emp('one').Employee[1],'ManagesEmployeeID >Employee.EmployeeID');eq(emp('many').EmployeeEmployee.length,2);
// SQL of 6.3.3, 6.3.5 and 6.3.6
eq(E.sql({entities:[{name:'Airport',attrs:['AirportCode','AirportName','CountryCode','CityName'],pk:[]}]},{only:'types'}),'CREATE TABLE Airport (\n  AirportCode CHAR(3),\n  AirportName VARCHAR(30),\n  CountryCode CHAR(3),\n  CityName VARCHAR(30)\n);');
eq(E.sql({entities:[{name:'Passenger',pk:['PassengerKey'],attrs:['FullName R','RewardsNumber U','BirthDate','IDNumber','IDType'],uniq:[['IDNumber','IDType']]}]}),'CREATE TABLE Passenger (\n  PassengerKey INT PRIMARY KEY,\n  FullName VARCHAR(30) NOT NULL,\n  RewardsNumber INT UNIQUE,\n  BirthDate DATE,\n  IDNumber INT,\n  IDType CHAR(1),\n  UNIQUE (IDNumber, IDType)\n);');
eq(E.sql([{name:'Course',cols:['*DepartmentCode','*CourseNumber','CourseName U',{name:'CreditQuantity',r:true,type:'TINYINT'},'CatalogCode R U']}]),'CREATE TABLE Course (\n  DepartmentCode CHAR(3),\n  CourseNumber INT,\n  CourseName VARCHAR(30) UNIQUE,\n  CreditQuantity TINYINT NOT NULL,\n  CatalogCode CHAR(3) NOT NULL UNIQUE,\n  PRIMARY KEY (DepartmentCode, CourseNumber)\n);');
ok(E.sql(arr).indexOf('TABLE Airport')<E.sql(arr).indexOf('TABLE Flight'),'the referenced table is created first');
// all 16 combinations of Doctor and Clinic, and every single press between them
const doc=(am,ar,bm,br)=>({entities:[{name:'Doctor',attrs:['DoctorID R U','DoctorName R']},{name:'Clinic',attrs:['ClinicCode R U','CityName']}],rels:[{a:'Doctor',b:'Clinic',name:'WorksIn',am,ar,bm,br,fkIn:'a',prefix:'Work'}]}),lines=new Set();
for(const am of['one','many'])for(const bm of['one','many'])for(const ar of[true,false])for(const br of[true,false]){const er=doc(am,ar,bm,br),s=show(er),t=Object.keys(s),R=x=>x?' R':'';
  if(am==='many'&&bm==='many')eq(s.DoctorClinic,['*DoctorID >Doctor.DoctorID'+CC,'*ClinicCode >Clinic.ClinicCode'+CC]);
  else if(bm==='many'){eq(t.length,2);eq(s.Clinic[2],'WorkDoctorID'+R(ar)+' >Doctor.DoctorID');eq(s.Doctor.length,2)}
  else{eq(s.Doctor[2],'WorkClinicCode'+R(br)+(am==='one'?' U':'')+' >Clinic.ClinicCode');eq(s.Clinic.length,2)}
  for(const k of['am','ar','bm','br']){const a=E.toggle(er,'WorksIn.'+k),w=E.explain(er,a,'WorksIn.'+k),same=E.sql(er)===E.sql(a);lines.add(w);eq(/^Nothing changes/.test(w),same,k+' '+JSON.stringify(er.rels[0])+w);ok(!/\u2014|undefined/.test(w)&&/[.]$/.test(w));if(process.argv[2])console.log([am,ar,bm,br,k].join(' '),'|',w)}}
eq(E.reads(doc('many',false,'one',true),'Doctor'),'Each doctor has exactly one clinic.');
ok(/whole primary key/.test(E.explain(task('many'),E.toggle(task('many'),'Project-Task.bm'),'Project-Task.bm')));
// data rows: twins and the four actions
eq(E.twins(['A','B'],[[1,2],[1,3],[1,2]],['A','B']),[[0,2]]);eq(E.twins(['A','B'],[[1,2],[1,3],[2,2]],['A']),[[0,1]]);
const P={name:'Project',cols:['ProjectCode','ProjectName'],pk:['ProjectCode'],rows:[['P7','x'],['P8','y']]},C={name:'Task',cols:['ProjectCode','TaskNumber'],pk:['ProjectCode','TaskNumber'],fk:'ProjectCode',rows:[['P7',1],['P7',2],['P8',1]]},go=(t,r,c)=>E.act({parent:P,child:Object.assign({},C,c),try:t,rules:r});
let a=go({op:'pkUpdate',from:'P7',to:'P9'},{pkUpdate:'cascade'});eq([a.ok,a.parent.rows[0][0],a.child.rows.map(r=>r[0])],[true,'P9',['P9','P9','P8']]);
a=go({op:'pkDelete',from:'P8'},{pkDelete:'cascade'});eq([a.parent.off,a.child.off],[[1],[2]]);ok(!go({op:'pkDelete',from:'P7'},{pkDelete:'restrict'}).ok);
ok(!go({op:'pkDelete',from:'P7'},{pkDelete:'set null'}).ok,'a key column cannot be NULL');a=go({op:'pkDelete',from:'P7'},{pkDelete:'set null'},{pk:['TaskNumber']});eq(a.child.rows.map(r=>r[0]),['NULL','NULL','P8']);
a=go({op:'pkDelete',from:'P7'},{pkDelete:'set default'},{pk:['TaskNumber'],default:'P8'});eq(a.child.rows[0][0],'P8');ok(!go({op:'fkInsert',row:['P5',1]},{}).ok);ok(go({op:'fkInsert',row:['P8',2]},{}).ok);ok(!go({op:'fkUpdate',at:0,to:'P5'},{}).ok);
as.throws(()=>E.implement({entities:[Airport],rels:[{a:'Airport',b:'Nope'}]}),/not an entity/);n++;
console.log('db-kit: '+n+' checks ok, '+lines.size+' different sentences');
