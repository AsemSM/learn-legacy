/* net-code figures. Every drawing is an HTML string from NCF.html.<name>(opts), so a slide, a question prompt and a worked
   step all use the same one; NCF.figure(host, {kind, ...}) mounts one in the figure kit (window.FIGK). CSS classes start with
   net-code-, colours are the kit's --fk-* tokens. data-ln keys (for linked words) are listed in README.md. */
var NCF=(function(){
var D=typeof document!=='undefined'?document:null,E=NCE,H={};
var CSS=[
/* container-type makes the intrinsic width 0, so any host that shrinks to its content would collapse the drawing; contain-intrinsic gives it a size back */
'.net-code{--nc:28px;box-sizing:border-box;max-width:100%;container-type:inline-size;contain-intrinsic-inline-size:var(--net-code-w,min(480px,76vw));font:500 16px/1 var(--fk-f-mono);color:var(--fk-ink);font-variant-numeric:tabular-nums}',
'.net-code *{box-sizing:border-box}',
'.net-code-x{overflow-x:auto;overflow-y:hidden;padding:2px}',
'.net-code-in{width:max-content;margin:0 auto}',

/* cells */
'.net-code-r{display:grid;align-items:center;min-height:26px}',
'.net-code-c{display:block;text-align:center;line-height:26px;height:26px}',
'.net-code-lab{font:500 14px/1.25 var(--fk-f-label);color:var(--fk-ink2);white-space:nowrap;padding:0 10px 0 0;text-align:right}',
'.net-code-note{font:500 13.5px/1.25 var(--fk-f-label);color:var(--fk-ink2);white-space:nowrap;padding-left:12px;display:block}',
/* strip */
'.net-code-strip{display:grid;align-items:center;row-gap:3px}',
'.net-code-strip .net-code-c{border:1px solid var(--fk-ink2);border-left-width:0;height:30px;line-height:28px;background:var(--fk-paper)}',
'.net-code-strip .net-code-c.net-code-f{border-left-width:1px}',
'.net-code-strip .net-code-c.net-code-no{border-color:transparent;background:none;color:var(--fk-ink2);font:500 13px/18px var(--fk-f-label);height:18px}',
'.net-code .net-code-red{background:var(--fk-b-fill);font-weight:700}',
'.net-code .net-code-dat{background:var(--fk-a-fill)}',
'.net-code .net-code-hit{background:var(--fk-hit-fill);color:var(--fk-hit);font-weight:700;box-shadow:inset 0 0 0 2px var(--fk-hit)}',
'@container (max-width:430px){.net-code-in{--nc:22px;font-size:14.5px}.net-code-in.net-code-long{--nc:16px;font-size:13px}.net-code-note{display:none!important}.net-code-strip .net-code-lab{white-space:normal;max-width:62px;padding-right:5px;font-size:13px}.net-code-strip>.net-code-note{display:block!important;width:0;height:0;padding:0;overflow:hidden}}',
'.net-code .net-code-off{color:var(--fk-ink2);opacity:.45}',
'.net-code .net-code-emp{background:repeating-linear-gradient(135deg,transparent 0 4px,var(--fk-hair) 4px 5px)}',
'.net-code-brk{font:600 13.5px/1.2 var(--fk-f-label);color:var(--fk-hit);text-align:center;border-top:2px solid var(--fk-hit);padding-top:4px;margin-top:3px;white-space:nowrap}',
'.net-code-mv{font:700 14px/16px var(--fk-f-label);color:var(--fk-hit);text-align:center}',
/* division */
'.net-code-div .net-code-r{min-height:25px}.net-code-div .net-code-c{height:25px;line-height:25px}',
'.net-code-div .net-code-u{color:var(--fk-a);border-bottom:1.5px solid var(--fk-ink)}',
'.net-code-div .net-code-g{color:var(--fk-a);font-weight:600}',
'.net-code-div .net-code-u0{color:var(--fk-ink2);border-bottom:1.5px solid var(--fk-ink)}',
'.net-code-div .net-code-top{border-top:1.5px solid var(--fk-ink)}',
'.net-code-div .net-code-par{border-right:1.5px solid var(--fk-ink);border-radius:0 0 12px 0;width:8px;justify-self:end;margin-right:4px}',
'.net-code-div .net-code-z{background:var(--fk-b-fill)}',
'.net-code-div .net-code-dn{color:var(--fk-ok);font-weight:700}',
'.net-code-div .net-code-lead{font-weight:700}',
'.net-code-div .net-code-drop{color:var(--fk-ink2);opacity:.6}',
'.net-code-div .net-code-rem{background:var(--fk-b-fill);font-weight:700;border-top:1.5px solid var(--fk-b);border-bottom:1.5px solid var(--fk-b)}',
'.net-code-div .net-code-rem.net-code-f{border-left:1.5px solid var(--fk-b)}.net-code-div .net-code-rem.net-code-l{border-right:1.5px solid var(--fk-b)}',
'.net-code-poly{--nc:44px;font-family:var(--fk-f-label);font-size:16.5px}',
'@container (max-width:430px){.net-code-in.net-code-poly{--nc:31px;font-size:14px}}',
/* 2D block */
'.net-code-blk{display:grid;gap:0;width:max-content;margin:0 auto}',
'.net-code-blk .net-code-c,.fk .net-code-blk.sm>button.net-code-c{all:unset;box-sizing:border-box;display:block;width:var(--nb,38px);height:var(--nb,38px);text-align:center;font:500 17px/var(--nb,38px) var(--fk-f-mono);color:var(--fk-ink);border:0;padding:0}',
'.fk .net-code-blk.sm{display:grid;gap:0;margin:0 auto;max-width:none}',
'.net-code-blk .net-code-c.net-code-red,.fk .net-code-blk.sm>button.net-code-red{color:var(--fk-b);font-weight:700;background:var(--fk-b-fill)}',
'.fk .net-code-blk.sm>button.net-code-hit,.net-code-blk .net-code-c.net-code-hit{color:var(--fk-hit);background:var(--fk-hit-fill);font-weight:700;box-shadow:inset 0 0 0 2px var(--fk-hit)}',
'.fk .sm>button.net-code-c{cursor:pointer}.fk .sm>button.net-code-c:hover{outline:1.5px solid var(--fk-ink2);outline-offset:-2px}.fk .sm>button.net-code-c:focus-visible{outline:2px solid var(--fk-a);outline-offset:1px}',
'.net-code-blk .net-code-pl{border-left:2px solid var(--fk-ink)!important}.net-code-blk .net-code-pt{border-top:2px solid var(--fk-ink)!important}',
'.fk .net-code-blk>span:not([class]){border:0;padding:0}',
'@container (max-width:430px){.net-code .net-code-blk>.net-code-lb{width:0;overflow:hidden;padding:0!important}}',
'.fk .net-code-blk>.net-code-fl,.net-code-fl{display:block;border:0;font:600 14px/1.1 var(--fk-f-label);color:var(--fk-hit);align-self:center;padding:0 0 0 10px;white-space:nowrap}.fk .net-code-blk>.net-code-fl.net-code-v,.net-code-fl.net-code-v{padding:6px 0 0;text-align:center}',
'.fk .net-code-blk>.net-code-fl.net-code-okk,.net-code-fl.net-code-okk{color:var(--fk-ink2);font-weight:500}',
/* sums */
'.net-code table.net-code-sum,.net-code-sum{border-collapse:collapse;margin:0 auto;width:auto!important}',
'.net-code-sum td{border:0!important;background:none!important;padding:3px 0;text-align:center;font:500 17px/1.25 var(--fk-f-mono);color:var(--fk-ink);min-width:26px}',
'.net-code-sum td.net-code-lab{text-align:right;font:500 14px/1.25 var(--fk-f-label);color:var(--fk-ink2);padding-right:14px}',
'.net-code-sum tr.net-code-cy td{font-size:14px;color:var(--fk-hit);font-weight:700;padding:0}.net-code-sum tr.net-code-cy td.net-code-lab{font-weight:500}',
'.net-code-sum tr.net-code-line td:not(.net-code-lab){border-top:1.5px solid var(--fk-ink)!important}',
'.net-code-sum tr.net-code-out td:not(.net-code-lab){background:var(--fk-b-fill)!important;font-weight:700}',
'.net-code-sum td.net-code-ov{color:var(--fk-hit);font-weight:700}',
'.net-code-sum tr.net-code-chg td:not(.net-code-lab){color:var(--fk-hit);font-weight:700}',
/* hamming */
'.net-code-ham{display:grid;width:max-content;margin:0 auto;align-items:center;row-gap:5px}',
'.fk .net-code-ham>.sm{display:contents}',
'.net-code-ham .net-code-c,.fk .net-code-ham .sm>button.net-code-c{all:unset;box-sizing:border-box;display:block;text-align:center;width:var(--nh,34px);height:32px;font:500 17px/30px var(--fk-f-mono);color:var(--fk-ink);border:1px solid var(--fk-ink2);border-right-width:0;padding:0;background:var(--fk-paper)}',
'.net-code-ham .net-code-l,.fk .net-code-ham .sm>button.net-code-l{border-right-width:1px!important}',
'.fk .net-code-ham .sm>button.net-code-c{height:44px;line-height:42px;cursor:pointer}',
'.fk .net-code-ham .sm>button.net-code-red,.net-code-ham .net-code-c.net-code-red{background:var(--fk-b-fill);font-weight:700}',
'.net-code-ham .net-code-c.net-code-no{border:0!important;background:none;color:var(--fk-ink2);font:600 14px/18px var(--fk-f-label);height:18px}',
'.net-code-ham .net-code-c.net-code-in2{background:var(--fk-a-fill)}',
'.net-code-ham .net-code-c.net-code-out2{border-color:transparent!important;background:none}',
'.fk .net-code-ham .sm>button.net-code-hit,.net-code-ham .net-code-c.net-code-hit{background:var(--fk-hit-fill);color:var(--fk-hit);font-weight:700;box-shadow:inset 0 0 0 2px var(--fk-hit)}',
'.net-code-ham .net-code-lab{padding-right:8px;font-weight:600;color:var(--fk-ink)}',
'.net-code-ham .net-code-res{font:500 14px/1.2 var(--fk-f-label);color:var(--fk-ink2);padding-left:10px;white-space:nowrap}.net-code-ham .net-code-res b{font:700 17px/1 var(--fk-f-mono);color:var(--fk-ink);padding:2px 6px;border:1.5px solid var(--fk-b);background:var(--fk-b-fill)}',
'.net-code-ham .net-code-res.net-code-bad b{border-color:var(--fk-hit);background:var(--fk-hit-fill);color:var(--fk-hit)}',
'@container (max-width:430px){.net-code-ham{--nh:22px}.net-code-ham .net-code-c,.fk .net-code-ham .sm>button.net-code-c{font-size:15px}.net-code-ham .net-code-res span{display:none}.net-code-ham .net-code-lab{padding-right:4px}}',
/* the cells reset every property, so a part that a later beat draws (reading system) has to be faded here */
'.rd-fig .net-code-ham .net-code-c.rd-ghost{opacity:.13}',
/* copies of the divisor taken off a word */
'.net-code-cp{display:grid;align-items:center;row-gap:4px}.net-code-cp .net-code-c{height:30px;line-height:30px}.net-code-cp>div{display:contents}',
'.net-code-cp .net-code-w0{border-top:1.5px solid var(--fk-ink2);border-bottom:1.5px solid var(--fk-ink2);font-weight:600}',
'.net-code-cp .net-code-cc{background:var(--fk-a-fill);color:var(--fk-a);border:1px solid var(--fk-a);border-left-width:0;line-height:28px;font-weight:600}.net-code-cp .net-code-cc.net-code-f{border-left-width:1px}',
'.net-code-cp .net-code-lead{font-weight:700;box-shadow:inset 0 -3px 0 var(--fk-a)}.net-code-cp .net-code-gone{color:var(--fk-ink2);opacity:.5}',
'.net-code-cp .net-code-rem{background:var(--fk-b-fill);font-weight:700}.net-code-cp .net-code-wait{visibility:hidden}',
'@media (prefers-reduced-motion:no-preference){.net-code-cp.net-code-go .net-code-now .net-code-cc{animation:net-code-sl .55s cubic-bezier(.3,0,.2,1) both}.net-code-cp.net-code-go .net-code-aft .net-code-c,.net-code-cp.net-code-go .net-code-aft .net-code-note{animation:net-code-in .3s .6s both}}',
'@keyframes net-code-sl{from{transform:translateX(var(--net-code-from))}}@keyframes net-code-in{from{opacity:0}}',
/* the positions written in binary, one row per check */
'.net-code-sp{display:grid;width:max-content;margin:0 auto;align-items:center;row-gap:4px}',
'.net-code-sp .net-code-lab{font-weight:600;color:var(--fk-ink)}.fk .net-code-sp>.sm{display:contents}',
'.net-code-sp .net-code-c,.fk .net-code-sp .sm>button.net-code-c{all:unset;box-sizing:border-box;display:block;width:var(--nh,36px);height:34px;text-align:center;font:500 17px/34px var(--fk-f-mono);color:var(--fk-ink)}',
'.fk .net-code-sp .sm>button.net-code-c{height:44px;line-height:44px;font:600 16px/44px var(--fk-f-label);cursor:pointer}',
'.net-code-sp .net-code-c.net-code-yes{background:var(--fk-a-fill);font-weight:700}.net-code-sp .net-code-c.net-code-nil{color:var(--fk-ink2);opacity:.55}',
'.net-code-sp .net-code-c.net-code-sel,.fk .net-code-sp .sm>button.net-code-sel{color:var(--fk-hit);opacity:1;border:solid var(--fk-hit);border-width:0 2px;font-weight:700}.net-code-sp .net-code-c.net-code-yes.net-code-sel{background:var(--fk-hit-fill)}.fk .net-code-sp .sm>button.net-code-sel{border-top-width:2px;border-radius:8px 8px 0 0}.net-code-sp .net-code-c.net-code-sel.net-code-end{border-bottom-width:2px}',
'.net-code-sp .net-code-res{font:600 14.5px/1.2 var(--fk-f-label);color:var(--fk-ink2);padding-left:12px;white-space:nowrap}.net-code-sp .net-code-res.net-code-bad{color:var(--fk-hit)}',
'@container (max-width:430px){.net-code-sp{--nh:20px}.net-code-sp .net-code-lab{padding-right:4px;font-size:13px}.net-code-sp .net-code-c{font-size:15px!important}.fk .net-code-sp .sm>button.net-code-c{font-size:13.5px}.net-code-sp .net-code-res{padding-left:5px;font-size:13px}.net-code-cp .net-code-lab{white-space:nowrap;font-size:13px;padding-right:6px}.net-code-cp .net-code-note{display:block!important;width:0;height:0;padding:0;overflow:hidden}}',
/* inside a problem set on a phone the box is about 280 px */
'@container (max-width:350px){.net-code-ham{--nh:18px}}',
'@container (max-width:310px){.net-code-in{--nc:20px}.net-code-in.net-code-long{--nc:14px}.net-code-ham{--nh:15.5px}.net-code-ham .net-code-c.net-code-c{font-size:14px}.net-code-ham .net-code-c.net-code-no{font-size:12px}.net-code-ham .net-code-lab{font-size:12.5px}.net-code-ham .net-code-res{padding-left:5px}}',
/* shared: result line and the one-choice row */
'.net-code-say{font:400 16px/1.5 var(--fk-f-note);color:var(--fk-ink);text-align:center;margin:12px auto 0;max-width:52ch;min-height:3em}.net-code-say code{white-space:nowrap;font:600 15px var(--fk-f-mono)}',
'.fk .sm.net-code-pick{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:none;margin:0 auto 14px}.fk .sm.net-code-pick>button{all:unset;box-sizing:border-box;min-height:44px;padding:8px 16px;border:1px solid var(--fk-hair);border-radius:8px;font:600 15px/1.2 var(--fk-f-label);color:var(--fk-ink);cursor:pointer;display:flex;align-items:center}',
'.fk .sm.net-code-pick>button[aria-pressed=true]{border-color:var(--fk-a);box-shadow:inset 0 0 0 1px var(--fk-a);background:var(--fk-a-fill)}.fk .sm.net-code-pick>button:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}',
'.net-code-ptab{border-collapse:collapse;margin:0 auto}.net-code-ptab td,.net-code-ptab th{padding:5px 12px!important;text-align:left;font:500 15px/1.4 var(--fk-f-label)!important}'
].join('\n');
function css(){if(!D||D.getElementById('net-code-css'))return;var s=D.createElement('style');s.id='net-code-css';s.textContent=CSS;D.head.appendChild(s)}
function wrap(inner,cls){css();return '<div class="net-code"><div class="net-code-x"><div class="net-code-in '+(cls||'')+'">'+inner+'</div></div></div>'}
function cell(v,c,ln,col,btn,aria){return '<'+(btn?'button type="button"':'span')+' class="net-code-c '+(c||'')+'"'+(ln?' data-ln="'+ln+'"':'')+(btn?' data-b="'+btn+'"':'')+(aria?' aria-label="'+aria+'"':'')+(col?' style="grid-column:'+col+'"':'')+'>'+v+'</'+(btn?'button':'span')+'>'}
function has(a,x){return (a||[]).indexOf(x)>=0}
/* strip: rows of aligned words. {rows:[{label, word, roles:{index from the left, 1-based: 'hit'|'red'|'dat'|'off'}, split: how many
   rightmost bits are redundant, key, note}], numbers:'left'|'right', numbersTop, burst:{from,to,text}, moves:[indexes]} ; '_' = blank cell */
H.strip=function(o){var n=0;o.rows.forEach(function(r){n=Math.max(n,r.word.length)});var h='<div class="net-code-strip" style="grid-template-columns:auto repeat('+n+',var(--nc)) auto">';
  function nums(){h+='<span></span>';for(var i=1;i<=n;i++)h+=cell(o.numbers==='right'?n+1-i:i,'net-code-no');h+='<span></span>'}
  if(o.numbers&&o.numbersTop)nums();
  o.rows.forEach(function(r,k){if(k&&o.moves){h+='<span></span>';for(var j=1;j<=n;j++)h+='<span class="net-code-mv">'+(has(o.moves,j)?'↓':'')+'</span>';h+='<span></span>'}
    h+='<span class="net-code-lab">'+(r.label||'')+'</span>';var key=r.key||'w'+k;
    for(var i=0;i<n;i++){var ch=r.word[i],ro=(r.roles||{})[i+1]||(r.split&&i>=n-r.split?'red':'');h+=cell(ch==null||ch==='_'||ch===' '?'':ch,(i===0?'net-code-f ':'')+(ch==='_'?'net-code-emp':ro?'net-code-'+ro:''),key+' '+key+':'+(i+1)+(ro==='red'?' '+key+':red':'')+(ro==='hit'?' hit':''))}
    h+='<span class="net-code-note">'+(r.note||'')+'</span>'});
  if(o.numbers&&!o.numbersTop)nums();
  if(o.burst)h+='<span class="net-code-brk" data-ln="burst" style="grid-column:'+(o.burst.from+1)+' / '+(o.burst.to+2)+'">'+o.burst.text+'</span>';
  return wrap(h+'</div>',n>12?'net-code-long':'')};
/* division, the slides' layout. {data | dividend, div, rem:'label', notes:true, hit:[indexes from the left], upto:k steps} */
H.division=function(o){var z=o.data!=null?o.div.length-1:0,N=o.data!=null?o.data+E._.rep('0',z):o.dividend,R=E.divide({dividend:N,div:o.div}),L=o.div.length,n=N.length,off=L+1,tot=off+n,up=o.upto==null?R.steps.length:o.upto,h='',i,c='';
  function row(cells,ln,note){return '<div class="net-code-r" style="grid-template-columns:repeat('+tot+',var(--nc)) auto"'+(ln?' data-ln="'+ln+'"':'')+'>'+cells+(note?'<span class="net-code-note" style="grid-column:'+(tot+1)+'">'+note+'</span>':'')+'</div>'}
  for(i=0;i<up;i++)c+=cell(R.quotient[i],'','quo q:'+(i+1),off+L+i);h+=row(c,'',o.notes?'quotient, not sent':'');
  c='';for(i=0;i<L;i++)c+=cell(o.div[i],'net-code-g','div',i+1);c+=cell('','net-code-par','',L+1);
  for(i=0;i<n;i++)c+=cell(N[i],'net-code-top '+(z&&i>=n-z?'net-code-z':'')+(has(o.hit,i+1)?' net-code-hit':''),(z&&i>=n-z?'zeros':'data')+' dvd:'+(i+1),off+i+1);
  h+=row(c,'dividend',o.notes?(z?'the data, then '+z+' zeros':'the received word'):'');
  R.steps.slice(0,up).forEach(function(s,k){var u='',last=k===R.steps.length-1,x='';for(i=0;i<L;i++)u+=cell(s.use[i],s.q==='1'?'net-code-u':'net-code-u0','',off+s.at+i+1);
    h+=row(u,'use:'+(k+1)+' st:'+(k+1)+(s.q==='1'?' used':' zerorow'),o.notes?(s.q==='1'?(k===0?'leading bit 1: write the divisor':''):'leading bit 0: write zeros'):'');
    x=cell(s.xor[0],'net-code-drop','',off+s.at+1);
    for(i=1;i<L;i++)x+=cell(s.xor[i],last?'net-code-rem'+(i===1?' net-code-f':'')+(i===L-1?' net-code-l':''):(i===1?'net-code-lead':''),last?'rem':'',off+s.at+i+1);
    if(!last)x+=cell(s.down,'net-code-dn','down',off+s.at+L+1);
    h+=row(x,(last?'':'win:'+(k+2)+' ')+'st:'+(k+1),last?'<b>'+(o.rem||(z?'remainder':'syndrome'))+'</b>':'')});
  return wrap('<div class="net-code-div">'+h+'</div>',tot>15?'net-code-long':'')};
/* the same division in powers of x, aligned by power, no zero rows. {data | dividend, div, rem} */
H.polydiv=function(o){var N=o.data!=null?o.data+E._.rep('0',o.div.length-1):o.dividend,R=E.polyDivide({dividend:N,div:o.div}),n=N.length,h='',w1=(R.divText.length*.56+1.6).toFixed(1)+'em';
  function row(ps,cls,ln,lead,note,full){var c='<span class="net-code-c" style="grid-column:1;text-align:right;white-space:nowrap;padding-right:10px">'+(lead||'')+'</span>';
    for(var i=0;i<n;i++){var p=n-1-i,at=ps.indexOf(p);if(at<0&&!full&&(cls.indexOf('net-code-u')<0||p>ps[0]||p<ps[ps.length-1]))continue;c+=cell(at<0?'':(at>0?'+&thinsp;':'')+E._.term(p),cls,'',i+2)}
    return '<div class="net-code-r" style="grid-template-columns:'+w1+' repeat('+n+',var(--nc)) auto"'+(ln?' data-ln="'+ln+'"':'')+'>'+c+'<span class="net-code-note" style="grid-column:'+(n+2)+'">'+(note||'')+'</span></div>'}
  h+=row(R.quotient,'','quo','','quotient');h+=row(E.powers({bits:N}).powers,'net-code-top','dividend','<span class="net-code-g" data-ln="div">'+R.divText+'</span>&ensp;)','',true);
  R.steps.forEach(function(s,k){var last=k===R.steps.length-1;h+=row(s.sub,'net-code-u','use:'+(k+1)+' st:'+(k+1),'',E._.term(s.q)+' times the divisor');h+=row(s.left,last?'net-code-rem':'',(last?'rem ':'')+'st:'+(k+1),'',last?'<b>'+(o.rem||'remainder')+'</b>':'')});
  return wrap('<div class="net-code-div">'+h+'</div>','net-code-poly')};
/* polynomial division as lines, for long dividends on paper. Same options. */
H.polylines=function(o){var N=o.data!=null?o.data+E._.rep('0',o.div.length-1):o.dividend,R=E.polyDivide({dividend:N,div:o.div});css();
  return '<div class="net-code"><div class="net-code-x"><table class="net-code-ptab plain"><tr><th>Multiply the divisor by</th><th>Subtract (XOR)</th><th>Left over</th></tr><tr><td></td><td>start</td><td>'+R.dividendText+'</td></tr>'+R.steps.map(function(s,k){return '<tr><td>'+s.text.q+'</td><td>'+s.text.sub+'</td><td>'+(k===R.steps.length-1?'<b>'+s.text.left+'</b>':s.text.left)+'</td></tr>'}).join('')+'</table></div></div>'};
/* 2D parity block. {block:[words with their parity bits], hit:[[row,col]], check:true (mark odd rows and columns), flip:true (cells are
   buttons, data-b="row,col"), blank:true (hide the parity bits), labels:true} ; rows and columns counted from 1 */
H.block=function(o){var B=o.block,R=B.length,C=B[0].length,K=E.check2d({block:B}),h='<div class="net-code-blk'+(o.flip?' sm':'')+'" style="grid-template-columns:repeat('+(C+1)+',max-content)">',r,c;css();
  for(r=1;r<=R;r++){for(c=1;c<=C;c++){var p=r===R||c===C,hit=(o.hit||[]).some(function(x){return x[0]===r&&x[1]===c});
      h+=cell(o.blank&&p?'':B[r-1][c-1],(p?'net-code-red ':'')+(hit?'net-code-hit ':'')+(c===C?'net-code-pl ':'')+(r===R?'net-code-pt':''),'r:'+r+' c:'+c+(r===R?' colpar':c===C?' rowpar':' dat')+(r===R&&c===C?' corner':'')+(hit?' hit':''),0,o.flip?r+','+c:'',o.flip?'row '+r+', column '+c+', '+B[r-1][c-1]:'')}
    var odd=o.check&&has(K.badRows,r);h+='<span class="net-code-fl'+(odd?'':' net-code-okk')+(o.labels?' net-code-lb':'')+'" data-ln="fr:'+r+'">'+(odd?'← odd':o.labels&&r===R?'column parities':o.labels&&r===1?'row parities':'')+'</span>'}
  if(o.check){for(c=1;c<=C;c++)h+='<span class="net-code-fl net-code-v" data-ln="fc:'+c+'">'+(has(K.badCols,c)?'↑<br>odd':'&nbsp;<br>&nbsp;')+'</span>';h+='<span></span>'}
  return '<div class="net-code" style="--nb:'+(C>8?32:36)+'px"><div class="net-code-x">'+h+'</div></div></div>'};
/* hex (or 4-bit) addition on paper with the carry row. {words, bits, labels, rx:true (receiver), changed:[word numbers]} */
H.sum=function(o){var b=o.bits||16,S=(o.rx?E.checksumCheck:E.checksum)({words:o.words,bits:b}),C=E.hexColumns({words:o.words,bits:b}),d=b/4,h='',cy='';css();
  function row(lab,s,cls,ln){s=(E._.rep(' ',d+1)+s).slice(-d-1);var t='<tr class="'+(cls||'')+'"'+(ln?' data-ln="'+ln+'"':'')+'><td class="net-code-lab">'+lab+'</td>';for(var i=0;i<s.length;i++){var ck=cls==='net-code-cy'?'cy:'+(s.length-i):ln==='raw'?'rc:'+(s.length-i):'';t+='<td'+(i===0&&s[0]!==' '&&cls!=='net-code-cy'?' class="net-code-ov" data-ln="over '+ck+'"':ck?' data-ln="'+ck+'"':'')+'>'+(s[i]===' '?'':s[i])+'</td>'}return t+'</tr>'}
  C.columns.slice().reverse().forEach(function(q){cy+=q.carryIn?q.carryIn.toString(16).toUpperCase():' '});h+=row('carries',cy,'net-code-cy','carries');
  S.steps.forEach(function(s,k){h+=row((o.labels||[])[k]||'item '+(k+1),s.hex,has(o.changed,k+1)?'net-code-chg':'','it:'+(k+1))});
  h+=row('sum',S.rawHex,'net-code-line','raw');
  S.wraps.forEach(function(x){h+=row('add the overflow back',x.carry.toString(16).toUpperCase(),'','wrap');h+=row('wrapped sum',E._.hex(x.sum,b),'net-code-line','sum')});
  h+=row(o.rx?'complement':'checksum',o.rx?S.resultHex:S.checksumHex,'net-code-out','out');
  return '<div class="net-code"><table class="net-code-sum">'+h+'</table></div>'};
/* Hamming worksheet, position 1 on the right. {data (sender) | word (receiver), only:[parity positions to show], hit:[positions],
   flip:true (the word's cells are buttons, data-b=position), names:true (r and d instead of bits), label} */
H.hamming=function(o){var tx=o.data!=null,W=tx?E.hamEncode({data:o.data}):null,word=tx?W.codeword:o.word,n=word.length,K=E.hamCheck({word:word}),h,p;css();
  function at(q){return word[n-q]}function par(q){return (q&(q-1))===0}
  h='<div class="net-code-ham" style="grid-template-columns:auto repeat('+n+',var(--nh,34px)) auto"><span class="net-code-lab" style="font-weight:500;color:var(--fk-ink2)">position</span>';for(p=n;p>=1;p--)h+=cell(p,'net-code-no','n:'+p);
  h+='<span></span><span class="net-code-lab">'+(o.label||(tx?'codeword':'received'))+'</span>';if(o.flip)h+='<div class="sm">';
  for(p=n;p>=1;p--){var hit=has(o.hit,p);h+=cell(o.names?(par(p)?'r<sub>'+p+'</sub>':'d'):at(p),(par(p)?'net-code-red ':'')+(hit?'net-code-hit ':'')+(p===1?'net-code-l':''),'p:'+p+(par(p)?' parity':' data')+(hit?' hit':''),0,o.flip?p:'',o.flip?'position '+p+', bit '+at(p):'')}
  if(o.flip)h+='</div>';h+='<span></span>';
  K.steps.forEach(function(s,k){if(o.only&&!has(o.only,s.p))return;var cnt=tx?W.steps[k].ones:s.ones;h+='<span class="net-code-lab" data-ln="lab:'+s.p+' chk:'+s.p+'">'+(tx||o.names?'r':'P')+'<sub>'+s.p+'</sub></span>';
    for(p=n;p>=1;p--){var inn=has(s.covers,p),self=p===s.p;h+=cell(inn?(o.names?p:at(p)):'',(inn?(self&&tx?'net-code-red':'net-code-in2'):'net-code-out2')+(inn&&(p===1||!has(s.covers,p-1))?' net-code-l':'')+(inn&&has(o.hit,p)?' net-code-hit':''),inn?'chk:'+s.p:'')}
    h+='<span class="net-code-res '+(!tx&&s.bit==='1'?'net-code-bad':'')+'" data-ln="res:'+s.p+' chk:'+s.p+'">'+(o.names?'':'<span>'+cnt+(cnt===1?' one':' ones')+', so </span><b>'+(tx?W.steps[k].bit:s.bit)+'</b>')+'</span>'});
  return '<div class="net-code"><div class="net-code-x">'+h+'</div></div></div>'};
/* copies: the same division seen as copies of the divisor taken off the word. {data|dividend, div, upto: copies taken off so far (the rows
   after it keep their place, hidden), move:true slides the newest copy in, hit:[indexes from the left]} */
H.copies=function(o){var K=E.copies(o),n=K.dividend.length,r=o.div.length-1,up=o.upto==null?K.steps.length:o.upto,i,h='';
  function row(lab,cells,cls,ln,note,st){return '<div class="'+(cls||'')+'"'+(st?' style="'+st+'"':'')+'><span class="net-code-lab'+(cls==='net-code-wait'?' net-code-wait':'')+'">'+lab+'</span>'+cells+'<span class="net-code-note'+(cls==='net-code-wait'?' net-code-wait':'')+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+(note||'')+'</span></div>'}
  function word(w,first,ln,last){var c='',l=w.indexOf('1');for(i=0;i<n;i++)c+=cell(w[i],(first?'net-code-w0 ':'')+(has(o.hit,i+1)&&first?'net-code-hit ':'')+(last&&i>=n-r?'net-code-rem':i===l&&!last?'net-code-lead':i<l||last?'net-code-gone':''),ln);return c}
  h+=row('word',word(K.dividend,true,'cw'),'','cw','');
  K.steps.forEach(function(s,k){var c='',hide=k>=up?'net-code-wait':'',last=k===K.steps.length-1;for(i=0;i<n;i++)c+=cell(i>=s.at&&i<=s.at+r?s.copy[i]:'',(i>=s.at&&i<=s.at+r?'net-code-cc'+(i===s.at?' net-code-f':''):'')+(hide?' '+hide:''),i>=s.at&&i<=s.at+r?'cp:'+(k+1)+' cp':'');
    h+=row('copy '+(k+1),c,hide||(k===up-1?'net-code-now':''),'cp:'+(k+1),s.at===0?'under the first 1':'under the next 1','--net-code-from:calc(var(--nc) * '+(-s.at||-2)+')');
    var w=word(s.left,false,'left:'+(k+1)+(last?' rem':''),last);if(hide)w=w.replace(/class="net-code-c /g,'class="net-code-c net-code-wait ');
    h+=row(last?'left over':'left',w,hide||(k===up-1?'net-code-aft':''),'left:'+(k+1),last?(K.rem.indexOf('1')<0?'nothing':'too short for a copy'):'')});
  return wrap('<div class="net-code-cp'+(o.move?' net-code-go':'')+'" style="grid-template-columns:auto repeat('+n+',var(--nc)) auto">'+h+'</div>','')};
/* spell: every position in binary, one row per check. {n, at: the wrong position, flip:true (position numbers are buttons, data-b)} */
H.spell=function(o){var n=o.n||11,P=[],p,q,h;css();for(p=1;p<=n;p*=2)P.unshift(p);
  h='<div class="net-code-sp" style="grid-template-columns:auto repeat('+n+',var(--nh,36px)) auto"><span class="net-code-lab" style="font-weight:500;color:var(--fk-ink2)">position</span>'+(o.flip?'<div class="sm">':'');
  for(q=n;q>=1;q--)h+=cell(q,'net-code-no'+(q===o.at?' net-code-sel':''),'n:'+q+' col:'+q,0,o.flip?q:'',o.flip?'bit '+q+' is wrong':'');
  h+=(o.flip?'</div>':'')+'<span></span>';
  P.forEach(function(c,k){var f=o.at&&(o.at&c);h+='<span class="net-code-lab" data-ln="chk:'+c+'">check '+c+'</span>';
    for(q=n;q>=1;q--)h+=cell(q&c?1:0,(q&c?'net-code-yes':'net-code-nil')+(q===o.at?' net-code-sel':'')+(q===o.at&&k===P.length-1?' net-code-end':''),'col:'+q+(q&c?' chk:'+c:''));
    h+='<span class="net-code-res'+(f?' net-code-bad':'')+'" data-ln="res:'+c+'">'+(o.at?(f?'fails':'passes'):'')+'</span>'});
  return '<div class="net-code"><div class="net-code-x">'+h+'</div></div></div>'};
/* a figure in a host: {kind:'strip'|'division'|'polydiv'|'polylines'|'block'|'sum'|'hamming', caption, max, ...the drawing's options} */
function figure(host,o){css();var h=typeof host==='string'?D.getElementById(host):host,b=H[o.kind||'strip'];if(!b)throw new Error('net-code has no figure "'+o.kind+'".');return window.FIGK.figure(h,{html:b(o),caption:o.caption||'',max:o.max||560})}
return {html:H,figure:figure,css:css}})();
