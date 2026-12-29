/* TP 1 Chapter 7: models, hooks, injected CSS and calculator ops (docs/BRIEF-NEW-CHAPTER.md sections 5.4 and 5.5).
   Prefix every hook name, host id and CSS class with the chapter id (ch7_hook, id="ch7-host", .ch7-box).
   Pattern for a model:
     Object.assign(AFTER,{ch7_demo:function(s){ ch7_demoModel(document.getElementById('ch7-demo')) }});
   and give the hook a note in tutor.js WIDGET_NOTE.
   CSS, injected once:
     if(!document.getElementById('ch7-css')){var st=document.createElement('style');st.id='ch7-css';st.textContent='.ch7-box{...}';document.head.appendChild(st)}
   Calculator ops: var OPS={}; OPS.name=function(a){...return {...}}; OPS.name.doc='{args} -> result, e.g. ...';
   When the first op exists, add "ops": "OPS" to "exports" in chapter.json (the build fails if exports names ops and there are none). */
var ch7_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
