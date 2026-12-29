/* db-nf styles, on top of db-kit's tables. Colours only from the figure kit roles. */
var NF_CSS=[
/* repeated facts: one tint for each fact, an outline around each run of copies */
'.db-kit .db-kit-d td.db-nf-m{--t:0;--r:0;--b:0;--l:0;--db-c:var(--fk-a);background:var(--fk-a-fill);font-weight:600}',
'.db-kit .db-kit-d td.db-nf-f1{--db-c:var(--fk-b);background:color-mix(in srgb,var(--fk-b) 17%,var(--fk-paper))}',
'.db-kit .db-kit-d td.db-nf-f2{--db-c:var(--fk-ink2);background:color-mix(in srgb,var(--fk-ink2) 17%,var(--fk-paper))}',
'.db-kit .db-kit-d td.db-nf-bad{--db-c:var(--fk-hit);background:var(--fk-hit-fill);color:var(--fk-hit)}',
'.db-kit .db-kit-d td.db-nf-copy{--db-c:var(--fk-hit);background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--fk-hit) 24%,transparent) 0 1.5px,transparent 1.5px 7px),var(--fk-paper);font-weight:400}',
'.db-kit .db-kit-d td.db-nf-m::after{content:"";position:absolute;inset:0;pointer-events:none;border:0 solid var(--db-c);border-width:calc(var(--t)*2px) calc(var(--r)*2px) calc(var(--b)*2px) calc(var(--l)*2px)}',
'.db-nf-pair+.db-nf-pair{margin-top:16px}',
'.db-nf-key{display:flex;flex-wrap:wrap;gap:6px 20px;justify-content:center;margin:12px 0 0;font:400 15px/1.45 var(--fk-f-label);color:var(--fk-ink)}.db-nf-key span{display:inline-flex;gap:8px;align-items:center}',
'.db-nf-key i{flex:none;width:15px;height:15px;border:2px solid var(--fk-a);background:var(--fk-a-fill)}.db-nf-key i.db-nf-k1{border-color:var(--fk-b);background:color-mix(in srgb,var(--fk-b) 17%,var(--fk-paper))}.db-nf-key i.db-nf-k2{border-color:var(--fk-ink2);background:color-mix(in srgb,var(--fk-ink2) 17%,var(--fk-paper))}',
/* arrows and key brackets over the heads */
'.db-kit svg.db-nf-w{display:block;overflow:visible;margin:0 0 1px}.db-kit svg.db-nf-w path{fill:none;stroke:var(--fk-ink2);stroke-width:1.8;stroke-linejoin:round}.db-kit svg.db-nf-w :is(path.db-nf-h,circle){fill:var(--fk-ink2);stroke:none}',
'.db-kit svg.db-nf-w g.db-nf-no path{stroke:var(--fk-hit);stroke-width:2.4}.db-kit svg.db-nf-w g.db-nf-no :is(path.db-nf-h,circle){fill:var(--fk-hit);stroke:none}',
'.db-kit svg.db-nf-w g.db-nf-k path{stroke:var(--fk-a);stroke-width:2.6}.db-kit svg.db-nf-w g.db-nf-k circle{fill:var(--fk-a)}',
'.db-nf-fk{display:block;font:italic 400 13px/1.25 var(--fk-f-note);color:var(--fk-ink2);white-space:normal}',
/* choosing an arrow */
'.db-nf-pick{display:flex;flex-direction:column;margin:0 0 14px;border-top:1px solid var(--fk-hair)}',
'.db-nf-pick button{all:unset;box-sizing:border-box;min-height:44px;display:flex;align-items:center;gap:10px;padding:6px 8px;border-bottom:1px solid var(--fk-hair);font:400 15px/1.35 var(--fk-f-label);color:var(--fk-ink);cursor:pointer;touch-action:manipulation}',
'.db-nf-pick button::before{content:"";flex:none;width:12px;height:12px;border-radius:50%;border:2px solid var(--fk-ink2)}.db-nf-pick button[aria-pressed=true]{font-weight:650;background:var(--fk-a-fill)}.db-nf-pick button[aria-pressed=true]::before{border-color:var(--fk-a);background:var(--fk-a);box-shadow:inset 0 0 0 2px var(--fk-paper)}',
'.db-nf-pick button:focus-visible{outline:2.5px solid var(--fk-a);outline-offset:-3px}@media (hover:hover){.db-nf-pick button:hover{background:var(--fk-a-fill)}}',
/* the rows grouped by the left side */
'.db-nf-g{display:grid;grid-template-columns:max-content minmax(0,max-content) max-content;gap:0 18px;justify-content:center;margin:14px 0 0;font:400 15px/1.35 var(--fk-f-label);color:var(--fk-ink);font-variant-numeric:tabular-nums lining-nums}',
'.db-nf-g>div{display:grid;grid-column:1/-1;grid-template-columns:subgrid;padding:3px 8px;border-top:1px solid var(--fk-hair)}.db-nf-g>div:first-child{border-top:0}.db-nf-g b{font-weight:650}.db-nf-g em{font-style:normal;color:var(--fk-ink2)}.db-nf-g .db-nf-no{color:var(--fk-hit);background:var(--fk-hit-fill)}.db-nf-g .db-nf-no em{color:inherit}',
/* sentences and judged arrows */
'.db-nf-say{margin:12px 0 0;font:400 15.5px/1.5 var(--fk-f-label);color:var(--fk-ink)}.db-nf-say p{margin:0 0 6px;max-width:none}.db-nf-say b{font-weight:650}.db-nf-say .db-nf-nb{white-space:nowrap}.db-nf-say .db-nf-no{color:var(--fk-hit)}.db-nf-say .db-nf-yes{color:var(--fk-ok)}',
'.db-nf-j{list-style:none;margin:6px 0 0;padding:0;font:400 15px/1.4 var(--fk-f-label);color:var(--fk-ink)}.db-nf-j>li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:0 8px;margin:0;padding:5px 0;border-top:1px solid var(--fk-hair)}.db-nf-j>li::before{display:none}',
'.db-nf-j svg{width:18px;height:18px;margin-top:1px}.db-nf-j svg path{fill:none;stroke:var(--fk-ink2);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.db-nf-j .db-nf-ok svg path{stroke:var(--fk-ok)}.db-nf-j .db-nf-break svg path{stroke:var(--fk-hit)}.db-nf-j b{font-weight:650}.db-nf-j p{margin:0;max-width:none}.db-nf-j .db-nf-skip p{color:var(--fk-ink2)}.db-nf-j .db-nf-break b{color:var(--fk-hit)}',
'.db-nf-row{display:flex;flex-wrap:wrap;align-items:center;gap:0 16px;justify-content:center}.db-nf-row>.db-kit-tabs{margin:0}.db-nf-row+.db-nf-row{margin-top:-4px}.db-nf-row>span{font:400 15px/1.3 var(--fk-f-label);color:var(--fk-ink2)}',
'.db-nf-one{display:flex;justify-content:center;margin:14px 0 0}',
/* collecting columns */
'.db-nf-cl .db-kit-d.db-kit-kt th button{flex-wrap:wrap;gap:3px 6px;align-content:flex-end}.db-nf-cl .db-kit-kt th button>span{flex:1 0 100%}.db-nf-cl .db-kit-kt th button>em{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:20px;height:20px;padding:0 4px;border:1.5px solid var(--fk-ink2);border-radius:3px;font:650 13px/1 var(--fk-f-label);color:var(--fk-ink2);order:-1}',
'.db-nf-cl .db-kit-kt th.db-nf-in button>em{background:var(--fk-a);border-color:var(--fk-a);color:var(--fk-paper)}.db-nf-cl .db-kit-kt th.db-nf-got button>em{border-radius:50%;border-color:var(--fk-a);color:var(--fk-a)}',
'.db-kit .db-nf-cl .db-kit-d tbody td{color:var(--fk-ink2)}.db-kit .db-nf-cl .db-kit-d tbody td:is(.db-nf-in,.db-nf-got){color:var(--fk-ink);background:color-mix(in srgb,var(--fk-a-fill) 55%,var(--fk-paper))}.db-kit .db-nf-cl .db-kit-d tbody td.db-nf-in{background:var(--fk-a-fill);font-weight:600}',
'.db-nf-new{animation:db-kit-in .24s ease-out both;animation-delay:calc(var(--i,0)*150ms)}',
'.db-nf-st{margin:12px 0 0;padding:0;list-style:none;font:400 15px/1.45 var(--fk-f-label);color:var(--fk-ink)}.db-nf-st li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:8px;margin:0;padding:2px 0}.db-nf-st li::before{display:none}.db-nf-st i{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:20px;height:20px;margin-top:1px;border:1.5px solid var(--fk-a);border-radius:50%;font:650 13px/1 var(--fk-f-label);color:var(--fk-a)}',
/* the ladder */
'.db-nf-sw{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 16px}.db-nf-sw button{all:unset;box-sizing:border-box;min-height:44px;padding:8px 14px;display:inline-flex;gap:10px;align-items:center;border:1.5px solid var(--fk-hair);border-radius:6px;font:600 16px/1.2 var(--fk-f-label);color:var(--fk-ink);cursor:pointer;touch-action:manipulation}',
'.db-nf-sw button::before{content:"";width:30px;height:18px;border-radius:9px;background:radial-gradient(circle at 9px 50%,var(--fk-paper) 0 6px,transparent 6.6px),var(--fk-ink2);transition:background-position .16s ease-out}.db-nf-sw button[aria-checked=true]{border-color:var(--fk-a)}.db-nf-sw button[aria-checked=true]::before{background:radial-gradient(circle at 21px 50%,var(--fk-paper) 0 6px,transparent 6.6px),var(--fk-a)}.db-nf-sw button:focus-visible{outline:2.5px solid var(--fk-a);outline-offset:2px}',
'.db-nf-l{margin:16px 0 0;padding:0;list-style:none;border:solid var(--fk-ink2);border-width:0 2px;font:400 15px/1.4 var(--fk-f-label);color:var(--fk-ink)}.db-nf-l>li{box-sizing:border-box;min-height:62px;margin:0;padding:8px 14px;border-bottom:2px solid var(--fk-ink2);display:grid;grid-template-columns:minmax(0,13em) minmax(0,1fr);gap:0 16px;align-items:center;transition:background .2s ease-out}.db-nf-l>li::before{display:none}.db-nf-l>li:first-child{border-top:2px solid var(--fk-ink2)}.db-nf-l b{font-weight:650}',
'.db-nf-l .db-nf-ok{background:var(--fk-a-fill)}.db-nf-l .db-nf-break{background:var(--fk-hit-fill)}.db-nf-l .db-nf-break b{color:var(--fk-hit)}.db-nf-l .db-nf-over{color:var(--fk-ink2)}',
'.db-kit .db-nf-big :is(th,td){min-width:58px;text-align:center!important}',
/* a column that moves */
'.db-nf-ghost{position:absolute;z-index:3;box-sizing:border-box;padding:4px 10px;border:2px solid var(--fk-a);background:var(--fk-paper);color:var(--fk-ink);font:600 15px/1.3 var(--fk-f-label);white-space:nowrap;pointer-events:none;left:0;top:0}',
/* ===== finish (the materials are described in db-kit/css.js) ===== */
'.db-kit .db-kit-d td.db-nf-m{font-weight:560;border-radius:calc(var(--t)*var(--l)*5px) calc(var(--t)*var(--r)*5px) calc(var(--b)*var(--r)*5px) calc(var(--b)*var(--l)*5px)}.db-kit .db-kit-d td.db-nf-m::after{border-radius:inherit;border-width:calc(var(--t)*1.5px) calc(var(--r)*1.5px) calc(var(--b)*1.5px) calc(var(--l)*1.5px)}',
'.db-nf-row{gap:8px 14px;margin:0 0 14px}.db-nf-row+.db-nf-row{margin-top:-4px}',
'.db-nf-key i{width:14px;height:14px;border-width:1.5px;border-radius:4px}',
'.db-kit svg.db-nf-w path{stroke-width:1.4;stroke-linecap:round}.db-kit svg.db-nf-w g.db-nf-no path{stroke-width:2}.db-kit svg.db-nf-w g.db-nf-k path{stroke-width:2.2}',
/* choosing an arrow: a trough, the chosen row is the raised piece in it */
'.db-nf-pick{gap:2px;margin:0 0 18px;padding:4px;border:0;border-radius:calc(var(--db-r) + 4px);background:var(--db-trough,color-mix(in srgb,var(--fk-ink) 6%,transparent));box-shadow:var(--db-trough-sh,inset 0 0 0 1px var(--fk-hair))}',
'.db-nf-pick button{min-height:44px;gap:12px;padding:6px 14px 6px 13px;border:0;border-radius:var(--db-r);color:var(--fk-ink2);transition:color .16s ease-out,background-color .16s ease-out}.db-nf-pick button::before{width:7px;height:7px;border:0;background:color-mix(in srgb,var(--fk-ink2) 55%,transparent);transition:background-color .16s,box-shadow .16s}',
'.db-nf-pick button[aria-pressed=true]{font-weight:600;color:var(--fk-ink);background:var(--db-piece,var(--fk-paper));box-shadow:var(--db-piece-sh,0 1px 2px rgba(0,0,0,.2))}.db-nf-pick button[aria-pressed=true]::before{background:var(--fk-a);box-shadow:0 0 0 4px color-mix(in srgb,var(--fk-a) 26%,transparent)}.db-nf-pick button:active{transform:scale(.995)}',
'@media (hover:hover){.db-nf-pick button:hover:not([aria-pressed=true]){color:var(--fk-ink);background:color-mix(in srgb,var(--fk-ink) 6%,transparent)}}',
'.db-nf-g>div{padding:4px 10px;border-top-color:var(--db-hair)}.db-nf-g>div.db-nf-no{border-radius:6px}.db-nf-j>li{padding:8px 0;border-top-color:var(--db-hair)}.db-nf-j svg path{stroke-width:2}',
'.db-nf-cl .db-kit-kt th button>em{border-width:1.3px;border-radius:5px}.db-nf-st i{border-width:1.3px}.db-nf-ghost{border:0;border-radius:6px;box-shadow:0 0 0 1.5px var(--fk-a),0 14px 28px -12px rgba(0,0,0,.6)}',
/* switches */
'.db-nf-sw button{padding:8px 16px 8px 11px;gap:11px;border:0;border-radius:var(--db-c1);font-weight:580;background:var(--db-piece,var(--fk-paper));box-shadow:var(--db-piece-sh,inset 0 0 0 1px var(--fk-hair))}.db-nf-sw button[aria-checked=true]{box-shadow:var(--db-piece-sh,0 0 #0000),inset 0 0 0 1.5px color-mix(in srgb,var(--fk-a) 80%,transparent)}',
'.db-nf-sw button::before,.db-nf-sw button[aria-checked=true]::before{width:36px;height:22px;border-radius:11px;background:radial-gradient(circle 8px,var(--db-knob,#fff) 0 7.4px,transparent 8px) no-repeat,color-mix(in srgb,var(--fk-ink) 30%,transparent);background-size:22px 22px,auto;background-position:0 0,0 0;box-shadow:inset 0 1px 2px rgba(0,0,0,.28);transition:background-position .2s cubic-bezier(.3,.7,.2,1),background-color .2s}.db-nf-sw button[aria-checked=true]::before{background-color:var(--fk-a);background-position:14px 0,0 0}',
/* the ladder: four plates, lit as far as the table reaches */
'.db-nf-l{display:flex;flex-direction:column;gap:6px;border:0}.db-nf-l>li,.db-nf-l>li:first-child{min-height:58px;padding:9px 16px;border:0;border-radius:var(--db-r);background:var(--db-trough,color-mix(in srgb,var(--fk-ink) 5%,transparent));box-shadow:var(--db-trough-sh,inset 0 0 0 1px var(--fk-hair));transition:background-color .24s ease-out,box-shadow .24s ease-out}',
'.db-nf-l>.db-nf-ok{background:linear-gradient(90deg,color-mix(in srgb,var(--fk-a) 26%,var(--fk-paper)),color-mix(in srgb,var(--fk-a) 11%,var(--fk-paper)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--fk-a) 42%,transparent)}.db-nf-l>.db-nf-break{background:linear-gradient(90deg,color-mix(in srgb,var(--fk-hit) 22%,var(--fk-paper)),color-mix(in srgb,var(--fk-hit) 9%,var(--fk-paper)));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--fk-hit) 46%,transparent)}.db-nf-l>.db-nf-over b{font-weight:560}',
'@media (max-width:520px){.db-nf-say{font-size:16px}.db-nf-l>li{grid-template-columns:minmax(0,1fr)}.db-nf-g{gap:0 12px}}',
'@media (prefers-reduced-motion:reduce){.db-nf-new,.db-nf-l>li,.db-nf-sw button::before{animation:none!important;transition:none!important}}'
].join('\n');
