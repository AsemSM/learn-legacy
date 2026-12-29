/* net-time, the player: step or play through the moments of a process. Defines NTP. The figure opens complete; "Play" runs it once from the
   start, "Step" goes to the next moment, and both end on the finished figure. With reduced motion the moments change without gliding.
   play(box, {moments:[{t,say}], paint(t,k), done:'the line shown while the finished figure stands', hold:ms, glide:ms}) adds the controls and the line to
   box and returns {go(k), stop()}. paintTime(svg) gives the paint function of a drawing whose parts carry data-at (shown from that time on),
   data-grow (cut at the present) or data-fate + data-fin (takes its final class at that time), with data-play="axis p0 k w h" on the svg. */
var NTP=(function(){
'use strict';
var CSS=[
'.net-time-pl{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 10px;margin:10px 0 0}.fk .net-time-pl .replay{margin:0;padding:0 8px}',
'.fk .net-time-pl .net-time-seg.net-time-seg>button:disabled{opacity:.45;cursor:default}',
'.fk .net-time-say.net-time-live{min-height:2.9em;max-width:54ch;margin:6px auto 0}',
'.net-time-nowl{stroke:var(--fk-a);stroke-width:2;stroke-dasharray:2 4}'
].join('\n');
function css(){if(typeof document==='undefined'||document.getElementById('net-time-p-css'))return;var s=document.createElement('style');s.id='net-time-p-css';s.textContent=CSS;document.head.appendChild(s)}
function play(box,o){css();NTF.css();var M=o.moments,n=M.length-1,cur=n,t=M[n].t,raf=0,tm=0,on=false,d=document.createElement('div');
  d.innerHTML='<div class="net-time-pl"><span class="sm net-time-seg" role="group" aria-label="Moments"><button type="button">Step back</button><button type="button">Step</button></span></div><p class="net-time-say net-time-live" aria-live="polite"></p>';
  var row=d.firstChild,B=row.querySelectorAll('button'),say=d.lastChild,P=window.FIGK.playButton('Play');row.insertBefore(P,row.firstChild);box.appendChild(d);
  function still(){return !window.FIGK.motion()}
  function label(){P.querySelector('span').textContent=on?'Pause':'Play';B[0].disabled=cur===0;B[1].textContent=cur===n?'From the start':'Step'}
  function stop(){on=false;cancelAnimationFrame(raf);clearTimeout(tm);label()}
  function to(k,then,jump){cancelAnimationFrame(raf);var a=t,b=M[k].t,t0=null,ms=o.glide?o.glide(a,b):Math.min(1600,500+Math.abs(b-a)/(M[n].t-M[0].t||1)*2400);cur=k;label();
    function end(){t=b;o.paint(t,k);say.innerHTML=M[k].say;if(then)tm=setTimeout(then,o.hold||1900)}
    if(jump||still()||b<a)return end();say.innerHTML=M[k].say;
    raf=requestAnimationFrame(function f(s){if(!box.isConnected)return;if(t0===null)t0=s;var p=Math.min(1,(s-t0)/ms);t=a+(b-a)*p;o.paint(t,k);if(p<1)raf=requestAnimationFrame(f);else end()})}
  function next(){if(!box.isConnected)return;if(cur>=n){stop();return}to(cur+1,next)}
  P.onclick=function(){if(on){stop();return}on=true;if(cur===n)to(0,next,true);else next();label()};
  B[0].onclick=function(){stop();to(Math.max(0,cur-1),null,true)};B[1].onclick=function(){stop();if(cur===n)to(0,null,true);else to(cur+1)};
  say.innerHTML=o.done||M[n].say;label();o.paint(t,n);
  return {go:function(k){stop();to(k,null,true)},stop:stop,el:d}}
function paintTime(svg,tEnd){var q=svg.getAttribute('data-play').split(' '),ax=q[0],p0=+q[1],k=+q[2],W=+q[3],H=+q[4],NS='http://www.w3.org/2000/svg',id='ntpl'+(paintTime.n=(paintTime.n||0)+1);
  var c=document.createElementNS(NS,'clipPath'),r=document.createElementNS(NS,'rect'),l=document.createElementNS(NS,'path');c.id=id;c.setAttribute('clipPathUnits','userSpaceOnUse');c.appendChild(r);svg.appendChild(c);l.setAttribute('class','net-time-nowl');svg.appendChild(l);
  var G=[].slice.call(svg.querySelectorAll('[data-grow]')),A=[].slice.call(svg.querySelectorAll('[data-at]')),S=[].slice.call(svg.querySelectorAll('[data-fate]'));
  return function(t){var full=t>=tEnd-1e-9,p=p0+k*t;r.setAttribute('x',-40);r.setAttribute('y',-40);r.setAttribute('width',Math.max(0,ax==='x'?p+40:W+80));r.setAttribute('height',Math.max(0,ax==='y'?p+40:H+80));
    G.forEach(function(e){if(full)e.removeAttribute('clip-path');else e.setAttribute('clip-path','url(#'+id+')')});
    A.forEach(function(e){e.style.visibility=full||+e.getAttribute('data-at')<=t+1e-6?'':'hidden'});
    S.forEach(function(e){var z=full||+e.getAttribute('data-fate')<=t+1e-6,f=e.getAttribute('data-fin').split('|');e.setAttribute('class',z?f[1]:f[0])});
    l.style.display=full?'none':'';l.setAttribute('d',ax==='y'?'M0 '+p.toFixed(1)+'H'+W:'M'+p.toFixed(1)+' 0V'+H)}}
return {play:play,paintTime:paintTime}})();
