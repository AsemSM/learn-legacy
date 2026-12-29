/* code-panel: a book's code listing drawn as web-live's code panel (systems/web-live: css.js .wl-cv/.wl-ed/.wl-pre/.wl-l,
   the same surface, gutter and marked-line look as WL.code), without web-live's runtime. design/hl.js colours the Java.
   K.use('code-panel').list(lines, o) returns HTML. o = {start (first book line number, default 1), nums:false (no gutter),
   on:[n] (marked lines), ld:[n] / fu:[n] (last-def / first-use tint), tags:{n:html} (a quiet note after the line, e.g.
   'call site'), show:[n] (only these lines, a ⋮ row for each gap), key:'line:' (data-ln prefix, default 'ln:'; false for
   none), keys:{n:'more keys'} (extra data-ln keys on line n), html:true (lines are already HTML, e.g. with linked
   clause spans), gut:{n:'label'} (gutter text for line n in place of its number), cls:'x' (extra class on the panel)}.
   Each line carries data-ln="ln:N" (N = book number), so linked prose (systems/reading, data-ln="ln:N") lights it.
   Long lines wrap (2026-12-20, no sideways scroll): the number stays on the first visual line in its own gutter, and
   the rest of the line hangs 4ch past the line's own indent (capped at 20ch), so a wrapped line reads as one statement. */
var CP_CSS=[
'.wl-cv.cp{border:1px solid var(--line,#ccc);border-radius:8px;overflow:hidden;margin:0;--cp-gw:calc(var(--wl-gw,2ch) + 1ch);--cp-g:calc(var(--cp-gw) + 12px)}',
'.wl-cv.cp.cp-nonum{--cp-g:0px}',
'.wl-cv.cp .wl-ed{max-height:none}',
'.wl-cv.cp pre.wl-pre{white-space:pre-wrap;overflow-wrap:anywhere;min-width:0}',
'.wl-cv.cp .wl-l{position:relative;--cp-h:min(calc(var(--cp-i,0ch) + 4ch),20ch);padding-left:calc(var(--cp-g) + var(--cp-h));text-indent:calc(0px - var(--cp-h))}',
'.wl-cv.cp .wl-l *{text-indent:0}',
'.wl-cv.cp .wl-l::before{content:attr(data-n);position:absolute;left:0;top:0;width:var(--cp-gw);margin:0;text-indent:0}',
'.wl-cv.cp.cp-nonum .wl-l::before{display:none}',
'.wl-cv.cp .wl-l.rd-on,.wl-cv.cp .wl-l.rd-hov,.wl-cv.cp .wl-l.on{margin:0 0 0 -8px;padding-left:calc(8px + var(--cp-g) + var(--cp-h));background:var(--hl-cur,var(--accent-soft));box-shadow:inset 3px 0 0 var(--rd-lit,var(--hl-bar,var(--accent)))}',
'.wl-cv.cp .wl-l.rd-on::before,.wl-cv.cp .wl-l.rd-hov::before,.wl-cv.cp .wl-l.on::before{left:8px}',
'.wl-cv.cp .wl-l.ld{box-shadow:inset 3px 0 0 var(--fk-b,var(--accent))}.wl-cv.cp .wl-l.fu{box-shadow:inset 3px 0 0 var(--fk-a,var(--accent))}',
'.wl-cv.cp .cp-tag{margin-left:1.4em;font:600 11.5px var(--f-ui,system-ui);color:var(--muted,#777);-webkit-user-select:none;user-select:none}',
'.wl-cv.cp .wl-l.ld .cp-tag{color:var(--fk-b)}.wl-cv.cp .wl-l.fu .cp-tag{color:var(--fk-a)}',
'.wl-cv.cp .cp-gap{color:var(--muted,#777);line-height:1.1}'
].join('\n');
function cpCss(){if(typeof document==='undefined')return;wlCss();if(document.getElementById('cp-css'))return;
  var st=document.createElement('style');st.id='cp-css';st.textContent=CP_CSS;document.head.appendChild(st)}
function cpList(lines,o){o=o||{};cpCss();var st=o.start||1,prev=null,h='',key=o.key===false?null:(o.key||'ln:'),wide=0;
  function has(a,n){return a&&a.indexOf(n)>=0}
  lines.forEach(function(l,i){var n=st+i;if(o.show&&!has(o.show,n))return;
    if(o.show&&prev!==null&&n!==prev+1)h+='<span class="wl-l cp-gap" data-n="">⋮</span>';prev=n;
    var c=['wl-l'];if(has(o.on,n))c.push('on');if(has(o.ld,n))c.push('ld');if(has(o.fu,n))c.push('fu');
    var t=o.html?String(l):esc(l),ind=(o.html?t.replace(/<[^>]*>/g,''):String(l)).match(/^ */)[0].length;
    var g=o.gut&&(n in o.gut)?String(o.gut[n]):String(n);if(g.length>wide)wide=g.length;
    var ks=[];if(key)ks.push(key+n);if(o.keys&&o.keys[n])ks.push(o.keys[n]);
    /* tk-note: design/hl.js skips text inside a tk- span, so a tag like 'return' is not coloured as code */
    h+='<span class="'+c.join(' ')+'" data-n="'+esc(g)+'"'+(ks.length?' data-ln="'+esc(ks.join(' '))+'"':'')+(ind?' style="--cp-i:'+ind+'ch"':'')+'>'+(t||' ')+(o.tags&&o.tags[n]?'<span class="cp-tag tk-note">'+o.tags[n]+'</span>':'')+'</span>'});
  return '<div class="wl-cv cp'+(o.nums===false?' cp-nonum':'')+(o.cls?' '+o.cls:'')+'"'+(wide>2?' style="--wl-gw:'+wide+'ch"':'')+'><div class="wl-ed"><pre class="code wl-pre">'+h+'</pre></div></div>'}
API={list:cpList,css:cpCss};
