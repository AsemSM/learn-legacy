/* np-drill: a problem with new numbers every time. a:{gen:'vlsm'} names a generator (drill-addr.js and the other drill-*.js files).
   The seed sits on the saved record (r.ds), so a reload shows the same problem with the typed values; r.dk counts the problems
   solved in a row (right at the first check; a mistake starts it again) and r.dl is the last seed that was counted. */
var ND_CSS=['.np-d{border:1px solid var(--line);border-radius:12px;background:var(--card);padding:12px 16px;margin:0 0 14px;scroll-margin-top:90px}.np-d>:first-child{margin-top:0}.np-d>:last-child{margin-bottom:0}',
'.np-d code{font-weight:500;overflow-wrap:anywhere}.np-d-f{margin-top:8px}.np-d table:not(.np-t){border-collapse:collapse;font-variant-numeric:tabular-nums;margin:6px 0 10px}.np-d table:not(.np-t) td,.np-d table:not(.np-t) th{padding:4px 12px 4px 0;text-align:left;border:0;background:none}',
'.np-pos td{text-align:center;padding:5px 8px}.np-dc{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:14px}.np-ds{font:500 14px/1.3 var(--f-ui);color:var(--muted)}',
'@media (max-width:600px){.np-d-w .np-t tbody th{white-space:normal}.np-d-w .np-t th,.np-d-w .np-t td{padding:6px 5px}.np-d-w .np-i{padding:0 5px}.np-d{padding:10px 12px}.np-pos td{padding:4px 5px}}'];
var ND_TAGS={'given-as-first':'That takes the given address as the first one of its block.','vlsm-order':'That places unequal subnets in the order of the list, not largest first.','merge-count':'That subtracts the number of blocks from the prefix, not the number of doublings.','one-block':'That counts one block instead of all of them.','last-as-first':'That starts a block on the last address of the block before.',
 'not-smallest':'That adds a router that does not have the smallest cost.','no-relax':'That leaves a cost as it was when a cheaper route had appeared.','forgot-link':'That copies a neighbor’s cost without adding the link.','kept-larger':'That keeps the larger of two costs.',
 'crc-bring-down':'That forgets to bring down the next bit in a CRC division.','crc-leading-bit':'That picks the wrong row in a CRC division.','crc-keeps-zeros':'That leaves the appended zeros in the codeword.','checksum-forget-carry':'That forgets the carry from the column on the right.','checksum-drop-carry':'That drops the last carry of a checksum.','checksum-no-complement':'That gives the sum instead of the checksum.','ham-syndrome-order':'That reads a Hamming syndrome backwards.','ham-from-left':'That counts Hamming positions from the left.',
 'stuff-lookahead':'That skips the extra 0 when a 0 already follows five 1s.','flags-forgotten':'That leaves the flags out of the frame length.','cdma-sign':'That mixes up the signs for the bits 1 and 0 in CDMA.','cdma-silence':'That mixes up silence and the bit 0 in CDMA.','forgot-two-way':'That counts one way where the signal goes there and back.','bits-as-bytes':'That mixes up bits and bytes.',
 'nl-dm-swap':'That swaps the rule of Differential Manchester: a change at the start means 0.','nl-swapped':'That swaps the levels for 0 and 1.','unit-ignored':'That forgets that a slot holds more than one bit.','no-framing':'That leaves out the framing bits.','shannon-no-log':'That uses the SNR without the logarithm.','levels-vs-bits':'That mixes up the number of levels and the bits per level.',
 'rsa-d-mod-n':'That finds d with n instead of φ(n).','phi-n-minus-1':'That mixes up φ(n) with n or n − 1.','power-as-product':'That multiplies by the exponent instead of raising to it.','forgot-mod':'That forgets to take the remainder.','autokey-as-additive':'That uses the first subkey for every letter.','autokey-cipher-feedback':'That takes the subkeys from the ciphertext.','autokey-shift':'That uses a letter’s own value as its subkey.'};
