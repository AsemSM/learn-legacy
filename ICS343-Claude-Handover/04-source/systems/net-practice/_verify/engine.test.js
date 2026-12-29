const E=require('../engine.js'),A=require('assert');let n=0;const ok=(b,v,x)=>{A.strictEqual(E.right(b,v),x,JSON.stringify([b,v]));n++};
ok({a:'/25'},' /25 ',true);ok({a:'/25'},'/26',false);ok({a:'14.24.74.0',norm:'ip'},'14.24.074.0',true);ok({a:'14.24.74.0',norm:'ip'},'14.24.74.1',false);
ok({a:'2E32',norm:'hex'},'0x2e32',true);ok({a:'0011',norm:'hex'},'11',true);ok({a:'0000',norm:'hex'},'0',true);ok({a:'1011 0101',norm:'bin'},'10110101',true);ok({a:'0011',norm:'bin'},'11',false);
ok({a:'∞'},'inf',true);ok({a:'∞',norm:'num'},'∞',true);ok({a:'1500',norm:'num'},'1,500 bits',true);ok({a:'-3',norm:'num'},'\u22123',true);ok({a:'0.333',norm:'num',tol:.001},'1/3',true);ok({a:'5',norm:'num'},'',false);ok({a:'5',norm:'num'},'x',false);
ok({a:'B, C',norm:'set'},'{c,b}',true);ok({a:['yes','y']},'Y',true);ok({a:0,norm:'num'},'0',true);
/* other honest forms pass, near misses do not */
const N=(a,v,x,o)=>ok(Object.assign({a,norm:'num'},o),v,x),T=(a,v,x)=>ok({a},v,x),S=(a,v,x)=>ok({a,norm:'set'},v,x);
N('65536','2^16',true);N('200000','2 × 10^5',true);N('200000','2*10⁵',true);N('16000000','16 million',true);N('25000','25k',true);N('3000','3 kbps',true);N('3000','3',false);N('64','64 kbps',true);N('2','port 2',true);N('3','ACK 3',true);N('1','one',true);N('0','none',true);N('5','none',false);N('∞','unreachable',true);
N('1.544','1.54',true);N('1.544','1.5',false);N('0.0512','0.051',false);N('25.44','25.4',true);N('3254','3250',false);N('1296','1300',false);N('28.5','28.6',false);N('41.7','41.67',true);N('0.5','0.6',false);N('12.5','13',false);N('-0.46','0.46',false);N('1e3','1000',true);
ok({a:'200.107.0.0',norm:'ip'},'200.107.0.0/18',true);ok({a:'200.107.0.0',norm:'ip'},'200.107.0.1/18',false);ok({a:['10.0.0.0','10.0.0.0/23'],norm:'ip'},'10.0.0.0/23',true);ok({a:['10.0.0.0','10.0.0.0/23'],norm:'ip'},'10.0.0.0/24',false);
ok({a:'AC10FE0A',norm:'hex'},'AC.10.FE.0A',true);ok({a:'3C 22 FB',norm:'hex'},'3c-22-fb',true);ok({a:'AC10FE0A',norm:'hex'},'AC10FE0B',false);ok({a:'0111',norm:'bin'},'0,1,1,1',true);
S('2,6','2 and 6',true);S('1','port 1',true);S('2,3,4,5','2-5',true);S('2,3,4,5','2 to 4',false);S('S1-S3,S3-S5','S5-S3, S3 - S1',true);S('S3-2,S4-2','S3 port 2, S4-P2',true);S('S3-2,S4-2','S2-3, S4-2',false);S('none','-',true);S('none','0',true);S('1,4','1',false);
T('AS3, AS1','AS3→AS1',true);T('AS3, AS1','AS3 AS1',true);T('AS3, AS1','AS1, AS3',false);T('A, B','(A, B)',true);T('S-R-B','S->R->B',true);T('7 R','7-R',true);T('7 R','(7, R)',true);T('7 R','7 A',false);T('-','—',true);T('none','-',true);T('none','1',false);T('1','port 1',true);T('1','port 2',false);T('/25','/2 5',true);ok({a:'no',sel:['yes','no','none']},'none',false);
const g={head:['S','A','B'],rows:[['r1',{a:'1'},{a:'2',slips:{'3':{why:'w',tag:'t'}}}],['r2',{parts:['x',{a:'4'},{a:'5'}]},{a:'6'}]]};
A.deepStrictEqual(E.blanks(g).map(x=>x.b.a),['1','2','4','5','6']);A.deepStrictEqual(E.blanks({...g,order:'col'}).map(x=>x.b.a),['1','4','5','2','6']);
let c=E.check(g,['1','3','4','5','']);A.strictEqual(c.first,1);A.strictEqual(c.slip.tag,'t');A.strictEqual(c.right,3);A.ok(E.check(g,['1','2','4','5','6']).ok);console.log('net-practice engine:',n+6,'checks ok');
