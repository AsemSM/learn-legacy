/* Shared helpers for teaching figures.
   Rule: the figure is complete on load. Motion only runs when the student asks ("Play it"). */
var FIG={
  NS:'http://www.w3.org/2000/svg',
  MOTION:!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),
  el:function(tag,attrs,parent){var e=document.createElementNS(FIG.NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e},
  text:function(parent,x,y,str,cls,anchor){var t=FIG.el('text',{x:x,y:y},parent);if(cls)t.setAttribute('class',cls);if(anchor)t.setAttribute('text-anchor',anchor);t.textContent=str;return t},
  /* pointer position in SVG units */
  pt:function(svg,ev){var p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())},
  /* a "Play it" link with a drawn replay icon (no glyphs) */
  playButton:function(label){var b=document.createElement('button');b.type='button';b.className='replay';
    b.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M4.4 1.8v3.1H1.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>';
    b.querySelector('span').textContent=label;return b},
  /* run a timeline of {at:seconds, fn} plus a continuous tick(t); returns stop() */
  run:function(total,tick,done){var t0=null,raf;function f(ts){if(t0===null)t0=ts;var t=Math.min((ts-t0)/1000,total);tick(t);if(t<total)raf=requestAnimationFrame(f);else if(done)done()}
    raf=requestAnimationFrame(f);return function(){cancelAnimationFrame(raf)}},
  easeOut:function(x){return 1-Math.pow(1-x,3)}
};
