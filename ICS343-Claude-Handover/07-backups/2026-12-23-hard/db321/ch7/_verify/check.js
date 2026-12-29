/* Second-method check of ../questions.js. Run from anywhere: node courses/db321/ch7/_verify/check.js
   M holds the dependencies of each table, written here from the rules in the question text and never read from questions.js.
   From them the code computes closures, candidate keys, non-key columns, normal forms, projections and lossless splits.
   Each entry of E returns the index it finds (or true/false, or a list). It never reads q.a. Then come the form counts. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../questions.js'),'utf8'),ctx={QB:[]};vm.createContext(ctx);vm.runInContext(src,ctx);
const QB=JSON.parse(JSON.stringify(ctx.QB)),Q={};let errs=0,ran=0;function bad(id,m){errs++;console.log('  !! '+id+': '+m)}
QB.forEach(q=>{if(Q[q.id])bad(q.id,'id twice');Q[q.id]=q});
const L=s=>Array.isArray(s)?s:s.split(/[ ,]+/).filter(Boolean),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const F=s=>s.split(';').map(x=>x.split('->').map(y=>L(y.trim()))).filter(x=>x.length===2);
const sub=(a,b)=>a.every(x=>b.includes(x)),same=(a,b)=>sub(a,b)&&sub(b,a);
const subsets=c=>{const r=[];for(let k=1;k<1<<c.length;k++)r.push(c.filter((_,i)=>k>>i&1));return r.sort((a,b)=>a.length-b.length)};
/* a model: {c columns, f arrows, pk} */
const T=(c,f,pk)=>({c:L(c),f:typeof f==='string'?F(f):f,pk:pk?L(pk):null});
const clo=(s,f)=>{s=L(s).slice();for(let go=1;go;){go=0;f.forEach(([l,r])=>{if(sub(l,s))r.forEach(x=>{if(!s.includes(x)){s.push(x);go=1}})})}return s};
const uniq=(t,s)=>sub(t.c,clo(s,t.f));
const keys=t=>{const k=[];subsets(t.c).forEach(s=>{if(uniq(t,s)&&!k.some(x=>sub(x,s)))k.push(s)});return k};
const isKey=(t,s)=>keys(t).some(k=>same(k,L(s)));
const non=t=>{const k=[].concat(...keys(t));return t.c.filter(x=>!k.includes(x))};
const holds=(t,l,r)=>sub(L(r),clo(l,t.f));
const second=(t,pk)=>{pk=L(pk||t.pk);if(!isKey(t,pk))throw Error('pk '+pk+' is not a candidate key');const n=non(t);return subsets(pk).filter(s=>s.length<pk.length).every(s=>!clo(s,t.f).some(x=>n.includes(x)))};
const third=t=>{const n=non(t);return subsets(t.c).every(s=>uniq(t,s)||!clo(s,t.f).some(x=>!s.includes(x)&&n.includes(x)))};
const bc=t=>subsets(t.c).every(s=>uniq(t,s)||clo(s,t.f).length===s.length);
/* index 0 first, 1 second, 2 third, 3 Boyce-Codd */
const form=(t,pk)=>!second(t,pk)?0:!third(t)?1:!bc(t)?2:3;
const minus=(t,cols)=>{cols=L(cols);return project(t,t.c.filter(x=>!cols.includes(x)))};
const project=(t,c)=>{c=L(c);return {c,f:subsets(c).map(s=>[s,clo(s,t.f).filter(x=>c.includes(x)&&!s.includes(x))]).filter(x=>x[1].length)}};
const plus=(t,f)=>({c:t.c,f:t.f.concat(F(f)),pk:t.pk});
/* chase: does joining the parts give back the table? */
const lossless=(t,parts)=>{let m=parts.map((p,i)=>t.c.map(x=>p.includes(x)?'a':'b'+i));for(let go=1;go;){go=0;t.f.forEach(([l,r])=>{for(let i=0;i<m.length;i++)for(let j=0;j<m.length;j++)if(i!==j&&l.every(x=>m[i][t.c.indexOf(x)]===m[j][t.c.indexOf(x)]))r.forEach(x=>{const k=t.c.indexOf(x),u=m[i][k],v=m[j][k];if(u!==v){const w=u==='a'||v==='a'?'a':u<v?u:v;m.forEach(row=>{if(row[k]===u||row[k]===v)row[k]=w});go=1}})})}return m.some(r=>r.every(x=>x==='a'))};
/* decomposition by the chapter's rule: one new table per non-unique deciding set */
const deciders=(t,list)=>list.filter(l=>!uniq(t,L(l)));
/* rows */
const figs=q=>[].concat(q.fig||[]),tab=(id,n)=>figs(Q[id]).map(f=>f.table).find(t=>!n||t.name===n);
const at=(t,r,c)=>L(c).map(x=>{const i=t.cols.indexOf(x);if(i<0)throw Error('no column '+x);return r[i]}).join('|');
const refuted=(t,l,r,rows)=>{rows=rows||t.rows;return rows.some(a=>rows.some(b=>at(t,a,l)===at(t,b,l)&&at(t,a,r)!==at(t,b,r)))};
const dup=(t,c)=>new Set(t.rows.map(r=>at(t,r,c))).size<t.rows.length;
const times=(t,c,v)=>t.rows.filter(r=>at(t,r,c)===v).length;
const one=(...b)=>{const h=b.map((x,i)=>x?i:-1).filter(i=>i>=0);return h.length===1?h[0]:'not one answer: '+h};
const opt=(id,s)=>Q[id].o.indexOf(s);
const setOpt=(id,ks)=>Q[id].o.findIndex(o=>{const g=(o.replace(/ only$/,'').match(/\([^)]*\)|\w+/g)||[]).filter(x=>x!=='and').map(x=>L(x.replace(/[()]/g,'')));return g.length===ks.length&&ks.every(k=>g.some(y=>same(y,k)))});
const M={
 booking:T('PassengerNumber PassengerName FlightCode FareClass BoardingZoneNumber','PassengerNumber->PassengerName;FareClass->BoardingZoneNumber;PassengerNumber FlightCode->FareClass','PassengerNumber FlightCode'),
 record:T('StudentNumber CourseNumber ScoreNumber EmailAddress GradeLetter','StudentNumber CourseNumber->ScoreNumber;StudentNumber->EmailAddress;ScoreNumber->GradeLetter','StudentNumber CourseNumber'),
 record2:T('StudentNumber CourseNumber ScoreNumber GradeLetter','StudentNumber CourseNumber->ScoreNumber;ScoreNumber->GradeLetter','StudentNumber CourseNumber'),
 course:T('CourseCode DepartmentCode CourseName DepartmentChair','CourseCode->DepartmentCode CourseName;DepartmentCode CourseName->CourseCode;DepartmentCode->DepartmentChair','CourseCode'),
 employee:T('EmployeeID DriversLicenseNumber DriversLicenseState Name PostalCode','EmployeeID->DriversLicenseNumber DriversLicenseState Name PostalCode;DriversLicenseNumber DriversLicenseState->EmployeeID;PostalCode->DriversLicenseState','EmployeeID'),
 country:T('TLD CountryName ContinentCode ContinentName','TLD->CountryName ContinentCode;CountryName->TLD;ContinentCode->ContinentName;ContinentName->ContinentCode','TLD'),
 shipment:T('TrackingID OrderCode ProductNumber ProductName ShipperCode ShipperName','TrackingID->OrderCode ProductNumber ShipperCode;OrderCode ProductNumber->TrackingID;ProductNumber->ProductName;ShipperCode->ShipperName','TrackingID'),
 lab:T('StudentID CourseDepartment CourseNumber Term Credit Grade ProfessorID ProfessorName','StudentID CourseDepartment CourseNumber Term->Grade ProfessorID;CourseDepartment CourseNumber->Credit;ProfessorID->ProfessorName;ProfessorID Term->CourseDepartment CourseNumber','StudentID CourseDepartment CourseNumber Term'),
 'X7-1':T('ParcelID CityName CourierID CourierPhone','ParcelID->CityName CourierID;CourierID->CourierPhone','ParcelID'),
 'X7-2':T('LessonID TeacherID TeacherName RoomCode FloorNumber','LessonID->TeacherID RoomCode;TeacherID->TeacherName;RoomCode->FloorNumber','LessonID'),
 'X7-3':T('WardCode NurseID ShiftName','WardCode NurseID->ShiftName','WardCode NurseID'),
 'X7-4':T('ApartmentCode OwnerID OwnerPhone','ApartmentCode->OwnerID;OwnerID->OwnerPhone','ApartmentCode'),
 'X7-5':T('BusNumber TripDate DriverID','BusNumber TripDate->DriverID','BusNumber TripDate'),
 'X7-6':T('GuideID DayName CityName','GuideID DayName->CityName','GuideID DayName'),
 'X7-7':T('StudentID CourseCode GradeLetter CourseTitle','StudentID CourseCode->GradeLetter;CourseCode->CourseTitle','StudentID CourseCode'),
 'X7-8':T('VisitID PatientID PatientCity','VisitID->PatientID;PatientID->PatientCity','VisitID'),
 'X7-9':T('A B C D','A->B;B C->D'),
 'X7-10':T('ExamID HallCode SeatNumber StudentID','ExamID StudentID->HallCode SeatNumber;ExamID HallCode SeatNumber->StudentID','ExamID HallCode SeatNumber'),
 'X7-11':T('A B C D E','A->B;B C->D;D->E'),
 'X7-12':T('FlatID HouseCode DoorNumber RentAmount','FlatID->HouseCode DoorNumber RentAmount;HouseCode DoorNumber->FlatID','FlatID'),
 'X7-13':T('LectureID RoomCode SlotCode LecturerID RoomFloor','LectureID->RoomCode SlotCode LecturerID;RoomCode SlotCode->LectureID;LecturerID SlotCode->LectureID;RoomCode->RoomFloor','LectureID'),
 'X7-14':T('ParcelID CourierID RouteCode DropNumber','ParcelID->CourierID RouteCode DropNumber;RouteCode DropNumber->ParcelID;CourierID->RouteCode','ParcelID'),
 'X7-15':T('CarPlate RentDate CustomerID','CarPlate RentDate->CustomerID;CustomerID RentDate->CarPlate','CarPlate RentDate'),
 'X7-17':T('A B C D E','A->B;B->C;C D->E;E->A'),
 'X7-19':T('StudentID ClubCode StudentName RoleName RoleFee','StudentID->StudentName;RoleName->RoleFee;StudentID ClubCode->RoleName','StudentID ClubCode'),
 'X7-20':T('AttendanceNumber EmployeeID CourseCode EmployeeName ScoreNumber','AttendanceNumber->EmployeeID CourseCode;EmployeeID CourseCode->AttendanceNumber ScoreNumber;EmployeeID->EmployeeName','AttendanceNumber'),
 'X7-21':T('InvoiceNumber BranchCode ClerkID ClerkName','InvoiceNumber->BranchCode ClerkID;ClerkID->ClerkName','InvoiceNumber'),
 'X7-23':T('OrderNumber ProductCode OrderDate ProductName QuantityNumber','OrderNumber ProductCode->QuantityNumber;OrderNumber->OrderDate;ProductCode->ProductName','OrderNumber ProductCode'),
 'X7-24':T('SchoolCode ClassNumber PupilNumber ClassTeacher AbsenceCount','SchoolCode ClassNumber PupilNumber->AbsenceCount;SchoolCode ClassNumber->ClassTeacher','SchoolCode ClassNumber PupilNumber'),
 'X7-25':T('RentalID BikeCode StationName DayPrice','RentalID->BikeCode StationName DayPrice','RentalID'),
 'X7-27':T('CountryCode YearNumber CountryName MemberCount','CountryCode->CountryName;CountryName->CountryCode;CountryCode YearNumber->MemberCount','CountryCode YearNumber'),
 'X7-28':T('OfficeID StreetName CityName PostCode ManagerName','OfficeID->StreetName CityName PostCode ManagerName;StreetName CityName->OfficeID;PostCode->CityName','OfficeID'),
 'X7-29':T('GuardID ShiftDate GateCode','GuardID ShiftDate->GateCode','GuardID ShiftDate'),
 'X7-30':T('A B C D','A->B C D;B C->A','A'),
 'X7-32':T('StudentID LanguageCode TutorID TutorRoom','StudentID LanguageCode->TutorID;TutorID->LanguageCode TutorRoom','StudentID LanguageCode'),
 'X7-33':T('BranchCode CityName OpeningYear','BranchCode->CityName OpeningYear','BranchCode'),
 'X7-34':T('StaffID EmailAddress StaffName OfficeCode','StaffID->EmailAddress StaffName OfficeCode;EmailAddress->StaffID','StaffID'),
 'X7-35':T('StaffID OfficeCode OfficeFloor','StaffID->OfficeCode;OfficeCode->OfficeFloor','StaffID'),
 'X7-37':T('TicketID ShowNumber SeatCode FilmTitle BuyerID BuyerPhone','TicketID->ShowNumber SeatCode BuyerID;ShowNumber SeatCode->TicketID;ShowNumber->FilmTitle;BuyerID->BuyerPhone','TicketID'),
 'X7-38':T('CoachID SportName GymCode','CoachID->SportName GymCode','CoachID'),
 'X7-40':T('PlayerID SportName ClubCode','PlayerID SportName->ClubCode;ClubCode->SportName','PlayerID SportName'),
 'X7-41':T('VisitID PatientID DoctorID DoctorName DoctorPhone WardCode WardFloor','VisitID->PatientID DoctorID WardCode;DoctorID->DoctorName DoctorPhone;WardCode->WardFloor','VisitID'),
 'X7-42':T('StaffID TeamCode OfficeCode OfficeFloor','StaffID->TeamCode;TeamCode->OfficeCode;OfficeCode->OfficeFloor','StaffID'),
 'X7-44':null
};
M['X7-26']=Object.assign(minus(M.lab,'Credit'),{pk:L('StudentID Term ProfessorID')});
/* a split written as text: Name(● A, B), Name(...) */
const design=o=>[...o.matchAll(/(\w+)\(([^)]*)\)/g)].map(m=>({n:m[1],c:L(m[2].replace(/● /g,'').replace(/ unique/g,'')),pk:m[2].split(', ').filter(x=>x.startsWith('● ')).map(x=>x.slice(2)),u:m[2].split(', ').filter(x=>/ unique/.test(x)).map(x=>x.replace(/ unique/,''))}));
const goodSplit=(t,o)=>{const d=design(o);return d.every(x=>{const p=project(t,x.c);return isKey(p,x.pk)&&bc(p)})&&lossless(t,d.map(x=>x.c))};
/* the merge: arrows of two tables from their marks, the key of the first one stays */
const merged=o=>{const d=design(o),c=[...new Set([].concat(...d.map(x=>x.c)))],f=[];d.forEach(x=>{f.push([x.pk,x.c.filter(y=>!x.pk.includes(y))]);x.u.forEach(u=>f.push([[u],x.c.filter(y=>y!==u)]))});return {c,f,pk:d[0].pk}};
const arrow=o=>o.split('→').map(x=>L(x.replace(/[().]/g,' ').trim()));
const tf=(b)=>b,E={
 'B7-1-2-3':()=>refuted(TBL('booking'),'BoardingZoneNumber','FareClass'),
 'B7-1-2-4':()=>holds(M.booking,'BoardingZoneNumber','FareClass'),
 'B7-1-2-5':()=>holds(M.booking,'PassengerNumber','FareClass'),
 'B7-1-2-6':()=>holds(M.booking,'PassengerNumber FlightCode','FareClass'),
 'B7-1-3-3':()=>!Object.values(M).filter(t=>t&&t.pk).every(t=>uniq(t,t.pk)),
 'B7-1-6-2':()=>{/* all columns together are always unique when rows differ */return Object.values(M).filter(Boolean).every(t=>keys(t).length>0)},
 'B7-1-6-3':()=>!Object.values(M).filter(t=>t&&t.pk).some(t=>!third(t)),
 'B7-1-8-1':()=>{const t=TBL('record');return one(times(t,'StudentNumber EmailAddress','8034|john@gmail.com')>1,times(t,'StudentNumber CourseNumber','2111|Math 100')>1,false)},
 'B7-1-8-2':()=>one(...Q['B7-1-8-2'].o.map(c=>non(M.record).includes(c)&&L(M.record.pk).some(k=>holds(M.record,k,c)))),
 'B7-1-8-3':()=>one(...Q['B7-1-8-3'].o.map(c=>!M.record.pk.includes(c)&&second(minus(M.record,c),M.record.pk))),
 'B7-1-8-4':()=>{const s=Object.values(M).filter(t=>t&&t.pk&&t.pk.length===1);return s.every(t=>second(t))&&s.some(t=>!third(t))?1:-1},
 'B7-1-10-1':()=>{const t=TBL('record2');return one(false,times(t,'ScoreNumber GradeLetter','88|B')>1,times(t,'StudentNumber CourseNumber','9930|Spanish 22A')>1)},
 'B7-1-10-2':()=>{const n=non(M.record2);return one(...Q['B7-1-10-2'].o.map(c=>n.includes(c)&&n.some(d=>d!==c&&holds(M.record2,d,c))))},
 'B7-1-10-3':()=>one(...Q['B7-1-10-3'].o.map(c=>{const p=minus(M.record2,c);return lossless(M.record2,[p.c,['ScoreNumber','GradeLetter']])&&isKey(p,'StudentNumber CourseNumber')&&third(p)})),
 'B7-2-2-1':()=>one(...Q['B7-2-2-1'].o.map(c=>holds(M.booking,c,'BoardingZoneNumber')&&!refuted(TBL('booking'),c,'BoardingZoneNumber'))),
 'B7-2-2-2':()=>dup(TBL('booking'),'FareClass')?1:2,
 'B7-2-2-3':()=>!uniq(M.booking,['FareClass'])&&times(TBL('booking'),'FareClass BoardingZoneNumber','First|1')>1?0:1,
 'B7-2-3-1':()=>{const t=TBL('course');return one(false,times(t,'DepartmentCode CourseName','MATH|Differential Equations')>1,times(t,'DepartmentCode DepartmentChair','MATH|Azim Rafiq')>1)},
 'B7-2-3-2':()=>setOpt('B7-2-3-2',keys(M.course)),
 'B7-2-3-3':()=>opt('B7-2-3-3',non(M.course).join(' and ')+(non(M.course).length===1?' only':'')),
 'B7-2-3-4':()=>one(...Q['B7-2-3-4'].o.map(o=>{const [a,b]=o.split(' depends on ');return holds(M.course,b,a)&&non(M.course).includes(a)&&!uniq(M.course,[b])})),
 'B7-2-3-5':()=>one(...Q['B7-2-3-5'].o.map(c=>{const p=minus(M.course,c);return p.c.includes('CourseCode')&&third(p)&&lossless(M.course,[p.c,['DepartmentCode','DepartmentChair']])})),
 'B7-2-5-1':()=>keys(M.employee).length===1,
 'B7-2-5-2':()=>eq(non(M.employee),['Name']),
 'B7-2-5-3':()=>third(M.employee),'B7-2-5-4':()=>second(M.employee)&&third(M.employee),
 'B7-2-5-5':()=>bc(M.employee),'B7-2-5-6':()=>bc(M.employee),
 'B7-2-5-7':()=>bc(minus(M.employee,'DriversLicenseState')),
 'B7-2-C1':()=>Q['B7-2-C1'].o.map((o,i)=>{const [a,b]=o.slice(3).split(': ');return holds(M.country,a,b)?i:-1}).filter(i=>i>=0),
 'B7-3-2-1':()=>setOpt('B7-3-2-1',keys(M.shipment)),
 'B7-3-2-2':()=>one(...Q['B7-3-2-2'].o.map(c=>['OrderCode','ProductNumber'].some(k=>holds(M.shipment,k,c)))),
 'B7-3-2-3':()=>{const inK=[].concat(...keys(M.shipment)),ex=M.shipment.c.filter(c=>!inK.includes(c));return one(...Q['B7-3-2-3'].o.map(c=>ex.some(x=>x!==c&&holds(M.shipment,x,c))))},
 'B7-3-2-4':()=>one(...Q['B7-3-2-4'].o.map(o=>{const c=L(o);return lossless(M.shipment,[c,['ProductNumber','ProductName'],['ShipperCode','ShipperName']])&&bc(project(M.shipment,c))&&keys(M.shipment).every(k=>sub(k,c))})),
 'B7-3-2-5':()=>opt('B7-3-2-5',String(1+deciders(M.shipment,M.shipment.f.map(x=>x[0].join(' '))).length)),
 'B7-3-3-1':()=>{const p=minus(M.booking,'PassengerName');return form(p,'PassengerNumber FlightCode')!==1},
 'B7-4-1-1':()=>{const t=M.lab,p=Q['B7-4-1-1'].parts,n=non(t),s1=n.filter(c=>subsets(t.pk).some(s=>s.length<t.pk.length&&holds(t,s,c)));const a=minus(t,s1),s2=non(a).filter(c=>a.c.some(d=>d!==c&&!uniq(a,[d])&&holds(a,d,c)));const b=minus(a,s2);if(form(t)!==0||form(a,t.pk)!==1||form(b,t.pk)!==2)return 'forms '+[form(t),form(a,t.pk),form(b,t.pk)];const s3=clo('ProfessorID Term',b.f).filter(c=>!['ProfessorID','Term'].includes(c)),e=minus(b,s3);if(!bc(e))return 'not Boyce-Codd at the end';
   const f=(k,w)=>p[k].sel.findIndex(o=>same(L(o.replace(/ and /g,' ').replace(/[()]/g,'')),w));if(!lossless(t,[e.c,['CourseDepartment','CourseNumber','Credit'],['ProfessorID','ProfessorName'],['ProfessorID','Term','CourseDepartment','CourseNumber']]))return 'the split loses something';return [f(0,s1),f(1,s2),f(2,s3),p[3].sel.findIndex(o=>keys(e).length===1&&same(L(o.replace(/[()]/g,'')),keys(e)[0]))]},
 'X7-1':()=>{const t=tab('X7-1'),ch=[[2,{CityName:'Riyadh'}],[3,{CourierPhone:'0551'}],[1,{CourierPhone:'0559'}],[0,{CourierID:'C7',CourierPhone:'0662'}]];return one(...ch.map(([r,s])=>{const rows=t.rows.map(x=>x.slice());Object.keys(s).forEach(c=>rows[r][t.cols.indexOf(c)]=s[c]);return M['X7-1'].f.some(([l,g])=>refuted(t,l,g,rows))}))},
 'X7-2':()=>{const t=tab('X7-2'),got=[];M['X7-2'].f.slice(1).forEach(([l,r])=>{[...new Set(t.rows.map(x=>at(t,x,l.concat(r))))].forEach(v=>{if(times(t,l.concat(r),v)>1)got.push('('+v.replace('|',', ')+')')})});return Q['X7-2'].o.findIndex(o=>{const g=o.match(/\([^)]*\)/g);return same(g,got)})},
 'X7-3':()=>{const t=tab('X7-3');return one(...Q['X7-3'].o.map(o=>{const m=/^(\w+) (does not depend|depends) on (\w+)/.exec(o);return m[2]==='does not depend'&&refuted(t,m[3],m[1])}))},
 'X7-4':()=>one(...Q['X7-4'].o.map(o=>holds(M['X7-4'],...arrow(o)))),
 'X7-5':()=>one(...Q['X7-5'].o.map(o=>holds(M['X7-5'],...arrow(o)))),
 'X7-6':()=>{const t=tab('X7-6');return one(...Q['X7-6'].o.map(o=>{const r=t.rows.concat([o.replace(/[()]/g,'').split(', ')]);return !refuted(t,'GuideID DayName','CityName',r)&&refuted(t,'DayName','CityName',r)}))},
 'X7-7':()=>{const t=M['X7-7'];return one(!holds(t,t.pk,'CourseTitle'),holds(t,'CourseCode','GradeLetter'),holds(t,'CourseTitle','CourseCode'),holds(t,t.pk,'CourseTitle')&&holds(t,'CourseCode','CourseTitle'))},
 'X7-8':()=>{const t=M['X7-8'],r=tab('X7-8'),will=!uniq(t,['PatientID'])&&holds(t,'PatientID','PatientCity'),now=dup(r,'PatientID PatientCity');return one(will&&!now,!will,uniq(t,['PatientID']),now)},
 'X7-9':()=>one(...Q['X7-9'].o.map(o=>holds(M['X7-9'],...arrow(o)))),
 'X7-10':()=>setOpt('X7-10',keys(M['X7-10'])),'X7-11':()=>setOpt('X7-11',keys(M['X7-11'])),
 'X7-12':()=>one(...Q['X7-12'].o.map(o=>{const s=L(o.replace(/[()]/g,''));return uniq(M['X7-12'],s)&&!isKey(M['X7-12'],s)})),
 'X7-13':()=>Q['X7-13'].o.findIndex(o=>same(L(o.replace(/ and /g,' ')),non(M['X7-13']))),
 'X7-14':()=>keys(M['X7-14']).length===3&&non(M['X7-14']).length===0?3:-1,
 'X7-15':()=>{const a=T('CarPlate RentDate CustomerID','CarPlate RentDate->CustomerID'),b=non(M['X7-15']),w=non(a);return one(same(w,b),eq(w,['CustomerID'])&&!b.length,b.includes('CarPlate'),w.includes('RentDate')&&!b.includes('RentDate'))},
 'X7-16':()=>{const t=tab('X7-16');return one(...Q['X7-16'].o.map(o=>{const s=L(o.replace(/[()]/g,''));return !dup(t,s)&&subsets(s).filter(x=>x.length<s.length).every(x=>dup(t,x))}))},
 'X7-17':()=>setOpt('X7-17',keys(M['X7-17'])),
 'X7-18':()=>{/* a shop table with both keys, with and without a city */const t=T('OfferID ShopCode ProductCode ShopCity','OfferID->ShopCode ProductCode;ShopCode ProductCode->OfferID;ShopCode->ShopCity');const a=second(t,'OfferID'),b=second(t,'ShopCode ProductCode');/* non, keys, third and bc take no primary key in this file */return a!==b?2:-1},
 'X7-19':()=>form(minus(M['X7-19'],'RoleFee'),'StudentID ClubCode'),
 'X7-20':()=>{const t=M['X7-20'],before=minus(t,'AttendanceNumber');if(form(before,'EmployeeID CourseCode')!==0||!dup(tab('X7-20'),'EmployeeID EmployeeName'))return -1;return form(t)},
 'X7-21':()=>one(...Q['X7-21'].o.map(o=>{const t=M['X7-21'],[l,r]=arrow(o);if(!holds(t,l,r))return 'x';return !sub(r,l)&&non(t).includes(r[0])&&!uniq(t,l)})),
 'X7-23':()=>{const t=M['X7-23'],k=t.pk,ok=parts=>parts.every((c,i)=>{const p=project(t,c);return second(p,keys(p)[0])})&&lossless(t,parts);return one(ok([L('OrderNumber ProductCode OrderDate QuantityNumber'),L('ProductCode ProductName')]),ok([L('OrderNumber ProductCode QuantityNumber'),L('ProductCode ProductName'),L('OrderNumber OrderDate')]),ok([L('OrderNumber ProductCode QuantityNumber'),L('OrderNumber ProductCode ProductName OrderDate')]),/* the quantity needs the whole key, so moving it is no repair */subsets(k).some(s=>s.length<k.length&&holds(t,s,'QuantityNumber')))},
 'X7-24':()=>form(M['X7-24']),
 'X7-25':()=>{const t=M['X7-25'];if(form(t)!==3)return -1;return one(...['BikeCode StationName->RentalID','RentalID->DayPrice','','BikeCode->DayPrice'].map(f=>form(plus(t,f))===1))},
 'X7-26':()=>{const t=M['X7-26'];if(form(t,'StudentID CourseDepartment CourseNumber Term')!==1)return -1;return [1,0,2,3].indexOf(form(t))},
 'X7-27':()=>form(M['X7-27']),
 'X7-28':()=>{const t=M['X7-28'],v=[third(t),bc(t)];second(t,'StreetName CityName');return one(!v[0]&&!v[1],v[0]&&!v[1],v[0]&&v[1],false)},
 'X7-29':()=>one(...['GateCode->GuardID','GateCode ShiftDate->GuardID','GuardID->GateCode',''].map(f=>{const t=plus(M['X7-29'],f);return third(t)&&!bc(t)})),
 'X7-30':()=>one(...Q['X7-30'].o.map(o=>{const [l,r]=arrow(o),t={c:M['X7-30'].c,f:M['X7-30'].f.concat([[l,r]])};return third(t)&&!bc(t)})),
 'X7-31':()=>{/* force: every set of up to three arrows with a single left column or a pair, over four columns */const c=L('A B C D'),all=[];subsets(c).filter(s=>s.length<3).forEach(l=>c.forEach(r=>{if(!l.includes(r))all.push([l,[r]])}));let n=0,ex=0;const go=(i,f)=>{const t={c,f},k=keys(t);if(k.length===1&&k[0].length===1&&third(t)){n++;if(!bc(t))ex++}if(f.length<3)for(let j=i;j<all.length;j++)go(j+1,f.concat([all[j]]))};go(0,[]);return n>50&&!ex?1:-1},
 'X7-32':()=>form(M['X7-32'])===1?form(minus(M['X7-32'],'TutorRoom'),'StudentID LanguageCode'):-1,
 'X7-33':()=>form(M['X7-33']),'X7-34':()=>[3,2,1,0].indexOf(form(M['X7-34'])),
 'X7-35':()=>{const t=M['X7-35'];if(form(t)!==1)return -1;return one(...['OfficeFloor->OfficeCode','','OfficeCode->StaffID','StaffID->OfficeCode'].map(f=>form(plus(t,f))===3))},
 'X7-36':()=>{const n=x=>x.toLocaleString('en-US');return opt('X7-36',n(600*5)+' before and '+n(600*3+40*3)+' after')},
 'X7-37':()=>one(...Q['X7-37'].o.map(o=>goodSplit(M['X7-37'],o))),
 'X7-38':()=>{const t=tab('X7-38');let j=0,f=0;t.rows.forEach(a=>t.rows.forEach(b=>{if(a[1]===b[1]){j++;if(!t.rows.some(r=>r[0]===a[0]&&r[2]===b[2]))f++}}));if(lossless(M['X7-38'],[L('CoachID SportName'),L('SportName GymCode')]))return -1;return Q['X7-38'].o.findIndex(o=>o.startsWith(j+' rows')&&(j!==5||f===2&&/two of them/.test(o)))},
 'X7-39':()=>{const O=tab('X7-39','Office').rows,P=tab('X7-39','Post').rows,u=(r,ix)=>new Set(r.map(x=>ix.map(i=>x[i]).join('|'))).size===r.length;const tr=[[['3','Palm','23522'],null],[null,['23511','Riyadh']],[['3','Palm','23511'],null],[['3','Palm','99999'],null]];return one(...tr.map(([o,p])=>{const A=O.concat(o?[o]:[]),B=P.concat(p?[p]:[]);const accepted=u(A,[0])&&u(A,[1,2])&&u(B,[0])&&A.every(a=>B.some(b=>b[0]===a[2]));const city=a=>(B.find(b=>b[0]===a[2])||[])[1];return accepted&&!u(A.map(a=>[a[1],city(a)]),[0,1])}))},
 'X7-40':()=>{const p=minus(M['X7-40'],'SportName');return bc(p)?Q['X7-40'].o.findIndex(o=>isKey(p,o.replace(/[()]/g,''))):-1},
 'X7-41':()=>Q['X7-41'].o.findIndex(o=>o.startsWith(String(1+deciders(M['X7-41'],M['X7-41'].f.map(x=>x[0].join(' '))).length))),
 'X7-42':()=>one(...Q['X7-42'].o.map(o=>goodSplit(M['X7-42'],o))),
 'X7-43':()=>one(...Q['X7-43'].o.map(o=>{const t=merged(o);return form(t)===0})),
 'X7-44':()=>{const home={PassengerNumber:'Booking',FlightCode:'Booking',FareClass:'Booking',PassengerName:'Passenger',BoardingZoneNumber:'Fare'};return one(...[['PassengerNumber','FlightCode','PassengerName'],['FlightCode'],['PassengerNumber','FlightCode','BoardingZoneNumber'],['PassengerName','BoardingZoneNumber']].map(c=>new Set(c.map(x=>home[x])).size===1))}
};
function TBL(n){return ctx.TB7[n].table}
Object.keys(E).forEach(id=>{const q=Q[id];if(!q){bad(id,'no such item');return}let g;try{g=E[id]()}catch(e){bad(id,'check failed: '+e.message);return}ran++;const key=q.kind==='tf'?q.st[0].a:q.kind==='fill'?q.parts.map(p=>p.a):q.a;if(!eq(g,key))bad(id,'key '+JSON.stringify(key)+', computed '+JSON.stringify(g))});
/* the reasons too: the form named by a verdict option must match the computed one */
[['X7-20'],['X7-24'],['X7-27'],['X7-33'],['X7-34'],['X7-26']].forEach(([id])=>{const w=['first','second','third','boyce-codd'][form(M[id])],o=Q[id].o[Q[id].a].toLowerCase();if(!new RegExp('^(it is in )?'+w).test(o))bad(id,'the text of the right option does not name '+w)});
/* every row of every figure keeps the rules, the drawn arrows are true, the key does not repeat */
const nameOf=q=>M[q.id]?q.id:Object.keys(ctx.TB7).find(k=>q.fig&&!Array.isArray(q.fig)&&eq(JSON.parse(JSON.stringify(ctx.TB7[k])),q.fig));let figN=0;
QB.forEach(q=>figs(q).forEach(f=>{figN++;const t=f.table;if(f.sys!=='db-nf'||f.kind!=='table')bad(q.id,'figure outside the contract');if(t.rows.some(r=>r.length!==t.cols.length))bad(q.id,'row length');if(t.pk.length&&dup(t,t.pk))bad(q.id,'the key repeats in the rows');t.pk.forEach(c=>{if(!t.cols.includes(c))bad(q.id,'key column '+c)});
 const m=M[nameOf(q)];if(m&&!Array.isArray(q.fig)){if(!same(m.c,t.cols))bad(q.id,'columns differ from the model');else{m.f.forEach(([l,r])=>{if(refuted(t,l,r))bad(q.id,'rows break '+l+' -> '+r)});if(t.pk.length&&!isKey(m,t.pk))bad(q.id,'the drawn key is not a candidate key');(t.deps||[]).forEach(d=>{const [l,r]=d.split('->').map(x=>L(x));if(!holds(m,l,r))bad(q.id,'drawn arrow is false: '+d)})}}}));
