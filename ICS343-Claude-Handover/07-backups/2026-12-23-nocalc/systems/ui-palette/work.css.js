/* ui-palette / Workbench (data-pal="work", dark only): an engineer's cutting mat.
   One idea, carried through structure:
   - The ground is a deep green mat with a faint printed grid. Drawings and controls sit on the grid; it fades out under reading text.
   - Machined steel frames the mat: top bar, sidebar, bottom bar. The lower edge of the top bar is a steel rule with measured ticks.
   - What belongs together is one tray with dividers, let into the mat, instead of floating cards: Home, chapters, sections, options.
   - Tabs join the surface they open: the current place (mode, chapter, slide) is cut from the same mat as the page.
   - Keys are solid, with a machined lower edge. They go down when pressed, and a chosen one stays down.
   - One signal colour, the orange of a tool handle: where you are and what to do next. Green, red and amber keep their meanings.
   No gradients as light, no blur, no round corners above 4 px. Loaded by system.json after palette.js. */
(function(){
var S='html.look-desk[data-pal="work"][data-pal="work"][data-pal="work"]'; /* repeated on purpose: wins over lesson.css and desk.css without !important */
function tile(body,w,h){return "url(\"data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='"+w+"' height='"+h+"' shape-rendering='crispEdges'>"+body+"</svg>")+"\")"}
var P='#CFE8D8',minor='',ticks='',i;
for(i=20;i<100;i+=20)minor+='M'+i+' 0h1v100h-1zM0 '+i+'h100v1h-100z';
/* 20 px pitch with a heavier line every 100: Home (960) and Practice (880) are whole numbers of squares on each side of the middle */
var GRID=tile("<path d='"+minor+"' fill='"+P+"' fill-opacity='.045'/><path d='M0 0h1v100h-1zM0 0h100v1h-100z' fill='"+P+"' fill-opacity='.10'/>",100,100);
for(i=0;i<100;i+=10)ticks+='M'+i+' '+(i===0?0:i===50?3:5)+'h1v9h-1z';
var RULE=tile("<path d='"+ticks+"' fill='#B9CCC1' fill-opacity='.55'/>",100,9);

var KEYS='.btn:not(.primary),button.ghost,.chip,.u1-pal,.qp-mx-c,.qp-lens,.qp-scope-b,.toast button,header.top .pill,.ctl button:not(.primary):not([aria-pressed]),.wl-reset,.wlb-restart,.wl-run:not(.primary)';
var SIGNAL='.btn.primary,button.go,.u1-cc.cur .u1-cc-go,.qp-mx-go,#tSend,.wl-run.primary';

var CSS=`
&{
 --bg:#1B3630;--side:#11211D;--steel:#11211D;--steel-hi:#2C413A;--well:#142A25;--plate:#264740;--plate-hi:#2E5249;--cut:#0B1714;
 --card:#183029;--soft:#23423B;--raise:#264740;--elev:#264740;--elev-2:#2E5249;
 --ink:#F1F5EC;--text:#DCE6DC;--bold:#FBFDF6;--muted:#B0C6B9;--faint:#B0C6B9;
 --line:#37574E;--line2:#2C4A42;--line-ctl:#6E9083;--qline:#37574E;--track:#0F201C;
 --accent:#FFAA70;--accent-ink:#1F0F05;--accent-soft:#34443A;--accent-line:#A06A45;--fill:#F2935A;--fill-hover:#FFA670;--fill-ink:#1F0F05;--edge-dn:#9A4E22;
 --good:#8CE0A6;--good-soft:#1D4632;--good-line:#4C8F67;--bad:#FF9C96;--bad-soft:#452A2B;--bad-line:#9C5A58;
 --nt:#F1F5EC;--amber:#EBC45C;--amber-dot:#E3B94A;--amber-soft:#3B4028;--amber-line:#7D7236;--amber-ink:#F0CF78;
 --hi:rgba(225,245,232,.10);--ring:#2C4A42;--drop:none;--shadow:none;--cc-lift:none;--sheen:transparent;--card-edge:var(--line);--card-drop:none;
 --glass:#11211D;--glass-hi:transparent;--glass-edge:transparent;--ar-bg:#183029;--cc-r:3px;
 --hl-bg:#11211D;--hl-line:#2C4A42;--hl-cur:#2B4139;--wl-con-bg:#0F1D19;
 --fk-ink:#EFF5EE;--fk-ink2:#C4D5CA;--fk-hair:#54766A;--fk-a:#9DCBF6;--fk-a-fill:rgba(140,190,240,.20);--fk-b:#F0C052;--fk-b-fill:rgba(240,192,82,.18);
 --fk-hit:#FFA392;--fk-hit-fill:rgba(255,146,126,.17);--fk-ok:#93E3AC;--fk-ok-fill:rgba(147,227,172,.17);--fk-domain:#F5A0C8;--fk-domain-fill:rgba(245,160,200,.10);
 --f-head:"Source Sans 3","Segoe UI",system-ui,-apple-system,sans-serif}
& body{background:var(--bg)}
& ::selection{background:rgba(255,170,112,.38)}
& *{scrollbar-color:#4A6B60 transparent}

/* ---- the mat ---- */
& .main,& .qbv,& .nbv,& .u1-cp{background:${GRID} 56px 0/100px 100px var(--bg)}
& .qbv,& .nbv,& .u1-cp{background-position:50% 0}
/* the printed grid stops where there is running text; the edge fades, so no box shows */
& .slide>section.card>.body,& .qwrap h1,& .u1-lead{background:var(--bg);box-shadow:0 0 18px 16px var(--bg)}
& :is(h1,h2,.u1-t,.qp-sc-t,.u1-cc-t,.u1-pt,.nb-h1,.qp-h3,.u1-h2){letter-spacing:-.012em}
& .slide h1,& #cpTitle{color:var(--ink);font-weight:700;position:relative;z-index:1}

/* ---- steel: the frame around the mat ---- */
& header.top{background:var(--steel);border:0;box-shadow:inset 0 -1px 0 var(--cut)}
& header.top::after{top:auto;bottom:0;height:9px;opacity:1;background:${RULE} 356px 0/100px 9px repeat-x}
& body:is(.u1-cp-open,.practice,.notebook) header.top::after{background-position-x:50%}
& .side-wrap{background:var(--steel);border-right:1px solid var(--cut);box-shadow:inset -1px 0 0 var(--steel-hi)}
& .nav{background:var(--steel);border-top:1px solid var(--cut);box-shadow:inset 0 1px 0 var(--steel-hi)}
& .nav::before{display:none}
& #tutor{background:var(--steel);border-left:1px solid var(--cut);box-shadow:inset 1px 0 0 var(--steel-hi)}
& :is(.sheet,.qp-pop,#qpPop,.qp-mk-sheet,.qp-mk-dlg,.peek,.rd-peek,.rail-tip){background:var(--plate);border:1px solid #4C7064;border-radius:4px;box-shadow:0 0 0 1px var(--cut),0 10px 24px -8px rgba(0,0,0,.6)}
& .toast{background:var(--plate)!important;color:var(--ink);border:1px solid #4C7064!important;border-radius:4px;box-shadow:0 0 0 1px var(--cut),0 10px 24px -8px rgba(0,0,0,.6)!important}

/* ---- tabs: the current one is cut from the page it opens ---- */
& header.top .mode-sw{align-self:stretch;padding:0;gap:0;border-radius:0;background:none;box-shadow:none;position:relative;z-index:1}
& header.top .mode-sw button{height:auto;border-radius:0;padding:0 18px;background:none;box-shadow:none;color:var(--muted);position:relative}
& header.top .mode-sw button:hover{color:var(--ink);background:#1A2F29}
& header.top .mode-sw button[aria-pressed="true"]{background:var(--bg);color:var(--ink);box-shadow:inset 0 3px 0 var(--fill),inset 1px 0 0 var(--cut),inset -1px 0 0 var(--cut)}
& .item,& .sec-h{border-radius:0}
& .item:hover,& .sec-h:hover{background:#1A2F29}
& .item[aria-current="true"],& .sec-h[aria-current="true"]{background:var(--bg);color:var(--ink);border-radius:2px 0 0 2px;box-shadow:15px 0 0 var(--bg),0 -1px 0 var(--cut),0 1px 0 var(--cut),15px -1px 0 var(--cut),15px 1px 0 var(--cut)}
& .item[aria-current="true"]::after{content:"";position:absolute;left:13px;top:50%;width:8px;height:8px;margin-top:-4px;background:var(--fill)}
& .item[aria-current="true"]:is(.prac,.qr-home,.qr-q,.qr-learn)::after{display:none}
& .item[aria-current="true"] .seen{display:none}
/* progress and kind marks in the list are pale print, so orange only says: you are here */
& :is(.sec-h,.item){--accent:#A9C9B7}
& .u1-secs>.sec+.sec{border-top:1px solid #1D332C}
& .qp-rail{background:var(--bg)}
& .qp-rail-in{background:var(--steel);border:1px solid var(--cut);border-radius:3px;padding:0;gap:0;box-shadow:none}
& .qp-rail-c{border-radius:0;min-height:50px}
& .qp-rail-c:hover:not([aria-current]){background:#1A2F29;color:var(--ink)}
& .qp-rail-c[aria-current]{background:var(--bg);color:var(--ink);box-shadow:inset 0 3px 0 var(--fill),1px 0 0 var(--cut),-1px 0 0 var(--cut)}

/* measured progress: square blocks in a cut slot, the current one outlined in the signal */
& :is(.bar,.u1-cc-bar,.u1-prbar,.qp-meter,.u1-bar) :is(.seg,i){border-radius:0}
& :is(.u1-cc-bar,.u1-prbar){border-radius:0;height:6px;background:var(--track);box-shadow:0 1px 0 var(--line2)}
& .bar .seg{border-radius:0;background:var(--track);box-shadow:0 1px 0 var(--line2)}
& .bar .seg i,& .u1-cc-bar i.d{background:#A9C9B7}
& .bar .seg.cur{background:var(--track);box-shadow:0 0 0 1px var(--fill)}
& .bar .seg.cur i{background:var(--fill)}
& header.top .bar .seg{background:#38544A;box-shadow:none}
& header.top .bar .seg.cur{background:#38544A;box-shadow:0 0 0 1px var(--fill)}
& :is(.dots,.stepper .dots) :is(i,span){border-radius:0}

/* section route: a dimension line with a stop for each section */
& .jr-list{gap:0;row-gap:8px}
& .jr-list li{margin:0}
& .jr-list li+li::before{width:18px;height:1px;background:#5F8174}
& .jr-pill{border:0;border-radius:0;padding:4px 10px;background:var(--bg);box-shadow:-1px 0 0 #5F8174,1px 0 0 #5F8174;color:var(--muted)}
& .jr-pill:hover{color:var(--ink);background:var(--soft)}
& .jr-pill.done{background:var(--bg);color:var(--text)}
& .jr-pill.cur{background:var(--fill);color:var(--fill-ink);font-weight:600;box-shadow:none}

/* engraved plates: the small label that says which section or kind this is */
& :is(.slide-top .eyebrow,.qp-bk-h .qp-chk,.qp-hv2 .qp-chk){justify-self:start;width:max-content;max-width:100%;padding:4px 10px;background:var(--steel);border-radius:2px;color:#D5E3D8;font-weight:600;letter-spacing:0;box-shadow:inset 0 1px 0 var(--cut),0 1px 0 var(--line)}
& :is(.qp-bk-h,.qp-hv2) .qp-chk{align-self:flex-start;margin-right:auto}
& .slide-top .eyebrow.amber{color:var(--amber-ink)}

/* ---- keys ---- */
& :is(${KEYS}){background:var(--plate);color:var(--ink);border:0 solid transparent;border-radius:3px;box-shadow:inset 0 1px 0 var(--hi),0 2px 0 var(--cut);transition:background-color .12s,color .12s,transform .06s,box-shadow .06s}
& :is(${KEYS}):hover:not(:disabled){background:var(--plate-hi);color:var(--ink);transform:none}
& :is(${SIGNAL}),& .u1-hero .btn.primary{background:var(--fill)!important;color:var(--fill-ink)!important;border:0 solid transparent;border-radius:3px;font-weight:700;text-shadow:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.38),0 2px 0 var(--edge-dn);transition:background-color .12s,transform .06s,box-shadow .06s}
& :is(${SIGNAL}):hover:not(:disabled),& button.u1-hero:hover .btn.primary{background:var(--fill-hover)!important;transform:none}
& :is(${KEYS},${SIGNAL}):active:not(:disabled),& button.u1-hero:active .btn.primary{transform:translateY(2px);box-shadow:inset 0 2px 3px rgba(0,0,0,.35)}
& :is(.btn,button.go):disabled{background:var(--soft)!important;color:var(--muted)!important;box-shadow:none;opacity:1;filter:none}
/* chosen: the key stays down */
& :is(.chip,.qp-mx-c,.qp-lens,.qp-mx-o,.t-mode button,.pill:not(.u1-theme):not(.mark-ic))[aria-pressed="true"],& body.t-open header.top #tutorBtn{background:var(--well)!important;color:var(--accent);border-color:transparent;border-radius:3px;box-shadow:inset 0 2px 0 var(--cut),inset 0 -3px 0 var(--fill)!important}
& .qp-mx-c[aria-pressed="true"] b{color:inherit}
& .slide-top .pill,& .pill{border-radius:3px}
& header.top :is(#themeBtn,#tutorBtn){background:var(--plate)!important;color:var(--ink);box-shadow:inset 0 1px 0 var(--hi),0 2px 0 var(--cut)!important}
& header.top :is(#themeBtn,#tutorBtn):hover{background:var(--plate-hi)!important}
& header.top #tutorBtn svg{color:inherit}
& :is(.qp-mx-seg,.t-mode){border-radius:3px}
& .qp-mx-seg{background:var(--well);border-color:var(--line);padding:0;gap:0}
& .qp-mx-o{border-radius:0;min-height:46px}
& .hint-btn{border-radius:3px}
& .fk .sm>button:is([class],:not([class])){border-radius:3px}

/* fields: cut into the surface */
& :is(.search,input.in,select.in,.t-in textarea,#tAsk,.qb-ta,.np-i){background:var(--track);border-color:transparent;border-radius:3px;box-shadow:inset 0 2px 0 rgba(0,0,0,.28),0 0 0 1px var(--line-ctl)}
& .search{box-shadow:inset 0 2px 0 rgba(0,0,0,.28),0 0 0 1px #3A564D}
& :is(.search:focus-within,input.in:focus,select.in:focus,.t-in textarea:focus,#tAsk:focus,.qb-ta:focus,.np-i:focus){background:var(--track);box-shadow:0 0 0 2px var(--accent)}

/* ---- trays ---- */
& :is(.u1-card,.u1-cc,.qp-card,.qp-mx,.qp-qcard:not(.qp-sheet-p),.qp-mk-card,.nb-test,figure.wl,.wlb,.wl-guess,.tp-bk){background:var(--card)!important;border:1px solid var(--line);border-radius:3px;box-shadow:inset 0 2px 0 rgba(0,0,0,.22)}
& :is(.u1-card,.u1-cc,.qp-card):hover{transform:none}
/* inside a tray the paper of a figure is the tray, so labels on lines have no patch behind them */
& :is(.qp-qcard:not(.qp-sheet-p),.np-d,.tp-bk,.panel:not(:where([class*="-bare"]))){--fk-paper:var(--card)}
/* Home: Continue and Practice are one tray */
& .u1-cp-top{gap:0}
& .u1-cp-top>.u1-card{border-color:var(--line);box-shadow:none}
& .u1-cp-top>.u1-card+.u1-card{border-top:0}
& .u1-cp-top>.u1-hero{background:var(--plate)!important;box-shadow:inset 0 1px 0 var(--hi)}
& .u1-cp-top>button.u1-hero:hover{background:var(--plate-hi)!important;border-color:var(--line)}
& .u1-prxg .u1-prow:hover{background:var(--soft)}
& .u1-prxg .u1-prow:last-child{border-radius:0}
/* chapters and sections: drawers side by side, one divider between two neighbours */
& .u1-ccg,& .qp-v2 :is(.qp-secs,.qp-pcs){gap:1px}
& .u1-ccg>.u1-cc,& .qp-v2 :is(.qp-sc,.qp-pc){border:0;border-radius:0;box-shadow:0 0 0 1px var(--line)}
& .u1-ccg>.u1-cc:hover,& .qp-v2 :is(.qp-sc,.qp-pc):hover{background:var(--soft)!important;box-shadow:0 0 0 1px var(--line);border:0}
& .u1-ccg>.u1-cc.cur{background:var(--plate)!important}
& .u1-cc-here{color:var(--accent)}
& .u1-cc-here::before{border-radius:0}
& .u1-cc-a button{border-radius:0}
& .u1-cc-a button:hover{background:var(--soft)}
& .u1-cc.cur .u1-cc-a{gap:0}
& .u1-cc.cur .u1-cc-go{border-radius:0;box-shadow:inset 0 1px 0 rgba(255,255,255,.38)}
& .u1-cc.cur .u1-cc-go .u1-chev{color:inherit}
& .qp-sc::before{display:none}
& .qp-v2 .qp-sc.open{background:var(--plate)!important;box-shadow:0 0 0 1px var(--line),inset 0 3px 0 var(--fill);z-index:1}
& .qp-v2 .qp-sw>.qp-sp{border:0;border-radius:0;background:var(--plate);box-shadow:0 0 0 1px var(--line)}
& .qp-row{border-radius:0}
& .qp-row:hover{background:var(--plate-hi)}
& .qp-sq{border:0;border-radius:2px;background:var(--plate);color:var(--text);box-shadow:inset 0 1px 0 var(--hi),0 2px 0 var(--cut)}
& .qp-sq:hover{background:var(--plate-hi)}
& .qp-sq.ok{background:var(--good-soft);color:var(--good);box-shadow:0 2px 0 var(--good-line)}
& .qp-sq.half{background:var(--amber-soft);color:var(--amber-ink);box-shadow:0 2px 0 var(--amber-line)}
& .qp-sq.no{background:var(--bad-soft);color:var(--bad);box-shadow:0 2px 0 var(--bad-line)}
& .qp-sq.cur{color:var(--ink);box-shadow:inset 0 0 0 2px var(--fill)}
& .qp-bk-anch{background:var(--bg)}
& .qp-bk-sheet .qp-sheet-p{border-color:var(--line)}
& .np-d{border-radius:3px;background:var(--card)}
& .try-cue{border-radius:3px;background:var(--plate);border:0;color:var(--ink);box-shadow:inset 0 1px 0 var(--hi),0 2px 0 var(--cut)}
& :is(.tp-tag-k,.qb-key,.u1-cc-exm,.qr-src){border-radius:2px}

/* ---- a question: four drawers in one tray, the letter in its own cell ---- */
& .opts{gap:0!important;border:1px solid var(--line);border-radius:3px;background:var(--card)}
& .opts .opt{position:relative;min-height:60px;border:0;border-radius:0;background:transparent;box-shadow:none;padding-left:0;gap:16px;transform:none;transition:background-color .12s;animation:none}
& .opts .opt+.opt{border-top:1px solid var(--line)}
& .opts .opt .let:not(.box){align-self:stretch;width:48px;height:auto;margin:-10px 0;border-radius:0;background:var(--steel);color:var(--text);box-shadow:inset -1px 0 0 var(--line)}
& .opts .opt .let.box{margin:0 -4px 0 16px;border-radius:2px}
& .opts .opt:hover:not(:disabled):not(.right):not(.wrong){background:var(--plate);box-shadow:none;transform:none}
& .opts .opt:hover:not(:disabled):not(.right):not(.wrong) .let:not(.box){background:var(--plate-hi);color:var(--ink)}
& .opts .opt:active:not(:disabled){background:var(--well)}
& .opts .opt.right{background:var(--good-soft);box-shadow:inset 0 0 0 2px var(--good)}
& .opts .opt.wrong{background:var(--bad-soft);box-shadow:inset 0 0 0 2px var(--bad)}
& .opts .opt.right .let:not(.box){background:var(--good);color:#0B1714}
& .opts .opt.wrong .let:not(.box){background:var(--bad);color:#0B1714}
& .opts .opt:disabled:not(.right):not(.wrong):not(.missed){background:transparent;box-shadow:none;color:var(--muted);opacity:1}
& .opts .opt.missed{outline-offset:-4px}
& .opts .opt:is(.multi,.qp-mk-o)[aria-pressed="true"]{background:var(--plate);box-shadow:inset 0 0 0 2px var(--fill)}
& .opts .opt.qp-mk-o[aria-pressed="true"] .let{background:var(--fill);color:var(--fill-ink)}
& .fb{border-radius:3px;border:0;box-shadow:inset 0 3px 0 var(--good-line)}
& .fb.ok{box-shadow:inset 0 3px 0 var(--good)}
& .fb.no{box-shadow:inset 0 3px 0 var(--bad)}
& .fb.mid{box-shadow:inset 0 3px 0 var(--amber-dot)}
& .fb .fi{border-radius:2px}

/* ---- panels, tables, code, steps ---- */
& .panel:not(:where([class*="-bare"])){background:var(--card)!important;border-radius:3px;box-shadow:inset 0 2px 0 rgba(0,0,0,.22),0 0 0 1px var(--line)!important}
& .panel:has(>.qb-set),& #slide .panel:has(>.qb-launch){background:transparent!important;box-shadow:none!important}
& pre.code:not(.wl-pre){background:var(--hl-bg);border:1px solid var(--line);border-radius:3px;box-shadow:none}
& #slide table:not(.wl-tbl):not(.fk *){border-collapse:separate;border-spacing:0;background:var(--card);box-shadow:0 0 0 1px var(--line)}
& #slide table:not(.wl-tbl):not(.fk *) th{background:var(--steel);color:var(--text);border-bottom:1px solid var(--line)}
& #slide table:not(.wl-tbl):not(.fk *) :is(th,td)+:is(th,td){border-left:1px solid var(--line2)}
& #slide table:not(.wl-tbl):not(.fk *) :is(th,td){padding-left:7px;padding-right:4px}
& #slide table:not(.wl-tbl):not(.fk *) td{border-bottom-color:var(--line2)}
& table tr.hit td:first-child,& table tr.ch6-on td:first-child{box-shadow:inset 3px 0 0 var(--fill)}
& .beat::before{border-radius:2px}
& .beat.now::before{background:var(--fill);color:var(--fill-ink)}
& .remember .rl{color:var(--text)}
& :is(.u1-chn,.u1-num,.qp-bk-b,.np-t,.tp-steps,.nt-disp,.qp-src,.t-head .pill){border-radius:3px}
& .np-t th{border-radius:0}
& .u1-secs>.sec{border-radius:0}
& .slide.rd-board>section.card{border-radius:3px}
& .r-mk,& .nb-empty,& .ar-note,& .box,& .note{border-radius:3px}

/* notes and the Notebook: index cards of the same stock */
& :is(.n-card,.n-comp,.nb-page,.nt-card){background:var(--card);border:1px solid var(--line);border-radius:3px}
& :is(.n-st,.n-ai,.n-fx,.n-kinds button,.n-qbx,.nb-oldcard,.nb-old,.nt-say){border-radius:3px}
& .n-kinds button{border-color:transparent;background:var(--plate);color:var(--ink);box-shadow:inset 0 1px 0 var(--hi),0 2px 0 var(--cut)}
& .n-kinds button[aria-checked="true"]{background:var(--well);color:var(--accent);box-shadow:inset 0 2px 0 var(--cut),inset 0 -3px 0 var(--fill)}
& .n-field :is(textarea,input){background:var(--track);border-color:var(--line-ctl);border-radius:3px;font-family:var(--f-read)}
@media (max-width:899px){& .n-panel{border-radius:4px 4px 0 0}}

/* tutor */
& #tutor .chip{box-shadow:inset 0 1px 0 var(--hi),0 2px 0 var(--cut)!important;background:var(--plate)!important}
& :is(.t-steps,.t-quiz,.t-calc,.t-fld){border-radius:3px}

/* focus */
& :is(button,a,select,input,textarea,summary,[tabindex]:not([tabindex="-1"])):focus-visible{outline:2px solid #FFD2B0!important;outline-offset:2px!important;border-radius:3px}
& :is(.opt,.u1-prow,.u1-cc-a button,.qp-sc,.qp-pc,.item,.sec-h,.qp-rail-c,.qp-mx-o,header.top .mode-sw button,.u1-card):focus-visible{outline-offset:-3px!important}
& .search input:focus-visible{outline:0!important}

@media (max-width:899px){
 & .main{background-position:16px 0}
 & header.top::after{background-position-x:16px}
}
@media (max-width:600px){
 & header.top .mode-sw button{padding:0 11px}
}
@media (prefers-contrast:more){&{--line:#6E9083;--line2:#54766A;--muted:#C6D6CB;--text:#F1F5EC}}
@media (prefers-reduced-motion:reduce){& *{transition:none!important}& :is(${KEYS},${SIGNAL}):active:not(:disabled){transform:none}}
@media (forced-colors:active){& .item[aria-current="true"]{outline:2px solid Highlight}}
`;
var st=document.createElement('style');st.id='u1-work';st.textContent=CSS.replace(/&(?![a-z#]+;)/g,S);document.head.appendChild(st);
})();
