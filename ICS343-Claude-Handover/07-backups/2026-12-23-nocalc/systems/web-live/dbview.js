/* web-live: the Database view. The collections as compact document cards, updated after every operation; a new
   document and a changed field are briefly highlighted, a deleted document shows struck through until the next
   change. Used by panel (o.db) and booklet (views with 'db'). */
/* the Storage line: localStorage / sessionStorage of the frame, one row per key (long values shortened) */
function wlStorageView(host){var st={};
  function draw(){var rows=[];['localStorage','sessionStorage'].forEach(function(n){(st[n]||[]).forEach(function(kv){var v=String(kv[1]);
      rows.push('<div class="wl-str"><span class="wl-dk">'+n+'</span> <b>'+esc(kv[0])+'</b> <span class="tk-s" title="'+esc(v)+'">"'+esc(v.length>48?v.slice(0,44)+'…':v)+'"</span></div>')})});
    host.innerHTML='<p class="wl-lbl">Storage</p>'+(rows.length?rows.join(''):'<p class="wl-empty">localStorage and sessionStorage are empty.</p>')}
  draw();return {update:function(d){st[d.kind]=d.items;draw()},reset:function(){st={};draw()}}}
function wlDbView(host){var prev=null;
  function val(v){if(v===null)return '<span class="wl-ck">null</span>';if(typeof v==='number')return '<span class="tk-n">'+v+'</span>';if(typeof v==='boolean')return '<span class="wl-ck">'+v+'</span>';
    if(typeof v==='string'){if(/^[0-9a-f]{24}$/.test(v))return '<span class="wl-oid" title="'+v+'">ObjectId(…'+v.slice(-6)+')</span>';if(/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(v))return '<span class="wl-dt">'+esc(v.slice(0,16).replace('T',' '))+'</span>';
      return '<span class="tk-s">"'+esc(v.length>40?v.slice(0,39)+'…':v)+'"</span>'}
    if(Array.isArray(v))return '['+v.map(val).join(', ')+']';
    if(typeof v==='object')return '{ '+Object.keys(v).map(function(k){return esc(k)+': '+val(v[k])}).join(', ')+' }';return esc(String(v))}
  function render(colls){var names=Object.keys(colls||{});
    if(!names.length){host.innerHTML='<p class="wl-empty">No collections yet.</p>';prev=colls;return}
    host.innerHTML=names.map(function(c){var docs=colls[c],old=prev&&prev[c]||null,byId={};(old||[]).forEach(function(d){byId[String(d._id)]=d});
      var seen={},cards=docs.map(function(d){var id=String(d._id),o=byId[id];seen[id]=1;var isNew=prev&&!o;
        return '<div class="wl-doc'+(isNew?' wl-flash':'')+'">'+Object.keys(d).map(function(k){var ch=o&&JSON.stringify(o[k])!==JSON.stringify(d[k]);
          return '<div class="wl-df'+(ch?' wl-flash':'')+'"><span class="wl-dk">'+esc(k)+'</span> '+val(d[k])+'</div>'}).join('')+'</div>'});
      (old||[]).forEach(function(d){if(!seen[String(d._id)])cards.push('<div class="wl-doc wl-gone" aria-label="deleted">'+Object.keys(d).slice(0,3).map(function(k){return '<div class="wl-df"><span class="wl-dk">'+esc(k)+'</span> '+val(d[k])+'</div>'}).join('')+'</div>')});
      return '<p class="wl-lbl">'+esc(c)+' <span class="wl-mut">('+docs.length+' document'+(docs.length===1?'':'s')+')</span></p><div class="wl-docs">'+cards.join('')+'</div>'}).join('');
    prev=colls}
  render(null);return {render:render}}
