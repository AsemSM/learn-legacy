/* design/hl.js: IDE-style Java syntax colouring for every pre.code in the deck (any course).
   Dependency-free. A MutationObserver colours each pre.code as soon as it appears (slides, step players, question cards,
   tutor replies) and again if its text is replaced. Tokens are <span class="tk-..."> wrapped around the existing text, so
   the .hl line spans, <b>, line breaks and copy/paste text are untouched. Opt out with data-lang="plain".
   Colours: design/lesson.css (--hl-* tokens: IntelliJ light, Darcula dark). */
(function(){
var KW={};('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while var record sealed permits yield true false null').split(' ').forEach(function(k){KW[k]=1});
var RE=/(\/\/[^\n]*)|(\/\*)|("(?:\\.|[^"\\\n])*"?)|('(?:\\.|[^'\\\n])*'?)|(@[A-Za-z_]\w*)|(\b0[xX][0-9a-fA-F_]+[lL]?\b|\b\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?[fFdDlL]?\b)|([A-Za-z_$][\w$]*)/g;
var seen=typeof WeakMap!=='undefined'?new WeakMap():null;
function span(cls,t){var s=document.createElement('span');s.className=cls;s.textContent=t;return s}
/* tokenise one text node; st.c = inside a block comment carried over from an earlier node */
function tok(text,st){
  var f=document.createDocumentFragment(),i=0,m;
  function plain(t){if(t)f.appendChild(document.createTextNode(t))}
  if(st.c){var e=text.indexOf('*/');if(e<0){f.appendChild(span('tk-c',text));return f}f.appendChild(span('tk-c',text.slice(0,e+2)));st.c=0;i=e+2}
  RE.lastIndex=i;
  while((m=RE.exec(text))){
    plain(text.slice(i,m.index));i=RE.lastIndex;
    if(m[1])f.appendChild(span('tk-c',m[1]));
    else if(m[2]){var e2=text.indexOf('*/',m.index+2);if(e2<0){f.appendChild(span('tk-c',text.slice(m.index)));st.c=1;i=text.length;break}f.appendChild(span('tk-c',text.slice(m.index,e2+2)));i=e2+2;RE.lastIndex=i}
    else if(m[3]||m[4])f.appendChild(span('tk-s',m[0]));
    else if(m[5])f.appendChild(span('tk-a',m[0]));
    else if(m[6])f.appendChild(span('tk-n',m[0]));
    else{var w=m[7];
      if(KW[w])f.appendChild(span('tk-k',w));
      else if(/^[A-Z][A-Za-z0-9_$]*[a-z][A-Za-z0-9_$]*$|^[A-Z]$/.test(w))f.appendChild(span('tk-t',w));
      else if(text.charAt(i)==='(')f.appendChild(span('tk-m',w));
      else plain(w)}
  }
  plain(text.slice(i));return f}
function looksJava(t){return /[;{}]|\b(class|public|private|new|return|void|int|String|static)\b|\/\//.test(t)}
function colour(pre){
  var t=pre.textContent;if(pre.getAttribute('data-lang')==='plain')return;
  if(seen){if(seen.get(pre)===t)return}
  if(!looksJava(t)){if(seen)seen.set(pre,t);return}
  var w=document.createTreeWalker(pre,NodeFilter.SHOW_TEXT,null),nodes=[],n;
  while((n=w.nextNode()))if(!(n.parentNode.className||'').toString().match(/\btk-/))nodes.push(n);
  var st={c:0};
  nodes.forEach(function(x){if(x.nodeValue)x.parentNode.replaceChild(tok(x.nodeValue,st),x)});
  if(seen)seen.set(pre,pre.textContent)}
var q=0;
function scan(root){(root||document).querySelectorAll('pre.code').forEach(colour)}
function soon(){if(q)return;q=requestAnimationFrame(function(){q=0;scan()})}
function start(){scan();new MutationObserver(soon).observe(document.body,{childList:true,subtree:true,characterData:true})}
/* tokens(text): a coloured fragment for one plain string (the code editor in design/qbank.js repaints with it on every keystroke) */
window.HLJ={scan:scan,colour:colour,tokens:function(t){return tok(t,{c:0})}};
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
