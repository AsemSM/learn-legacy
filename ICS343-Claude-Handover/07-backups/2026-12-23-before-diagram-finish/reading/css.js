/* reading: styles. Token-based: every colour, face and radius comes from the theme (design/lesson.css today, the v3 theme
   names first where they differ: --accent-tint, --hair, --faint, --raised, --body), so a new theme restyles it without
   edits here. The class names .lk .tm .beats .beat .bt .bb .stepper .peek are the hooks the v3 theme reserves for this
   system (design/redesign-2026-12/v3/v3.css section 9); rd- classes are this system's own states. */
var RD_CSS=[
/* lighting colour: the figure kit's 'current item' blue, so lit words and lit parts read as one mark; a theme may set --rd-lit and --rd-fill */
':root{--rd-lit:var(--fk-a,var(--accent));--rd-fill:var(--fk-a-fill,var(--accent-soft))}',
/* linked words: a dotted accent underline; lit = a soft accent ground, solid underline */
'.lk{text-decoration:underline dotted var(--rd-lit);text-decoration-thickness:1.5px;text-underline-offset:.22em;border-radius:3px;color:inherit;cursor:default;transition:background-color .14s ease}',
'.lk.on{background:var(--rd-fill);text-decoration-style:solid}',
'.tm{text-decoration:underline dotted var(--muted);text-decoration-thickness:1.5px;text-underline-offset:.22em;cursor:help;border-radius:3px}',
'.lk.tm{text-decoration-color:var(--rd-lit)}',
'.tm.rd-open{background:var(--soft)}.lk.tm.rd-open{background:var(--rd-fill)}',
'.lk:focus-visible,.tm:focus-visible{outline:2px solid var(--rd-lit);outline-offset:2px}',
/* figure parts: rd-on = what the current beat points at, rd-hov = what the hovered words point at (stronger) */
'.rd-fig .rd-on:not(tr):not(td):not(th):not(g):not(text),.rd-fig .rd-hov:not(tr):not(td):not(th):not(g):not(text){background:var(--rd-fill);box-shadow:0 0 0 1.5px var(--rd-lit);border-radius:4px}',
'.rd-fig .rd-hov:not(tr):not(td):not(th):not(g):not(text){box-shadow:0 0 0 2px var(--rd-lit)}',
'.rd-fig tr.rd-on>td,.rd-fig tr.rd-on>th,.rd-fig td.rd-on,.rd-fig th.rd-on{background:var(--rd-fill)!important}',
'.rd-fig tr.rd-hov>td,.rd-fig tr.rd-hov>th,.rd-fig td.rd-hov,.rd-fig th.rd-hov{background:var(--rd-fill)!important;box-shadow:inset 0 2px 0 var(--rd-lit),inset 0 -2px 0 var(--rd-lit)}',
'.rd-fig td.rd-hov,.rd-fig th.rd-hov{box-shadow:inset 0 0 0 2px var(--rd-lit)}',
'.rd-fig g.rd-on>circle,.rd-fig g.rd-on>ellipse,.rd-fig g.rd-on>rect{stroke:var(--rd-lit);stroke-width:2.6;fill:var(--rd-fill)}',
'.rd-fig g.rd-on>path{stroke:var(--rd-lit);stroke-width:2.6}',
'.rd-fig g.rd-hov>circle,.rd-fig g.rd-hov>ellipse,.rd-fig g.rd-hov>rect{stroke:var(--rd-lit);stroke-width:3.4;fill:var(--rd-fill)}',
'.rd-fig g.rd-hov>path{stroke:var(--rd-lit);stroke-width:3.4}',
'.rd-fig text.rd-on,.rd-fig text.rd-hov{fill:var(--rd-lit);font-weight:700}',
/* shapes drawn straight into a figure (no group around them): a background does nothing on an SVG shape, so the mark is its line and
   its fill. A hovered part also glows and swells once, so it shows even where the part already has the lighting colour. */
'.rd-fig :is(rect,circle,ellipse,polygon,path,line,polyline).rd-on{stroke:var(--rd-lit)!important;stroke-width:2.6px!important}',
'.rd-fig :is(rect,circle,ellipse,polygon,path,line,polyline).rd-hov{stroke:var(--rd-lit)!important;stroke-width:3.4px!important}',
'.rd-fig :is(rect,circle,ellipse,polygon).rd-hov,.rd-fig g.rd-hov>:is(rect,circle,ellipse,polygon){fill:color-mix(in srgb,var(--rd-lit) 42%,var(--fk-paper,transparent))!important}',
'.rd-fig svg .rd-hov{filter:drop-shadow(0 0 5px var(--rd-lit));animation:rd-pop .32s ease-out;transform-box:fill-box;transform-origin:center}',
'.rd-fig g.rd-hov>:is(line,polyline){stroke:var(--rd-lit)!important;stroke-width:3.4px!important}.rd-fig g.rd-hov>text{fill:var(--rd-lit)!important;font-weight:700}',
'.rd-fig button.rd-hov{outline:3px solid var(--rd-lit)!important;outline-offset:1px}',
'@keyframes rd-pop{0%{opacity:.45}100%{opacity:1}}',
/* calm pointing (ui 2): no grid of outlines, no pop. The named cells keep their colour, the others step back */
'.rd-fig.rd-calm td,.rd-fig.rd-calm th{transition:color .16s ease-out,background-color .16s ease-out}',
'.rd-fig.rd-calm tr:not(.rd-hov)>:is(td,th):not(.rd-hov){color:color-mix(in srgb,currentColor 38%,transparent)!important}',
'.rd-fig.rd-calm td.rd-hov,.rd-fig.rd-calm th.rd-hov,.rd-fig.rd-calm tr.rd-hov>td,.rd-fig.rd-calm tr.rd-hov>th{box-shadow:none}',
'.rd-fig.rd-calm svg .rd-hov{filter:none;animation:none}',
/* parts not drawn yet on the board: present (screen readers, layout) but faint */
'.rd-fig .rd-ghost{opacity:.13;transition:opacity .18s ease-out}',
'.rd-fig [data-build-part]{transition:opacity .18s ease-out}',
/* beats: one idea at a time; earlier beats fold to their name, later ones show only their name */
'.beats{list-style:none;margin:0;padding:0;counter-reset:rdb}',
'.beat{display:grid;grid-template-columns:28px minmax(0,1fr);column-gap:14px;padding:10px 0;counter-increment:rdb;border-top:1px solid var(--hair-soft,var(--line2))}',
'.beat:first-child{border-top:0;padding-top:2px}',
'.beat::before{content:counter(rdb);font:600 14px/28px var(--f-ui);text-align:center;width:28px;height:28px;border-radius:50%;color:var(--muted);box-shadow:inset 0 0 0 1.5px var(--hair,var(--line))}',
'.beat .bt{margin:0;font:600 16px/28px var(--f-ui);color:var(--muted)}',
'.beat .bt button{all:unset;cursor:pointer;border-radius:4px;display:inline;min-height:28px}',
'.beat .bt button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
'@media (hover:hover) and (pointer:fine){.beat:not(.now) .bt button:hover{color:var(--ink);text-decoration:underline;text-underline-offset:.2em}}',
'.beat .bb{grid-column:2}',
'.beat .bb>:first-child{margin-top:6px}.beat .bb>:last-child{margin-bottom:0}',
'.beat.now::before{background:var(--accent);color:var(--accent-ink,#fff);box-shadow:none}',
'.beat.now .bt{color:var(--ink)}',
'.beat.later .bt{color:var(--faint,var(--muted));font-weight:500}',
'.beat.later::before{opacity:.7}',
'.beat.done::before{content:"";background:var(--sunken,var(--soft)) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27m4 8.5 2.5 2.5L12 5.5%27 fill=%27none%27 stroke=%27%23888%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/14px no-repeat;box-shadow:none}',
/* folded beat bodies stay in the page for screen readers and find-in-page, out of sight */
'.rd-sr{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0}',
/* read-all: every beat open, numbered like a short list */
'.rd-all .beat .bt{color:var(--ink)}.rd-all .beat::before{background:none;content:counter(rdb);box-shadow:inset 0 0 0 1.5px var(--hair,var(--line));color:var(--muted)}',
/* the step bar under the beats */
'.stepper{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;font:500 14px/1.3 var(--f-ui);color:var(--muted);margin:10px 0 0 42px}',
'.stepper .dots{display:flex;gap:5px}.stepper .dots i{width:18px;height:3px;border-radius:2px;background:var(--hair,var(--line))}.stepper .dots i.on{background:var(--accent)}',
'.stepper .rd-mode{all:unset;cursor:pointer;margin-left:auto;font:600 14px/1 var(--f-ui);color:var(--muted);padding:12px 4px;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:4px;border-radius:4px}',
'.stepper .rd-mode:hover{color:var(--ink);text-decoration-color:currentColor}.stepper .rd-mode:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
'.rd-all .stepper .dots,.rd-all .stepper .rd-of{display:none}',
/* the Remember line waits for the last beat (it states the conclusion) */
'.remember.rd-wait{display:none}',
/* term peek: one calm card, anchored to the word */
'.peek.rd-peek{position:fixed;z-index:60;max-width:min(320px,calc(100vw - 24px));padding:12px 16px;border-radius:var(--r-box,10px);background:var(--raised,var(--elev,var(--bg)));color:var(--body,var(--text));',
'  box-shadow:0 0 0 1px var(--hair,var(--line)),0 12px 32px rgba(0,0,0,.14),0 2px 6px rgba(0,0,0,.08);font:400 15px/1.5 var(--f-ui);',
'  opacity:0;transform:scale(.97) translateY(2px);transition:opacity .14s cubic-bezier(.23,1,.32,1),transform .14s cubic-bezier(.23,1,.32,1);pointer-events:none}',
'.peek.rd-peek.show{opacity:1;transform:none;pointer-events:auto}.peek.rd-peek.instant{transition:none}',
'.peek.rd-peek b{display:block;font-weight:600;color:var(--ink);margin-bottom:2px}',
'.peek.rd-peek .rd-here{display:block;margin-top:8px;padding-top:8px;border-top:1px solid var(--hair-soft,var(--line2));color:var(--ink)}',
'.peek.rd-peek .rd-here span{color:var(--muted)}',
'.peek.rd-peek .src{display:block;margin-top:6px;font-size:13.5px;color:var(--muted)}',
'.peek.rd-peek a{color:var(--accent);text-underline-offset:3px}',
'html[data-theme="dark"] .peek.rd-peek{box-shadow:0 0 0 1px var(--hair,var(--line)),0 12px 32px rgba(0,0,0,.5)}',
/* phone: the figure goes above the beat it illustrates, so the words and the part they light share the screen */
/* phone: the figure comes first and the current beat docks above the nav bar like a caption under a board, so the
   words and the part they light share the screen; earlier and later beats leave the dock (dots show where you are) */
'@media (max-width:899px){.slide.rd-board>.panel,.slide.rd-board>.b-multi{order:1}.slide.rd-board>section.card{order:2}.slide.rd-board>.remember{order:3}.slide.rd-board>.tk-links{order:4}',
'  .stepper{margin-left:0}',
'  .slide.rd-board:not(.rd-allmode)>section.card{position:sticky;bottom:calc(var(--rd-navh,76px) + 8px);z-index:6;max-height:44vh;overflow:auto;overscroll-behavior:contain;',
'    background:var(--raised,var(--elev,var(--bg)));box-shadow:0 0 0 1px var(--hair,var(--line)),0 -8px 28px rgba(0,0,0,.08);border-radius:var(--r-box,12px);padding:12px 16px}',
'  .slide.rd-board:not(.rd-allmode)>section.card .beat.done,.slide.rd-board:not(.rd-allmode)>section.card .beat.later{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}',
'  .slide.rd-board:not(.rd-allmode)>section.card .beat.now{padding:0;border:0}',
'  .slide.rd-board:not(.rd-allmode)>section.card .stepper{margin-top:6px}',
'  .slide.rd-board:not(.rd-allmode)>section.card .lbl{display:none}}',
/* ---------- notation tokens ----------
   Notation has its own face, chosen for logic and maths at reading size: Atkinson Hyperlegible Next (slashed zero,
   tailed l, serifed I) with Noto Sans Math for the operators (∧ ∨ ¬ ⊕ ↔ ≠ ≥). The same face is used in prose, truth
   tables and figure labels, so a clause looks the same wherever it appears. Each kind has one calm mark:
   pred = a cool wash (a whole expression), cl = a hairline tile (one clause), sym = semibold ink-blue (a named symbol),
   path / set / rows = brackets in a quieter ink, node = a ring like the graph's own nodes, val = plain figures. */
':root{--f-nt:"Atkinson Hyperlegible Next","Noto Sans Math","Cambria Math","Segoe UI Symbol",system-ui,sans-serif}',
/* span.nt[data-k]: the notebook (design/notes.css) also uses .nt for a flex column, so tokens reset what it sets */
'span.nt[data-k]{display:inline;max-width:none;margin:0;gap:0;min-width:0}',
'.nt{font-family:var(--f-nt);font-size:.9em;font-weight:500;color:var(--nt,var(--accent));white-space:nowrap;border-radius:3px;padding:0 .06em;cursor:help;transition:background-color .14s ease,box-shadow .14s ease;font-variant-numeric:tabular-nums}',
'.nt sub{font-size:.74em;line-height:0}',
'.nt .nt-pu{color:var(--muted);font-weight:400}',
'.nt[data-k=pred]{white-space:normal;background:var(--nt-bg,color-mix(in srgb,var(--accent) 7%,transparent));padding:.04em .3em;border-radius:4px;-webkit-box-decoration-break:clone;box-decoration-break:clone}',
'.nt[data-k=cl]{box-shadow:inset 0 0 0 1px var(--nt-line,color-mix(in srgb,var(--accent) 30%,transparent));padding:0 .24em}',
'.nt[data-k=pred] .nt[data-k=cl]{box-shadow:none;padding:0}',
'.nt[data-k=sym]{font-weight:650}',
'span.nt[data-k=node]{display:inline-block;min-width:1.5em;height:1.5em;line-height:1.5em;padding:0 .2em;border-radius:.75em;text-align:center;font-size:.8em;box-shadow:inset 0 0 0 1.3px currentColor;vertical-align:.1em}',
'.nt[data-k=val]{color:var(--ink);font-weight:500}',
/* on the yellow Remember marker every token takes the marker's own ink (dark themes hid them) */
'.remember .rt .nt,.remember .rt .nt[data-k],.remember .rt .nt .nt-pu,.remember .rt .tm,.remember .rt .lk{color:var(--mark-ink)}','.remember .rt .nt[data-k=pred]{background:transparent;padding:0}',
'.nt.on,.nt.rd-open{background:var(--rd-fill);box-shadow:inset 0 0 0 1px var(--rd-lit)}',
'.nt[data-k=node].on,.nt[data-k=node].rd-open{box-shadow:inset 0 0 0 1.6px var(--rd-lit)}',
'.nt:focus-visible{outline:2px solid var(--rd-lit);outline-offset:2px}',
/* a displayed line of notation (an equation, a derivation step) */
'.nt-disp{display:block;font-family:var(--f-nt);font-size:16.5px;line-height:1.7;color:var(--nt,var(--ink));background:var(--nt-bg,color-mix(in srgb,var(--accent) 6%,transparent));border-radius:var(--r-box,8px);padding:8px 14px;margin:10px 0;overflow-x:auto}',
'.nt-disp .nt{font-size:1em}.nt-disp .nt[data-k=pred]{background:none;padding:0}',
'.nt-disp ol{margin:0;padding-left:1.4em}.nt-disp li{margin:2px 0}.nt-disp .why{font:400 14px/1.4 var(--f-ui);color:var(--muted);margin-left:.6em;white-space:normal}',
/* the same face in the figures: truth tables, logic figures and graph labels */
'.rd-nt-figs #slide [class*="test-logic"]:not(pre,code,pre *),.rd-nt-figs #slide svg text,.rd-nt-figs #slide table.nt-tab td,.rd-nt-figs #slide table.nt-tab th{font-family:var(--f-nt)!important}',
/* token peek: the token itself heads the card */
'.peek.rd-peek .rd-tok{font-family:var(--f-nt);font-weight:600;color:var(--nt,var(--accent))}',
'.peek.rd-peek .rd-also{font-weight:600;color:var(--ink)}\n'+
'.peek.rd-peek .rd-kind{font:500 13px/1.3 var(--f-ui);color:var(--muted);margin-left:.5em}',
'@media (prefers-reduced-motion:reduce){.rd-fig svg .rd-hov{animation:none}.nt,.lk,.peek.rd-peek,.rd-fig .rd-ghost,.rd-fig [data-build-part]{transition:none!important}.peek.rd-peek{transform:none}}'
].join('\n');
