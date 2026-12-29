/* net-practice: 'np-grid', a table with some cells blank, one mark per blank (README.md has the item shape).
   Runs in test-practice's part frame, so it has paper mode, worked steps one at a time and the self-mark. */
var NP_CSS=['.np-w{overflow-x:auto;max-width:100%;padding:2px}',
'.np-t{border-collapse:separate;border-spacing:0;font:500 15px/1.35 var(--f-ui);color:var(--ink);border:1px solid var(--line);border-radius:10px;background:var(--card);word-break:normal;overflow-wrap:normal;hyphens:none}',
'.np-t th,.np-t td{padding:7px 10px;border-bottom:1px solid var(--line);border-right:1px solid var(--line);text-align:left;vertical-align:middle}',
'.np-t tr>:last-child{border-right:0}.np-t tbody tr:last-child>*{border-bottom:0}',
'.np-t thead th{font:600 13.5px/1.3 var(--f-ui);color:var(--muted);background:var(--soft)}.np-t thead th:first-child{border-top-left-radius:9px}.np-t thead th:last-child{border-top-right-radius:9px}',
'.np-t tbody th{font:600 14.5px/1.3 var(--f-ui);color:var(--ink);background:var(--soft)}',
'.np-t td{font-variant-numeric:tabular-nums}.np-t th{white-space:nowrap}.np-t .np-c{flex-wrap:nowrap}.np-m{margin-left:5px}',
'.np-i{box-sizing:content-box;height:34px;padding:0 8px;font:15px var(--f-mono);color:var(--ink);background:var(--paper,var(--card));border:1.5px solid var(--line-2,var(--line));border-radius:8px;min-width:2ch;max-width:100%}',
'select.np-i{font:15px var(--f-ui);height:36px;box-sizing:border-box;padding-right:6px;background:var(--card)}',
'.np-i:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}',
'.np-i:disabled{opacity:1;color:var(--text);background:var(--soft)}',
'.np-i.np-good{border-color:var(--good-line);background:var(--good-soft)}',
'.np-i.np-bad{border-color:var(--bad-line);background:var(--bad-soft);box-shadow:0 0 0 3px var(--bad-soft)}',
'.np-c{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}.np-m{font:700 13px/1 var(--f-ui)}.np-m.np-good{color:var(--good)}.np-m.np-bad{color:var(--bad)}',
'.np-k{font:600 15px var(--f-mono);color:var(--good)}',
'@media (max-width:600px){.np-t th,.np-t td{padding:6px 7px}.np-t{font-size:14px}.np-i{padding:0 6px;font-size:16px;height:42px}select.np-i{height:44px}}'];
function npCss(){if(document.getElementById('np-css'))return;var s=document.createElement('style');s.id='np-css';s.textContent=NP_CSS.join('\n');document.head.appendChild(s)}
function npTable(a,cell){var i=0,at={};NPE.blanks(a).forEach(function(x,n){at[x.r+','+x.c+','+x.p]=n});
 function one(c,r,k){if(NPE.isBlank(c))return cell(c,at[r+','+k[0]+','+k[1]]);return c&&typeof c==='object'?(c.html||c.text||''):(c==null?'':String(c))}
 return '<div class="np-w"><table class="np-t">'+(a.head&&a.head.length?'<thead><tr>'+a.head.map(function(h){return '<th scope="col">'+h+'</th>'}).join('')+'</tr></thead>':'')+'<tbody>'+
  (a.rows||[]).map(function(R,r){return '<tr>'+R.map(function(c,j){if(c&&typeof c==='object'&&c.head!=null&&!NPE.isBlank(c))return '<th scope="row">'+c.head+'</th>';
   if(c&&typeof c==='object'&&c.parts){var p=-1;return '<td><span class="np-c">'+c.parts.map(function(x){if(NPE.isBlank(x))p++;return one(x,r,[j,p])}).join(' ')+'</span></td>'}
   return '<td>'+one(c,r,[j,0])+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
function npFilled(a){return npTable(a,function(b){return '<span class="np-k">'+esc(String(NPE.keys(b)[0]))+'</span>'})}
function npWhere(x){var p=[];if(x.row&&x.rowIsHead)p.push('row <b>'+x.row+'</b>');else p.push('row '+(x.r+1));if(x.col)p.push('column <b>'+x.col+'</b>');return p.join(', ')}
var NP_TAGS={'np-empty':'That leaves a blank empty.'};
/* the table, its checks and its feedback: np-grid, and np-drill with a generated table (drill.js), both run this */
function npRender(w,q,r,done,H){npCss();var a=q.a,L=NPE.blanks(a),ins=[],F;
  var q2=Object.create(q);q2.steps=(q.steps||[]).concat([{html:'<p>The full table:</p>'+npFilled(a)}]);
  function marks(res,all){ins.forEach(function(x,i){x.classList.remove('np-good','np-bad');var m=x.nextSibling;if(m&&m.className&&/np-m/.test(m.className))m.remove();
    var st=res.state[i],show=st==='ok'&&(all||i<res.first||a.chain===false)?'good':st!=='ok'&&(i===res.first||a.chain===false&&st==='no')?'bad':'';
    if(show){x.classList.add('np-'+show);x.insertAdjacentHTML('afterend','<span class="np-m np-'+show+'" aria-hidden="true">'+(show==='good'?'✓':'✗')+'</span>');x.setAttribute('aria-invalid',show==='bad')}else x.removeAttribute('aria-invalid')})}
  F=K.use('test-practice').frame(w,q2,r,done,H,{checkLabel:'Check my table',
   input:function(h,v,locked){h.innerHTML=npTable(a,function(b,n){var x=L[n],lab=esc(plain(npWhere(x)));
      if(b.sel)return '<select class="np-i" data-n="'+n+'" aria-label="'+lab+'"><option value="">'+esc(b.ph||'Choose')+'</option>'+b.sel.map(function(o){return '<option>'+esc(String(o))+'</option>'}).join('')+'</select>';
      var wd=b.w||Math.max(3,Math.min(22,Math.max.apply(0,NPE.keys(b).map(function(k){return String(k).length}))+1));
      return '<input class="np-i" data-n="'+n+'" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="'+(b.norm==='num'||b.norm==='ip'?'decimal':'text')+'" style="width:'+wd+'ch" placeholder="'+esc(b.ph||'')+'" aria-label="'+lab+'">'});
     ins=[].slice.call(h.querySelectorAll('.np-i'));v=v||[];ins.sort(function(x,y){return x.dataset.n-y.dataset.n});
     ins.forEach(function(x,i){x.value=v[i]==null?'':v[i];x.disabled=!!locked;x.addEventListener('input',function(){x.classList.remove('np-good','np-bad');var m=x.nextSibling;if(m&&/np-m/.test(m.className||''))m.remove()});
      x.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();var n=ins[i+1];if(n)n.focus();else{var c=w.querySelector('.tp-check');if(c)c.click()}})});
     if(locked&&v.length)marks(NPE.check(a,v),true)},
   value:function(){return ins.map(function(x){return x.value.trim()})},
   empty:function(v){return v.every(function(x){return x===''})},emptyMsg:'Fill in at least the first blank, then check.',
   check:function(v){var R=NPE.check(a,v);if(R.ok)return {ok:true,score:L.length+' of '+L.length+' blanks right.'};
    var x=L[R.first],b=x.b,at=npWhere(x),one=R.state[R.first]==='empty'?'The first blank still empty is at '+at+'.':'The first one to fix is at '+at+'. '+(R.slip?R.slip.why:'');
    if(b.ask&&!R.slip)one+=' Ask yourself: '+b.ask;
    return {ok:false,head:R.right+' of '+R.total+' blanks right.',lines:[{why:one,tag:R.state[R.first]==='no'&&R.slip?R.slip.tag:''}],foot:a.chain===false||R.right+1>=R.total?'':'Blanks after it may lean on it, so fix this one first.',R:R}},
   marked:function(res){marks(res.R);var x=ins[res.R.first];if(x)x.focus({preventScroll:true})},
   lock:function(){ins.forEach(function(x){x.disabled=true});marks(NPE.check(a,ins.map(function(x){return x.value})),true)}})}
K.kind('np-grid',{label:'Fill the table',tags:NP_TAGS,render:npRender,
 answerText:function(q,v){v=v&&v.a||v||[];return NPE.blanks(q.a).map(function(x,i){return plain(npWhere(x))+': '+(v[i]||'(empty)')}).join('; ')},
 keyText:function(q){return NPE.blanks(q.a).map(function(x){return plain(npWhere(x))+': '+NPE.keys(x.b)[0]}).join('; ')}});
/* chapters may draw the finished table on a slide: use('net-practice').filled(a) returns HTML; css() injects the styles */
/* table(a, cell(blank, n)) and where(blank) draw the same table for design/mockexam.js */
API={filled:function(a){npCss();return npFilled(a)},table:function(a,cell){npCss();return npTable(a,cell)},where:npWhere,engine:NPE};
