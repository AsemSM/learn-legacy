/* node courses/net343/ch3a/_verify/keys.js: stuffing keys in the bank, own items and sets, checked with plain regular expressions (not the engine) */
var fs=require('fs'),QB=[],n=0,bad=0,B=__dirname+'/../../booklets/';
function ev(f){eval(fs.readFileSync(f,'utf8').replace(/^var /gm,''))}
var QB_INFO;ev(__dirname+'/../bank.js');ev(__dirname+'/../questions.js');['ch3a-bytes','ch3a-bits'].forEach(function(d){ev(B+d+'/questions.js')});
var I={};QB.forEach(function(q){I[q.id]=q});
function sb(d){return d.replace(/([EF])/g,'E $1')}function ub(d){return d.replace(/E ([EF])/g,'$1')}function xb(d){return d.replace(/11111/g,'111110')}function yb(d){return d.replace(/111110/g,'11111')}
function eq(m,a,b){n++;if(String(a)!==String(b)){bad++;console.log('BAD',m,a,'want',b)}}
function key(id){var q=I[id];return q.o[q.a]}function cell(id,r,c){return I[id].a.rows[r][c].a}
var P='D E D D F D D E E D F D',X='0001111111001111101000111111111110000111';
eq(15,key('Q3A-15'),sb(P));eq(16,key('Q3A-16'),sb(P).split(' ').length);eq(17,key('Q3A-17'),ub('D E E E F D'));eq(18,key('Q3A-18'),sb('D F D E D'));eq(21,key('Q3A-21'),xb(X));eq(22,key('Q3A-22'),xb(X).length-X.length);eq(23,key('Q3A-23'),xb('01111110'));eq(25,key('Q3A-25'),yb('0111110111110101111100'));
['G3A-3'].forEach(function(id){I[id].a.rows.forEach(function(r){eq(id,r[2].a,sb(r[0]));eq(id,r[3].a,sb(r[0]).split(' ').length)})});
I['G3A-4'].a.rows.forEach(function(r){eq('G4',r[2].a,ub(r[0]))});I['G3A-5'].a.rows.forEach(function(r){eq('G5',r[2].a,xb(r[0]));eq('G5',r[1].a,xb(r[0]).length-r[0].length)});I['G3A-6'].a.rows.forEach(function(r){eq('G6',r[2].a,yb(r[0]))});
eq('set',cell('B-ch3a-bytes-1',1,1),sb('E D F D F E E D'));eq('set',cell('B-ch3a-bytes-2',1,1),ub('D D E E E F E F D'));eq('set',cell('B-ch3a-bits-1',2,1),xb('0111111011111001111111111'));eq('set',cell('B-ch3a-bits-2',1,1),yb('11111001111101111100'));eq('set',cell('B-ch3a-bits-3',1,1),yb('0011111010'));
QB.forEach(function(q){if(q.miss)Object.keys(q.miss).forEach(function(k){n++;if(+k===q.a||!q.o[k]){bad++;console.log('BAD miss',q.id,k)}});(q.o||[]).forEach(function(o,i){if(q.o.indexOf(o)!==i){bad++;console.log('DUP',q.id)}})});
console.log(QB.length+' items, '+n+' checks, '+bad+' bad');process.exit(bad?1:0);
