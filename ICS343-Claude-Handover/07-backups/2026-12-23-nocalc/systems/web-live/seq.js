/* web-live: a UML sequence diagram drawn from the run's events (svg.uml look from design/lesson.css).
   Lifelines: the browser (the page or React component), the Express server, and MongoDB when the app uses it.
   Each request is a numbered message; the route that handled it, the database calls and the reply follow it.
   The newest request is drawn in the accent colour. o.lanes = {browser, server, db} names; o.open(file, line) is
   called when a message that knows its code line is clicked. */
var WL_SEQN=0;
function wlSeq(host,o){o=o||{};var drawnN=0,hosts=[],localReq=false,hlG=0,id='wls'+(++WL_SEQN),rows=[],reqRow={},hasDb=!!o.db,lastGroup=0,group=0;
  function sum(r){var ct=String(r.ctype||''),b=r.body||'';
    if(/json/.test(ct)){try{var v=JSON.parse(b);if(Array.isArray(v))return '['+v.length+' item'+(v.length===1?'':'s')+']';if(v&&typeof v==='object'){var k=Object.keys(v);return '{ '+k.slice(0,3).join(', ')+(k.length>3?', …':'')+' }'}return String(b)}catch(e){return 'JSON'}}
    if(/html/.test(ct))return /<pre>Cannot /.test(b)?(/<pre>([^<]*)/.exec(b)||[])[1]:'HTML page';if(!b)return '(empty)';return '"'+(b.length>16?b.slice(0,15)+'…':b)+'"'}
  function add(e){
    if(e.t==='act'){rows.push({k:'act',text:e.text});return}
    if(e.t==='req'&&e.kind!=='asset'){group++;if(e.host){if(hosts.indexOf(e.host)<0)hosts.push(e.host)}else localReq=true;var r={k:'req',id:e.id,g:group,host:e.host||null,text:e.method+' '+(e.host?e.url.replace(/^https?:\/\/[^\/]+/,''):e.url)+(e.sent?e.sent.map(function(h){var v=String(h[1]);return ', '+h[0].replace(/(^|-)([a-z])/g,function(m,a,b){return a+b.toUpperCase()})+': '+(v.length>14?v.slice(0,10)+'…':v)}).join(''):''),at:e.at,sub:null};rows.push(r);reqRow[e.id]=r;return}
    if(e.t==='route'&&reqRow[e.rid]){reqRow[e.rid].sub=e.method+' '+e.path;reqRow[e.rid].route=e.at;return}
    if(e.t==='db'&&e.text){hasDb=true;var g0=e.rid!=null&&reqRow[e.rid]?reqRow[e.rid].g:group;rows.push({k:'db',g:g0,text:e.text,at:e.at});rows.push({k:'dbr',g:g0,text:e.err?e.ret+': '+e.err:e.ret,err:!!e.err});return}
    if(e.t==='res'&&reqRow[e.id]&&reqRow[e.id].resRow){var rr=reqRow[e.id].resRow;rr.text=e.status+' '+(e.statusText||'')+'  '+(e.partial?'still loading':sum(e));return}
    if(e.t==='res'&&reqRow[e.id]&&e.partial){var pr={k:'res',host:reqRow[e.id].host,g:reqRow[e.id].g,text:e.status+' '+(e.statusText||'')+'  still loading',err:false};reqRow[e.id].resRow=pr;rows.push(pr);return}
    if(e.t==='res'&&reqRow[e.id]){rows.push({k:'res',host:reqRow[e.id].host,g:reqRow[e.id].g,text:e.status+' '+(e.statusText||'')+'  '+sum(e),err:e.status>=400});return}
    if(e.t==='fail'&&reqRow[e.id]){rows.push({k:'fail',host:reqRow[e.id].host,g:reqRow[e.id].g,text:'failed: '+e.why});return}
    if(e.t==='crash'){rows.push({k:'crash',text:'server stopped'})}}
  function clip(s,n){s=String(s);return s.length>n?s.slice(0,Math.max(1,n-1))+'…':s}
  /* drawn at the width it is shown at, so text keeps the code's size (a textbook figure, not a poster) */
  function draw(){var W=Math.max(300,Math.min(720,(host.clientWidth||576)-16));
    /* lifelines: browser, the local server (when used), each other host (o.hosts), the database */
    var lanes=[['b',o.lanes&&o.lanes.browser||'Browser']];if(localReq||hasDb||!hosts.length)lanes.push(['s',o.lanes&&o.lanes.server||'Express server']);
    hosts.forEach(function(h){lanes.push(['h:'+h,h])});if(hasDb)lanes.push(['d',o.lanes&&o.lanes.db||'MongoDB']);
    var n0=lanes.length,X=lanes.map(function(_,i){return n0===1?W/2:W*(.14+.74*i/(n0-1))}),L=lanes.map(function(l){return l[1]});
    function lx(key){for(var i=0;i<lanes.length;i++)if(lanes[i][0]===key)return X[i];return X[1]||X[0]}
    var top=40,dy=34,H=top+Math.max(1,rows.length)*dy+24,s='',newest=group;
    s+='<defs><marker id="'+id+'f" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="wls-hf"/></marker>'+
      '<marker id="'+id+'o" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0L10 5L0 10" class="wls-ho"/></marker>'+
      '<marker id="'+id+'fn" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="wls-hf wls-hn"/></marker>'+
      '<marker id="'+id+'on" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 0L10 5L0 10" class="wls-ho wls-hn"/></marker></defs>';
    X.forEach(function(x,i){var w=Math.min(W*.27,Math.max(64,L[i].length*7+16));s+='<rect class="cls" x="'+(x-w/2)+'" y="4" width="'+w+'" height="22" rx="2"/><text class="cn wls-ln" x="'+x+'" y="19">'+esc(clip(L[i],Math.floor(w/7)))+'</text>'+
      '<path class="u-ln u-dash wls-life" d="M'+x+' 26V'+(H-8)+'"/>'});
    var bx=X[0],sx=lx('s'),dx=hasDb?lx('d'):sx;
    /* activation bars: server from request to reply, database from call to return */
    var open={},openX={};rows.forEach(function(r,i){var y=top+i*dy;if(r.k==='req'){open[r.g]=y;openX[r.g]=r.host?lx('h:'+r.host):sx}if((r.k==='res'||r.k==='fail')&&open[r.g]!=null){s+='<rect class="cls wls-act" x="'+(openX[r.g]-5)+'" y="'+(open[r.g]+2)+'" width="10" height="'+Math.max(10,y-open[r.g])+'"/>';delete open[r.g]}
      if(r.k==='db'&&hasDb)s+='<rect class="cls wls-act" x="'+(dx-5)+'" y="'+(y+2)+'" width="10" height="'+(dy-2)+'"/>'});
    for(var g in open)s+='<rect class="cls wls-act" x="'+(openX[g]-5)+'" y="'+(open[g]+2)+'" width="10" height="'+Math.max(10,H-24-open[g])+'"/>';
    var n=0;
    rows.forEach(function(r,i){var y=top+i*dy+14,nw=r.g===newest&&newest>0?' wls-new':'',mf=nw?id+'fn':id+'f',mo=nw?id+'on':id+'o';
      var clickable=r.at||r.route?' wls-click" tabindex="0" role="button" data-i="'+i+'':'';
      if(r.k==='act'){s+='<text class="u-lbl wls-actt" x="'+(bx-8)+'" y="'+(y+4)+'" text-anchor="end">'+esc(clip(r.text,Math.floor((bx-12)/6.2)))+'</text><circle class="wls-dot" cx="'+bx+'" cy="'+y+'" r="3"/>';return}
      if(r.k==='crash'){s+='<text class="u-lbl wls-err" x="'+sx+'" y="'+y+'" text-anchor="middle">✕ '+esc(r.text)+'</text>';return}
      var x1,x2,dash=false,mk=mf,txt=r.text;
      var tx=r.host?lx('h:'+r.host):sx;
      if(r.k==='req'){n++;x1=bx;x2=tx-6;txt=n+': '+r.text}
      else if(r.k==='res'||r.k==='fail'){x1=tx-6;x2=bx;dash=true;mk=mo}
      else if(r.k==='db'){x1=sx+6;x2=dx-6}
      else if(r.k==='dbr'){x1=dx-6;x2=sx+6;dash=true;mk=mo}
      var mid=(x1+x2)/2,room=Math.floor((Math.abs(x2-x1)-8)/7.5);
      s+='<g class="wls-m'+nw+(i>=drawnN?' wls-in':'')+(r.err||r.k==='fail'?' wls-bad':'')+(r.g===hlG?' wls-hl':'')+clickable+'" data-g="'+(r.g||'')+'">'+
        (clickable?'<rect class="wls-hit" x="'+Math.min(x1,x2)+'" y="'+(y-20)+'" width="'+Math.abs(x2-x1)+'" height="28"/>':'')+
        '<path class="u-ln'+(dash?' u-dash':'')+'" d="M'+x1+' '+y+'H'+x2+'" marker-end="url(#'+mk+')"/>'+
        '<text class="u-mono wls-t" x="'+mid+'" y="'+(y-6)+'" text-anchor="middle">'+esc(clip(txt,room))+'</text>'+
        (r.sub?'<text class="u-lbl wls-sub" x="'+(tx+10)+'" y="'+(y+13)+'">'+esc(clip(r.sub,Math.floor(((hasDb?dx:W)-sx-24)/6)))+'</text>':'')+
        (r.k==='fail'?'<path class="u-ln wls-x" d="M'+(sx-14)+' '+(y-6)+'l12 12m0 -12l-12 12"/>':'')+'</g>'});
    if(!rows.length)s+='<text class="u-lbl" x="'+(W/2)+'" y="'+(top+16)+'" text-anchor="middle">The app has not sent a request yet.</text>';
    host.innerHTML='<svg class="uml wls" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Sequence diagram of the requests so far"><title>Sequence diagram</title>'+s+'</svg>';
    [].forEach.call(host.querySelectorAll('.wls-click'),function(g){function go(){var r=rows[+g.getAttribute('data-i')],at=r.route&&o.preferRoute?r.route:(r.at||r.route);if(at&&o.open)o.open(at.file,at.line,r)}
      g.addEventListener('click',go);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
    drawnN=rows.length;if(host.scrollHeight>host.clientHeight)host.scrollTop=host.scrollHeight}
  draw();var lastW=host.clientWidth;
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(function(){if(Math.abs(host.clientWidth-lastW)>8){lastW=host.clientWidth;draw()}}).observe(host);
  return {hl:function(g){hlG=g||0;var keep=drawnN;draw();drawnN=keep},newest:function(){return group},add:function(e){add(e);draw();if(o.onAdd)o.onAdd(group)},reset:function(){rows=[];reqRow={};group=0;drawnN=0;draw()},rows:function(){return rows}}}
