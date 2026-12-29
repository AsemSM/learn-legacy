/* web-live: code colouring (JS, JSX, HTML, CSS, JSON) with the platform's IDE tokens (tk-k keyword, tk-s string,
   tk-n number, tk-c comment, tk-a attribute, tk-t type or tag, tk-m call; colours --hl-* in design/lesson.css).
   design/hl.js is Java-keyed, so web-live pres carry data-lang="plain" (hl.js skips them) and are coloured here.
   wlCodeView(host, o) draws one file with line numbers, highlighted lines and, with o.editable, a transparent
   textarea over the coloured text (the same idea as the Practice code editor). */
var WL_JSKW={};('break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new of return super switch this throw try typeof var void while with yield async await static get set from as true false null undefined NaN').split(' ').forEach(function(k){WL_JSKW[k]=1});
function wlLang(name){var e=String(name||'').split('.').pop().toLowerCase();return e==='html'||e==='htm'?'html':e==='css'?'css':e==='json'?'json':(e==='jsx'||e==='tsx')?'jsx':e==='txt'||e==='md'||e==='env'?'text':'js'}
/* tokens: [[cls, text], ...] */
function wlTokJS(s,jsx){var out=[],i=0,n=s.length,last='',depth=[];
  function push(c,t){if(t)out.push([c,t])}
  function regexOk(){return /^$|[(,=:\[!&|?{};+\-*%<>~^]$/.test(last)||/^(return|typeof|case|do|else|in|of|new|delete|void|throw|yield|await)$/.test(last)}
  var jd=0;
  while(i<n){var c=s[i],m;
    if(jd>0&&c!=='<'){
      if(c==='{'){var d0=1,b0=i+1;while(b0<n&&d0){if(s[b0]==='{')d0++;else if(s[b0]==='}')d0--;if(d0)b0++}push('','{');wlTokJS(s.slice(i+1,b0),jsx).forEach(function(t){out.push(t)});push('','}');i=b0+1;continue}
      var tx0=/^[^<{]+/.exec(s.slice(i))[0];push('',tx0);i+=tx0.length;continue}
    if(c==='/'&&s[i+1]==='/'){var e=s.indexOf('\n',i);e=e<0?n:e;push('tk-c',s.slice(i,e));i=e;continue}
    if(c==='/'&&s[i+1]==='*'){var e2=s.indexOf('*/',i+2);e2=e2<0?n:e2+2;push('tk-c',s.slice(i,e2));i=e2;continue}
    if(c==='"'||c==="'"){var j=i+1;while(j<n&&s[j]!==c&&s[j]!=='\n'){if(s[j]==='\\')j++;j++}push('tk-s',s.slice(i,j+1));i=j+1;last='a';continue}
    if(c==='`'){var k=i+1,st=i;while(k<n&&s[k]!=='`'){if(s[k]==='\\'){k+=2;continue}
        if(s[k]==='$'&&s[k+1]==='{'){push('tk-s',s.slice(st,k+2));var d=1,b=k+2;while(b<n&&d){if(s[b]==='{')d++;else if(s[b]==='}')d--;if(d)b++}
          wlTokJS(s.slice(k+2,b),jsx).forEach(function(t){out.push(t)});st=b;k=b;continue}k++}
      push('tk-s',s.slice(st,k+1));i=k+1;last='a';continue}
    if(jsx&&c==='<'&&(m=/^<\/?([A-Za-z][\w.:-]*)?/.exec(s.slice(i,i+60)))&&(jd>0||regexOk())){var closing=m[0][1]==='/';
      /* a JSX tag: <Name attr="x" attr={...}> */
      push('',m[0].slice(0,m[0].length-(m[1]||'').length));if(m[1])push(/^[A-Z]/.test(m[1])?'tk-t':'tk-k',m[1]);i+=m[0].length;
      while(i<n&&s[i]!=='>'){var a=/^[\s\n]+/.exec(s.slice(i));if(a){push('',a[0]);i+=a[0].length;continue}
        if(s[i]==='/'){push('','/');i++;continue}
        var an=/^[A-Za-z_][\w:-]*/.exec(s.slice(i));if(an){push('tk-a',an[0]);i+=an[0].length;continue}
        if(s[i]==='='){push('','=');i++;continue}
        if(s[i]==='"'||s[i]==="'"){var q=s.indexOf(s[i],i+1);q=q<0?n:q;push('tk-s',s.slice(i,q+1));i=q+1;continue}
        if(s[i]==='{'){var dd=1,bb=i+1;while(bb<n&&dd){if(s[bb]==='{')dd++;else if(s[bb]==='}')dd--;if(dd)bb++}push('','{');wlTokJS(s.slice(i+1,bb),jsx).forEach(function(t){out.push(t)});push('','}');i=bb+1;continue}
        push('',s[i]);i++}
      var self=s[i-1]==='/';if(i<n){push('','>');i++}
      if(closing)jd--;else if(!self)jd++;
      last='>';continue}
    if(c==='/'&&regexOk()){var r=i+1,cls=false;while(r<n&&s[r]!=='\n'){if(s[r]==='\\'){r+=2;continue}if(s[r]==='[')cls=true;else if(s[r]===']')cls=false;else if(s[r]==='/'&&!cls)break;r++}
      if(s[r]==='/'){r++;while(/[a-z]/i.test(s[r]||''))r++;push('tk-s',s.slice(i,r));i=r;last='a';continue}}
    if((m=/^(0[xX][\da-fA-F_]+n?|\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?n?|\.\d+)/.exec(s.slice(i,i+40)))&&!/[\w$]/.test(s[i-1]||'')){push('tk-n',m[0]);i+=m[0].length;last='a';continue}
    if((m=/^[A-Za-z_$][\w$]*/.exec(s.slice(i,i+80)))){var w=m[0],nx=s.slice(i+w.length).match(/^\s*(.)/);
      if(WL_JSKW[w]&&s[i-1]!=='.')push('tk-k',w);else if(nx&&nx[1]==='(')push('tk-m',w);else if(/^[A-Z][a-z]/.test(w))push('tk-t',w);else push('',w);
      i+=w.length;last=w;continue}
    if(!/\s/.test(c))last=c;push('',c);i++}
  return out}
function wlTokCSS(s){var out=[],i=0,n=s.length,inBlock=0;
  while(i<n){var c=s[i],m;
    if(c==='/'&&s[i+1]==='*'){var e=s.indexOf('*/',i+2);e=e<0?n:e+2;out.push(['tk-c',s.slice(i,e)]);i=e;continue}
    if(c==='{'){inBlock++;out.push(['',c]);i++;continue}if(c==='}'){inBlock--;out.push(['',c]);i++;continue}
    if(c==='"'||c==="'"){var q=s.indexOf(c,i+1);q=q<0?n:q;out.push(['tk-s',s.slice(i,q+1)]);i=q+1;continue}
    if(inBlock&&(m=/^[a-z-]+(?=\s*:)/.exec(s.slice(i)))){out.push(['tk-m',m[0]]);i+=m[0].length;continue}
    if(inBlock&&(m=/^-?[\d.]+(px|em|rem|%|vh|vw|s|ms|fr|deg)?/.exec(s.slice(i)))&&/[\s:(,]/.test(s[i-1]||' ')){out.push(['tk-n',m[0]]);i+=m[0].length;continue}
    if(inBlock&&(m=/^#[\da-fA-F]{3,8}\b/.exec(s.slice(i)))){out.push(['tk-n',m[0]]);i+=m[0].length;continue}
    if(!inBlock&&(m=/^[^{\/]+/.exec(s.slice(i)))){out.push(['tk-t',m[0]]);i+=m[0].length;continue}
    m=/^[^{}\/"';\n-]+|^./.exec(s.slice(i));out.push(['',m[0]]);i+=m[0].length}
  return out}
function wlTokHTML(s){var out=[],i=0,n=s.length;
  while(i<n){var c=s[i],m;
    if(s.slice(i,i+4)==='<!--'){var e=s.indexOf('-->',i);e=e<0?n:e+3;out.push(['tk-c',s.slice(i,e)]);i=e;continue}
    if(c==='<'&&(m=/^<(\/?)([A-Za-z!][\w-]*)/.exec(s.slice(i)))){out.push(['','<'+m[1]]);out.push(['tk-k',m[2]]);i+=m[0].length;var tag=m[2].toLowerCase(),close=m[1];
      while(i<n&&s[i]!=='>'){var a;
        if((a=/^\s+/.exec(s.slice(i)))){out.push(['',a[0]]);i+=a[0].length;continue}
        if((a=/^[^\s=>\/"']+/.exec(s.slice(i)))){out.push(['tk-a',a[0]]);i+=a[0].length;continue}
        if(s[i]==='"'||s[i]==="'"){var q=s.indexOf(s[i],i+1);q=q<0?n:q;out.push(['tk-s',s.slice(i,q+1)]);i=q+1;continue}
        out.push(['',s[i]]);i++}
      if(i<n){out.push(['','>']);i++}
      if(!close&&(tag==='script'||tag==='style')){var end=s.toLowerCase().indexOf('</'+tag,i);end=end<0?n:end;var inner=s.slice(i,end);
        (tag==='script'?wlTokJS(inner,false):wlTokCSS(inner)).forEach(function(t){out.push(t)});i=end}
      continue}
    m=/^[^<]+|^</.exec(s.slice(i));out.push(['',m[0]]);i+=m[0].length}
  return out}
function wlTokens(code,lang){if(lang==='html')return wlTokHTML(code);if(lang==='css')return wlTokCSS(code);if(lang==='text')return [['',code]];return wlTokJS(code,lang==='jsx'||lang==='js')}
/* lines of HTML: one string per source line, tokens split at newlines */
function wlLinesHTML(code,lang){var lines=[''],E=function(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')};
  wlTokens(code,lang).forEach(function(t){String(t[1]).split('\n').forEach(function(part,k){if(k)lines.push('');if(part)lines[lines.length-1]+=t[0]?'<span class="'+t[0]+'">'+E(part)+'</span>':E(part)})});
  return lines}
/* lines spec: [3,5], '3-5', [[3,5],9], 4 */
function wlLineSet(spec){var set={};if(spec==null)return set;[].concat(spec).forEach(function(x){
  if(typeof x==='string'){x.split(',').forEach(function(p){var m=/^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(p);if(m)for(var k=+m[1];k<=+(m[2]||m[1]);k++)set[k]=1})}
  else if(Array.isArray(x)&&x.length===2&&typeof x[0]==='number')for(var k2=x[0];k2<=x[1];k2++)set[k2]=1;
  else if(typeof x==='number')set[x]=1});return set}
function wlCodeView(host,o){
  var code=o.code||'',lang=o.lang||wlLang(o.name),hl={};
  host.classList.add('wl-cv');
  host.innerHTML=(o.corner?'<span class="wl-corner">'+esc(o.corner)+'</span>':'')+'<div class="wl-ed'+(o.editable?' wl-edit':'')+'"><pre class="code wl-pre" data-lang="plain" aria-label="'+esc(o.name||'code')+'"></pre>'+
    (o.editable?'<textarea class="wl-ta" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="Edit '+esc(o.name||'the code')+'"></textarea>':'')+'</div>';
  var pre=host.querySelector('pre'),ta=host.querySelector('textarea'),q=0;
  function paint(){var ls=wlLinesHTML(code,lang);
    pre.innerHTML=ls.map(function(l,k){return '<span class="wl-l'+(hl[k+1]?' hl':'')+'" data-ln="'+(k+1)+'">'+(l||' ')+'</span>'}).join('');
    pre.style.setProperty('--wl-gw',String(ls.length).length+'ch');
    if(ta){ta.style.setProperty('--wl-gw',String(ls.length).length+'ch');ta.style.height='0';ta.style.height=pre.scrollHeight+'px';ta.style.width=Math.max(pre.scrollWidth,pre.clientWidth)+'px'}}
  if(ta){ta.value=code;
    ta.addEventListener('input',function(){code=ta.value;if(!q)q=requestAnimationFrame(function(){q=0;paint()});if(o.onEdit)o.onEdit(code)});
    ta.addEventListener('keydown',function(e){if(e.key==='Tab'&&!e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();var a=ta.selectionStart,b=ta.selectionEnd;ta.value=ta.value.slice(0,a)+'  '+ta.value.slice(b);ta.selectionStart=ta.selectionEnd=a+2;ta.dispatchEvent(new Event('input'))}
      if(e.key==='Escape')ta.blur();if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&o.onRun){e.preventDefault();o.onRun()}})}
  /* a code box that scrolls fades out at the bottom edge, so a cut line reads as "more below" */
  var box=host.querySelector('.wl-ed');function edge(){box.classList.toggle('wl-more',box.scrollHeight-box.scrollTop-box.clientHeight>4)}
  box.addEventListener('scroll',edge,{passive:true});
  paint();requestAnimationFrame(edge);
  var api={get:function(){return code},
    set:function(c,l){code=String(c);if(l)lang=l;if(ta)ta.value=code;paint();requestAnimationFrame(edge)},
    mark:function(spec,scroll){hl=wlLineSet(spec);paint();if(scroll!==false){var first=pre.querySelector('.wl-l.hl');if(first){var box=host.querySelector('.wl-ed');var top=first.offsetTop-box.clientHeight/3;box.scrollTop=Math.max(0,top)}}},
    /* hover linking (hover.js): the line under a pointer, a soft hover mark on one line, scrolling a line into view inside the box */
    lineAt:function(y){var ls=pre.children;if(!ls.length)return 0;var r0=ls[0].getBoundingClientRect(),h=r0.height||1,k=Math.floor((y-r0.top)/h);return k>=0&&k<ls.length?k+1:0},
    hover:function(n){var was=pre.querySelector('.wl-l.wl-hov');if(was)was.classList.remove('wl-hov');var l=n?pre.children[n-1]:null;if(l)l.classList.add('wl-hov');return l},
    reveal:function(n){var l=pre.children[n-1],b=host.querySelector('.wl-ed');if(!l||!b)return;var t=l.offsetTop,bt=b.scrollTop;if(t<bt+4||t+l.offsetHeight>bt+b.clientHeight-4)b.scrollTop=Math.max(0,t-b.clientHeight/3)},
    el:host};
  return api}
