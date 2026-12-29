/* ui-palette / Dark glass (data-pal="aglass"): Apple Liquid Glass for the web, dark and light, everything scoped to the look.
   The rules and their sources are in LIQUID-GLASS.md beside this file. In short:
   - Backdrop: near-black (or soft light) with large layered ambient light fixed behind the page; eased stops and faint grain, no banding.
     BG picks the composition: 'a' blue + teal (default), 'b' blue + indigo with a faint warm edge.
   - Control layer = Liquid Glass (regular variant): top bar, sidebar, bottom bar, segmented controls, capsule buttons, tutor, pop-ups.
     Cues: specular top edge, fainter refracted bottom edge, light rim, inner thickness, layered shadow, a highlight that follows the pointer.
   - Content layer = standard material (blur + tint + hairline): cards, question card, options, live panels. Code wells solid.
   - Colour (2026-12-19): neutral glass and selection; the primary is white glass with a dark label; the backdrop light has varied shades.
   - Motion: short spring morphs, press .97; off under Reduce Motion. Reduce Transparency and Increase Contrast are honoured.
   - Phones (600 px and below): no backdrop blur, denser fills. */
(function(){
var S='html.look-desk[data-pal="aglass"]';
var BG='a';

/* ---- tokens: light is the base, dark overrides ---- */
var LIGHT=`
 --bg:#EDF0F5;--side:transparent;--card:rgba(255,255,255,.70);--soft:rgba(10,20,40,.045);--raise:rgba(255,255,255,.86);
 --elev:rgba(255,255,255,.80);--elev-2:#FFFFFF;--hi:rgba(255,255,255,.95);--ring:rgba(10,20,40,.08);
 --drop:0 1px 2px rgba(16,24,40,.06),0 4px 12px -6px rgba(16,24,40,.12);--shadow:0 1px 2px rgba(16,24,40,.05),0 10px 30px -12px rgba(16,24,40,.16);
 --cc-lift:0 22px 40px -22px rgba(16,24,40,.35);
 --ink:#1D1D1F;--text:#2E2E33;--muted:#5E5E66;--line:rgba(10,20,40,.10);--line2:rgba(10,20,40,.06);--qline:rgba(10,20,40,.12);
 --accent:#0062CC;--accent-ink:#FFFFFF;--accent-soft:rgba(0,122,255,.10);--accent-line:rgba(0,110,230,.38);
 --fill:#0A6CE0;--fill-hover:#0060D0;--fill-ink:#FFFFFF;--track:rgba(10,20,40,.09);--ar-bg:rgba(255,255,255,.6);
 --hl-bg:#F8F9FB;--hl-line:rgba(10,20,40,.08);--hl-cur:rgba(0,122,255,.10);--wl-con-bg:#F8F9FB;
 /* control layer: Liquid Glass */
 --lg-bar:rgba(247,248,251,.62);--lg-side:rgba(248,249,252,.72);--lg-thick:rgba(250,251,253,.88);
 --lg-blur:blur(24px) saturate(190%);--lg-blur-big:blur(40px) saturate(180%);--lg-lens:blur(10px) saturate(180%);--lg-lens-r:blur(5px) saturate(180%);
 --lg-body:radial-gradient(120% 100% at 30% -20%,rgba(255,255,255,.9),rgba(255,255,255,0) 60%),linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,.48));
 --lg-body-h:radial-gradient(120% 100% at 30% -20%,#FFFFFF,rgba(255,255,255,0) 62%),linear-gradient(180deg,rgba(255,255,255,.82),rgba(255,255,255,.66));
 --lg-cues:inset 0 1px 0 #FFFFFF,inset 0 0 0 1px rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.4);
 --lg-drop:0 0 0 .5px rgba(10,20,40,.12),0 1px 2px rgba(10,20,40,.08),0 8px 18px -10px rgba(10,20,40,.22);
 --lg-drop-h:0 0 0 .5px rgba(10,20,40,.14),0 1px 2px rgba(10,20,40,.08),0 12px 24px -12px rgba(10,20,40,.28);
 --lg-spot:255,255,255;--lg-spot-a:.9;
 /* specular rim: a 1 px ring lit from the top left, with a fainter catch light bottom right (conic: 0deg = top, clockwise) */
 --lg-rim:conic-gradient(rgba(255,255,255,.95) 0deg,rgba(255,255,255,.45) 80deg,rgba(255,255,255,.35) 110deg,rgba(255,255,255,.85) 145deg,rgba(255,255,255,.4) 200deg,rgba(255,255,255,.5) 250deg,#FFFFFF 310deg,rgba(255,255,255,.95) 360deg);
 --pr-rim:conic-gradient(rgba(255,255,255,.55) 0deg,rgba(255,255,255,.12) 80deg,rgba(255,255,255,.1) 110deg,rgba(255,255,255,.35) 145deg,rgba(255,255,255,.1) 200deg,rgba(255,255,255,.18) 250deg,rgba(255,255,255,.7) 310deg,rgba(255,255,255,.55) 360deg);
 --lg-cues-r:inset 0 0 0 .5px rgba(10,20,40,.06),inset 0 10px 14px -12px rgba(255,255,255,.9),inset 0 -8px 12px -10px rgba(255,255,255,.5);
 --lg-drop-float:0 0 0 .5px rgba(10,20,40,.12),0 1px 2px rgba(10,20,40,.10),0 10px 24px -10px rgba(10,20,40,.30);
 --lg-drop-float-h:0 0 0 .5px rgba(10,20,40,.14),0 2px 3px rgba(10,20,40,.10),0 14px 30px -12px rgba(10,20,40,.36);
 --pr-drop-float:0 1px 2px rgba(0,40,110,.25),0 10px 24px -10px rgba(0,110,240,.55);
 --lg-well:rgba(10,20,40,.055);--lg-well-edge:rgba(10,20,40,.06);
 /* content layer: standard material */
 --m-card:rgba(255,255,255,.82);--m-card-h:rgba(255,255,255,.92);--m-blur:none;
 --m-sheen:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,0) 42%);
 --m-edge:rgba(10,20,40,.07);--m-edge-top:rgba(255,255,255,.95);--m-edge-h:rgba(10,20,40,.11);
 --m-drop:0 1px 2px rgba(16,24,40,.05),0 14px 36px -18px rgba(16,24,40,.22);--m-drop-h:0 2px 4px rgba(16,24,40,.06),0 24px 48px -20px rgba(16,24,40,.30);
 --m-row:rgba(255,255,255,.62);--m-row-h:rgba(255,255,255,.86);
 --hair:rgba(10,20,40,.08);
 /* tint, prominent glass */
 --sel:rgba(10,20,40,.07);--tint:rgba(0,122,255,.10);--tint-edge:rgba(0,110,230,.30);
 --pr-body:radial-gradient(120% 100% at 30% -25%,rgba(255,255,255,.26),rgba(255,255,255,0) 58%),linear-gradient(rgba(0,102,221,.94),rgba(0,102,221,.94));
 --pr-body-h:radial-gradient(120% 100% at 30% -25%,rgba(255,255,255,.32),rgba(255,255,255,0) 60%),linear-gradient(rgba(0,96,210,.96),rgba(0,96,210,.96));
 --pr-cues:inset 0 1px 0 rgba(255,255,255,.45),inset 0 0 0 1px rgba(0,70,170,.25),inset 0 -1px 0 rgba(255,255,255,.12);
 --pr-drop:0 1px 2px rgba(0,40,110,.22),0 8px 18px -10px rgba(0,110,240,.45);
 --focus:#0A84FF;--code:#FBFBFD;--code-edge:rgba(10,20,40,.09);
 --rt-bg:rgba(0,122,255,.10);--rt-top:rgba(0,122,255,.15);--rt-edge:rgba(0,110,230,.22);--rt-hi:rgba(255,255,255,.7);
 --grain:.022;--edge:237,240,245;--edge-a:.86;--tb-glass:rgba(244,246,250,.6);--tb-fade:rgba(244,246,250,0);--edge-fade:rgba(237,240,245,.0);`;
var DARK=`
 --pr-ink:#0A0A0B; --bg:#020203;--side:transparent;--card:rgba(32,33,38,.62);--soft:rgba(255,255,255,.06);--raise:rgba(40,41,46,.86);
 --elev:rgba(36,37,42,.78);--elev-2:rgba(64,65,72,.72);--hi:rgba(255,255,255,.10);--ring:rgba(255,255,255,.08);
 --drop:0 1px 2px rgba(0,0,0,.45),0 4px 12px -6px rgba(0,0,0,.5);--shadow:0 1px 2px rgba(0,0,0,.4),0 12px 32px -12px rgba(0,0,0,.6);
 --cc-lift:0 24px 48px -22px rgba(0,0,0,.9);
 --ink:#F5F5F7;--text:#D8D8DE;--muted:#A0A0A8;--line:rgba(255,255,255,.10);--line2:rgba(255,255,255,.065);--qline:rgba(255,255,255,.12);
 --accent:#E2E5EA;--accent-ink:#0A0A0B;--accent-soft:rgba(255,255,255,.10);--accent-line:rgba(255,255,255,.34);
 --fill:#E9E9EC;--fill-hover:#F4F4F6;--fill-ink:#0A0A0B;--track:rgba(255,255,255,.12);--ar-bg:rgba(255,255,255,.04);
 --hl-bg:#101114;--hl-line:rgba(255,255,255,.07);--hl-cur:rgba(255,255,255,.10);--wl-con-bg:#0C0D10;
 --lg-bar:rgba(8,9,12,.62);--lg-side:rgba(10,11,14,.78);--lg-thick:rgba(14,15,18,.90);
 --lg-blur:blur(24px) saturate(190%);--lg-blur-big:blur(40px) saturate(180%);--lg-lens:blur(10px) saturate(180%) brightness(1.1);--lg-lens-r:blur(5px) saturate(180%) brightness(1.1);
 --lg-body:radial-gradient(120% 100% at 30% -20%,rgba(255,255,255,.12),rgba(255,255,255,0) 60%),linear-gradient(180deg,rgba(255,255,255,.085),rgba(255,255,255,.05));
 --lg-body-h:radial-gradient(120% 100% at 30% -20%,rgba(255,255,255,.17),rgba(255,255,255,0) 62%),linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.075));
 --lg-cues:inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(255,255,255,.10),inset 0 -1px 0 rgba(255,255,255,.05),inset 0 10px 14px -12px rgba(255,255,255,.12);
 --lg-drop:0 1px 2px rgba(0,0,0,.5),0 8px 20px -10px rgba(0,0,0,.7);
 --lg-drop-h:0 1px 2px rgba(0,0,0,.5),0 12px 26px -12px rgba(0,0,0,.8);
 --lg-spot:255,255,255;--lg-spot-a:.13;
 --lg-rim:conic-gradient(rgba(255,255,255,.30) 0deg,rgba(255,255,255,.09) 75deg,rgba(255,255,255,.07) 110deg,rgba(255,255,255,.26) 145deg,rgba(255,255,255,.07) 200deg,rgba(255,255,255,.10) 250deg,rgba(255,255,255,.52) 312deg,rgba(255,255,255,.30) 360deg);
 --pr-rim:conic-gradient(rgba(255,255,255,.55) 0deg,rgba(255,255,255,.2) 80deg,rgba(255,255,255,.15) 110deg,rgba(255,255,255,.45) 145deg,rgba(255,255,255,.15) 200deg,rgba(255,255,255,.2) 250deg,rgba(255,255,255,.85) 312deg,rgba(255,255,255,.55) 360deg);
 --lg-cues-r:inset 0 10px 14px -12px rgba(255,255,255,.13),inset 0 -8px 12px -10px rgba(255,255,255,.06);
 --lg-drop-float:0 1px 2px rgba(0,0,0,.6),0 10px 26px -10px rgba(0,0,0,.95);
 --lg-drop-float-h:0 2px 3px rgba(0,0,0,.6),0 14px 32px -12px rgba(0,0,0,1);
 --pr-drop-float:0 1px 2px rgba(0,0,0,.55),0 10px 24px -10px rgba(0,0,0,.8);
 --lg-well:rgba(0,0,0,.28);--lg-well-edge:rgba(255,255,255,.07);
 --m-card:rgba(20,21,25,.36);--m-card-h:rgba(30,31,36,.42);--m-blur:blur(30px) saturate(175%);
 --m-sheen:radial-gradient(110% 80% at 14% -12%,rgba(255,255,255,.12),rgba(255,255,255,0) 60%),radial-gradient(70% 55% at 88% 114%,rgba(255,255,255,.055),rgba(255,255,255,0) 70%),linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.012) 45%,rgba(255,255,255,.03));
 --m-edge:rgba(255,255,255,.085);--m-edge-top:rgba(255,255,255,.22);--m-edge-h:rgba(255,255,255,.18);
 --m-drop:0 1px 1px rgba(0,0,0,.30),0 20px 50px -24px rgba(0,0,0,.85);--m-drop-h:0 2px 3px rgba(0,0,0,.35),0 30px 60px -26px rgba(0,0,0,.95);
 --m-row:rgba(255,255,255,.035);--m-row-h:rgba(255,255,255,.065);
 --hair:rgba(255,255,255,.075);
 --sel:rgba(255,255,255,.10);--tint:rgba(255,255,255,.08);--tint-edge:rgba(255,255,255,.30);
 --pr-body:radial-gradient(120% 100% at 30% -25%,rgba(255,255,255,.22),rgba(255,255,255,0) 58%),linear-gradient(rgba(228,228,234,.82),rgba(228,228,234,.82));
 --pr-body-h:radial-gradient(120% 100% at 30% -25%,rgba(255,255,255,.28),rgba(255,255,255,0) 60%),linear-gradient(rgba(240,240,244,.9),rgba(240,240,244,.9));
 --pr-cues:inset 0 1px 0 rgba(255,255,255,.7),inset 0 0 0 1px rgba(255,255,255,.4),inset 0 -1px 0 rgba(0,0,0,.10);
 --pr-drop:0 1px 2px rgba(0,0,0,.45),0 8px 18px -10px rgba(0,0,0,.7);
 --focus:#E2E5EA;--code:#101114;--code-edge:rgba(255,255,255,.08);
 --rt-bg:rgba(255,255,255,.06);--rt-top:rgba(255,255,255,.10);--rt-edge:rgba(255,255,255,.20);--rt-hi:rgba(255,255,255,.12);
 --grain:.035;--edge:2,2,3;--edge-a:.86;--tb-glass:rgba(28,28,31,.5);--tb-fade:rgba(28,28,31,0);`;
/* phones: no backdrop blur, denser fills keep the same cues */
var LIGHT_M=`--edge-a:1;--tb-glass:#F7F8FB;--tb-fade:rgba(247,248,251,0);--lg-bar:rgba(247,248,251,.95);--lg-side:#F8F9FC;--lg-thick:#FAFBFD;--lg-blur:none;--lg-blur-big:none;--lg-lens:none;--lg-lens-r:none;--m-card:rgba(255,255,255,.88);--m-card-h:#FFFFFF;--m-blur:none;`;
var DARK_M=`--edge-a:1;--tb-glass:#16171D;--tb-fade:rgba(22,23,29,0);--lg-bar:rgba(14,15,19,.95);--lg-side:#121317;--lg-thick:#16171B;--lg-blur:none;--lg-blur-big:none;--lg-lens:none;--lg-lens-r:none;--m-card:rgba(26,28,34,.58);--m-card-h:rgba(38,40,48,.64);--m-blur:none;`;
/* Reduce Transparency: every surface opaque */
var LIGHT_RT=`--tb-glass:#F4F5F8;--tb-fade:rgba(244,245,248,0);--lg-bar:#F4F5F8;--lg-side:#F4F5F8;--lg-thick:#FFFFFF;--lg-blur:none;--lg-blur-big:none;--lg-lens:none;--lg-lens-r:none;--m-card:#FFFFFF;--m-card-h:#FFFFFF;--m-blur:none;--lg-body:linear-gradient(#FFFFFF,#F4F5F8);--lg-body-h:linear-gradient(#FFFFFF,#FFFFFF);`;
var DARK_RT=`--tb-glass:#121317;--tb-fade:rgba(18,19,23,0);--lg-bar:#121317;--lg-side:#121317;--lg-thick:#1A1B1F;--lg-blur:none;--lg-blur-big:none;--lg-lens:none;--lg-lens-r:none;--m-card:#1A1B20;--m-card-h:#202127;--m-blur:none;--lg-body:linear-gradient(#2A2B31,#24252A);--lg-body-h:linear-gradient(#323339,#2A2B31);`;
/* Increase Contrast: stronger rims and labels */
var LIGHT_HC=`--m-edge:rgba(10,20,40,.22);--hair:rgba(10,20,40,.22);--muted:#45454C;--lg-drop:0 0 0 1px rgba(10,20,40,.35),0 1px 2px rgba(10,20,40,.1);--lg-drop-float:var(--lg-drop);--lg-cues-r:inset 0 0 0 1px rgba(10,20,40,.35);`;
var DARK_HC=`--m-edge:rgba(255,255,255,.22);--hair:rgba(255,255,255,.22);--muted:#C2C2C8;--lg-cues:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.35);--lg-cues-r:inset 0 0 0 1px rgba(255,255,255,.35);--lg-rim:linear-gradient(rgba(255,255,255,.6),rgba(255,255,255,.6));`;

/* ---- backdrop: large layered light with eased falloff (no visible rims), fixed behind everything ---- */
function glow(x,y,w,h,c,a){ /* five eased stops approximate a smooth curve, so no ring shows where it fades out */
  return `radial-gradient(${w} ${h} at ${x} ${y},rgba(${c},${a}) 0%,rgba(${c},${(a*.72).toFixed(3)}) 22%,rgba(${c},${(a*.40).toFixed(3)}) 46%,rgba(${c},${(a*.14).toFixed(3)}) 70%,rgba(${c},0) 100%)`}
var AMB={
 a:{dark:[glow('8%','22%','64%','70%','74,98,150',0.26),glow('104%','36%','58%','68%','40,128,132',0.20),glow('40%','114%','72%','52%','196,120,60',0.16),glow('74%','4%','46%','40%','124,104,176',0.13),glow('-6%','96%','40%','40%','190,60,110',0.09),glow('52%','52%','60%','58%','120,134,160',0.10)],
    light:[glow('10%','-10%','70%','65%','40,120,255',.20),glow('105%','40%','60%','70%','40,170,190',.16),glow('40%','112%','70%','55%','80,130,255',.12)]},
 b:{dark:[glow('10%','20%','68%','72%','26,96,235',0.224),glow('100%','26%','58%','64%','84,82,214',0.168),glow('86%','112%','52%','46%','255,150,70',0.052),glow('8%','104%','60%','52%','24,72,200',0.112)],
    light:[glow('12%','-10%','70%','65%','40,120,255',.20),glow('102%','28%','58%','64%','100,98,230',.14),glow('88%','112%','52%','46%','255,170,90',.12),glow('6%','104%','60%','52%','70,130,255',.10)]}};
var GRAIN="url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

function themed(light,dark){
  return `& {${light}}\n&[data-theme="dark"]{${dark}}\n@media (prefers-color-scheme:dark){&:not([data-theme="light"]){${dark}}}\n`}

/* selector groups */
var GLASS_BTN='& .btn:not(.primary),& button.ghost,& .pill,& .chip,& .u1-cc-a button,& .qp-mx-c,& .qp-lens,& .qp-sq:not(.ok):not(.half):not(.no):not(.gs),& .wl-reset,& .wlb-restart,& .wl-run:not(.primary),& .wl-gc button,& .u1-pal,& .top .pill.tutor,& .slide-top .pill.mark-ic,& .slide-top .pill,& .toast button';
var PROMINENT='& .btn.primary,& button.go,& .u1-cc.cur .u1-cc-go,& .qp-mx-go,& #tSend,& .wl-run.primary';
var CARDS='& .u1-card,& .u1-cc,& .qp-card,& .qp-mx,& .qp-qcard,& .qp-mk-card,& figure.wl,& .wlb,& .wl-guess';
/* controls that carry the specular rim (a ::after ring); selects cannot hold a pseudo element and the answer squares use ::after for their flag */
var RIM=GLASS_BTN.replace(',& .qp-sq:not(.ok):not(.half):not(.no):not(.gs)','').replace(',& .u1-pal','')+','+PROMINENT+',& .mode-sw button[aria-pressed="true"]';
var ALL_CTL=GLASS_BTN+','+PROMINENT+',& .opt,& .qp-row,& .item,& .sec-h,& .mode-sw button,& .qp-rail-c,& .hint-btn';
function each(group,suffix){return group.split(',').map(function(s){return s+suffix}).join(',')}
var SPRING='linear(0,.22 7%,.55 16%,.82 27%,.96 38%,1.012 50%,1.006 64%,1)';
var SPOT='radial-gradient(130px circle at var(--mx,50%) var(--my,-30%),rgba(var(--lg-spot),calc(var(--lg-spot-a) * var(--spot))) 0%,rgba(var(--lg-spot),0) 70%)';

var CSS=themed(LIGHT+`--g-amb:${AMB[BG].light.join(',')};`,DARK+`--g-amb:${AMB[BG].dark.join(',')};`)+
`@media (max-width:600px){\n${themed(LIGHT_M,DARK_M)}}
@media (prefers-reduced-transparency:reduce){\n${themed(LIGHT_RT,DARK_RT)}}
@media (prefers-contrast:more){\n${themed(LIGHT_HC,DARK_HC)}}
@property --spot{syntax:'<number>';inherits:false;initial-value:0}
@property --lgr{syntax:'*';inherits:false}
& body{background:var(--bg)}
& body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:var(--g-amb),var(--bg)}
& body::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background-image:${GRAIN};background-size:160px;opacity:var(--grain);mix-blend-mode:overlay}
& .main,& .layout,& .u1-cp{background:transparent!important}
& ::selection{background:rgba(10,132,255,.32)}

/* ================= control layer: Liquid Glass ================= */
/* bars: regular glass with a scroll-edge fade instead of a hard divider */
& header.top{background:var(--lg-bar)!important;-webkit-backdrop-filter:var(--lg-blur-big);backdrop-filter:var(--lg-blur-big);border-bottom:1px solid transparent!important;
 box-shadow:inset 0 -1px 0 var(--hair),0 10px 24px -18px rgba(0,0,0,.45)!important}
& .nav{background:var(--lg-bar)!important;-webkit-backdrop-filter:var(--lg-blur-big);backdrop-filter:var(--lg-blur-big);border-top:1px solid transparent!important;box-shadow:inset 0 1px 0 var(--hair)!important}
/* sidebar: larger glass, more opaque for legibility (HIG Color, Liquid Glass color) */
& .side-wrap{background:var(--lg-side)!important;-webkit-backdrop-filter:var(--lg-blur-big);backdrop-filter:var(--lg-blur-big);border-right:1px solid var(--hair)!important;box-shadow:inset -1px 0 0 rgba(255,255,255,.03)}
& #tutor,& .sheet,& .qp-pop,& #qpPop{background:var(--lg-thick)!important;-webkit-backdrop-filter:var(--lg-blur-big);backdrop-filter:var(--lg-blur-big)}
& #tutor{border-left:1px solid var(--hair)!important;box-shadow:inset 1px 0 0 rgba(255,255,255,.06),-30px 0 60px -30px rgba(0,0,0,.6)!important}
& .qp-pop,& #qpPop{border:0!important;border-radius:22px;box-shadow:var(--lg-cues),var(--lg-drop-h)!important}
/* mock final (design/mockexam.js): the exam bar is a bar, the answer sheet and the confirm dialog are pop-ups */
& .qp-mk-bar{background:var(--lg-bar)!important;-webkit-backdrop-filter:var(--lg-blur-big);backdrop-filter:var(--lg-blur-big);border-bottom:1px solid transparent!important;box-shadow:inset 0 -1px 0 var(--hair)}
& .qp-mk-sheet,& .qp-mk-dlg{background:var(--lg-thick)!important;-webkit-backdrop-filter:var(--lg-blur-big);backdrop-filter:var(--lg-blur-big);border:0!important;box-shadow:var(--lg-cues),var(--lg-drop-h)!important}
& .qp-mk-sheet{border-radius:22px}& .qp-mk-dlg{border-radius:24px}
& .toast{background:var(--lg-thick)!important;color:var(--ink)!important;-webkit-backdrop-filter:var(--lg-blur-big);backdrop-filter:var(--lg-blur-big);border:0!important;border-radius:999px!important;box-shadow:var(--lg-cues),var(--lg-drop-h)!important}

/* segmented controls: a recessed glass track, the selected segment a raised glass capsule with a blue label */
& .mode-sw,& .qp-rail-in{background:var(--lg-well)!important;border:0!important;border-radius:999px!important;box-shadow:inset 0 0 0 1px var(--lg-well-edge),inset 0 1px 2px rgba(0,0,0,.18)!important;padding:3px!important}
& .mode-sw button,& .qp-rail-c{border-radius:999px!important}
& .qp-rail-in{border-radius:22px!important}
& header.top .mode-sw{-webkit-backdrop-filter:var(--lg-lens);backdrop-filter:var(--lg-lens)}
& .qp-rail-c{border-radius:18px!important}
& .mode-sw button[aria-pressed="true"],& .qp-rail-c[aria-current],& .qp-mx-o[aria-pressed="true"],& .qp-seg .chip[aria-pressed="true"]{
 background:var(--lg-body-h)!important;color:var(--ink)!important;box-shadow:var(--lg-cues),var(--lg-drop)!important;border-color:transparent!important}
& .mode-sw button[aria-pressed="true"]{color:var(--accent)!important}
& .mode-sw button:hover:not([aria-pressed="true"]),& .qp-rail-c:hover:not([aria-current]){background:var(--m-row-h)!important;color:var(--ink)!important}
& .qp-rail{background:transparent!important}

/* glass capsule buttons */
/* --lgr is the edge lens (an SVG displacement filter). The script sets it only in Chromium, above 600 px, without Reduce Transparency;
   everywhere else it is empty and the control keeps the plain blur */
${GLASS_BTN},${PROMINENT},& .mode-sw button[aria-pressed="true"],& .qp-rail-c[aria-current]{-webkit-backdrop-filter:var(--lg-lens);backdrop-filter:var(--lg-lens)}
/* a lensed control blurs less (5 px), so the bend at its rim stays visible; the label still sits on a calm field */
& [data-lens]{-webkit-backdrop-filter:var(--lg-lens-r) var(--lgr,)!important;backdrop-filter:var(--lg-lens-r) var(--lgr,)!important}
${GLASS_BTN}{--spot:0;background:${SPOT},var(--lg-body)!important;border-color:transparent!important;border-radius:999px!important;
 box-shadow:var(--lg-cues),var(--lg-drop)!important;color:var(--ink)}
${each(GLASS_BTN,':hover')}{--spot:1;background:${SPOT},var(--lg-body-h)!important;box-shadow:var(--lg-cues),var(--lg-drop-h)!important}
/* specular rim that follows the shape: brightest on the top-left curve, a fainter catch light bottom right, dim along the sides */
${RIM}{position:relative;--lg-cues:var(--lg-cues-r)}
${each(RIM,'::after')}{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;background:var(--lg-rim);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);opacity:.9;transition:opacity .2s ease-out}
${each(RIM,':hover::after')}{opacity:1}
${each(PROMINENT,'::after')}{background:var(--pr-rim)}
& .qp-sq:not(.ok):not(.half):not(.no):not(.gs){border-radius:12px!important}
& .qp-sq.cur{color:var(--accent)!important;box-shadow:var(--lg-cues),0 0 0 2px var(--focus),var(--lg-drop)!important}
& .u1-pal{padding-left:14px!important}
/* prominent glass: the one primary action per view, tinted blue */
${PROMINENT}{--spot:0;--lg-spot:255,255,255;--lg-spot-a:.35;background:${SPOT},var(--pr-body)!important;color:var(--pr-ink,#fff)!important;border-color:transparent!important;border-radius:999px!important;
 box-shadow:var(--pr-cues),var(--pr-drop)!important;text-shadow:none}
${each(PROMINENT,':hover:not(:disabled)')},& button.u1-hero:hover .btn.primary{--spot:1;background:${SPOT},var(--pr-body-h)!important}
& .u1-hero .btn.primary{background:var(--pr-body)!important;color:var(--pr-ink,#fff)!important;border-color:transparent!important;border-radius:999px!important;box-shadow:var(--pr-cues),var(--pr-drop)!important;text-shadow:none}
& .u1-cc.cur .u1-cc-go .u1-chev{color:#fff!important}
& .btn.primary:disabled,& button.go:disabled{filter:saturate(.35) brightness(.85)}

/* chapter card footer: two capsules, inset so their corners are concentric with the card (26 - 8 = 18) */
& .u1-cc-a{gap:8px;padding:16px 8px 8px!important}
& .u1-cc-a button{min-height:44px!important;padding:0 14px 0 18px!important;border:0!important;border-radius:18px!important;font-size:14.5px!important}
& .u1-cc-a button+button{border-left:0!important}

/* ================= content layer: standard material ================= */
${CARDS}{background:var(--m-sheen),var(--m-card)!important;-webkit-backdrop-filter:var(--m-blur);backdrop-filter:var(--m-blur);
 border:1px solid var(--m-edge)!important;border-top-color:var(--m-edge-top)!important;box-shadow:var(--m-drop)!important;border-radius:26px}
& .qp-qcard,& figure.wl,& .wlb{border-radius:22px}
& .wl-guess{border-radius:16px}
& .u1-cc,& figure.wl,& .wlb{overflow:hidden}
& .u1-hero{background:radial-gradient(90% 130% at 100% 0%,rgba(240,232,220,.085),transparent 62%),var(--m-sheen),var(--m-card)!important}
/* round 4 (2026-12-20): Home and Practice cards are glass: the same specular rim as the capsules, masked to a 1 px ring */
& :is(.u1-card,.u1-cc,.qp-card,.qp-mx){position:relative;border-color:rgba(255,255,255,.03)!important;border-top-color:rgba(255,255,255,.06)!important}
& :is(.u1-card,.u1-cc,.qp-card,.qp-mx)::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;background:var(--lg-rim);opacity:.75;
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);transition:opacity .2s ease-out}
& :is(button.u1-card,.u1-cc,button.qp-card):hover::after{opacity:1}
& .u1-prac .u1-ph,& .u1-prac>*+*{border-color:var(--hair)}
& .qp-sc::before{display:none}
& .qp-sc.open,& .u1-cc.cur{border-color:var(--tint-edge)!important;border-top-color:var(--tint-edge)!important}
/* cards that open something lift a little */
& button.u1-card:hover,& .u1-cc:hover,& button.qp-card:hover{transform:translateY(-2px);background:var(--m-sheen),var(--m-card-h)!important;border-color:var(--m-edge-h)!important;box-shadow:var(--m-drop-h)!important}
& button.u1-hero:hover{background:radial-gradient(90% 130% at 100% 0%,rgba(240,232,220,.12),transparent 62%),var(--m-sheen),var(--m-card-h)!important}
& .u1-cc.cur:hover,& .qp-sc.open:hover{border-color:var(--tint-edge)!important}
& button.u1-card:active,& button.qp-card:active{transform:scale(.985)}

/* problem-set sheet: each part is a card of the same glass, the part tabs a floating glass strip (not a black band) */
& .qp-bk-sheet .qp-sheet-p{padding:18px 22px 22px!important;border-radius:22px}
& .qp-bk-sheet .qp-bk-anch{background:rgba(30,31,37,.42)!important;-webkit-backdrop-filter:var(--lg-blur);backdrop-filter:var(--lg-blur);border:0!important;border-radius:18px;padding:6px 8px!important;box-shadow:var(--lg-cues),var(--lg-drop)!important}
& .qp-bk-anch .qp-sq:not(.ok):not(.half):not(.no):not(.gs):not(.cur){background:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none;backdrop-filter:none}
@media (max-width:600px){& .qp-bk-sheet .qp-bk-anch{background:rgba(26,27,32,.96)!important}}
@media (prefers-reduced-transparency:reduce){& .qp-bk-sheet .qp-bk-anch{background:#202024!important}}

/* option rows: content, but they take the glass edge while hovered or pressed (the HIG's transient exception) */
& .opt:not(.right):not(.wrong){--spot:0;background:var(--m-row)!important;border:1px solid var(--m-edge)!important;border-radius:18px!important;box-shadow:none!important}
& .opt:not(.right):not(.wrong):hover:not(:disabled){background:var(--lg-body)!important;border-color:transparent!important;box-shadow:var(--lg-cues),var(--lg-drop)!important;transform:translateY(-1px)}
& .opt.right,& .opt.wrong{border-radius:18px!important}
& .opt .let{border-radius:10px;background:var(--lg-well)!important;box-shadow:inset 0 0 0 1px var(--lg-well-edge);color:var(--muted)}
& .opt:not(.right):not(.wrong):hover:not(:disabled) .let{background:var(--tint)!important;box-shadow:inset 0 0 0 1px var(--tint-edge);color:var(--accent)}
& .opt.right .let,& .opt.wrong .let{box-shadow:none}
& .opt code{background:var(--lg-well)}
& .opt.qp-mk-o[aria-pressed="true"]{background:var(--tint)!important;border-color:var(--tint-edge)!important;box-shadow:inset 0 0 0 1px var(--tint-edge)!important}
& .opt.qp-mk-o[aria-pressed="true"] .let{background:var(--accent)!important;color:#fff;box-shadow:none}

/* list rows: no box until hover; current item = blue label + faint tint */
& .item,& .sec-h,& .qp-row{border-radius:12px}
& .item:hover,& .sec-h:hover,& .qp-row:hover{background:var(--m-row-h)!important;box-shadow:none}
& .qp-row{border-color:transparent!important}
& .item[aria-current="true"],& .sec-h[aria-current="true"]{background:var(--tint)!important;color:var(--accent)!important;box-shadow:none!important;border-radius:12px!important}
& .chip[aria-pressed="true"]:not(.qp-seg .chip),& .qp-mx-c[aria-pressed="true"],& .pill[aria-pressed="true"]:not(.u1-theme):not(.mark-ic){color:var(--accent)!important;box-shadow:var(--lg-cues),inset 0 0 0 1px var(--tint-edge),var(--lg-drop)!important;background:linear-gradient(var(--tint),var(--tint)),var(--lg-body)!important}
& body.t-open .top .pill.tutor{color:var(--accent)!important}
& .hint-btn{border-radius:999px}
& .hint-btn:hover{background:var(--m-row-h)!important}

/* fields: recessed wells inside glass */
& .search,& input.in,& select.in,& .t-in textarea,& #tAsk{background:var(--lg-well)!important;border:0!important;box-shadow:inset 0 0 0 1px var(--lg-well-edge),inset 0 1px 2px rgba(0,0,0,.16)!important}
& .search{border-radius:999px!important}
& .search:focus-within,& input.in:focus,& select.in:focus,& .t-in textarea:focus,& #tAsk:focus{box-shadow:inset 0 0 0 1px var(--tint-edge),0 0 0 3px var(--tint)!important}

/* Remember line: no override. The messy yellow highlighter with dark ink (lesson.css) is the deck's signature in every look. */
/* code wells, tables, steps: solid and calm */
& pre.code:not(.wl-pre){background:var(--code)!important;border:1px solid var(--code-edge)!important;border-radius:16px!important;box-shadow:none!important}
& .wl-cv .wl-ed{background:var(--hl-bg)!important}
& .wl-status,& .wl-vscr{background:transparent!important}
& .wl-head{border-color:var(--hair)!important}
& .wl-steps{border-color:var(--hair)!important;background:var(--lg-well)}
/* on a grey glass card the figure's paper is the card, so labels on lines have no black patch behind them */
& .qb-item,& .tp-bk,& .tp-part{--fk-paper:#1C1D21}
/* a table inside a figure is part of the drawing: no card around it (it looked chopped, 2026-12-19) */
& #slide table:not(.wl-tbl):not(.fk *){border-collapse:separate;border-spacing:0;background:var(--m-card);border:1px solid var(--m-edge);border-radius:18px;overflow:hidden}
& #slide table:not(.wl-tbl):not(.fk *) th{background:var(--m-row)}
& #slide table:not(.wl-tbl):not(.fk *) td,& #slide table:not(.wl-tbl):not(.fk *) th{border-color:var(--hair)!important}
& #slide table:not(.wl-tbl):not(.fk *) :is(td,th):first-child{padding-left:14px}

/* ================= macOS Tahoe alignment (DARK-GLASS-COMPARE.md) ================= */
/* 1. toolbar: no bar slab; controls float. The scroll edge appears only once content is under the bar (lg-scrolled, set by the script):
   a blur layer exactly the bar's height, then an unblurred fade below it. The blur layer is never masked: a masked backdrop blur
   cross-fades a sharp and a blurred copy of whatever is beneath, which turned a slide title passing under the bar into a ghosted,
   embossed double (the "The rules of JSX" bug). */
& header.top{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important;border:0!important}
& header.top::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:var(--tb-glass);
 -webkit-backdrop-filter:var(--lg-blur);backdrop-filter:var(--lg-blur);opacity:0;transition:opacity .25s ease-out}
& header.top::after{top:100%;height:20px;background:linear-gradient(var(--tb-glass),var(--tb-fade))!important;opacity:0!important;transition:opacity .25s ease-out}
&.lg-scrolled header.top::before,&.lg-scrolled header.top::after{opacity:1!important}
/* the sticky chapter strip in Practice is part of the top edge: clear at the top of the page, the bar's glass once content runs under it */
& .qp-rail{background:transparent!important;transition:background-color .25s ease-out}
&.lg-scrolled .qp-rail{background:var(--tb-glass)!important;-webkit-backdrop-filter:var(--lg-blur);backdrop-filter:var(--lg-blur)}
/* the Try it cue floats over slide text: it gets the thick material (opaque on phones) so the text under it never shows through */
& .try-cue{background:var(--lg-thick)!important;-webkit-backdrop-filter:var(--lg-blur-big);backdrop-filter:var(--lg-blur-big);border-color:var(--m-edge,rgba(255,255,255,.14))!important;box-shadow:var(--lg-drop-float,0 8px 24px rgba(0,0,0,.35))}
/* adaptive shadow: once content runs under a bar, the controls on it lift further off it */
&.lg-scrolled header.top,&:not(.lg-atend) .nav{--lg-drop:var(--lg-drop-float);--lg-drop-h:var(--lg-drop-float-h);--pr-drop:var(--pr-drop-float)}
/* icon buttons that belong together share one glass capsule (text-labelled controls stay separate) */
@media (min-width:421px){
& #themeBtn{border-top-right-radius:0!important;border-bottom-right-radius:0!important}
& #tutorBtn{margin-left:-14px!important;border-top-left-radius:0!important;border-bottom-left-radius:0!important;box-shadow:var(--lg-cues),inset 1px 0 0 var(--hair),var(--lg-drop)!important}}
/* 2. sidebar: a floating, inset glass panel with concentric corners; content runs beneath the bars */
& .side-wrap{margin:8px 0 8px 10px;top:74px!important;height:calc(100vh - 82px)!important;border:0!important;border-radius:24px;
 box-shadow:var(--lg-cues),var(--lg-drop)!important}
/* 3. bottom bar: no slab either; Back and Next float as capsules over a fade that shows only while content continues below */
& .nav{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important;border:0!important}
& .nav::before{top:-22px;bottom:0;height:auto;z-index:-1;background:linear-gradient(0deg,rgba(var(--edge),.9),rgba(var(--edge),.62) 55%,rgba(var(--edge),0))!important;opacity:1!important;transition:opacity .25s ease-out}
&.lg-atend .nav::before{opacity:0!important}
/* 4. controls in bars stay monochrome; selection is a neutral fill, colour only on the primary action */
& .mode-sw button[aria-pressed="true"]{color:var(--ink)!important}
& .item[aria-current="true"],& .sec-h[aria-current="true"]{background:var(--sel)!important;color:var(--ink)!important;font-weight:600}
& .u1-cc.cur,& .qp-sc.open{border-color:var(--m-edge)!important;border-top-color:var(--m-edge-top)!important}
@media (max-width:600px){& .side-wrap{margin:0;border-radius:0}}
/* phones have no blur under the bar, so the fade behind Back and Next is solid where the labels are */
@media (max-width:899px){& .nav::before{top:-30px;background:linear-gradient(0deg,rgb(var(--edge)),rgba(var(--edge),.97) 68%,rgba(var(--edge),0))!important}}

/* ================= motion and focus ================= */
${ALL_CTL},${CARDS}{transition:--spot .3s ease-out,background-color .2s ease-out,border-color .2s ease-out,box-shadow .25s ease-out,color .2s ease-out,transform .32s ${SPRING},filter .2s ease-out!important}
/* press: rows and segments give a little; glass capsules answer with light, swelling slightly and brightening from the touch point */
${each(ALL_CTL,':active:not(:disabled)')}{transform:scale(.97)!important;filter:brightness(.9);transition-duration:.08s!important}
${each(GLASS_BTN+','+PROMINENT,':active:not(:disabled)')}{--spot:1.6;transform:scale(1.04)!important;filter:brightness(1.08);transition-duration:.12s!important}
${each(PROMINENT,':active:not(:disabled)')}{--spot:.7;filter:none} /* the blue keeps AA contrast for its white label while pressed */
& #themeBtn:active:not(:disabled),& #tutorBtn:active:not(:disabled){transform:none!important}
& :is(button,a,select,[tabindex]:not([tabindex="-1"])):focus-visible{outline:2px solid var(--focus)!important;outline-offset:2px!important}
@media (prefers-reduced-motion:reduce){
 & *{transition:none!important}
 ${each(ALL_CTL+','+CARDS,':hover')},${each(ALL_CTL+','+CARDS,':active')}{transform:none!important}
}
`;
/* every floating surface (term peek, tooltips, toasts, the try cue, tutor, dialogs) uses one glass material: low fill, real
   backdrop blur, rim and floating shadow; text-heavy ones a denser fill of the same material (design/redesign-2026-12/v3, round 3) */
CSS+=`
&:not([data-theme="light"]) :is(.peek,.rd-peek,.toast,.rail-tip,.try-cue,[role=tooltip]){background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.02) 55%,rgba(255,255,255,0)),rgba(30,30,34,.36)!important;-webkit-backdrop-filter:blur(12px) saturate(170%) brightness(.92)!important;backdrop-filter:blur(12px) saturate(170%) brightness(.92)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(255,255,255,.09),inset 0 -1px 0 rgba(255,255,255,.05),0 2px 4px rgba(0,0,0,.45),0 24px 56px -16px rgba(0,0,0,.85)!important;border-color:transparent!important}
&:not([data-theme="light"]) :is(#tutor,.qp-mk-dlg,.qp-mk-sheet,[role=dialog]){background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,0) 40%),rgba(22,22,26,.66)!important;-webkit-backdrop-filter:blur(28px) saturate(170%)!important;backdrop-filter:blur(28px) saturate(170%)!important}
@media (prefers-reduced-transparency:reduce){&:not([data-theme="light"]) :is(.peek,.rd-peek,.toast,.rail-tip,.try-cue,[role=tooltip],#tutor,.qp-mk-dlg,.qp-mk-sheet,[role=dialog]){background:#202024!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
`;
var st=document.createElement('style');st.id='u1-aglass';st.textContent=CSS.replace(/&/g,S);document.head.appendChild(st);
if(typeof window.addEventListener!=='function'||typeof window.requestAnimationFrame!=='function')return; /* the build's stub page has no event loop */

/* the specular highlight follows the pointer over a glass control (mouse), and starts where a finger or pen presses */
var root=document.documentElement,PICK='.btn,button.go,button.ghost,.pill,.chip,.u1-cc-a button,.qp-sq,.qp-mx-c,.qp-lens,.qp-mx-go,#tSend,.u1-pal,.wl-reset,.wl-run';
function aim(e){if(root.getAttribute('data-pal')!=='aglass'||!e.target.closest)return;
  var t=e.target.closest(PICK);if(!t)return;var r=t.getBoundingClientRect();
  t.style.setProperty('--mx',Math.round(e.clientX-r.left)+'px');t.style.setProperty('--my',Math.round(e.clientY-r.top)+'px')}
document.addEventListener('pointermove',function(e){if(e.pointerType==='mouse')aim(e)},{passive:true});
document.addEventListener('pointerdown',aim,{passive:true});

/* scroll edge state: lg-scrolled while content is under the top bar, lg-atend when nothing is left under the bottom bar */
var queued=0;
function edges(){var se=document.scrollingElement||document.documentElement,y=window.scrollY;
  root.classList.toggle('lg-scrolled',y>2);root.classList.toggle('lg-atend',y+window.innerHeight>=se.scrollHeight-2)}

/* edge lens (Chromium only): each floating control gets an SVG displacement map the size of its shape. Pixels within a
   band along the rim sample from further inside, so what passes under the control bends at its edge like a thick lens.
   Other engines would drop the whole backdrop-filter on an unknown url(), so they never get --lgr and keep the plain blur. */
var REFR='header.top .pill:not(#themeBtn):not(#tutorBtn),header.top select.u1-pal,.mode-sw button[aria-pressed="true"],.nav .btn,.nav button.go,.slide-top .pill';
var chromium=!!(navigator.userAgentData&&navigator.userAgentData.brands&&navigator.userAgentData.brands.some(function(b){return /Chromium|Google Chrome|Microsoft Edge/.test(b.brand)}));
var canLens=chromium&&window.CSS&&typeof window.CSS.supports==='function'&&window.CSS.supports('backdrop-filter','url(#a)'),defs=null,made={};
var rtq=window.matchMedia?matchMedia('(prefers-reduced-transparency: reduce)'):null;
function lensMap(w,h,r){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data;
  var band=Math.max(4,Math.min(r,h/2,13)),cx=w/2,cy=h/2;
  for(var j=0;j<h;j++)for(var i=0;i<w;i++){var px=i+.5-cx,py=j+.5-cy,ax=Math.abs(px),ay=Math.abs(py),qx=ax-(cx-r),qy=ay-(cy-r),dist,nx=0,ny=0,o=(j*w+i)*4,m=0;
    if(qx>0&&qy>0){var L=Math.sqrt(qx*qx+qy*qy)||1;dist=r-L;nx=qx/L;ny=qy/L}else if(cx-ax<cy-ay){dist=cx-ax;nx=1}else{dist=cy-ay;ny=1}
    if(dist<band){var t=1-Math.max(dist,0)/band;m=t*t*(3-2*t)*t} /* convex bezel: steep at the rim, flat in the middle */
    d[o]=128-Math.round((px<0?-nx:nx)*m*127);d[o+1]=128-Math.round((py<0?-ny:ny)*m*127);d[o+2]=128;d[o+3]=255}
  g.putImageData(im,0,0);return {url:c.toDataURL(),band:band}}
function lensFor(w,h,r){var id='lgr-'+w+'-'+h+'-'+r;if(made[id])return id;
  if(!defs){var sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('aria-hidden','true');sv.setAttribute('width','0');sv.setAttribute('height','0');
    sv.style.cssText='position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';defs=document.createElementNS(sv.namespaceURI,'defs');sv.appendChild(defs);document.body.appendChild(sv)}
  var mp=lensMap(w,h,r),ns='http://www.w3.org/2000/svg',f=document.createElementNS(ns,'filter'),fi=document.createElementNS(ns,'feImage'),fd=document.createElementNS(ns,'feDisplacementMap');
  f.setAttribute('id',id);f.setAttribute('color-interpolation-filters','sRGB');
  fi.setAttribute('href',mp.url);fi.setAttribute('x','0');fi.setAttribute('y','0');fi.setAttribute('width',w);fi.setAttribute('height',h);fi.setAttribute('preserveAspectRatio','none');fi.setAttribute('result','map');
  fd.setAttribute('in','SourceGraphic');fd.setAttribute('in2','map');fd.setAttribute('scale',String(Math.round(mp.band*1.5)));fd.setAttribute('xChannelSelector','R');fd.setAttribute('yChannelSelector','G');
  f.appendChild(fi);f.appendChild(fd);defs.appendChild(f);made[id]=1;return id}
function lens(){if(!canLens||root.getAttribute('data-pal')!=='aglass'||window.innerWidth<=600||(rtq&&rtq.matches))return;
  document.querySelectorAll(REFR).forEach(function(el){var w=el.offsetWidth,h=el.offsetHeight;if(!w||!h||w>420||h>64)return;
    var r=Math.round(Math.min(h/2,parseFloat(getComputedStyle(el).borderTopLeftRadius)||h/2)),v='url(#'+lensFor(w,h,r)+')';
    if(el.style.getPropertyValue('--lgr')!==v){el.style.setProperty('--lgr',v);el.setAttribute('data-lens','')}})}
function pass(){queued=0;edges();lens()}
function soon(){if(!queued){queued=1;requestAnimationFrame(pass)}}
window.addEventListener('scroll',soon,{passive:true});window.addEventListener('resize',soon);
function watch(){if(!document.body){document.addEventListener('DOMContentLoaded',watch);return}
  new MutationObserver(soon).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','hidden']});
  new MutationObserver(soon).observe(root,{attributes:true,attributeFilter:['data-pal','data-theme']});soon()}
watch();
})();
