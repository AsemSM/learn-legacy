/* Timed problem 2, one item per part. Every item from:'new'; keys in courses/swe326/final/_verify/keys.js. */
function finq2_run(qty,member){var rate=member?8:10,c=qty>20?qty*(rate-1):qty*rate,total=c;if(total>100)total=total-5;
  return {ids:['qty1',member?'rate4':'rate2',qty>20?'c13':'c11'],out:total}}
var finq2_NAME={qty1:'(price(), qty, 1) → (cost(), n, 11)',rate2:'(price(), rate, 2) → (cost(), r, 11)',rate4:'(price(), rate, 4) → (cost(), r, 11)',
  c11:'(cost(), c, 11) → (price(), total, 6)',c13:'(cost(), c, 13) → (price(), total, 6)'};
QB.push(
{id:'B-fin-2-coupling-1', part:'a', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give the call site and the interface: which actual parameter goes to which formal parameter, and where the returned value goes.</p>',
 steps:[
  'The call site is line 5, where <code>price</code> (the caller) calls <code>cost</code> (the callee).',
  'Actual parameters, in order: <code>qty</code> and <code>rate</code>. Formal parameters of <code>cost</code>: <code>n</code> and <code>r</code>. So <code>qty</code> → <code>n</code> and <code>rate</code> → <code>r</code>.',
  '<code>cost</code> returns <code>c</code> (line 14), and line 5 stores it in <code>total</code>: <code>c</code> → <code>total</code>.',
  'Call site 5; <code>qty</code> → <code>n</code>, <code>rate</code> → <code>r</code>, return <code>c</code> → <code>total</code>.'
 ],
 why:'Call site 5; qty → n, rate → r; c is returned into total.'},

{id:'B-fin-2-coupling-2', part:'b', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List the last-defs of each coupling variable.</p>',
 steps:[
  '<code>qty</code> is a parameter of <code>price</code>, defined at line 1, and never redefined before line 5. Last-def: 1.',
  '<code>rate</code> is defined at 2 and at 4. When <code>member</code> is false the run goes 2, 3, 5 with no redefinition, so 2 reaches the call. When it is true, 4 does. Last-defs: 2 and 4.',
  'The return value <code>c</code> is defined at 11 and 13. When <code>n</code> is 20 or less, 11 reaches the return at 14 def-clear; otherwise 13 does. Last-defs: 11 and 13.',
  '<code>qty</code>: {1}; <code>rate</code>: {2, 4}; <code>c</code>: {11, 13}.'
 ],
 why:'qty {1}, rate {2, 4}, c {11, 13}.'},

{id:'B-fin-2-coupling-3', part:'c', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List the first-uses of each coupling variable on the other side of the call.</p>',
 steps:[
  'In <code>cost</code>, <code>n</code> is used at 11, 12 and 13. Line 11 comes first on every path, so 12 and 13 are not reached use-clear. First-use of <code>n</code>: 11.',
  '<code>r</code> is used at 11 and 13; 11 always comes first. First-use of <code>r</code>: 11.',
  'Back in <code>price</code>, line 5 only stores the returned value in <code>total</code>: that is the transfer, not a use. The next line reads it: 6. Lines 7 and 8 come after 6, so they are not first-uses.',
  '<code>n</code>: {11}; <code>r</code>: {11}; <code>total</code>: {6}.'
 ],
 why:'n {11}, r {11}, total {6}.'},

{id:'B-fin-2-coupling-4', part:'d', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List every coupling du-pair.</p>',
 steps:[
  'Pair each last-def with each first-use of the same value. <code>qty</code> → <code>n</code>: one last-def, one first-use, 1 pair.',
  '<code>rate</code> → <code>r</code>: two last-defs, one first-use, 2 pairs.',
  'The return, <code>c</code> → <code>total</code>: two last-defs, one first-use, 2 pairs.',
  '<p>5 pairs:</p><p>'+[finq2_NAME.qty1,finq2_NAME.rate2,finq2_NAME.rate4,finq2_NAME.c11,finq2_NAME.c13].join('<br>')+'</p>'
 ],
 why:'5 pairs: qty 1 → n 11; rate 2 → r 11; rate 4 → r 11; c 11 → total 6; c 13 → total 6.'},

{id:'B-fin-2-coupling-5', part:'e', kind:'tp-inputs', from:'new', ansFrom:'ours',
 prompt:'<p>Give two tests that together satisfy All-Coupling-Use, and the value <code>price</code> returns for each.</p><p class="muted">Give qty and member (1 for true, 0 for false) for each test.</p>',
 a:{call:'', params:['qty1','member1','qty2','member2'], key:[5,0,25,1],
    goal:function(out){return !!out.ok},
    run:function(q1,m1,q2,m2){if([m1,m2].some(function(m){return m!==0&&m!==1}))return {ok:false,path:[],note:'member must be 1 or 0.'};
      var got={};[finq2_run(q1,m1===1),finq2_run(q2,m2===1)].forEach(function(r){r.ids.forEach(function(k){got[k]=1})});
      var miss=Object.keys(finq2_NAME).filter(function(k){return !got[k]});
      if(!miss.length)return {ok:true,path:[]};
      return {ok:false,path:[],note:'these two runs miss '+miss.length+(miss.length>1?' pairs, for example ':' pair, ')+finq2_NAME[miss[0]]+'. Each run tours one pair for rate (by member) and one for c (by qty).'}}},
 steps:[
  'Every run tours the <code>qty</code> pair. The <code>rate</code> pairs need one run with <code>member</code> false (2 reaches the call) and one with it true (4 does).',
  'The return pairs need one run with <code>qty</code> at most 20 (11 reaches the return) and one with <code>qty</code> above 20 (13 does).',
  'Two runs can do both: combine them. Test 1: <code>qty = 5</code>, <code>member = false</code>: rate 10, c = 50, total 50, not above 100, so <code>price</code> returns 50.',
  'Test 2: <code>qty = 25</code>, <code>member = true</code>: rate 8, c = 25 × 7 = 175, total 175 &gt; 100, so <code>price</code> returns 170.',
  '<code>price (5, false)</code> returns 50 and <code>price (25, true)</code> returns 170: all 5 pairs toured.'
 ],
 why:'For example price (5, false) = 50 and price (25, true) = 170.'}
);
