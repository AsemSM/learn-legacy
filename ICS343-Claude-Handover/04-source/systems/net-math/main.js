/* Puts the math of engine.js on the page, wherever it appears: slides, checks, answers, Practice, the tutor's replies.
   It watches the page and works before the browser paints, so nothing jumps. Hover words (.nt, .lk, .tm) stay the same elements; only the text
   inside them is redrawn. Pictures, inputs, code and anything inside [data-nomath] are left alone. */
(function(){
if(typeof document==='undefined'||typeof MutationObserver==='undefined')return;
var st=document.createElement('style');st.id='mx-css';st.textContent=
'.mx{white-space:normal}.mx math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math","Noto Sans Math",math,serif;font-size:1.12em;color:inherit;math-style:normal;white-space:nowrap}'+
'.mx mtext,.mx mi[mathvariant]{font-family:inherit}.mx mfrac{padding:0 .12em}.mx mfrac>*{font-size:.94em}.mx msup mfrac>*,.mx msub mfrac>*{font-size:1em}'+
'.mx math{margin:.1em 0}.nt-disp .mx math{font-size:1.2em;margin:.2em 0}'+
/* a fraction is taller than the highlighter stroke, so it brings its own piece of yellow */
'.remember .rt .mx:has(mfrac){display:inline-block;background:var(--mark);color:var(--mark-ink);padding:.1em .15em;border-radius:.25em;vertical-align:middle}';
document.head.appendChild(st);
/* page controls never: the slide counter "1 / 47" is not a fraction */
var OFF='svg,math,input,textarea,select,pre,code,kbd,script,style,.rd-fig,.fk,[contenteditable],[data-nomath],.mx,#pnum,.nav,.qp-nav,.top,.r-foot,.jr-list,.journey,header,nav,[role=navigation],button.pill,.u1-cc-bar',HINT=/[\/÷√=]|log/;
function span(F){var s=document.createElement('span');s.className='mx';
 s.innerHTML=F.m.map(function(g){return '<math aria-label="'+g.lin.replace(/[\[\]]/g,'').replace(/"/g,'')+'"><mrow>'+g.ml+'</mrow></math>'}).join('<wbr>');return s}
function text(t){/* markers back to elements */var f=document.createDocumentFragment();t.split(/([\u0001\u0003][^\u0002]*\u0002)/).forEach(function(x){if(!x)return;
 if(x[0]==='\u0001'||x[0]==='\u0003'){var e=document.createElement(x[0]==='\u0001'?'sup':'sub');e.textContent=x.slice(1,-1);f.appendChild(e)}else x.split('\n').forEach(function(y,k){if(k)f.appendChild(document.createElement('br'));if(y)f.appendChild(document.createTextNode(y))})});return f}
function put(parts){var f=document.createDocumentFragment();parts.forEach(function(x){f.appendChild(typeof x==='string'?text(x):span(x))});return f}
function leaf(n){return n.nodeType===3||(n.nodeType===1&&/^(SUB|SUP)$/i.test(n.tagName)&&!n.children.length)}
function flat(n){return n.nodeType===3?n.nodeValue:(/^SUP$/i.test(n.tagName)?'\u0001':'\u0003')+n.textContent+'\u0002'}
/* an element that is a formula as a whole */
function formula(el){var s='',ok=true;(function go(n){[].forEach.call(n.childNodes,function(c){if(leaf(c))s+=flat(c);else if(c.nodeType===1&&c.tagName==='BR')s+='\n';else if(c.nodeType===1&&c.className==='nt-pu')s+=c.textContent;else if(c.nodeType===1)ok=false})})(el);
 if(!ok||!s.trim())return false;if(!el.closest('.nt-disp')&&!/[\/÷√\u0001]|log/.test(MX.norm(s)))return false;
 var R=MX.whole(s.replace(/\u00a0/g,' '));if(!R)return false;el.textContent='';el.appendChild(put(R));return true}
/* a sentence: each stretch of text with its own sub and sup */
function sentence(el){var c=el.firstChild,run=[];
 function flush(){if(!run.length)return;var a=run,s=a.map(flat).join('');run=[];if(!HINT.test(s))return;var R=MX.scan(s);if(!R)return;var f=put(R);a[0].parentNode.insertBefore(f,a[0]);a.forEach(function(n){n.parentNode.removeChild(n)})}
 while(c){var nx=c.nextSibling;if(leaf(c))run.push(c);else{flush();if(c.nodeType===1)walk(c)}c=nx}flush()}
function walk(el){if(el.matches(OFF)||!HINT.test(el.textContent))return;if(el.matches('.nt[data-k=pred],.nt[data-k=val]')&&formula(el))return;sentence(el)}
function start(n){if(n.nodeType===3)n=n.parentNode;if(!n||n.nodeType!==1||!n.isConnected||n.closest(OFF))return;try{walk(n)}catch(e){if(window.console)console.error('math',e)}}
new MutationObserver(function(L){var S=[];L.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===3)n=m.target;if(S.indexOf(n)<0)S.push(n)})});
 S.forEach(function(n){if(!S.some(function(o){return o!==n&&o.contains&&o.contains(n)}))start(n)})}).observe(document.documentElement,{childList:true,subtree:true});
if(document.body)start(document.body);
})();
