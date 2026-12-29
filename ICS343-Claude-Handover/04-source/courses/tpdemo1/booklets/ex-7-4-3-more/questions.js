/* Generated follow-up to book exercise 7.4 Q3 (not in the book); book sets stay as the book asks them. */
QB.push(
{id:'B-ex-7-4-3-more-1', part:'a', kind:'tp-inputs', ansFrom:'ours', from:'new',
 prompt:'<p>Exercise 7.4 Q3 (e) found that the prime path <code>[f1, f2, f3, f5, f6]</code> is not covered by <code>t1</code> to <code>t5</code>. Is it feasible? Give inputs for <code>f1</code> whose call path covers it.</p>',
 a:{call:'f1', params:['x','y'], key:[-1,0], goal:{tours:['f1','f2','f3','f5','f6']},
    /* the fragment's JS twin: the call path of f1 (x, y), and why it branched */
    run:function(x,y){var p=['f1'],b;
     if(x<y){p.push('f2');if(y%2!==0)return {path:p,note:'a = '+y+' is odd, so f2 calls nothing.'};p.push('f3');b=2*y}
     else{p.push('f3');b=y;if(b>0)return {path:p.concat(['f4','f6']),note:'x < y is false, so f1 calls f3 directly.'}}
     if(b>0)return {path:p.concat(['f4','f6']),note:'b = '+b+' > 0, so f3 calls f4.'};
     return {path:p.concat(['f5','f6']),note:x<y?'':'x < y is false, so f1 skips f2.'}}},
 steps:[
  'To reach <code>f2</code>, <code>f1</code> needs <code>x &lt; y</code>. Then <code>f2</code> gets <code>a = y</code>.',
  '<code>f2</code> calls <code>f3</code> only when <code>a</code> is even, so <code>y</code> must be even. Then <code>f3</code> gets <code>b = 2 * y</code>.',
  '<code>f3</code> calls <code>f5</code> when <code>b &gt; 0</code> is false, so <code>2 * y ≤ 0</code>, that is <code>y ≤ 0</code>.',
  'Any <code>y</code> that is even and at most 0, with <code>x &lt; y</code>: for example <code>f1 (-1, 0)</code>, whose path is <code>[f1, f2, f3, f5, f6]</code>. The path is feasible; the given tests just miss it.'
 ],
 why:'Any x < y with y even and y ≤ 0, for example f1 (-1, 0).'}
);
