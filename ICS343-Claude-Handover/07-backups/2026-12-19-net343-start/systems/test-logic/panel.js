/* test-logic trace panel: the Java listing with the lines that ran lit, the inputs as a row of value chips (one control
   kind: a chip toggles a boolean or opens a small field for a number), and the internal values, clause and predicate
   values side by side. Changing an input reruns the twin. */
var TL_PANEL=(function(TR,F){
'use strict';
var esc=F._.esc;
function show(v){return typeof v==='string'?'"'+v+'"':v===undefined?'':String(v)}
function panel(host,o){
  o=o||{};var R=o.runner;if(!R||!R.isRunner)throw new Error('trace.panel needs {runner}.');
  var parsed=TR.parseInputs(R,o.inputs||{});if(parsed.error)throw new Error(parsed.error);
  var inp=parsed.values,what=o.show||['lines','vars','clauses'],view=o.view||R.view,sets=o.sets||null;
  var lines=R.src.map(function(s,i){return {n:R.first+i,s:s}}).filter(function(l){return !view||(l.n>=view[0]&&l.n<=view[1])});
  var code='<ol class="test-logic-code" aria-label="'+esc(R.title)+'">'+lines.map(function(l){return '<li data-l="'+l.n+'"><span class="ln">'+(R.numbered?l.n:l.n)+'</span><code>'+esc(l.s||' ')+'</code></li>'}).join('')+'</ol>';
  var side='<div class="test-logic-side"><h4>Inputs</h4><div class="test-logic-in">'+
    (sets?'<select aria-label="Input set">'+sets.map(function(s,i){return '<option value="'+i+'">'+esc(s.label)+'</option>'}).join('')+'</select>':'')+
    '<span class="sm test-logic-chips" role="group" aria-label="Inputs"></span></div><div class="test-logic-err" aria-live="polite"></div>'+
    '<div data-part="clauses"></div><div data-part="vars"></div><div data-part="out"></div></div>';
  var hint=R.numbered?'':'<p class="test-logic-hint">The book prints this code without line numbers; the numbers here count its lines.</p>';
  var root=F._.fig(host,'<div class="test-logic-tr"><div>'+code+hint+'</div>'+side+'</div>',{caption:o.caption||'',src:o.src||(R.source?R.source:''),max:o.max||1080,full:o.full!==false});
  var chips=root.querySelector('.test-logic-chips'),errEl=root.querySelector('.test-logic-err'),res=null,editing=null,inErr='';
  function drawChips(){
    chips.innerHTML=R.inputs.map(function(i){return '<button type="button" data-i="'+esc(i.name)+'" aria-label="'+esc(i.name)+' is '+esc(show(inp[i.name]))+(i.type==='boolean'?', press to flip':', press to change')+'">'+esc(i.label||i.name)+' =<b>'+esc(show(inp[i.name]))+'</b></button>'}).join('');
  }
  function run(){
    res=TR.run(R,inp);errEl.textContent=res.error||inErr||'';inErr='';
    var ran={};res.lines.forEach(function(n){ran[n]=1});
    [].forEach.call(root.querySelectorAll('.test-logic-code li'),function(li){li.classList.toggle('on',!!ran[+li.getAttribute('data-l')])});
    var first=root.querySelector('.test-logic-code li.on'),box=root.querySelector('.test-logic-code');
    if(first&&box&&o.scroll!==false){var top=first.offsetTop-box.offsetTop-8;if(top<box.scrollTop||top>box.scrollTop+box.clientHeight-40)box.scrollTop=Math.max(0,top)}
    var cp=root.querySelector('[data-part=clauses]'),vp=root.querySelector('[data-part=vars]'),op=root.querySelector('[data-part=out]');
    if(what.indexOf('clauses')>=0){
      var ids=Object.keys(R.clauses),h='';
      if(ids.length){h+='<h4>Clauses</h4><table>'+ids.map(function(id){var c=res.clauses[id];
        var v=!c?'<td class="v"><small>not reached</small></td>':'<td class="v '+(c.value?'t':'f')+'">'+c.value+(c.evaluated?'':'<small>not evaluated</small>')+'</td>';
        return '<tr><td class="ln">'+esc(id)+'</td><td class="k">'+esc(R.clauses[id])+'</td>'+v+'</tr>'}).join('')+'</table>'}
      var pids=R.predOrder||Object.keys(R.preds);
      if(pids.length){h+='<h4>Predicates</h4><table>'+pids.map(function(id){var p=res.preds[id];
        return '<tr><td class="ln">line '+esc(id)+'</td><td class="k">'+esc(R.preds[id])+'</td>'+(p?'<td class="v '+(p.value?'t':'f')+'">'+p.value+'</td>':'<td class="v"><small>not reached</small></td>')+'</tr>'}).join('')+'</table>'}
      cp.innerHTML=h;
    }else cp.innerHTML='';
    if(what.indexOf('vars')>=0){
      var names=Object.keys(res.vars).filter(function(k){return R.inputs.every(function(i){return i.name!==k})||o.showInputs});
      vp.innerHTML=names.length?'<h4>Values at the end</h4><table>'+names.map(function(k){return '<tr><td class="k">'+esc(k)+'</td><td class="v">'+esc(show(res.vars[k].value))+'</td><td class="ln">line '+res.vars[k].line+'</td></tr>'}).join('')+'</table>':'';
    }else vp.innerHTML='';
    var outs=res.out.map(esc).join('\n');
    op.innerHTML=(outs||res.returned)?'<h4>'+(outs?'Output':'Returns')+'</h4>'+(outs?'<div class="test-logic-out">'+outs+'</div>':'')+(res.returned?'<div class="test-logic-out">returns '+esc(show(res.ret))+'</div>':''):'';
    if(o.onRun)o.onRun(res);
  }
  function edit(btn){
    var name=btn.getAttribute('data-i'),spec=R.inputs.filter(function(i){return i.name===name})[0];
    if(spec.type==='boolean'){inp[name]=!inp[name];drawChips();run();var nb=chips.querySelector('[data-i="'+name+'"]');if(nb)nb.focus();return}
    if(editing)return;editing=name;
    var span=document.createElement('span');span.className='test-logic-edit';span.innerHTML=esc(spec.label||name)+' = <input type="text" inputmode="numeric" value="'+esc(show(inp[name]))+'" aria-label="'+esc(name)+'">';
    btn.replaceWith(span);var f=span.querySelector('input');f.focus();f.select();
    function done(save){if(editing!==name)return;editing=null;if(save){var p=TR.parseInputs(R,name+' = '+f.value);if(p.error){inErr=p.error}else{inp[name]=p.values[name]}}
      drawChips();run();var nb=chips.querySelector('[data-i="'+name+'"]');if(nb)nb.focus()}
    f.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();done(true)}else if(e.key==='Escape'){e.preventDefault();done(false)}});
    f.addEventListener('blur',function(){done(true)});
  }
  chips.addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(b)edit(b)});
  var sel=root.querySelector('.test-logic-in select');
  if(sel)sel.addEventListener('change',function(){var p=TR.parseInputs(R,sets[+sel.value].inputs);if(!p.error){inp=p.values;drawChips();run()}});
  drawChips();run();
  return {el:root,run:function(x){var p=TR.parseInputs(R,x||{});if(p.error)throw new Error(p.error);
      var ks=x&&typeof x==='object'?Object.keys(x):Object.keys(p.values);ks.forEach(function(k){inp[k]=p.values[k]});drawChips();run();return res},
    result:function(){return res},inputs:function(){return Object.assign({},inp)}};
}
return {panel:panel};
})(TL_TRACE,TL_FIG);