function ndSeed(q){var s=0,t=String(q.id||'')+q.a.gen;for(var i=0;i<t.length;i++)s=(s*31+t.charCodeAt(i))%1000003;return s}
function ndNow(q,r){return NPG.gen(q.a.gen,r&&r.ds!=null?r.ds:q._ds!=null?q._ds:ndSeed(q))}
function ndText(h){return plain(String(h).replace(/<\/(td|th|p|tr)>/g,' $&'))}
K.kind('np-drill',{label:'New numbers every time',tags:ND_TAGS,
 render:function render(w,q,r,done,H){if(!document.getElementById('nd-css')){var st=document.createElement('style');st.id='nd-css';st.textContent=ND_CSS.join('\n');document.head.appendChild(st)}npCss();
  var P=ndNow(q,r),seed=r.ds!=null?r.ds:ndSeed(q),q2=Object.create(q),box,host,say;q._ds=seed;q.why=P.why;q2.a=P.a;q2.steps=P.steps;q2.why=P.why;
  w.innerHTML='<div class="np-d">'+P.prompt+(P.fig?'<div class="np-d-f"></div>':'')+'</div><div class="np-d-w"></div><div class="ctl np-dc"><button type="button" class="np-new">New numbers</button><span class="np-ds" aria-live="polite"></span></div>';
  box=w.querySelector('.np-d');host=w.querySelector('.np-d-w');say=w.querySelector('.np-ds');
  if(P.fig)try{var o=Object.assign({},P.fig);delete o.sys;K.use(P.fig.sys).figure(box.querySelector('.np-d-f'),o)}catch(e){try{console.warn('np-drill: figure failed',q.a.gen,e)}catch(x){}}
  function streak(){say.textContent=r.dk?r.dk+' solved in a row':''}
  npRender(host,q2,r,function(status,extra){if(status!=='ok')r.dk=0;else if(r.dl!==seed)r.dk=(r.dk||0)+1;r.dl=seed;streak();done(status,extra)},H);
  /* typed values are kept as they are typed, so a reload brings them back */
  function keep(e){if(r.r||!e.target.classList.contains('np-i'))return;var L=[].slice.call(host.querySelectorAll('.np-i')).sort(function(x,y){return x.dataset.n-y.dataset.n});r.v=r.v&&typeof r.v==='object'?r.v:{s:0,n:0};r.v.a=L.map(function(x){return x.value});r.ds=seed;H.save()}
  host.addEventListener('input',keep);host.addEventListener('change',keep);
  w.querySelector('.np-new').onclick=function(){if(r.v&&r.v.n&&!r.r&&r.dl!==seed){r.dk=0;r.dl=seed}r.ds=seed+1;var res=w.parentNode&&w.parentNode.querySelector('.qb-res');
   if(res&&res.reset)res.reset();else{['r','v','t','x','g','gs','mt','ow','pt'].forEach(function(k){delete r[k]});H.save();render(w,q,r,done,H)}
   var b=w.querySelector('.np-d'),f=w.querySelector('.np-i');if(b&&b.getBoundingClientRect().top<80)b.scrollIntoView({block:'start'});if(f&&window.innerWidth>700)f.focus({preventScroll:true})};
  streak()},
 answerText:function(q,v){v=v&&v.a||v||[];return NPE.blanks(ndNow(q).a).map(function(x,i){return plain(npWhere(x))+': '+(v[i]||'(empty)')}).join('; ')},
 keyText:function(q){var P=ndNow(q);return 'The numbers on screen now: '+ndText(P.prompt)+' Key: '+NPE.blanks(P.a).map(function(x){return plain(npWhere(x))+': '+NPE.keys(x.b)[0]}).join('; ')}});
API.drill=function(gen,seed){return NPG.gen(gen,seed)};API.drills=function(){return Object.keys(NPG.gens)};
