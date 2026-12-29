/* net-line: line codes, multiplexing and capacity numbers, with their figures, and the answer kind 'nl-wave' (README.md).
   engine.js defines NLE (pure), figures.js defines NLF (SVG drawn at the real width). */
API={engine:NLE};Object.keys(NLE).forEach(function(k){if(k!=='_')API[k]=NLE[k]});Object.keys(NLF).forEach(function(k){API[k]=NLF[k]});
function nlWord(L){var W=NLE._.word,o=[];for(var i=0;i<L.length;i+=2)o.push(L[i]==null?'not drawn':L[i]===L[i+1]?W(L[i]):W(L[i])+' then '+(L[i+1]==null?'not drawn':W(L[i+1])));return o.join(', ')}
/* a = {code, bits, start?, last?}. The right waveform and its reason per bit are added as the last worked step. */
K.kind('nl-wave',{label:'Draw the waveform',tags:NLE.SLIPS,
 render:function(w,q,r,done,H){var a=q.a,C=NLE.CODES[a.code],E=NLE.encode(a),P=null,q2=Object.create(q);NLF.css();
  var mem=C.mem==='start'?'The line is <b>'+NLE._.word(E.start)+'</b> just before the first bit.':C.mem==='last'?'The last pulse before these bits was <b>'+(E.last>0?'positive':'negative')+'</b>.':'';
  q2.steps=(q.steps||[]).concat([{html:'<p>The full waveform, bit by bit:</p><div class="net-line-key"></div><ol class="net-line-why">'+E.steps.map(function(s){return '<li>'+s.why+'</li>'}).join('')+'</ol>'}]);
  function keyFig(){[].forEach.call(w.querySelectorAll('.net-line-key'),function(h){if(!h.firstChild)NLF.waves(h,{bits:E.bits,traces:[{code:a.code,start:a.start,last:a.last}],max:520})})}
  K.use('test-practice').frame(w,q2,r,done,H,{checkLabel:'Check my waveform',
   input:function(h,v,locked){h.innerHTML='<p class="net-line-tip">'+(mem?mem+' ':'')+'Tap or drag at the level you want, '+(C.half?'one half bit at a time.':'one bit at a time.')+'</p><div></div>';P=NLF.pad(h.lastChild,{code:a.code,bits:E.bits,start:E.start,levels:v||[],locked:!!locked})},
   value:function(){return P.value()},empty:function(v){return v.every(function(x){return x==null})},emptyMsg:'Draw the first bit, then go on to the right.',
   check:function(v){var R=NLE.check({code:a.code,bits:E.bits,start:E.start,last:E.last,answer:v});if(R.ok)return {ok:true,score:'All '+E.bits.length+' bits right.'};
    return {ok:false,head:R.blank?'Not finished.':'The first wrong bit is bit '+R.first+'.',lines:[{why:R.why,tag:R.blank?'':R.tag}],R:R}},
   marked:function(res){P.mark(res.R.first)},lock:function(){if(P)P.lock()}});
  keyFig();w.addEventListener('click',function(){setTimeout(keyFig,0)})},
 answerText:function(q,v){return nlWord(v&&v.a||v||[])},
 keyText:function(q){var E=NLE.encode(q.a);return E.name+' for '+E.bits+': '+nlWord(E.levels)}});
