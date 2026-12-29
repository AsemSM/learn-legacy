const E=require('../engine.js'),A=require('assert');let n=0;const ok=(b,v,x)=>{A.strictEqual(E.right(b,v),x,JSON.stringify([b,v]));n++};
ok({a:'/25'},' /25 ',true);ok({a:'/25'},'/26',false);ok({a:'14.24.74.0',norm:'ip'},'14.24.074.0',true);ok({a:'14.24.74.0',norm:'ip'},'14.24.74.1',false);
ok({a:'2E32',norm:'hex'},'0x2e32',true);ok({a:'0011',norm:'hex'},'11',true);ok({a:'0000',norm:'hex'},'0',true);ok({a:'1011 0101',norm:'bin'},'10110101',true);ok({a:'0011',norm:'bin'},'11',false);
ok({a:'∞'},'inf',true);ok({a:'∞',norm:'num'},'∞',true);ok({a:'1500',norm:'num'},'1,500 bits',true);ok({a:'-3',norm:'num'},'\u22123',true);ok({a:'0.333',norm:'num',tol:.001},'1/3',true);ok({a:'5',norm:'num'},'',false);ok({a:'5',norm:'num'},'x',false);
ok({a:'B, C',norm:'set'},'{c,b}',true);ok({a:['yes','y']},'Y',true);ok({a:0,norm:'num'},'0',true);
const g={head:['S','A','B'],rows:[['r1',{a:'1'},{a:'2',slips:{'3':{why:'w',tag:'t'}}}],['r2',{parts:['x',{a:'4'},{a:'5'}]},{a:'6'}]]};
A.deepStrictEqual(E.blanks(g).map(x=>x.b.a),['1','2','4','5','6']);A.deepStrictEqual(E.blanks({...g,order:'col'}).map(x=>x.b.a),['1','4','5','2','6']);
let c=E.check(g,['1','3','4','5','']);A.strictEqual(c.first,1);A.strictEqual(c.slip.tag,'t');A.strictEqual(c.right,3);A.ok(E.check(g,['1','2','4','5','6']).ok);console.log('net-practice engine:',n+6,'checks ok');
