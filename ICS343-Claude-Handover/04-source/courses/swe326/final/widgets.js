/* SWE 326 Chapter 13: no models. The recipe slides are a numbered list and a traps panel; the work happens in the problem
   sets (booklets fin-*). This file only injects the chapter's CSS, with platform tokens. */
var final_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
if(!document.getElementById('final-css')){var final_st=document.createElement('style');final_st.id='final-css';final_st.textContent=[
'.final-steps{margin:10px 0 8px;padding-left:1.5em;line-height:1.5}',
'.final-steps>li{margin:0 0 7px;padding-left:2px}',
'.final-src{margin:10px 0 0;font-size:14.5px;color:var(--muted,inherit)}',
'.final-go{color:var(--accent,var(--fk-a,#2f6fb0));text-decoration:underline;text-underline-offset:2px}',
'.final-traps{border:1px solid var(--hair,var(--fk-hair,#ccc));border-radius:10px;padding:14px 18px 12px;background:var(--raised,transparent);max-width:560px}',
'.final-th{margin:0 0 8px;font-weight:700;letter-spacing:.02em}',
'.final-traps ul{margin:0;padding-left:1.1em;line-height:1.45}',
'.final-traps li{margin:0 0 9px}',
'.final-foot{margin:10px 0 0;font-size:14.5px}',
'.final-tab{font-size:14.5px;line-height:1.4;margin:0 0 6px}',
'.final-tab td,.final-tab th{padding:5px 10px;text-align:left;vertical-align:top}'
].join('\n');document.head.appendChild(final_st)}
