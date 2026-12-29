/* web-live: hover linking between code and its output. Every console line carries the file and line that printed it
   (frame.js whereLog; morgan lines carry their app.use(morgan(...)) line; a response carries its res.send / res.json /
   res.end line). Hover a code line that printed something: its console lines (all of them, for a line in a loop), its
   Network row and, in the exchange form, the response screen get a soft tint with a thin accent edge. Hover a console
   line: its code line is marked the same way (its file opens for the moment, the code box scrolls to it). A line with
   no output does nothing. Keyboard and touch: focus or tap a console line to keep its link shown; tap again, Enter,
   Space or Escape lets go. No controls, no tooltips; text selection still works (a tap that ends a selection is ignored).
   c = {root, cv, con, cur(), open(file) -> true when it is now shown, restore(), screen (element or null), S, codeOk()} */
function wlHover(c){
  var con=c.con,cv=c.cv,root=c.root;if(!con||!cv||!cv.lineAt)return {refresh:function(){}};
  var key=null,from=null,pinned=null,switched=false,lastPtr='mouse',wasPinned=false;
  function q(k){return k?[].slice.call(root.querySelectorAll('.wl-cl[data-wls],.wl-nr[data-wls]')).filter(function(r){return r.getAttribute('data-wls')===k}):[]}
  function split(k){var i=k.lastIndexOf(':');return {file:k.slice(0,i),line:+k.slice(i+1)}}
  function clear(){[].forEach.call(root.querySelectorAll('.wl-hov'),function(x){if(x.classList.contains('wl-l'))return;x.classList.remove('wl-hov')});cv.hover(0)}
  /* keep a row of the console box in view without moving the page */
  function inBox(r){var b=con,top=r.getBoundingClientRect().top-b.getBoundingClientRect().top+b.scrollTop;if(b.scrollHeight<=b.clientHeight)return;
    if(top<b.scrollTop||top+r.offsetHeight>b.scrollTop+b.clientHeight)b.scrollTop=Math.max(0,top-b.clientHeight/3)}
  function paint(){clear();if(!key)return;var rows=q(key),L=split(key),shown=c.cur()===L.file;
    rows.forEach(function(r){r.classList.add('wl-hov')});
    var scr=c.screen&&c.S&&c.S.navSrc&&c.S.navSrc()===key;if(scr)c.screen.classList.add('wl-hov');
    if(shown)cv.hover(L.line);return rows}
  /* code -> output */
  function fromCode(n){var k=n?c.cur()+':'+n:null;if(k&&!q(k).length&&!(c.screen&&c.S&&c.S.navSrc&&c.S.navSrc()===k))k=null;
    if(k===key&&from==='code')return;if(pinned)return;key=k;from=k?'code':null;var rows=paint();
    if(rows&&rows.length){var first=rows.filter(function(r){return r.classList.contains('wl-cl')})[0];if(first)inBox(first)}}
  cv.el.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;fromCode(cv.lineAt(e.clientY))});
  cv.el.addEventListener('pointerleave',function(e){if(from==='code'){key=null;from=null;clear()}});
  /* output -> code */
  function show(row){var k=row.getAttribute('data-wls'),L=split(k);if(key===k&&from==='con')return;
    if(switched){c.restore();switched=false}
    if(c.cur()!==L.file&&c.codeOk()){if(c.open(L.file))switched=true}
    key=k;from='con';paint();if(c.cur()===L.file&&c.codeOk())cv.reveal(L.line)}
  function hide(){if(from!=='con')return;key=null;from=null;pinned=null;clear();if(switched){c.restore();switched=false}}
  function rowOf(t){var r=t&&t.closest&&t.closest('.wl-cl[data-wls]');return r&&con.contains(r)?r:null}
  con.addEventListener('pointerover',function(e){if(e.pointerType!=='mouse'||pinned)return;var r=rowOf(e.target);if(r)show(r)});
  con.addEventListener('pointerout',function(e){if(e.pointerType!=='mouse'||pinned)return;var r=rowOf(e.target);if(r&&!r.contains(e.relatedTarget))hide()});
  con.addEventListener('pointerdown',function(e){lastPtr=e.pointerType||'mouse';var r=rowOf(e.target);wasPinned=!!(r&&pinned===r)},true);
  con.addEventListener('focusin',function(e){var r=rowOf(e.target);if(!r)return;
    var kb=r.matches(':focus-visible');if(!kb&&lastPtr==='mouse')return;pinned=r;show(r)});
  con.addEventListener('focusout',function(e){var r=rowOf(e.target);if(r&&pinned===r)hide()});
  con.addEventListener('click',function(e){var r=rowOf(e.target);if(!r||lastPtr==='mouse')return;
    var sel=window.getSelection&&window.getSelection();if(sel&&!sel.isCollapsed&&r.contains(sel.anchorNode))return;
    if(wasPinned){hide();r.blur()}});
  con.addEventListener('keydown',function(e){var r=rowOf(e.target);if(!r)return;
    if(e.key==='Escape'){if(pinned){hide();e.preventDefault()}return}
    if(e.key==='Enter'||e.key===' '){e.preventDefault();if(pinned===r)hide();else{pinned=r;show(r)}}});
  /* the console redraws as lines arrive: put the marks back on the new rows */
  return {refresh:function(){if(!key)return;if(pinned&&!document.contains(pinned)){var again=q(key).filter(function(r){return r.classList.contains('wl-cl')})[0];pinned=again||null;if(again)again.focus({preventScroll:true})}paint()}}}
