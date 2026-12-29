/* db-kit styles. Colours are the figure kit's roles (--fk-*): blue = the diagram and what is followed, marker = what just changed,
   red = refused or broken. Nothing scales with the viewport: labels stay at 14 px and up, boxes reflow instead. */
var DB_CSS=[
'.db-kit{margin:0;color:var(--fk-ink);font:400 15px/1.35 var(--fk-f-label);--db-band:color-mix(in srgb,var(--fk-a) 20%,var(--fk-paper));--db-edge:color-mix(in srgb,var(--fk-a) 62%,var(--fk-paper));--db-wire:var(--fk-ink2);min-width:0;text-align:left}',
'.db-kit *{box-sizing:border-box}',
'.db-kit-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}',
'.db-kit-cap{margin:12px 0 0;font:400 16px/1.5 var(--fk-f-note);color:var(--fk-ink)}',
/* stage: boxes are placed by figures.js, lines are drawn over them at 1:1 */
'.db-kit-st{position:relative;width:100%;margin:0 auto}',
'.db-kit-st>svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:3;max-width:none}',
'.db-kit-st>svg g[data-ln]{pointer-events:visiblePainted}',
'.db-kit-b{position:absolute;left:0;top:0;width:max-content;min-width:88px;background:var(--fk-paper);border:1.5px solid var(--db-edge);z-index:1}',
'.db-kit-e,.db-kit-e .db-kit-b{border-radius:7px}.db-kit-t,.db-kit-t .db-kit-b{border-radius:0}',
'.db-kit-b.db-kit-clip{overflow:hidden}',
'.db-kit-h{padding:3px 14px 4px;text-align:center;font-weight:650;font-size:15px;line-height:21px;background:var(--db-band);white-space:nowrap}',
'.db-kit-e>.db-kit-h{border-radius:5px 5px 0 0}',
'.db-kit-g{display:grid;grid-template-columns:auto auto 1fr;padding:4px 0 5px}.db-kit-g:empty{display:none}',
'.db-kit-r{grid-column:1/-1;display:flex;align-items:center;gap:0;height:23px;padding:0 12px 0 11px;white-space:nowrap;font-size:15px;line-height:23px;border-radius:2px}',
'.db-kit-r.db-kit-in{grid-column:1/2;padding-right:4px}',
'.db-kit-t .db-kit-r{padding-left:8px}',
'.db-kit-r i.db-kit-dot{flex:none;width:7px;height:7px;border-radius:50%;margin:0 7px 0 1px}.db-kit-r i.db-kit-on{background:var(--fk-ink)}',
'.db-kit-r b{font-weight:750;margin-left:6px}.db-kit-r b+b{margin-left:5px}',
'.db-kit-r em{font:italic 400 14px/1 var(--fk-f-note);color:var(--fk-ink2);margin-left:10px}',
'.db-kit-br{position:relative;display:flex;align-items:center;margin:11px 12px 11px 2px;padding-left:15px;font-weight:750}',
'.db-kit-br::before{content:"";position:absolute;left:2px;top:-4px;bottom:-4px;width:7px;border:1.8px solid var(--fk-ink);border-left:0}',
'.db-kit-br s{position:absolute;left:2px;width:7px;height:0;border-top:1.8px solid var(--fk-ink)}',
'.db-kit-kids{display:flex;flex-wrap:wrap;gap:8px;padding:3px 11px 11px}.db-kit-kids .db-kit-b{position:relative}',
/* what just changed, and what a step points at */
'.db-kit-r.db-kit-chg,.db-kit-r.db-kit-lit,.db-kit-b.db-kit-chg>.db-kit-h{background-image:linear-gradient(var(--fk-mark),var(--fk-mark))}',
'.db-kit-r.db-kit-hide{visibility:hidden}',
'.db-kit-fly{position:absolute;left:0;top:0;z-index:5;background:var(--fk-paper);box-shadow:0 0 0 1.5px var(--fk-a),0 3px 10px rgba(0,0,0,.18);width:max-content;pointer-events:none}',
'.db-kit-gone{z-index:0;pointer-events:none}',
/* wires */
'.db-kit svg.db-kit-w path{fill:none;stroke:var(--db-wire);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
'.db-kit svg.db-kit-w .db-kit-mk path,.db-kit svg.db-kit-w .db-kit-mk circle{stroke:var(--fk-ink);stroke-width:2}',
'.db-kit svg.db-kit-w .db-kit-mk circle,.db-kit svg.db-kit-w .db-kit-mk path.db-kit-fill{fill:var(--fk-paper)}',
'.db-kit svg.db-kit-w path.db-kit-head{fill:var(--db-wire);stroke-width:1}',
'.db-kit svg.db-kit-w path.db-kit-halo{stroke:transparent;stroke-width:16}',
'.db-kit svg.db-kit-w text{font:500 15px var(--fk-f-label);fill:var(--fk-ink);paint-order:stroke;stroke:var(--fk-paper);stroke-width:4px;stroke-linejoin:round}',
'.db-kit svg.db-kit-w text.db-kit-act{font:italic 400 14px var(--fk-f-note);fill:var(--fk-ink2)}',
'.db-kit svg.db-kit-w .db-kit-lit path,.db-kit svg.db-kit-w .db-kit-lit circle{stroke:var(--fk-a);stroke-width:2.8}.db-kit svg.db-kit-w .db-kit-lit path.db-kit-halo{stroke:var(--fk-mark);stroke-width:14}',
'.db-kit svg.db-kit-w .db-kit-lit path.db-kit-head{fill:var(--fk-a)}',
'.db-kit-pop{animation:db-kit-pop .24s cubic-bezier(.2,.8,.3,1.2);transform-box:fill-box;transform-origin:center}@keyframes db-kit-pop{from{opacity:0;transform:scale(.5)}}',
/* a mark that can be pressed: the drawing keeps its mark, a soft disc behind it says press me; the button is 44 px */
'.db-kit-mb{all:unset;position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;z-index:2;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
'.db-kit-mb::before{content:"";width:29px;height:29px;border-radius:50%;background:var(--fk-a-fill);box-shadow:0 0 0 1.5px var(--fk-a);transition:background-color .15s ease-out,transform .12s ease-out}',
'@media (hover:hover){.db-kit-mb:hover::before{background:color-mix(in srgb,var(--fk-a) 32%,var(--fk-paper))}}',
'.db-kit-mb:active::before{transform:scale(.92)}.db-kit-mb:focus-visible{outline:none}.db-kit-mb:focus-visible::before{outline:2.5px solid var(--fk-a);outline-offset:3px}',
/* the sentence between the drawing and its tables */
'.db-kit-say{display:flex;gap:12px;align-items:flex-start;margin:12px 0 14px;font:400 16px/1.45 var(--fk-f-note);color:var(--fk-ink);min-height:2.9em}',
'.db-kit-say>svg{flex:none;width:18px;height:30px;margin-top:3px}.db-kit-say>svg path{fill:var(--fk-ink2)}',
'.db-kit-say.db-kit-plain{min-height:0;justify-content:center;margin:6px 0 8px}.db-kit-say.db-kit-idle{color:var(--fk-ink2)}',
'.db-kit-say p,.db-kit-line p{margin:0;min-width:0;font:inherit;color:inherit;max-width:64ch}',
'.db-kit-line{margin:10px 0 0;font:400 16px/1.45 var(--fk-f-note);color:var(--fk-ink)}',
'.db-kit-new{animation:db-kit-in .22s ease-out}@keyframes db-kit-in{from{opacity:0;transform:translateY(3px)}}',
/* reading a line: the box you stand at */
'.db-kit-b.db-kit-rd{cursor:pointer}.db-kit-b.db-kit-rd:focus-visible{outline:2.5px solid var(--fk-a);outline-offset:3px}',
'.db-kit-b.db-kit-here{border-color:var(--fk-a);box-shadow:0 0 0 1.5px var(--fk-a)}',
/* SQL */
'.db-kit-sql{display:grid;gap:10px 26px;grid-template-columns:minmax(0,1fr);margin:0;font:400 14px/1.5 var(--fk-f-mono);color:var(--fk-ink);tab-size:2}',
'.db-kit-sql.db-kit-2{grid-template-columns:repeat(2,minmax(0,max-content));justify-content:center}.db-kit-sql.db-kit-3{grid-template-columns:repeat(3,minmax(0,max-content));justify-content:center}',
'.db-kit-sql.db-kit-2 pre:nth-child(odd):last-child{grid-column:1/-1}',
'.db-kit-sql pre{all:unset;display:block;min-width:0;font:inherit;white-space:normal}',
'.db-kit-l{display:block;white-space:pre-wrap;overflow-wrap:anywhere;padding-left:4ch;text-indent:-4ch;border-radius:2px}',
'.db-kit-l .k{color:var(--fk-a);font-weight:650}.db-kit-l .y{color:var(--fk-ok)}.db-kit-l .c{color:var(--fk-ink2);font-style:italic}',
'.db-kit-l .g{display:inline-block;text-indent:0;min-width:3.2em;text-align:center;border:1.5px solid var(--fk-ink2);border-radius:2px;line-height:1.2;font-weight:700}',
/* marked code is code first: a quiet tint behind the line, every syntax colour kept. The highlighter pen of the slides (mark, with !important) must not reach it */
'.db-kit-sql .db-kit-l mark{background:color-mix(in srgb,var(--fk-a) 17%,transparent)!important;color:inherit!important;border-radius:0!important;padding:2px 0!important;margin:0!important}',
/* data tables */
'.db-kit-rows{display:flex;flex-wrap:wrap;gap:18px 26px;align-items:flex-start;justify-content:center}',
'.db-kit .db-kit-d,.db-kit .db-kit-d *{overflow-wrap:normal;word-break:normal;hyphens:none}',
'.db-kit-rows.db-kit-tight{flex-wrap:nowrap;gap:18px 18px}.db-kit-rows.db-kit-tight>*{flex:0 1 auto}',
'.db-kit-d{min-width:0;max-width:100%}.db-kit-d>p{margin:0 0 4px;font:650 15px/1.3 var(--fk-f-label);color:var(--fk-ink)}',
'.db-kit-d>div{overflow-x:auto;max-width:100%;scrollbar-width:thin}',
'.db-kit .db-kit-d table{border-collapse:separate;border-spacing:0;margin:0;width:auto;max-width:100%;border:1.5px solid var(--db-edge);background:var(--fk-paper);font:400 15px/1.3 var(--fk-f-label);font-variant-numeric:tabular-nums lining-nums;color:var(--fk-ink)}',
'.db-kit .db-kit-d :is(th,td){position:relative;padding:5px 12px;text-align:left;vertical-align:top;border:0;border-top:1px solid var(--fk-hair);background:none;color:inherit;font-size:15px;line-height:1.3;letter-spacing:0;text-transform:none;white-space:nowrap}',
'.db-kit .db-kit-d thead th{border-top:0;background:var(--db-band);font-weight:650;vertical-align:bottom}',
'.db-kit .db-kit-d tbody tr:first-child td{border-top:0}',
'.db-kit .db-kit-d th.db-kit-pk{padding-left:23px}.db-kit .db-kit-d th.db-kit-pk::before{content:"";position:absolute;left:10px;bottom:12px;width:7px;height:7px;border-radius:50%;background:currentColor}',
'.db-kit .db-kit-d td.db-kit-pk{padding-left:23px}',
'.db-kit .db-kit-d.db-kit-wrap :is(th,td){white-space:normal;padding-left:9px;padding-right:9px}.db-kit .db-kit-d.db-kit-wrap :is(th,td).db-kit-pk{padding-left:20px}.db-kit .db-kit-d.db-kit-wrap th.db-kit-pk::before{left:8px}',
'.db-kit .db-kit-d.db-kit-xs :is(th,td){padding-left:6px;padding-right:6px;font-size:14px}.db-kit .db-kit-d.db-kit-xs :is(th,td).db-kit-pk{padding-left:15px}.db-kit .db-kit-d.db-kit-xs th.db-kit-pk::before{left:5px;width:6px;height:6px}',
'.db-kit .db-kit-d.db-kit-xxs :is(th,td){padding-left:3px;padding-right:3px;font-size:13px}.db-kit .db-kit-d.db-kit-xxs :is(th,td).db-kit-pk{padding-left:12px}.db-kit .db-kit-d.db-kit-xxs th.db-kit-pk::before{left:3px}.db-kit .db-kit-kt.db-kit-xxs :is(th,th.db-kit-pk){padding:0}.db-kit-kt.db-kit-xxs th button{padding:6px 3px}.db-kit .db-kit-kt.db-kit-xxs td.db-kit-pk{padding-left:3px}',
/* room for the key bullet; a look may set its own padding on the first column, so this one is firm */
'.db-kit-d{--db-pk:23px}.db-kit-d.db-kit-wrap{--db-pk:20px}.db-kit-d.db-kit-xs{--db-pk:15px}.db-kit-d.db-kit-xxs{--db-pk:12px}.db-kit-kt.db-kit-xs{--db-pk:6px}.db-kit-kt.db-kit-xxs{--db-pk:3px}.db-kit .db-kit-d :is(th,td).db-kit-pk{padding-left:var(--db-pk)!important}.db-kit .db-kit-d.db-kit-kt th{padding:0!important}',
'.db-kit-d.db-kit-scr{position:relative}.db-kit-d.db-kit-scr:not(.db-kit-end)>div{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 44px),rgba(0,0,0,.12));mask-image:linear-gradient(90deg,#000 calc(100% - 44px),rgba(0,0,0,.12))}.db-kit-d.db-kit-scr>div:focus-visible{outline:2.5px solid var(--fk-a);outline-offset:2px}',
'.db-kit .db-kit-d td.db-kit-txt{white-space:normal;min-width:9em}',
'.db-kit .db-kit-d td.db-kit-num,.db-kit .db-kit-d th.db-kit-num{text-align:right}',
'.db-kit-null{font:italic 400 13.5px/1 var(--fk-f-label);color:var(--fk-ink2);letter-spacing:.03em;border-bottom:1px dotted var(--fk-ink2)}',
'.db-kit .db-kit-d td.db-kit-hit{background:var(--fk-a-fill);font-weight:650;--db-c:var(--fk-a)}.db-kit .db-kit-d td.db-kit-bad{background:var(--fk-hit-fill);color:var(--fk-hit);font-weight:650;--db-c:var(--fk-hit)}',
'.db-kit .db-kit-d td.db-kit-bad .db-kit-null{color:inherit;border-color:currentColor;font-weight:650}',
/* one outline around neighbouring marked cells: --t --r --b --l are 1 where the run ends */
'.db-kit .db-kit-d :is(td.db-kit-hit,td.db-kit-bad,td.db-kit-tw)::after{content:"";position:absolute;inset:0;pointer-events:none;border:0 solid var(--db-c);border-width:calc(var(--t)*2px) calc(var(--r)*2px) calc(var(--b)*2px) calc(var(--l)*2px)}',
'.db-kit .db-kit-d td.db-kit-bad::after{border-style:dashed}',
'.db-kit .db-kit-d tr.db-kit-off td>*{opacity:.42}.db-kit .db-kit-d tr.db-kit-off td{color:color-mix(in srgb,var(--fk-ink) 45%,var(--fk-paper))}',
'.db-kit .db-kit-d tr.db-kit-cut td{color:var(--fk-ink2);text-decoration:line-through;text-decoration-thickness:1.5px;text-decoration-color:var(--fk-hit);background:var(--fk-hit-fill)}',
'.db-kit .db-kit-d tr.db-kit-new td{animation:db-kit-in .26s ease-out}',
'.db-kit-old{display:inline-block;margin-right:7px;font-weight:400;color:var(--fk-ink2);text-decoration:line-through}',
'.db-kit-to{align-self:center;flex:none;width:34px;height:20px}.db-kit-to path{fill:var(--fk-ink2)}',
/* two versions of one figure: plain words with a line under the one you see */
'.db-kit-tabs{display:flex;flex-wrap:wrap;gap:0 22px;justify-content:center;margin:0 0 8px}',
'.db-kit-tabs button{all:unset;box-sizing:border-box;min-height:44px;min-width:44px;justify-content:center;display:inline-flex;align-items:center;font:600 15px/1.2 var(--fk-f-label);color:var(--fk-ink2);cursor:pointer;touch-action:manipulation}',
'.db-kit-tabs button span{padding:4px 0 5px;border-bottom:2px solid var(--fk-hair)}.db-kit-tabs button[aria-pressed=true]{color:var(--fk-ink)}.db-kit-tabs button[aria-pressed=true] span{border-color:var(--fk-a)}',
'@media (hover:hover){.db-kit-tabs button:hover{color:var(--fk-ink)}.db-kit-btn:hover:not(:disabled){border-color:var(--fk-ink2)!important}}',
'.db-kit-tabs button:focus-visible,.db-kit-btn:focus-visible{outline:2.5px solid var(--fk-a)!important;outline-offset:2px}',
'.db-kit-btn{all:unset;box-sizing:border-box;min-height:44px;padding:8px 14px;border:1.5px solid var(--fk-hair);border-radius:6px;font:600 15px/1.2 var(--fk-f-label);color:var(--fk-ink);cursor:pointer;text-align:center;touch-action:manipulation;transition:transform .12s ease-out,border-color .15s ease-out}',
'.db-kit-btn:active{transform:scale(.98)}.db-kit-btn:disabled{opacity:.42;cursor:default}.db-kit-btn.db-kit-cur{border-color:var(--fk-a);background:var(--fk-a-fill)}',
/* steps */
'.db-kit-nav{display:flex;align-items:center;gap:10px;margin:14px 0 0}.db-kit-nav .db-kit-btn{min-width:78px}.db-kit-nav span{margin-left:auto;font:400 14px var(--fk-f-label);color:var(--fk-ink2);font-variant-numeric:tabular-nums}',
'.db-kit-pane+.db-kit-pane{margin-top:16px}',
/* key test */
'.db-kit .db-kit-d.db-kit-kt th{padding:0}.db-kit .db-kit-d.db-kit-kt th::before{display:none}',
'.db-kit-kt th button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:7px;width:100%;min-width:44px;min-height:44px;padding:6px 12px;cursor:pointer;font:inherit;touch-action:manipulation}',
'.db-kit-kt.db-kit-wrap th button{padding:6px 8px;gap:5px}.db-kit-kt th button svg{flex:none;width:18px;height:18px;margin-left:auto}.db-kit-kt th button svg *{fill:none;stroke:var(--fk-a);stroke-width:1.7;stroke-linecap:round}',
'.db-kit .db-kit-kt.db-kit-xs th,.db-kit .db-kit-kt.db-kit-xs th.db-kit-pk{padding:0}.db-kit-kt.db-kit-xs th button{flex-wrap:wrap;padding:6px 5px;gap:3px 5px}.db-kit-kt.db-kit-xs th button>span{flex:1 0 100%;order:-1}.db-kit-kt.db-kit-xs th button svg{margin:0}.db-kit .db-kit-kt.db-kit-xs td.db-kit-pk{padding-left:6px}.db-kit .db-kit-kt.db-kit-xs td.db-kit-rn{padding:5px 2px 5px 5px}',
'.db-kit-kt th button i{flex:none;width:7px;height:7px;border-radius:50%;background:currentColor}',
'.db-kit-kt th button:focus-visible{outline:2.5px solid var(--fk-a);outline-offset:-3px}@media (hover:hover){.db-kit-kt th button:hover{background:var(--fk-a-fill)}}',
'.db-kit .db-kit-kt th.db-kit-cov{background:color-mix(in srgb,var(--fk-ink) 9%,var(--fk-paper));color:var(--fk-ink2);font-weight:450}',
'.db-kit .db-kit-kt td.db-kit-cov{color:transparent!important;border-top-color:transparent;background:repeating-linear-gradient(135deg,var(--fk-hair) 0 1.5px,transparent 1.5px 8px),color-mix(in srgb,var(--fk-ink) 6%,var(--fk-paper))}.db-kit .db-kit-kt td.db-kit-cov *{visibility:hidden}',
'.db-kit .db-kit-kt td.db-kit-rn{color:var(--fk-ink2);font-size:14px;padding-left:10px;padding-right:4px}.db-kit .db-kit-kt td.db-kit-tw{background:var(--fk-hit-fill);color:var(--fk-hit);font-weight:650;--db-c:var(--fk-hit)}',
/* actions */
'.db-kit-ac{display:flex;gap:0;align-items:flex-start;justify-content:center}.db-kit-ac>.db-kit-mid{flex:none;width:118px;text-align:center;padding-top:27px;font:italic 400 14px/1.35 var(--fk-f-note);color:var(--fk-ink2)}',
'.db-kit-mid svg{display:block;width:100%;height:14px}.db-kit-mid svg path{stroke:var(--fk-ink2);stroke-width:1.8;fill:none}.db-kit-mid svg path.db-kit-head{fill:var(--fk-ink2)}',
'.db-kit-ac.db-kit-col{flex-direction:column;align-items:center;gap:6px}.db-kit-ac.db-kit-col>.db-kit-mid{width:auto;display:flex;align-items:center;gap:10px;padding:0}.db-kit-ac.db-kit-col>.db-kit-mid svg{width:14px;height:40px}',
'.db-kit-try{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:16px 0 0}',
'.db-kit-line.db-kit-no{color:var(--fk-hit)}.db-kit-res{min-height:3em}',
/* two figures that read as one */
'.db-kit-stack{display:flex;flex-direction:column;gap:14px;min-width:0}.db-kit-stack.db-kit-side{flex-direction:row;align-items:center;justify-content:center;gap:34px}.db-kit-stack.db-kit-side>*{flex:0 1 auto;min-width:0}',
/* linked words: the row itself lights, not a ring around every letter */
'.db-kit svg.db-kit-w g.rd-hov>path.db-kit-halo,.db-kit svg.db-kit-w g.rd-on>path.db-kit-halo{stroke:var(--fk-mark);stroke-width:14}.db-kit svg.db-kit-w g.rd-hov>path.db-kit-head{fill:var(--rd-lit,var(--fk-a))}',
'.db-kit svg.db-kit-w .rd-hov{filter:none}.db-kit svg.db-kit-w .db-kit-mk path.db-kit-halo{stroke:transparent;stroke-width:26;stroke-linecap:butt}.db-kit svg.db-kit-w .db-kit-mk:is(.rd-hov,.rd-on,.db-kit-lit) path.db-kit-halo{stroke:var(--fk-mark)}',
/* ===== finish =====
   Three materials and no more: a raised piece (boxes, tables, what is chosen), a recess (the trough that holds choices, code) and
   the marker (what just changed). A theme sets --db-rad, --db-ctl, --db-trough, --db-trough-sh, --db-piece, --db-piece-sh; without
   them the kit falls back to plain paper. Lines are 1 px, or 1.6 px where the line itself is the content. */
'.db-kit{--db-r:var(--db-rad,8px);--db-c1:var(--db-ctl,10px);--db-hair:color-mix(in srgb,var(--fk-hair) 78%,transparent)}',
'.db-kit .db-kit-b{border-width:1px}.db-kit-t,.db-kit-t .db-kit-b{border-radius:min(5px,var(--db-r))}.db-kit-t>.db-kit-h{border-radius:min(4px,var(--db-r)) min(4px,var(--db-r)) 0 0}',
'.db-kit-h{padding:4px 14px 5px;font-size:15px;letter-spacing:.005em;border-bottom:1px solid color-mix(in srgb,var(--bx-line,var(--db-edge)) 55%,transparent)}',
'.db-kit-r b{font-weight:700;font-size:14px;color:var(--fk-a)}.db-kit-r i.db-kit-on{background:var(--fk-a)}.db-kit-br{font-weight:700;font-size:14px;color:var(--fk-a)}.db-kit-br::before{border-width:1.4px;border-color:var(--fk-a);border-radius:0 3px 3px 0}.db-kit-br s{border-top-width:1.4px;border-color:var(--fk-a)}',
/* wires: thinner than the marks on them, so the marks are read first */
'.db-kit svg.db-kit-w path{stroke-width:1.5}.db-kit svg.db-kit-w .db-kit-mk path,.db-kit svg.db-kit-w .db-kit-mk circle{stroke-width:1.9}.db-kit svg.db-kit-w .db-kit-lit path,.db-kit svg.db-kit-w .db-kit-lit circle{stroke-width:2.4}',
/* a mark that can be pressed is a bead on the line */
'.db-kit-mb::before{width:28px;height:28px;background:radial-gradient(circle at 50% 22%,color-mix(in srgb,var(--fk-a) 34%,transparent),color-mix(in srgb,var(--fk-a) 12%,transparent) 70%);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--fk-a) 72%,transparent),0 0 0 4px color-mix(in srgb,var(--fk-a) 11%,transparent);transition:box-shadow .18s ease-out,transform .14s ease-out}',
'@media (hover:hover){.db-kit-mb:hover::before{background:radial-gradient(circle at 50% 22%,color-mix(in srgb,var(--fk-a) 46%,transparent),color-mix(in srgb,var(--fk-a) 20%,transparent) 70%);box-shadow:inset 0 0 0 1.5px var(--fk-a),0 0 0 6px color-mix(in srgb,var(--fk-a) 16%,transparent)}}',
/* what changed: the marker is drawn over the row, from left to right */
'.db-kit-r.db-kit-chg,.db-kit-r.db-kit-lit{border-radius:4px;background-repeat:no-repeat;background-size:100% 100%}@keyframes db-kit-sweep{from{background-size:0 100%}}.db-kit-r.db-kit-chg{animation:db-kit-sweep .34s cubic-bezier(.3,.7,.2,1)}',
/* data tables */
'.db-kit .db-kit-d table{border-width:1px!important;border-radius:var(--db-r)!important}.db-kit-d>p{margin:0 0 6px;font-weight:620;font-size:15px}',
'.db-kit .db-kit-d thead tr:first-child>:first-child{border-top-left-radius:calc(var(--db-r) - 1px)}.db-kit .db-kit-d thead tr:first-child>:last-child{border-top-right-radius:calc(var(--db-r) - 1px)}.db-kit .db-kit-d tbody tr:last-child>:first-child{border-bottom-left-radius:calc(var(--db-r) - 1px)}.db-kit .db-kit-d tbody tr:last-child>:last-child{border-bottom-right-radius:calc(var(--db-r) - 1px)}',
'.db-kit .db-kit-d thead th{padding-top:6px;padding-bottom:6px;font-weight:620;font-size:14px;color:color-mix(in srgb,var(--fk-ink) 88%,var(--fk-a));background:var(--db-thead,var(--db-band))!important;border-bottom:1px solid color-mix(in srgb,var(--bx-line,var(--db-edge)) 50%,transparent)!important}',
'.db-kit .db-kit-d.db-kit-xxs thead th{font-size:13px}.db-kit .db-kit-d tbody td{border-top-color:var(--db-hair)!important}.db-kit .db-kit-d tbody tr:first-child td{border-top:0!important}',
'.db-kit .db-kit-d th.db-kit-pk::before{width:6px;height:6px;bottom:12px;background:var(--fk-a)}.db-kit-kt th button i{background:var(--fk-a)}',
/* marked cells: one rounded line round the whole run, a softer fill, and no second grid inside */
'.db-kit .db-kit-d :is(td.db-kit-hit,td.db-kit-bad,td.db-kit-tw)::after{border-width:calc(var(--t)*1.5px) calc(var(--r)*1.5px) calc(var(--b)*1.5px) calc(var(--l)*1.5px);border-style:solid!important;border-radius:calc(var(--t)*var(--l)*5px) calc(var(--t)*var(--r)*5px) calc(var(--b)*var(--r)*5px) calc(var(--b)*var(--l)*5px)}',
'.db-kit .db-kit-d :is(td.db-kit-hit,td.db-kit-bad,td.db-kit-tw){border-radius:calc(var(--t)*var(--l)*5px) calc(var(--t)*var(--r)*5px) calc(var(--b)*var(--r)*5px) calc(var(--b)*var(--l)*5px);font-weight:600}',
/* two versions of one figure: a trough with the chosen piece raised in it */
'.db-kit-tabs{display:flex;width:fit-content;max-width:100%;margin:0 auto 14px;padding:4px;gap:2px;border-radius:calc(var(--db-c1) + 4px);background:var(--db-trough,color-mix(in srgb,var(--fk-ink) 7%,transparent));box-shadow:var(--db-trough-sh,inset 0 0 0 1px var(--fk-hair))}',
'.db-kit-tabs button{position:relative;min-height:38px;padding:0 15px;border-radius:var(--db-c1);font-weight:580;transition:color .16s ease-out,background-color .16s ease-out}.db-kit-tabs button::after{content:"";position:absolute;inset:-4px 0}.db-kit-tabs button span,.db-kit-tabs button[aria-pressed=true] span{padding:0;border:0}',
'.db-kit-tabs button[aria-pressed=true]{color:var(--fk-ink);background:var(--db-piece,var(--fk-paper));box-shadow:var(--db-piece-sh,0 1px 2px rgba(0,0,0,.2))}.db-kit-tabs button:active{transform:scale(.98)}',
/* buttons */
'.db-kit-btn{padding:8px 16px;border:0;border-radius:var(--db-c1);font-weight:580;background:var(--db-piece,var(--fk-paper));box-shadow:var(--db-piece-sh,inset 0 0 0 1px var(--fk-hair));transition:transform .12s ease-out,box-shadow .16s ease-out,background-color .16s ease-out}',
'.db-kit-btn.db-kit-cur{background:color-mix(in srgb,var(--fk-a) 24%,var(--fk-paper));box-shadow:inset 0 0 0 1.5px var(--fk-a)}@media (hover:hover){.db-kit-btn:hover:not(:disabled,.db-kit-cur){box-shadow:var(--db-piece-sh,0 0 #0000),inset 0 0 0 1px color-mix(in srgb,var(--fk-ink) 34%,transparent)}}',
'.db-kit-nav{padding-top:12px;border-top:1px solid var(--db-hair)}',
/* code lies in a recess */
'.db-kit-sql{padding:14px 16px;border-radius:var(--db-r);background:var(--db-trough,color-mix(in srgb,var(--fk-ink) 5%,transparent));box-shadow:var(--db-trough-sh,inset 0 0 0 1px var(--fk-hair))}.db-kit-l{border-radius:3px}.db-kit-l .g{border-width:1px;border-radius:4px}',
/* covered columns: a quiet cover, not a warning pattern */
'.db-kit .db-kit-kt td.db-kit-cov{background:color-mix(in srgb,var(--fk-ink) 8%,var(--fk-paper))}.db-kit .db-kit-kt th.db-kit-cov{background:color-mix(in srgb,var(--fk-ink) 11%,var(--fk-paper))!important}.db-kit-kt th button svg *{stroke-width:1.5}',
'@media (max-width:520px){.db-kit-say,.db-kit-line,.db-kit-cap{font-size:16px}.db-kit-sql{font-size:13.5px}}',
'@media (prefers-reduced-motion:reduce){.db-kit *,.db-kit *::before{animation:none!important;transition:none!important}}'
].join('\n');