/* form */
if(src.includes(String.fromCharCode(8212))||src.includes(String.fromCharCode(8211)))bad('file','a long dash');
const starts={};
QB.forEach(q=>{['id','sec','from','kind','form','src','ansFrom','prompt','why','idea','label'].forEach(k=>{if(q[k]==null||q[k]==='')bad(q.id,'no '+k)});
 if(!(q.sec>=1&&q.sec<=6))bad(q.id,'section');if(!/^[A-Za-z0-9-]+$/.test(q.id))bad(q.id,'id characters');if(/^Converted/.test(q.form)&&!q.orig)bad(q.id,'no orig');if(q.from==='new'&&(q.o.length!==4||new Set(q.o).size!==4))bad(q.id,'needs four different options');
 const ms=q.kind==='mcq'?[[q.o.length,q.a,q.miss]]:q.kind==='tf'?q.st.map(s=>[0,0,{0:s.miss}]):q.kind==='fill'?q.parts.filter(p=>p.sel).map(p=>[p.sel.length,p.a,p.miss]):q.kind==='multi'?[[q.o.length,-1,q.miss]]:[];
 ms.forEach(([n,a,m])=>{for(let i=0;i<n;i++)if(i!==a&&!(m&&m[i]&&m[i].why&&m[i].tag))bad(q.id,'no miss for option '+i);if(n&&m&&m[a])bad(q.id,'miss on the right option');if(!n&&!(m[0]&&m[0].why))bad(q.id,'no miss')});
 ['why','idea'].forEach(k=>{const s=q[k].replace(/<[^>]+>/g,'').split(' ').slice(0,3).join(' ');(starts[s]=starts[s]||[]).push(q.id)});
 [].concat(...['prompt','why','idea','model','note','alt'].map(k=>q[k]||[])).forEach(h=>{const o=(h.match(/<(p|b|i|ul|li|code|pre)\b/g)||[]).length,c=(h.match(/<\/(p|b|i|ul|li|code|pre)>/g)||[]).length;if(o!==c)bad(q.id,'tags do not match')})});
