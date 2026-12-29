/* net-small, stuffing worksheets (NSSF) and their CSS (NSSF_CSS). show: 'byteStuff' | 'byteUnstuff' | 'bitStuff' | 'bitUnstuff'
   options: data; flip:true lets a tap change one cell (byte: D, F, E; bit: 0, 1); back:true adds the receiver's result;
   frame:true draws the two flags, header and trailer around the line; blank:true hides the result (for a question). */
var NSSF_CSS=[
'.ns-st{display:grid;gap:13px;font-family:var(--fk-f-label);color:var(--fk-ink);text-align:center}',
'.ns-st{gap:4px}.ns-st>[data-ln]{padding:8px 12px 10px;border-radius:8px}',
'.ns-st [data-j].fut{visibility:hidden}.ns-st .c.cur,.fk .ns-st button.c.cur{outline:3px solid var(--fk-a);outline-offset:1px}.ns-st .dim{opacity:.35}',
'.ns-st .nm{font-size:14.5px;font-weight:600;color:var(--fk-ink2);margin:0 0 5px}',
'.ns-st .rw,.fk .ns-st .rw.sm{display:flex;max-width:none;margin:0;flex-wrap:wrap;justify-content:center;gap:4px 3px}',
'.ns-st .c{box-sizing:border-box;min-width:30px;height:34px;padding:0 4px;border:1.4px solid var(--fk-hair);border-radius:5px;font:600 17px/31px var(--fk-f-mono);color:var(--fk-ink);background:var(--fk-paper);text-align:center}',
'.ns-st .bit .c.fl,.ns-st .bit .c.hd{width:auto;padding:0 6px;letter-spacing:.04em}','.ns-st .bit .c:not(.fl):not(.hd){min-width:22px;width:22px;padding:0}','.ns-st .bit .c{height:30px;line-height:27px;border-radius:4px}',
'.fk .ns-st button.c{all:unset;box-sizing:border-box;min-width:34px;height:44px;border:1.4px solid var(--fk-ink2);border-radius:6px;font:600 17px/41px var(--fk-f-mono);color:var(--fk-ink);background:var(--fk-paper);text-align:center;cursor:pointer}.fk .ns-st button.c:hover{border-color:var(--fk-a)}.fk .ns-st button.c:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}',
'.fk .ns-st .bit button.c{min-width:26px;width:26px}',
'.ns-st .c.add{border:2px solid var(--fk-a);background:var(--fk-a-fill);font-weight:800}',
'.ns-st .c.drop{border:2px dashed var(--fk-a);color:var(--fk-ink2);text-decoration:line-through}',
'.ns-st .c.sp{font-weight:800;border-color:var(--fk-ink)}.ns-st .c.fl{background:var(--fk-ink);color:var(--fk-paper);border-color:var(--fk-ink)}.ns-st .c.hd{border-style:dashed;font-family:var(--fk-f-label);font-size:14px;font-weight:500;color:var(--fk-ink2);padding:0 8px}',
'.ns-st .c.end{border:2px solid var(--fk-hit);color:var(--fk-hit)}',
'.ns-st .u{display:inline-flex;flex-direction:column;align-items:center}.ns-st .u i{font:500 13px/16px var(--fk-f-mono);font-style:normal;color:var(--fk-ink2);height:16px}.ns-st .u i.on{color:var(--fk-a);font-weight:800}',
'.ns-st .lg{font-size:14.5px;color:var(--fk-ink);margin:0}.ns-st .lg b{font-weight:700}',
'@media (max-width:520px){.ns-st .rw{gap:4px 2px}.ns-st .bit .c:not(.fl):not(.hd){min-width:20px;width:20px}.ns-st .c{min-width:27px;font-size:16px}}'
].join('\n');
var NSSF=(function(){
'use strict';
var E=NSS;
function row(name,inner,bit,ln,live){return '<div'+(ln?' data-ln="'+ln+'"':'')+'><div class="nm">'+name+'</div><div class="rw'+(bit?' bit':'')+(live?' sm':'')+'">'+inner+'</div></div>'}
function cell(x,k,j){return '<span'+(j==null?'':' data-j="'+j+'"')+' class="c'+(x.add?' add':x.drop?' drop':x.end?' end':!k&&/^[EF]$/.test(x.b)?' sp':'')+'"'+(x.add||x.drop?' data-ln="extra"':'')+'>'+x.b+'</span>'}
function count(x,j){return '<span class="u" data-j="'+j+'">'+cell(x,1)+'<i'+(x.n===5?' class="on"':'')+'>'+(x.n||'')+'</i></span>'}
function around(o,inner){return o.frame?'<span class="c fl" data-ln="flag">'+(o.bits?'01111110':'F')+'</span><span class="c hd">header</span>'+inner+'<span class="c hd">trailer</span><span class="c fl" data-ln="flag">'+(o.bits?'01111110':'F')+'</span>':inner}
function btn(b,i){return '<button type="button" class="c'+(/^[EF]$/.test(b)?' sp':'')+'" data-i="'+i+'" aria-label="position '+(i+1)+': '+b+', change it">'+b+'</button>'}
function wire(next,arr,join){return function(fig,set){[].forEach.call(fig.querySelectorAll('button.c'),function(b){b.onclick=function(){var a=arr.slice(),i=+b.getAttribute('data-i');a[i]=next[a[i]]||'D';set({data:join(a)});var n=fig.querySelector('button.c[data-i="'+i+'"]');if(n)n.focus({preventScroll:true})}})}}
function stuff(o,bit){var r=bit?E.bitStuff(o):E.byteStuff(o),src=bit?r.data.split(''):r.data,live=o.flip&&o.control!==false,h='';
  h+=row(live?'Data, '+src.length+(bit?' bits':' bytes')+' (tap to change one)':'Data, '+src.length+(bit?' bits':' bytes'),live?src.map(btn).join(''):src.map(function(b,i){return cell({b:b},bit,'s'+i)}).join(''),bit,'data',live);
  if(!o.blank){h+=row('On the link, '+r.length+(bit?' bits':' bytes'),around({frame:o.frame,bits:bit},r.cells.map(bit?count:function(x,j){return cell(x,0,j)}).join('')),bit,'sent');
    if(o.back)h+=row('Handed up by the receiver',src.map(function(b){return cell({b:b},bit)}).join(''),bit,'back');
    h+='<p class="lg">'+(bit?'Below each 1: how many 1s in a row. ':'')+'<b>'+r.added+' added</b>: '+src.length+' + '+r.added+' = '+r.length+(bit?' bits':' bytes')+'</p>'}
  return {html:'<div class="ns-st">'+h+'</div>',wire:live?wire(bit?{0:'1',1:'0'}:{D:'F',F:'E',E:'D'},src,function(a){return a.join(bit?'':' ')}):null}}
function unstuff(o,bit){var r=bit?E.bitUnstuff(o):E.byteUnstuff(o),h=row('On the link',around({frame:o.frame,bits:bit},o.blank?(bit?String(o.data).replace(/\s/g,'').split(''):String(o.data).split(/\s+/)).map(function(b){return cell({b:b},bit)}).join(''):r.cells.map(bit?count:function(x,j){return cell(x,0,j)}).join('')),bit,'sent');
  if(!o.blank)h+=row('Handed up, '+r.length+(bit?' bits':' bytes'),(bit?r.out.split(''):r.out).map(function(b,i){return cell({b:b},bit,'o'+i)}).join(''),bit,'back')+'<p class="lg">Crossed out: the '+r.removed+' '+(bit?'bits':'escapes')+' the receiver removes.</p>';
  return {html:'<div class="ns-st">'+h+'</div>'}}
return {byteStuff:function(o){return stuff(o,0)},bitStuff:function(o){return stuff(o,1)},byteUnstuff:function(o){return unstuff(o,0)},bitUnstuff:function(o){return unstuff(o,1)}}})();