Object.keys(starts).filter(s=>starts[s].length>2).forEach(s=>console.log('  same opening "'+s+'": '+starts[s].join(' ')));
const X=QB.filter(q=>q.from==='new'),len=s=>s.replace(/<[^>]+>/g,'').length,pos={},sec={};let lo=0,sh=0,much=[];
X.forEach(q=>{const l=q.o.map(len),r=l[q.a],o=l.filter((_,i)=>i!==q.a);if(r>Math.max(...o)){lo++;if(r>1.3*Math.max(...o))much.push(q.id)}if(r<Math.min(...o))sh++;pos['ABCD'[q.a]]=(pos['ABCD'[q.a]]||0)+1;sec[q.sec]=(sec[q.sec]||0)+1});
console.log(`${QB.length} items: ${QB.length-X.length} from the book, ${X.length} new. New per section ${JSON.stringify(sec)}. ${figN} figures.`);
console.log(`Right option alone longest ${lo}/${X.length} (${Math.round(100*lo/X.length)}%, chance 25%), alone shortest ${sh}, much longer: ${much.join(', ')||'none'}; positions ${JSON.stringify(pos)}.`);
console.log(`Computed ${ran} keys. Not computed (judgement, wording or written): ${QB.filter(q=>!E[q.id]).map(q=>q.id).join(' ')}`);
console.log(errs?errs+' problems':'No problems.');process.exit(errs?1:0);
