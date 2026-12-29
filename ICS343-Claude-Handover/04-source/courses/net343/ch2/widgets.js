/* ICS 343 Chapter 2: figures and hooks. Waveforms, spectra, bands and slots come from systems/net-line; the one-offs here are
   drawn with the same helpers (NL.box draws at the real width, so labels keep their size on a phone). */
var ch2_NL=use('net-line'),ch2_G=ch2_NL.svg;
if(!document.getElementById('ch2-css')){var ch2_st=document.createElement('style');ch2_st.id='ch2-css';ch2_st.textContent=[
'.ch2-tab{font-size:14.5px;line-height:1.4;margin:0 0 12px}.ch2-tab td,.ch2-tab th{padding:6px 10px;vertical-align:top}',
'.ch2-gap{height:10px}.ch2-nb{white-space:nowrap}',
'.ch2-qw{display:block;margin:10px 0 0;color:var(--ink,#222)}.ch2-qw svg{max-width:100%;height:auto;display:block}.ch2-qw text{font:600 14px var(--f-mono,monospace);fill:currentColor}',
'.ch2-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 auto 4px}',
'.ch2-btns.ch2-btns.ch2-btns>button{all:unset;box-sizing:border-box;min-height:44px;padding:8px 14px;border:1px solid var(--fk-hair);border-radius:8px;font:600 14.5px var(--fk-f-label);color:var(--fk-ink);cursor:pointer}',
'.ch2-btns.ch2-btns.ch2-btns{display:flex;max-width:none;margin:0 auto 6px}',
'.ch2-btns.ch2-btns.ch2-btns>button[aria-pressed=true]{border-color:var(--fk-a);background:var(--fk-a-fill)}.ch2-btns.ch2-btns.ch2-btns>button:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}',
'.ch2-range{display:flex;align-items:center;gap:12px;max-width:520px;margin:4px auto 0;font:600 14.5px var(--fk-f-label);color:var(--fk-ink)}.ch2-range input{flex:1;min-width:0;min-height:44px;accent-color:var(--fk-a)}.ch2-range output{min-width:92px;font-variant-numeric:tabular-nums}',
'.ch2-box{fill:var(--fk-paper);stroke:var(--fk-ink);stroke-width:1.5}',
'.ch2-soft{fill:var(--fk-a-fill);stroke:var(--fk-a);stroke-width:1.5}',
'.ch2-over{fill:var(--fk-hit-fill);stroke:var(--fk-hit);stroke-width:1.5;stroke-dasharray:4 3}',
'.ch2-strip{fill:var(--fk-a-fill);stroke:var(--fk-a);stroke-width:.8}.ch2-strip2{fill:var(--fk-hit);fill-opacity:.2;stroke:var(--fk-hit);stroke-width:.8}',
'.ch2-why{font:400 15.5px/1.5 var(--fk-f-label);color:var(--fk-ink);max-width:520px;min-height:3em;margin:8px auto 0}',
'.ch2-story details{border-bottom:1px solid var(--hair,#ccc);max-width:640px}.ch2-story summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:10px;font-weight:600;line-height:1.35}.ch2-story summary::before{content:"+";flex:none;width:1em;font-weight:700}.ch2-story details[open] summary::before{content:"−"}.ch2-story summary::-webkit-details-marker{display:none}.ch2-story p{margin:0 0 10px;padding-left:calc(1em + 10px);line-height:1.45}',
'.ch2-ceil{stroke:var(--fk-hit);stroke-width:2.2;stroke-dasharray:8 5;fill:none}',
'.ch2-two .ch2-t45{width:100%;max-width:560px;margin:0 auto;border-collapse:collapse;font:500 14.5px var(--fk-f-mono);color:var(--fk-ink)}.ch2-two .ch2-t45 td,.ch2-two .ch2-t45 th{padding:3px 8px;border-bottom:1px solid var(--fk-hair);text-align:left}.ch2-two .ch2-t45 th{font:600 13.5px var(--fk-f-label);color:var(--fk-ink2)}',
'.ch2-two.ch2-two{display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:600px;margin:0 auto}@media (max-width:420px){.ch2-two.ch2-two{gap:10px}.ch2-two .ch2-t45 td,.ch2-two .ch2-t45 th{padding:3px 4px;font-size:13.5px}}'
].join('\n');document.head.appendChild(ch2_st)}
function ch2_h(n){return document.getElementById('ch2-'+n)}
/* a wave as a path: fn(t) for t in 0..1 over x1..x2, centre y, height a */
function ch2_curve(x1,x2,y,a,fn){var d='',N=Math.max(60,Math.round((x2-x1)/1.5));for(var i=0;i<=N;i++)d+=(i?'L':'M')+(x1+(x2-x1)*i/N).toFixed(1)+' '+(y-a*fn(i/N)).toFixed(1);return d}
function ch2_steps(x1,x2,y,a,L){var d='',u=(x2-x1)/L.length,p=null;L.forEach(function(v,i){d+=(p===null?'M'+x1.toFixed(1)+' '+(y-v*a).toFixed(1):p!==v?'V'+(y-v*a).toFixed(1):'')+'H'+(x1+(i+1)*u).toFixed(1);p=v});return d}
var ch2_sin=function(f,ph){return function(t){return Math.sin(2*Math.PI*f*t+(ph||0))}};
/* a row of buttons (one choice) above a figure */
function ch2_choice(fig,labels,on,cb){var b=document.createElement('div');b.className='sm ch2-btns';b.setAttribute('role','group');b.innerHTML=labels.map(function(l,i){return '<button type="button" aria-pressed="'+(i===on)+'">'+l+'</button>'}).join('');
 fig.insertBefore(b,fig.firstChild);[].forEach.call(b.children,function(x,i){x.onclick=function(){[].forEach.call(b.children,function(y,j){y.setAttribute('aria-pressed',j===i)});cb(i)}})}

Object.assign(AFTER,{
ch2_hop:function(){ch2_NL.box(ch2_h('hop'),{max:620,title:'Alice, a router and Bob. The bits 0 1 0 0 1 1 become a signal on each of the two links, and bits again at each end.'},function(W){var G=ch2_G,bw=Math.min(112,W*.25),xs=[0,(W-bw)/2,W-bw],nm=['Alice','Router','Bob'],id=['A','R','B'],s='',y=96;
  xs.forEach(function(x,i){s+=G.G('node:'+id[i],G.R(x+1,6,bw-2,142,'ch2-box',8)+G.T(x+bw/2,28,nm[i],'b','middle'))+G.G('bits',G.R(x+8,40,bw-16,26,'ch2-soft',4)+G.T(x+bw/2,58,'010011','mono b','middle'))+G.T(x+bw/2,86,'data-link','s','middle')+G.P('M'+(x+8)+' 96H'+(x+bw-8),'net-line-mid')+G.T(x+bw/2,122,'physical','b','middle')});
  [0,1].forEach(function(i){var a=xs[i]+bw,b=xs[i+1];s+=G.G('wave',G.P(ch2_steps(a+6,b-6,118,15,[1,-1,1,1,-1,-1]),'net-line-sig'))+G.P('M'+(a-1)+' 142H'+(b+1),'net-line-br')+G.T((a+b)/2,164,'link '+(i+1),'s','middle')+G.T((a+b)/2,92,W>480?'a new signal':'signal','s','middle')});
  return {h:174,s:s}})},
ch2_ad:function(){ch2_NL.box(ch2_h('ad'),{max:600,title:'An analog signal that passes smoothly through every level, and a digital signal that jumps between three levels'},function(W){var G=ch2_G,x0=28,x1=W-16,s='';
  function ax(y,n){return G.T(x0,y-58,n,'b')+G.P('M'+x0+' '+(y-48)+'V'+(y+44)+'M'+x0+' '+y+'H'+(W-4)+'m-5 -3l5 3l-5 3','net-line-ax')+G.T(x1,y+58,'time','s','end')}
  s+=ax(70,'Analog signal')+G.G('tr:an',G.P(ch2_curve(x0,x1-14,70,34,function(t){return .55*Math.sin(9*t-1)+.45*Math.sin(23*t*t+.4)}),'net-line-sig'));
  s+=ax(214,'Digital signal')+[1,0,-1].map(function(v){return G.T(x0-6,214-v*34+5,v<0?'−1':String(v),'s','end')+G.P('M'+x0+' '+(214-v*34)+'H'+x1,'net-line-mid')}).join('')+G.G('tr:dg',G.P(ch2_steps(x0,x1-14,214,34,[0,0,1,1,0,-1,0,1,1,-1,-1,0]),'net-line-sig net-line-b2'));
  return {h:280,s:s}})},
ch2_per:function(){ch2_NL.sine(ch2_h('per'),{T:1,max:600,title:'A periodic sine wave with six equal cycles in one second',rows:[{name:'Periodic',parts:[{A:1,f:6}],period:'one period, 1/6 s'}],axis:'time'});
  ch2_NL.waves(ch2_h('per2'),{bits:'10110001',max:600,traces:[{levels:[1,0,1,1,0,0,0,1],perBit:true,id:'np',name:'Nonperiodic, the bits decide',ink:'b2'}],title:'A digital signal for the bits 1 0 1 1 0 0 0 1, with no repeating pattern'})},
ch2_sine:function(){ch2_NL.sine(ch2_h('sine'),{T:1,amp:40,max:620,title:'Two sine waves of the same height over one second: 12 cycles above, 6 cycles below',rows:[{name:'12 Hz',parts:[{A:5,f:12}],second:'1 second'},{name:'6 Hz',parts:[{A:5,f:6}],peak:'5 V',period:'T = 1/6 s',ink:'b2'}],axis:'time'})},
ch2_phase:function(){ch2_NL.sine(ch2_h('phase'),{T:3,amp:30,max:600,title:'Three sine waves with phases of 0, 90 and 180 degrees',rows:[{name:'0°',note:'starts at 0, rising',parts:[{A:1,f:1}]},{name:'90°',note:'starts at the peak, 1/4 cycle along',parts:[{A:1,f:1,ph:90}],ink:'b2'},{name:'180°',note:'starts at 0, falling, 1/2 cycle along',parts:[{A:1,f:1,ph:180}],ink:'b3'}],axis:'time'})},
/* one cable; the slider is time, from t to t + T. The front moves one wavelength in one period. */
ch2_lam:function(){var k=8,host=ch2_h('lam'),F=ch2_NL.box(host,{max:620,title:'A wave moves along a cable. From time t to one period later its front moves forward by one wavelength.'},function(W){var G=ch2_G,x0=10,lam=(W-50)/4,y=84,f0=x0+3*lam,f1=f0+lam*k/8,s='',N=160,d='',fr=['0','1/8','1/4','3/8','1/2','5/8','3/4','7/8','1'][k];
    for(var i=0;i<=N;i++){var x=x0+(f1-x0)*i/N;d+=(i?'L':'M')+x.toFixed(1)+' '+(y-30*Math.sin(2*Math.PI*(f1-x)/lam)).toFixed(1)}
    s+=G.T(x0,24,'The cable at time t'+(k?' + '+(k===8?'T':fr+' T'):''),'b')+G.P('M'+x0+' '+y+'H'+(W-4)+'m-5 -3l5 3l-5 3','net-line-ax')+G.G('wave',G.P(d,'net-line-sig'))+G.G('front','<circle cx="'+f1+'" cy="'+y+'" r="6" class="net-line-dot"/>');
    s+=G.P('M'+f0+' 44V152M'+f1+' '+(y+8)+'V152','net-line-tk')+G.T(f0,40,'front at time t','s','end')+(k?G.span(f0,f1,146,k===8?'one wavelength':k>4?fr:'','lam',true):'')+G.T(W-8,192,'distance along the cable','s','end');return {h:200,s:s}});
  var d=document.createElement('label');d.className='ch2-range';d.innerHTML='<span>Time</span><input type="range" min="0" max="8" step="1" value="8" aria-label="Time, from t to one period later"><output>t + T</output>';F.host.parentNode.insertBefore(d,F.host.nextSibling);
  var r=d.querySelector('input'),o=d.querySelector('output');r.oninput=function(){k=+r.value;o.textContent=k===8?'t + T':k?'t + '+k+'/8 T':'t';r.setAttribute('aria-valuetext',o.textContent);F.redraw()}},
ch2_dom:function(){ch2_NL.sine(ch2_h('dom'),{T:1,amp:56,max:600,title:'Three signals in the time domain: a constant 15 volts, 10 volts at 8 Hz and 5 volts at 16 Hz',rows:[{name:'Time domain, one second',max:15,each:true,parts:[{A:15,f:0,ph:90},{A:10,f:8},{A:5,f:16}]}],axis:'time'});
  ch2_NL.spectrum(ch2_h('dom2'),{lines:[[0,15],[8,10],[16,5]],lo:-1.2,hi:19,colors:true,peak:'15 V',unit:'Hz',max:600,h:104,title:'The same three signals in the frequency domain: spikes at 0, 8 and 16 Hz'})},
ch2_comp:function(){var P=[{A:1.27,f:3},{A:.42,f:9},{A:.14,f:27}],W=ch2_h('comp'),F;W.innerHTML='<div></div><div></div>';
  function draw(n){var p=P.slice(0,n);ch2_NL.sine(W.firstChild,{T:1,amp:44,max:600,title:'The sum of '+n+' sine waves beside the wanted square wave',rows:[{name:n===1?'One sine wave':n===2?'The sum of two':'The sum of three',max:1.27,square:3,parts:p},{name:'The parts',max:1.27,each:true,amp:34,parts:p}]});
   ch2_NL.spectrum(W.lastChild,{lines:p.map(function(x){return [x.f/3,x.A]}),A:1.27,lo:0,hi:10,colors:true,ticks:[[1,'f'],[3,'3f'],[9,'9f']],h:62,max:600,title:'Spectrum with '+n+' spikes'});
   ch2_choice(W.firstChild.querySelector('figure'),['f','f + 3f','f + 3f + 9f'],n-1,function(i){draw(i+1)})}
  draw(3)},
ch2_bw:function(){var l=[];for(var f=1000;f<=5000;f+=500)l.push([f,10-Math.abs(f-3000)/400]);
  ch2_NL.spectrum(ch2_h('bw'),{lines:l,A:10,ticks:[1000,5000],lo:400,hi:5700,bw:'5000 − 1000 = 4000 Hz',unit:'Hz',h:84,max:600,title:'Spectrum of a periodic signal: separate spikes from 1000 to 5000 Hz'});
  ch2_NL.spectrum(ch2_h('bw2'),{area:[[1000,5],[2800,10],[3200,10],[5000,5]],ticks:[1000,5000],lo:400,hi:5700,bw:'5000 − 1000 = 4000 Hz',unit:'Hz',h:84,max:600,title:'Spectrum of a nonperiodic signal: a continuous area from 1000 to 5000 Hz'})},
ch2_bww:function(){ch2_NL.spectrum(ch2_h('bww'),{lines:[[100,10],[300,10],[500,10],[700,10],[900,10]],peak:'10 V',bw:'900 − 100 = 800 Hz',unit:'Hz',h:76,max:600,title:'Five spikes of 10 volts at 100, 300, 500, 700 and 900 Hz'});
  ch2_NL.spectrum(ch2_h('bww2'),{area:[[40,0],[140,20],[240,0]],peak:'20 V',bw:'100 below + 100 above = 200 kHz',unit:'kHz',h:84,max:600,title:'A triangle from 40 to 240 kHz with its peak of 20 volts at 140 kHz'})},
ch2_att:function(){ch2_NL.box(ch2_h('att'),{max:620,title:'A signal is sent, arrives weaker after the cable, and is made larger by an amplifier'},function(W){var G=ch2_G,w=Math.min(120,W*.25),xs=[6,(W-w)*.52,W-w-6],a=[34,15,34],n=['Sent','Attenuated','Amplified'],s='',fn=function(t){return (.35+.65*t)*Math.sin(2*Math.PI*3*t)};
  xs.forEach(function(x,i){s+=G.T(x+w/2,18,n[i],'b','middle')+G.G('pt:'+(i+1),G.P(ch2_curve(x,x+w,66,a[i],fn),'net-line-sig'))+G.P('M'+x+' 66H'+(x+w),'net-line-ax')+G.P('M'+(x+w/2)+' 106V138','net-line-tk')+'<circle cx="'+(x+w/2)+'" cy="142" r="5" class="net-line-dot"/>'});
  var m=(xs[1]+xs[2])/2+w/2;s+=G.P('M'+(xs[0]+w/2)+' 142H'+(xs[2]+w/2),'net-line-br')+'<path d="M'+(m-24)+' 118V166L'+(m+24)+' 142z" class="ch2-soft"/>'+G.T(m,186,'amplifier','s','middle')+G.T((xs[0]+xs[1]+w)/2,164,'cable','s','middle');
  return {h:194,s:s}})},
ch2_dist:function(){var a=[{A:1,f:3},{A:.42,f:9}],b=[{A:1,f:3,d:0},{A:.42,f:9,d:-.052}];
  ch2_NL.sine(ch2_h('dist'),{T:1,amp:38,max:620,title:'At the sender two sine waves add up to a squarish signal. At the receiver one of them has shifted and the sum has a different shape.',rows:[{name:'Sent',max:1.1,parts:a},{name:'Its parts at the sender',note:'in step',max:1.1,each:true,parts:a,amp:30},{name:'Received',max:1.3,parts:b,ink:'b3'},{name:'Its parts at the receiver',note:'the faster one is ahead',max:1.1,each:true,parts:b,amp:30}]})},
ch2_noise:function(){ch2_NL.box(ch2_h('noise'),{max:620,title:'The transmitted signal, the noise picked up on the way, and the received sum'},function(W){var G=ch2_G,x0=12,x1=W-14,s='',sig=function(t){return .72*Math.sin(2*Math.PI*4*t)},nz=function(t){var q=.1*Math.sin(97*t)+.09*Math.sin(151*t+1)+.07*Math.sin(233*t);return q+.75*Math.exp(-Math.pow((t-.56)/.014,2))-.3*Math.exp(-Math.pow((t-.6)/.012,2))};
  [['Sent',sig,''],['Noise',nz,' net-line-b3'],['Received = sent + noise',function(t){return sig(t)+nz(t)},'']].forEach(function(r,i){var y=66+i*112;s+=G.T(x0,y-46,r[0],'b')+G.P('M'+x0+' '+y+'H'+(W-4)+'m-5 -3l5 3l-5 3','net-line-ax')+G.G('wave:'+(i+1),G.P(ch2_curve(x0,x1-8,y,34,r[1]),'net-line-sig'+r[2]))});
  return {h:340,s:s}})},
ch2_lev:function(){ch2_NL.multi(ch2_h('lev'),{max:620,title:'Above, eight steps with two levels carry 8 bits in one second. Below, eight steps with four levels carry 16 bits.',signals:[{n:2,levels:[1,0,1,1,0,0,0,1],labels:'10110001'.split(''),note:'8 bits in 1 s'},{n:4,levels:[3,2,1,1,0,0,0,2],labels:['11','10','01','01','00','00','00','10'],note:'16 bits in 1 s'}]})},
ch2_len:function(){ch2_NL.box(ch2_h('len'),{max:620,title:'200 metres of cable at one instant: one bit at 1 Mbps, two bits at 2 Mbps, ten bits at 10 Mbps'},function(W){var G=ch2_G,x0=8,x1=W-8,s='';[[1,'1 Mbps','200 m per bit','1'],[2,'2 Mbps','100 m per bit','10'],[10,'10 Mbps','20 m per bit','1011000101']].forEach(function(r,i){var y=34+i*84,u=(x1-x0)/r[0];s+=G.T(x0,y-8,r[1],'b')+G.T(x1,y-8,r[2],'s','end');
   for(var k=0;k<r[0];k++)s+=G.G('len:'+(i+1),G.R(x0+k*u+1,y,u-2,34,'net-line-u'+(r[3][k]==='1'?0:1),3)+G.T(x0+(k+.5)*u,y+23,r[3][k],'b','middle'))});
  return {h:270,s:s+G.span(x0,x1,248,'200 m of cable','cable',true)}})},
/* what a 3 kHz channel lets through: the fastest wave, two steps to a cycle, and the bits each step carries */
ch2_nyq:function(){var V={2:[1,0,0,1,1,0],4:[3,0,1,3,2,0],8:[7,1,4,0,6,3],16:[15,2,9,4,12,0]},host=ch2_h('nyq');
  function draw(L){var F=ch2_NL.box(host,{max:620,title:'One millisecond of a 3 kHz channel: the fastest wave has 3 cycles, so 6 steps, each carrying '+Math.log2(L)+' bits'},function(W){var G=ch2_G,x0=12,x1=W-16,u=(x1-x0)/6,s='',y=78,yb=236,H=74,b=Math.log2(L),lv=function(v){return yb-H*v/(L-1)};
    s+=G.T(x0,18,'The fastest wave it passes: 3 kHz','b')+G.P('M'+x0+' '+y+'H'+(W-4)+'m-5 -3l5 3l-5 3','net-line-ax')+G.G('wave',G.P(ch2_curve(x0,x1,y,28,ch2_sin(3)),'net-line-sig net-line-b2'))+G.G('pair',G.R(x0,y-40,2*u,80,'net-line-none',4)+G.T(x0+.5*u,y+18,'high','b','middle')+G.T(x0+1.5*u,y-10,'low','b','middle'));
    s+=G.T(x0,144,'Its steps, with '+L+' levels','b');for(var i=0;i<=6;i++)s+=G.P('M'+(x0+i*u)+' 46V126M'+(x0+i*u)+' 154V'+(yb+30),'net-line-tk');
    s+=G.P('M'+x0+' '+(yb+8)+'H'+(W-4)+'m-5 -3l5 3l-5 3','net-line-ax')+G.G('steps',G.P('M'+V[L].map(function(v,i){return (x0+i*u).toFixed(1)+' '+lv(v).toFixed(1)+'H'+(x0+(i+1)*u).toFixed(1)}).join('L'),'net-line-sig')+V[L].map(function(v,i){return G.T(x0+(i+.5)*u,yb+28,('0000'+v.toString(2)).slice(-b),'b mono','middle')}).join(''));
    s+=G.T((x0+x1)/2,yb+56,'6 steps × '+b+(b>1?' bits':' bit')+' = '+6*b+' bits in 1 ms = '+6*b+' kbps','b','middle');return {h:yb+66,s:s}});
   ch2_choice(F.fig,['2 levels','4','8','16'],[2,4,8,16].indexOf(L),function(i){draw([2,4,8,16][i])})}
  draw(4)},
/* levels share a fixed height; noise strips of one eighth of it (SNR 63): clear, touching, overlapping */
ch2_nlev:function(){var host=ch2_h('nlev'),O=[4,8,16],SQ={4:[3,1,2,0,3,0,2,1],8:[7,2,5,0,6,3,1,4],16:[15,4,10,1,13,7,2,9]};
  function draw(L){var F=ch2_NL.box(host,{max:620,title:L+' levels in a fixed height. Each has a strip of noise one eighth of the height. '+(L<8?'The strips are clear of each other.':L===8?'The strips just touch.':'The strips overlap.')},function(W){var G=ch2_G,x0=12,x1=W-12,top=44,H=256,st=H/8,s='',Y=function(i){return top+H-(i+.5)*H/L};
    s+=G.T(x0,22,L+' levels in the same height','b')+G.T(x1,22,L<8?'clear space':L===8?'just touching':'overlapping','b','end');var z='';
    for(var i=0;i<L;i++)z+='<rect x="'+x0+'" y="'+(Y(i)-st/2).toFixed(1)+'" width="'+(x1-x0)+'" height="'+st+'" class="'+(L>8?'ch2-strip2':'ch2-strip')+'"/>'+G.P('M'+x0+' '+Y(i).toFixed(1)+'H'+x1,'net-line-mid');
    s+=G.G('strip',z);if(L<8)for(i=0;i<L-1;i++)s+=G.G('gap',G.R(x0,Y(i+1)+st/2,x1-x0,Y(i)-Y(i+1)-st,'net-line-none'));
    var d='',n=8,u=(x1-x0)/n,N=26;SQ[L].forEach(function(v,k){for(var j=0;j<=N;j++){var t=k*37+j,q=(Math.sin(t*2.3)+Math.sin(t*5.1+k)+Math.sin(t*8.7+2))/3;d+=(d?'L':'M')+(x0+(k+j/N)*u).toFixed(1)+' '+(Y(v)-q*st*.5).toFixed(1)}});
    s+=G.G('trace',G.P(d,'net-line-sig net-line-ik',' style="stroke-width:1.5"'));
    return {h:top+H+32,s:s+G.T(x0,top+H+24,'strip: reach of the noise','s')+G.T(x1,top+H+24,'time','s','end')}});
   ch2_choice(F.fig,['4 levels','8','16'],O.indexOf(L),function(i){draw(O[i])})}
  draw(8)},
ch2_cap:function(){var S=[3,15,63,255],i=2,host=ch2_h('cap'),F=ch2_NL.box(host,{max:620,title:'Nyquist rate for 2, 4, 8 and 16 levels on a 1 MHz channel, against the Shannon ceiling'},function(W){var G=ch2_G,c=ch2_NL.shannon({B:1,snr:S[i]}).C,x0=56,yb=250,X=(W-x0-10)/4,Y=function(m){return yb-m*25},s=G.T(2,14,'Mbps','s');
   [0,2,4,6,8].forEach(function(m){s+=G.T(x0-10,Y(m)+5,String(m),'s','end')+G.P('M'+x0+' '+Y(m)+'H'+(W-8),'net-line-mid')});
   [2,4,8,16].forEach(function(L,k){var r=ch2_NL.nyquist({B:1,L:L}).rate,x=x0+k*X+X*.2;s+=G.G('bar:'+L,G.R(x,Y(r),X*.6,r*25,r<=c+1e-9?'ch2-soft':'ch2-over',3))+G.T(x+X*.3,Y(r)-8,r+(r>c+1e-9&&X>70?', too fast':''),'b ko','middle')+G.T(x+X*.3,yb+20,'L = '+L,'b','middle')});
   s+=G.P('M'+x0+' '+yb+'H'+(W-8),'net-line-ax')+G.G('ceil',G.P('M'+x0+' '+Y(c)+'H'+(W-8),'ch2-ceil'))+G.T(x0+4,Y(c)-7,(W<420?'Ceiling: ':'Shannon ceiling: ')+c+' Mbps','b ko');return {h:298,s:s+G.T(W-8,294,'Nyquist rate for each number of levels, B = 1 MHz','s','end')}});
  var d=document.createElement('label');d.className='ch2-range';d.innerHTML='<span>SNR</span><input type="range" min="0" max="3" step="1" value="2" aria-label="Signal-to-noise ratio"><output></output>';F.host.parentNode.insertBefore(d,F.host.nextSibling);
  var r=d.querySelector('input'),o=d.querySelector('output');function say(){o.textContent=S[i];r.setAttribute('aria-valuetext','SNR '+S[i])}say();r.oninput=function(){i=+r.value;say();F.redraw()}},
ch2_uni:function(){ch2_NL.waves(ch2_h('uni'),{bits:'10110',traces:[{code:'unipolar'}],flip:true,amp:44,max:560})},
/* a clock 1/8 too fast reads the wire; every change of level sets it right (opens on the run that fails) */
ch2_sync:function(){var host=ch2_h('sync'),B=['11111111','10110001'];
  function draw(q){var bits=B[q],F=ch2_NL.box(host,{max:620,title:q?'Bits 10110001: the level changes often, the clock is corrected at each change and all eight bits are read correctly':'Eight 1s: the wire stays high and a slightly fast clock reads nine'},function(W){var G=ch2_G,x0=10,x1=W-14,u=(x1-x0)/8,s='',tk=8/9,hi=78,lo=126,out=[],fix=[],t0=0;
    for(var i=0;i<8;i++){if(i===7||bits[i+1]!==bits[i]){for(var k=0;;k++){var t=t0+(k+.5)*tk;if(t>=i+1-1e-9)break;out.push([t,bits[i]])}if(i<7)fix.push(i+1);t0=i+1}}
    s+=G.T(x0,18,'Sent: 8 bits','b');bits.split('').forEach(function(b,i){s+=G.G('sent',G.T(x0+(i+.5)*u,48,b,'net-line-bit','middle'))});for(i=0;i<=8;i++)s+=G.P('M'+(x0+i*u)+' 30V'+(lo+6),'net-line-tk');
    s+=G.P('M'+x0+' '+lo+'H'+(W-3)+'m-5 -3l5 3l-5 3','net-line-ax')+G.G('wire',G.P(ch2_steps(x0,x1,lo,lo-hi,bits.split('').map(Number)),'net-line-sig'));
    var y=236;out.forEach(function(o,i){var x=x0+o[0]*u;s+=G.P('M'+x+' '+(o[1]==='1'?hi+5:lo-5)+'V164M'+x+' 194V'+(y-26),'net-line-br',' style="stroke-dasharray:2 4"')+'<circle cx="'+x+'" cy="'+(o[1]==='1'?hi:lo)+'" r="3.6" class="net-line-dot net-line-o"/>'+G.G('recv',(!q&&i===8?G.R(x-13,y-25,26,26,'net-line-bad',4):'')+G.T(x,y-6,o[1],'net-line-bit','middle'))});
    fix.forEach(function(f){s+=G.G('fix','<circle cx="'+(x0+f*u)+'" cy="'+((hi+lo)/2)+'" r="5.5" class="net-line-dot"/>')});
    var lab='Read by a slightly fast clock: '+out.length+' bits';s+=G.T(x0,184,lab,'b');
    s+=G.T(x0,y+26,q?'● the level changes: the clock is set right':'Nothing changes, so nothing corrects the clock.','s');return {h:y+36,s:s}});
   ch2_choice(F.fig,['A long run','Bits that change'],q,draw)}
  draw(0)},
/* the receiver's running average of the wire, and the distance left between signal and average */
ch2_base:function(){var host=ch2_h('base'),B=['101010101010','101111111111'];
  function draw(q){var bits=B[q],n=12,F=ch2_NL.box(host,{max:620,title:q?'A long run of 1s: the average climbs toward the signal and the distance almost disappears':'Mixed bits: the average stays near the middle'},function(W){var G=ch2_G,x0=24,x1=W-14,u=(x1-x0)/n,hi=64,lo=184,s='',Y=function(v){return lo-v*(lo-hi)},a=.5,d='',i,j;
    bits.split('').forEach(function(b,i){s+=G.T(x0+(i+.5)*u,24,b,'net-line-bit','middle')});for(i=0;i<=n;i++)s+=G.P('M'+(x0+i*u)+' 34V'+(lo+8),'net-line-tk');
    s+=G.P('M'+x0+' '+lo+'H'+(W-3)+'m-5 -3l5 3l-5 3','net-line-ax')+G.T(x0-8,hi+5,'V','s','end')+G.T(x0-8,lo+5,'0','s','end')+G.P(ch2_steps(x0,x1,lo,lo-hi,bits.split('').map(Number)),'net-line-sig');
    for(i=0;i<n;i++)for(j=0;j<=10;j++){if(j)a+=(+bits[i]-a)*(1-Math.exp(-.022));d+=(d?'L':'M')+(x0+(i+j/10)*u).toFixed(1)+' '+Y(a).toFixed(1)}
    s+=G.G('base',G.P(d,'ch2-ceil')+G.T(x0+u*1.1,Y(.5)-12,'baseline','b ko'));var last=+bits[n-1],xm=x1-u*.5,ya=Y(a),yb=Y(last);s+=G.G('margin',G.P('M'+xm+' '+(yb+(last?3:-3))+'V'+(ya+(last?-3:3)),'net-line-br',' style="stroke-width:5"'));
    return {h:lo+38,s:s+G.T(x0,lo+30,q?'Distance left (thick bar): almost none.':'Distance left (thick bar): plenty.','b')}});
   ch2_choice(F.fig,['Mixed bits','A long run of 1s'],q,draw)}
  draw(1)},
ch2_elem:function(){ch2_NL.box(ch2_h('elem'),{max:620,title:'Four ways to carry bits: one per signal element, half, two, and four thirds'},function(W){var G=ch2_G,bw=(W-16)/2,H=176,s='',C=[['a','r = 1','1 element, 1 bit',['1','0','1'],[[-1],[1],[-1]]],['b','r = 1/2','2 elements, 1 bit',['1','0','1'],[[-1,1],[1,-1],[-1,1]]],['c','r = 2','1 element, 2 bits',['11','01','11'],[[1],[-1],[1]]],['d','r = 4/3','3 elements, 4 bits',['1101'],[[1,-1,0]]]];
  C.forEach(function(c,i){var bx=2+(i%2)*(bw+12),Y=2+Math.floor(i/2)*(H+12),x=bx+16,w=bw-32,u=w/c[3].length,L=[].concat.apply([],c[4]);s+=G.G('case:'+c[0],G.R(bx,Y,bw,H,'ch2-box',8)+G.T(x,Y+25,c[0]+'.  '+c[1],'b')+G.T(x,Y+H-12,c[2],'s'))+G.P('M'+x+' '+(Y+102)+'H'+(x+w),'net-line-ax');
   c[3].forEach(function(b,k){s+=G.T(x+(k+.5)*u,Y+56,b,'b mono','middle')});for(var k=0;k<=c[3].length;k++)s+=G.P('M'+(x+k*u)+' '+(Y+42)+'V'+(Y+140),'net-line-tk');s+=G.P(ch2_steps(x,x+w,Y+102,26,L),'net-line-sig')});
  return {h:2*H+18,s:s}})},
ch2_nrz:function(){ch2_NL.waves(ch2_h('nrz'),{bits:'01001110',traces:[{code:'nrzl'},{code:'nrzi',ink:'b2'}],flip:true,amp:30,max:620,legend:'● the level flips at the start: 1 &nbsp;&nbsp; ○ it stays: 0'})},
ch2_man:function(){ch2_NL.waves(ch2_h('man'),{bits:'010011',traces:[{code:'rz'},{code:'manchester',mid:true,ink:'b2'}],flip:true,amp:32,max:620})},
ch2_dm:function(){ch2_NL.waves(ch2_h('dm'),{bits:'010011',traces:[{code:'manchester',mid:true},{code:'dmanchester',ink:'b2'}],flip:true,amp:30,max:620,legend:'● a change at the start: 0 &nbsp;&nbsp; ○ no change at the start: 1'})},
ch2_ami:function(){ch2_NL.waves(ch2_h('ami'),{bits:'010010',traces:[{code:'ami'},{code:'pseudo',ink:'b2'}],flip:true,amp:32,max:620})},
ch2_which:function(){ch2_NL.waves(ch2_h('which'),{bits:'0101011001',traces:[{id:'q',name:'Which code?',levels:[0,1,0,-1,0,1,-1,0,0,1],perBit:true},{code:'nrzl',ink:'b2'}],amp:30,max:620})},
ch2_all:function(){var F=ch2_NL.waves(ch2_h('all'),{bits:'01000011',traces:[{code:'nrzl'},{code:'nrzi'},{code:'manchester',ink:'b2'},{code:'dmanchester',ink:'b2'},{code:'ami',ink:'b3'}],flip:true,flat:true,marks:false,amp:16,max:620,legend:'NRZ-I and Differential Manchester start high. The last AMI pulse before the row was negative.'});
  ch2_choice(F.fig,['Mixed','All 0s','All 1s'],0,function(i){F.set({bits:['01000011','00000000','11111111'][i]})})},
/* the paper procedure: pick a code, draw it up to the chosen bit, with the reason for that bit */
ch2_draw:function(){var host=ch2_h('draw'),C=[['nrzl','NRZ-L'],['nrzi','NRZ-I'],['manchester','Manchester'],['dmanchester','Differential'],['ami','AMI']],B='011001',c=3,k=6;host.innerHTML='<div></div><label class="ch2-range"><span>Bit</span><input type="range" min="1" max="6" step="1" value="6" aria-label="Draw up to bit"><output>6 of 6</output></label><p class="ch2-why" aria-live="polite"></p>';
  var r=host.querySelector('input'),o=host.querySelector('output'),y=host.querySelector('.ch2-why');
  function draw(){var id=C[c][0],F=ch2_NL.waves(host.firstChild,{bits:B,traces:[{code:id}],upto:k,amp:40,max:560}),q=ch2_NL.encode({code:id,bits:B}).steps[k-1].why;ch2_choice(F.fig,C.map(function(x){return x[1]}),c,function(i){c=i;draw()});
   if(id==='ami')q=q.replace(/low/g,'negative').replace(/high/g,'positive');o.textContent=k+' of 6';r.setAttribute('aria-valuetext','bit '+k+' of 6');y.innerHTML='<b>Bit '+k+' is '+B[k-1]+'.</b> '+q}
  r.oninput=function(){k=+r.value;draw()};draw()},
ch2_dec:function(){ch2_NL.waves(ch2_h('dec'),{hide:true,numbers:true,amp:26,max:620,title:'Three waveforms of eight bits: NRZ-I, Differential Manchester and AMI',traces:[{id:'a',name:'NRZ-I',note:'low before bit 1',levels:[1,1,1,-1,1,1,1,-1],perBit:true,zero:false,answer:'10011001'},{id:'b',name:'Differential Manchester',note:'low before bit 1',levels:[-1,1,1,-1,1,-1,1,-1,1,-1,-1,1,-1,1,-1,1],ink:'b2',answer:'11000100'},{id:'c',name:'AMI',levels:[0,1,-1,1,0,0,0,-1],perBit:true,ink:'b3',answer:'01110001'}]})},
ch2_b45:function(){ch2_NL.box(ch2_h('b45'),{max:620,title:'Data 0100 0000 0001 becomes 01010 11110 01001 and is then sent with NRZ-I'},function(W){var G=ch2_G,E=ch2_NL.enc4b5b({bits:'010000000001'}),x0=10,w=W-22,s='',L=ch2_NL.encode({code:'nrzi',bits:E.bits}).levels;
  s+=G.T(x0,16,'Data, groups of 4','b');E.groups.forEach(function(g,i){var u=w/3,x=x0+i*u;s+=G.G('in',G.R(x+3,26,u-6,30,'net-line-u1',4)+G.T(x+u/2,46,g.split('').join(' '),'b mono','middle'))+G.P('M'+(x+u/2)+' 58V82m-4 -6l4 6l4 -6','net-line-br')+G.G('out',G.R(x+3,108,u-6,30,'net-line-u0',4))});
  s+=G.T(x0,102,'After 4B/5B, groups of 5','b');E.bits.split('').forEach(function(b,i){s+=G.T(x0+(i+.5)*w/15,128,b,'b mono','middle')});
  s+=G.T(x0,166,'On the wire, NRZ-I','b');for(var i=0;i<=15;i++)s+=G.P('M'+(x0+i*w/15)+' 142V250','net-line-tk');s+=G.P('M'+x0+' 212H'+(W-3)+'m-5 -3l5 3l-5 3','net-line-ax')+G.G('tr:nrzi',G.P('M'+(x0-8)+' 184H'+x0+(function(){var d='',p=1;for(var i=0;i<15;i++){var v=L[2*i];if(v!==p)d+='V'+(212-28*v);d+='H'+(x0+(i+1)*w/15).toFixed(1);p=v}return d})(),'net-line-sig'));
  return {h:258,s:s}})},
ch2_t45:function(){var N=ch2_NL,F=FIGK.figure(ch2_h('t45'),{max:620,html:'<div class="ch2-two"></div>'}),k=Object.keys(N.B45).sort(),names={Q:'Quiet',I:'Idle',H:'Halt',J:'Start 1',K:'Start 2',T:'End',S:'Set',R:'Reset'};F.cap.hidden=true;
  F.fig.querySelector('.ch2-two').innerHTML='<table class="ch2-t45"><tr><th>Data</th><th>Sent as</th></tr>'+k.map(function(d){return '<tr><td data-ln="d:'+d+'">'+d+'</td><td data-ln="d:'+d+'">'+N.B45[d]+'</td></tr>'}).join('')+'</table><table class="ch2-t45" style="align-self:start"><tr><th>Control</th><th>Sent as</th></tr>'+Object.keys(N.CTRL).map(function(c){return '<tr><td data-ln="ctl">'+c+' '+names[c]+'</td><td data-ln="ctl">'+N.CTRL[c]+'</td></tr>'}).join('')+'</table>'},
ch2_modem:function(){ch2_NL.box(ch2_h('modem'),{max:620,title:'Computer A, its modem, the telephone network, a second modem, computer B'},function(W){var G=ch2_G,s='',b=Math.min(96,W*.25),xs=[4,W-b-4],m=W/2;
  xs.forEach(function(x,i){var c=x+b/2;s+=G.G('node:'+'AB'[i],G.R(x,262,b,40,'ch2-box',6)+G.T(c,287,(W>460?'Computer ':'')+'AB'[i],'b','middle'))+G.P('M'+c+' 262V218','net-line-br')+G.T(c+(i?-8:8),246,'01101','b mono',i?'end':'start')+G.R(x,180,b,38,'ch2-soft',6)+G.T(c,204,'Modem','b','middle')+G.P('M'+c+' 180V148','net-line-br')+G.G('ana',G.P(ch2_curve(c-30,c+30,128,15,ch2_sin(3)),'net-line-sig net-line-b2'))+G.P('M'+c+' 106V88','net-line-br')+G.R(x,48,b,40,'ch2-box',6)+G.T(c,64,'telephone','s','middle')+G.T(c,80,'office','s','middle')});
  s+='<ellipse cx="'+m+'" cy="68" rx="'+(W*.115)+'" ry="30" class="ch2-box"/>'+G.T(m,73,'network','s','middle');[[xs[0]+b,m-W*.115],[m+W*.115,xs[1]]].forEach(function(p){s+=G.P('M'+p[0]+' 68H'+p[1],'net-line-br')+G.G('dig',G.P(ch2_steps(p[0]+5,p[1]-5,42,9,[1,-1,1,1,-1]),'net-line-sig'))});
  return {h:308,s:s+G.T(m,22,'digital','s','middle')+G.T(m,132,'analog, on the home line','s','middle')}})},
ch2_dev:function(){ch2_NL.box(ch2_h('dev'),{max:620,title:'A link from a laptop through a hub, a repeater and a media converter to a fibre'},function(W){var G=ch2_G,s='',D=[['nic','NIC','in the laptop'],['hub','Hub','copies to every port'],['rep','Repeater','makes a fresh signal'],['mc','Media converter','copper to light'],['sw','L1 switch','joins a port to a port']],M=['UTP copper, RJ-45 plug','UTP copper, the signal is weak','copper, clean again','fibre, SC or ST plug'],bw=Math.min(190,W*.5);
  D.forEach(function(d,i){var y=4+i*76;s+=G.G('d:'+d[0],G.R(4,y,bw,44,'ch2-box',7)+G.T(4+bw/2,y+19,d[1],'b','middle')+G.T(4+bw/2,y+36,d[2],'s','middle'));if(i<4)s+=G.P('M'+(4+bw/2)+' '+(y+44)+'V'+(y+76),i===3?'net-line-sig net-line-b2':'net-line-br')+G.T(14+bw/2,y+65,M[i],'s');
   var x=bw+26,w=Math.min(150,W-x-10),q=[1,1,.35,1,1][i];s+=i===4?'':G.P(i===3?ch2_curve(x,x+w,y+24,13,ch2_sin(9)):ch2_steps(x,x+w,y+24,15*(i===1?.5:1),[1,-1,1,1,-1,-1,1]),'net-line-sig'+(i===3?' net-line-b2':''))});
  return {h:358,s:s}})},
ch2_mux:function(){ch2_NL.box(ch2_h('mux'),{max:620,title:'Without multiplexing four pairs need four links. With it one link carries four channels.'},function(W){var G=ch2_G,s='',L=14,Rr=W-14;
  function ends(y,k){return '<circle cx="'+L+'" cy="'+y+'" r="11" class="net-line-u'+k+'"/>'+G.T(L,y+5,String(k+1),'b','middle')+'<circle cx="'+Rr+'" cy="'+y+'" r="11" class="net-line-u'+k+'"/>'+G.T(Rr,y+5,String(k+1),'b','middle')}
  s+=G.T(2,14,'Four pairs, four links','b');for(var i=0;i<4;i++){var y=38+i*30;s+=ends(y,i)+G.G('four',G.P('M'+(L+12)+' '+y+'H'+(Rr-12),'net-line-sig'+(i?' net-line-b'+(i+1):'')))}
  s+=G.T(2,186,'Four pairs, one link','b');var a=W*.24,b=W*.76;for(i=0;i<4;i++){y=210+i*30;s+=ends(y,i)+G.P('M'+(L+12)+' '+y+'H'+a+'M'+b+' '+y+'H'+(Rr-12),'net-line-sig'+(i?' net-line-b'+(i+1):''))+G.G('one',G.R(a+36,232+i*11.5,b-a-72,11.5,'net-line-u'+i))}
  s+=G.G('mux','<path d="M'+a+' 198L'+(a+36)+' 222V288L'+a+' 312z" class="ch2-box"/>')+G.T(a+18,330,'MUX','s','middle')+'<path d="M'+b+' 198L'+(b-36)+' 222V288L'+b+' 312z" class="ch2-box"/>'+G.T(b-18,330,'DEMUX','s','middle')+G.T(W/2,224,W<420?'4 channels':'1 link, 4 channels','b','middle');
  return {h:338,s:s}})},
ch2_fdm:function(){ch2_NL.box(ch2_h('fdm'),{max:620,title:'Three voices of 0 to 4 kHz are shifted to 20 to 24, 24 to 28 and 28 to 32 kHz and added on the link'},function(W){var G=ch2_G,s='',n=3,lw=W*.22,x2=W*.46,u=(W-x2-16)/3,hump=function(x,w,y,k){return '<path d="M'+x+' '+y+'V'+(y-18)+'L'+(x+w/2)+' '+(y-30)+'L'+(x+w)+' '+(y-18)+'V'+y+'z" class="net-line-u'+k+'"/>'};
  s+=G.T(4,16,'Each voice','b')+G.T(x2,16,'After its modulator','b');for(var i=0;i<n;i++){var y=64+i*64;s+=G.G('ch:'+(i+1),hump(8,u,y,i))+G.P('M4 '+y+'H'+(lw+26),'net-line-ax')+G.T(8,y+16,'0','s')+G.T(8+u,y+16,'4 kHz','s','middle')+
    G.P('M'+(lw+32)+' '+(y-10)+'H'+(x2-14)+'m-6 -4l6 4l-6 4','net-line-br')+G.G('ch:'+(i+1),hump(x2+i*u,u,y,i))+G.P('M'+x2+' '+y+'H'+(W-4),'net-line-ax')+G.T(x2+i*u,y+16,String(20+4*i),'s','middle')+G.T(x2+(i+1)*u,y+16,String(24+4*i),'s','middle')}
  var yb=282;s+=G.T(x2,232,'On the link, all at once','b');for(i=0;i<n;i++)s+=G.G('ch:'+(i+1),hump(x2+i*u,u,yb,i));[20,24,28,32].forEach(function(f,i){s+=G.T(x2+i*u,yb+16,String(f),'s','middle')});s+=G.P('M'+x2+' '+yb+'H'+(W-4),'net-line-ax')+G.T(W-4,yb+34,'Frequency (kHz)','s','end');return {h:322,s:s}})},
ch2_guard:function(){var g=10,host=ch2_h('guard'),F;host.innerHTML='<div></div><label class="ch2-range"><span>Guard band</span><input type="range" min="5" max="25" step="5" value="10" aria-label="Guard band in kHz"><output>10 kHz</output></label>';
  function draw(){ch2_NL.bands(host.firstChild,{n:5,b:100,guard:g,max:620,total:'5 × 100 + 4 × '+g+' = '+ch2_NL.fdm({n:5,b:100,guard:g}).total+' kHz',title:'Five channels of 100 kHz with four guard bands of '+g+' kHz'})}draw();
  var r=host.querySelector('input'),o=host.querySelector('output');r.oninput=function(){g=+r.value;o.textContent=g+' kHz';r.setAttribute('aria-valuetext',g+' kHz');draw()}},
ch2_wdm:function(){ch2_NL.box(ch2_h('wdm'),{max:620,title:'Three beams of different wavelengths meet in a prism, share one fibre and are separated by a second prism'},function(W){var G=ch2_G,s='',a=W*.3,b=W*.7,y=120;
  [0,1,2].forEach(function(i){var yy=50+i*70,c='net-line-sig net-line-'+['ik','b2','b3'][i].replace('ik','b1');s+=G.G('lam:'+(i+1),G.P('M26 '+yy+'L'+(a+6)+' '+y,c))+G.P('M'+(b-6)+' '+y+'L'+(W-26)+' '+yy,c)+G.T(20,yy+5,'λ'+'₁₂₃'[i],'b','end')+G.T(W-20,yy+5,'λ'+'₁₂₃'[i],'b')});
  s+=G.G('pr:1','<path d="M'+a+' 66L'+(a+46)+' 172H'+(a-46)+'z" class="ch2-soft"/>')+G.G('pr:2','<path d="M'+b+' 66L'+(b+46)+' 172H'+(b-46)+'z" class="ch2-soft"/>')+G.G('fib',G.P('M'+(a+24)+' '+y+'H'+(b-24),'net-line-br',' style="stroke-width:5"'))+G.T(W/2,106,'λ₁ + λ₂ + λ₃','b','middle')+G.T(W/2,146,'one fibre','s','middle')+G.T(a,192,'multiplexer','s','middle')+G.T(b,192,'demultiplexer','s','middle');return {h:214,s:s}})},
ch2_tdm:function(){var n=3,host=ch2_h('tdm');host.innerHTML='<div></div><label class="ch2-range"><span>Inputs</span><input type="range" min="2" max="6" step="1" value="3" aria-label="Number of inputs"><output>3</output></label>';
  function draw(){ch2_NL.tdm(host.firstChild,{max:620,inputs:'ABCDEF'.slice(0,n).split('').map(function(l){return {name:l,units:[l+'1',l+'2',l+'3']}}),T:'1 ms',slot:'one slot, 1/'+n+' ms',title:n+' inputs send one bit per millisecond; the link sends all '+n+' in the same millisecond'})}draw();
  var r=host.querySelector('input'),o=host.querySelector('output');r.oninput=function(){n=+r.value;o.textContent=n;draw()}},
/* one second, opened to one frame, opened to one slot: every duration is a division of the line above */
ch2_tdmn:function(){ch2_NL.box(ch2_h('tdmn'),{max:620,title:'One second of the link holds 100 frames. One frame of 10 milliseconds holds 4 slots. One slot of 2.5 milliseconds holds 8 bits of 0.3125 milliseconds.'},function(W){var G=ch2_G,x0=6,x1=W-6,w=x1-x0,s='',v=w/5,y1=32,y2=128,y3=264,zoom=function(a,b,y,t,g1,g2){function l(p,q){var X=function(v){return (p+(q-p)*(v-y)/(t-y)).toFixed(1)};return g1?'M'+p+' '+y+'L'+X(g1)+' '+g1+'M'+X(g2)+' '+g2+'L'+q+' '+t:'M'+p+' '+y+'L'+q+' '+t}return G.P(l(a,x0)+l(b,x1),'net-line-br',' style="stroke-dasharray:3 4"')};
  s+=G.T(x0,20,'One second: 100 frames','b');var z='';['Frame 1','Frame 2','Frame 3','…','Frame 100'].forEach(function(t,i){if(i!==3)z+=G.R(x0+i*v+1,y1,v-2,34,'ch2-soft',4);z+=G.T(x0+(i+.5)*v,y1+22,v<84?t.replace('Frame ',''):t,'','middle')});
  s+=G.G('sec',z)+zoom(x0+v+1,x0+2*v-1,y1+36,y2-4);z='';
  'PQRS'.split('').forEach(function(l,i){z+=G.R(x0+i*w/4+1,y2,w/4-2,36,'net-line-u'+i,3)+G.T(x0+(i+.5)*w/4,y2+24,l+'2'+(W>440?', 1 byte':''),'b','middle')});
  s+=G.G('fr',z)+zoom(x0+w/4+1,x0+w/2-1,y2+38,y3-4,y2+46,y2+80)+G.G('frt',G.span(x0,x1,y2+52,'1 frame = 1/100 s = 10 ms','',true));
  z='';'01100101'.split('').forEach(function(b,i){z+=G.R(x0+i*w/8+1,y3,w/8-2,34,'net-line-u1',3)+G.T(x0+(i+.5)*w/8,y3+23,b,'net-line-bit','middle')});
  s+=G.G('slt',z+G.span(x0,x1,y3+50,'1 slot = 10 / 4 = 2.5 ms','',true))+G.G('bit',G.span(x0,x0+w/8,y3+90,'','',true)+G.T(x0+w/8+10,y3+95,W>420?'1 bit = 2.5 / 8 = 0.3125 ms = 1 / 3200 s':'1 bit = 2.5 / 8 = 0.3125 ms','b'));
  return {h:y3+106,s:s}})},
/* the link as the receiver sees it, the output its switch touches at each moment, and what each output gets */
ch2_frb:function(){var host=ch2_h('frb'),B=['In step','One slot late','With framing bits'];
  function draw(q){var L='A1 B1 C1 A2 B2 C2 A3 B3 C3'.split(' '),F=ch2_NL.box(host,{max:620,title:['The receiver is in step: output A gets A1, A2, A3','The receiver is one slot late: output A gets B1, B2, B3, output B gets the C units and output C the A units','Framing bits 1, 0, 1 mark the start of each frame, so every output gets its own units'][q]},function(W){var G=ch2_G,x0=8,x1=W-8,fr=q===2?20:0,cw=(x1-x0-3*fr)/9,s='',col={A:0,B:1,C:2},out={A:[],B:[],C:[]},x=x0,i;
    s+=G.T(x0,20,'Arriving on the link','b')+G.T(x0,94,'The receiver\'s switch touches output','b');
    L.forEach(function(u,i){if(fr&&i%3===0){s+=G.G('fb',G.R(x,30,fr,32,'net-line-fb')+G.T(x+fr/2,51,String([1,0,1][i/3]),'b','middle'));x+=fr}
     s+=G.G('u:'+u,G.R(x+1,30,cw-2,32,'net-line-u'+col[u[0]],3)+G.T(x+cw/2,51,u,'b','middle'));var t=i-(q===1?1:0);if(t>=0){var o='ABC'[t%3];out[o].push(u);s+=G.P('M'+(x+cw/2)+' 102V106','net-line-tk')+G.T(x+cw/2,118,o,'net-line-bit','middle')}else s+=G.T(x+cw/2,118,'…','','middle');x+=cw});
    s+=G.T(x0,154,'What each output gets','b');'ABC'.split('').forEach(function(o,k){var y=166+k*38,ww=Math.min(64,(W-120)/3);s+=G.T(x0+14,y+21,'Output '+o,'b');out[o].forEach(function(u,j){var bad=u[0]!==o;s+=G.G('out',G.R(x0+92+j*(ww+6),y,ww,30,bad?'net-line-bad':'net-line-u'+col[u[0]],3)+G.T(x0+92+j*(ww+6)+ww/2,y+20,u,'b','middle'))})});
    return {h:304,s:s+G.T(x0,298,['Every output gets its own data.','Every output gets somebody else\'s data.','1, 0, 1 at equal distances: each frame starts there.'][q],'b')}});
   ch2_choice(F.fig,B,q,draw)}
  draw(2)},
ch2_t1:function(){ch2_NL.box(ch2_h('t1'),{max:620,title:'One T-1 frame: a framing bit and 24 channels of 8 bits, 193 bits in 125 microseconds'},function(W){var G=ch2_G,s='',x0=6,w=W-12,f=Math.max(24,w*.06),u=(w-f)/4,y=40;
  s+=G.T(x0,22,'One frame','b')+G.G('frame',G.R(x0,y,w,52,'ch2-box',4))+G.G('fb',G.R(x0,y,f,52,'net-line-fb')+G.T(x0+f/2,y+31,'1','b','middle'));
  ['Channel 1','Channel 2','…','Channel 24'].forEach(function(t,i){var x=x0+f+i*u;if(i!==2)s+=G.R(x+1,y+1,u-2,50,'net-line-u'+(i===3?2:i));s+=G.T(x+u/2,y+22,u<80?t.replace('Channel','Ch'):t,'b','middle')+(i!==2?G.T(x+u/2,y+41,'8 bits','s','middle'):'')});
  s+=G.T(x0,y+70,'1 framing bit','s')+G.span(x0,x0+w,y+92,'1 + 24 × 8 = 193 bits in 125 µs','all',true);
  var y2=186,v=w/5;s+=G.T(x0,y2-10,'One second','b');['Frame 1','Frame 2','Frame 3','…','Frame 8000'].forEach(function(t,i){if(i!==3)s+=G.R(x0+i*v+2,y2,v-4,34,'ch2-soft',4);s+=G.T(x0+(i+.5)*v,y2+22,v<80?t.replace('Frame ',''):t,'','middle')});
  return {h:236,s:s}})},
ch2_uneq:function(){var host=ch2_h('uneq'),V=[['Multilevel','Two slow lines are joined first',[[20,0],[20,0],[40],[40],[40]],160,'four inputs of 40 kbps'],['Multiple-slot','The fast line gets two slots per frame',[[50],[25],[25],[25]],125,'five slots of 25 kbps'],['Pulse stuffing','Dummy bits fill the slow line',[[50],[50],[46]],150,'three inputs of 50 kbps']];
  function draw(i){var F=ch2_NL.box(host,{max:600,title:V[i][1]},function(W){var G=ch2_G,s=G.T(4,18,V[i][1],'b'),I=V[i][2],n=I.length,x=W*.56,top=40,h=44,H=n*h;
    I.forEach(function(v,k){var y=top+k*h+h/2;s+=G.T(4,y-5,v[0]+' kbps','b');if(i===0&&k<2){s+=G.P('M4 '+y+'H'+(W*.28),'net-line-br')}else if(i===1&&k===0)s+=G.P('M4 '+y+'H'+(W*.28)+'M'+(W*.34)+' '+(y-9)+'H'+x+'M'+(W*.34)+' '+(y+9)+'H'+x,'net-line-br')+'<path d="M'+(W*.28)+' '+y+'L'+(W*.34)+' '+(y-16)+'V'+(y+16)+'z" class="ch2-soft"/>'+G.T(x-6,y-14,'2 × 25','s','end');
      else if(i===2&&k===2)s+=G.P('M4 '+y+'H'+(W*.22)+'M'+(W*.38)+' '+y+'H'+x,'net-line-br')+G.R(W*.22,y-15,W*.16,30,'ch2-soft',4)+G.T(W*.3,y+5,'+ 4','b','middle')+G.T(x-6,y-6,'50','s','end');else s+=G.P('M4 '+y+'H'+x,'net-line-br')});
    if(i===0){var y0=top+h/2;s+='<path d="M'+(W*.28)+' '+(y0-12)+'L'+(W*.34)+' '+(y0+h/2)+'L'+(W*.28)+' '+(y0+h+12)+'z" class="ch2-soft"/>'+G.P('M'+(W*.34)+' '+(y0+h/2)+'H'+x,'net-line-br')+G.T(x-6,y0+h/2-6,'40','s','end')}
    s+='<path d="M'+x+' '+(top-6)+'L'+(x+40)+' '+(top+20)+'V'+(top+H-20)+'L'+x+' '+(top+H+6)+'z" class="ch2-box"/>'+G.T(x+20,top+H/2+5,'MUX','s','middle')+G.P('M'+(x+40)+' '+(top+H/2)+'H'+(W-4)+'m-6 -4l6 4l-6 4','net-line-br')+G.T(x+48,top+H/2-10,V[i][3]+' kbps','b');
    return {h:top+5*h+28,s:s+G.T(4,top+5*h+18,'The frame sees '+V[i][4]+'.','s')}});ch2_choice(F.fig,V.map(function(v){return v[0]}),i,draw)}draw(0)},
ch2_stat:function(){ch2_NL.tdm(ch2_h('stat'),{max:620,stat:true,statSlots:3,inputs:[{name:'1',units:['A1','A2','A3','A4']},{name:'2',units:[null,'B1','B2','B3']},{name:'3',units:['C1',null,'C2',null]}],title:'The same nine units in four synchronous frames with three empty slots, and in three full statistical frames'})},
ch2_fh:function(){var host=ch2_h('fh');host.innerHTML='<div></div><div></div>';var T=['000','001','010','011','100','101','110','111'],C=['101','111','001','000','010','110','011','100'];
  ch2_NL.box(host.lastChild,{max:600,title:'FDM: each user keeps one frequency. FHSS: four users change places among four frequencies in every interval.'},function(W){var G=ch2_G,s='',w=(W-74)/2,g=[[3,0,2,1],[0,2,1,3],[2,1,3,0],[1,3,0,2]];['FDM','FHSS'].forEach(function(n,q){var x=26+q*(w+38),u=w/4;s+=G.T(x,14,n,'b');var z='';
    for(var r=0;r<4;r++){s+=G.T(x-5,40+r*30,'f'+'₄₃₂₁'[r],'s','end');if(q)for(var c=0;c<4;c++)z+=G.R(x+c*u,22+r*30,u-1,28,'net-line-u'+g[r][c]);else z+=G.R(x,22+r*30,w-1,28,'net-line-u'+r)}
    s+=G.G(q?'g:fh':'g:fdm',z);for(r=0;r<4;r++)if(q)for(c=0;c<4;c++)s+=G.T(x+(c+.5)*u,41+r*30,String(g[r][c]+1),'b','middle');else s+=G.T(x+w/2,41+r*30,'user '+(r+1),'b','middle');s+=G.T(x+w,160,'time','s','end')});return {h:166,s:s}});
  var F=FIGK.figure(host.firstChild,{max:600,html:'<div class="ch2-two"><table class="ch2-t45"><tr><th>Code</th><th>Frequency</th></tr>'+T.map(function(t,i){return '<tr><td>'+t+'</td><td>'+(i+2)+'00 kHz</td></tr>'}).join('')+'</table><table class="ch2-t45" style="align-self:start"><tr><th>Hop</th><th>Code drawn</th></tr>'+C.slice(0,4).map(function(c,i){return '<tr><td>'+(i+1)+'</td><td>'+c+'</td></tr>'}).join('')+'</table></div>'});F.cap.hidden=true},
ch2_ds:function(){ch2_NL.box(ch2_h('ds'),{max:620,title:'Two data bits, a six-chip code repeated for each, and the product sent on the air. Below, the narrow spectrum before and the six times wider one after.'},function(W){var G=ch2_G,x0=10,x1=W-12,s='',C=[1,-1,1,1,-1,1],D=[1,-1];
  [['Data, 2 bits',D,'data',''],['Spreading code, 6 chips per bit',C.concat(C),'code',' net-line-b2'],['Sent: data × code',C.concat(C.map(function(c){return -c})),'chips',' net-line-b3']].forEach(function(r,i){var y=56+i*86;s+=G.T(x0,y-32,r[0],'b')+G.P('M'+x0+' '+y+'H'+x1,'net-line-ax')+G.G(r[2],G.P(ch2_steps(x0,x1,y,20,r[1]),'net-line-sig'+r[3]))});
  [0,1,2].forEach(function(k){s+=G.P('M'+(x0+k*(x1-x0)/2)+' 30V254','net-line-tk')});
  var y=330,u=W*.1;s+='<path d="M'+(x0+10)+' '+y+'v-34q'+(u/2)+' -22 '+u+' 0v34z" class="net-line-u0"/>'+G.span(x0+10,x0+10+u,y+12,'B','b1',true)+G.P('M'+(x0+u+26)+' '+(y-18)+'h'+(W*.1)+'m-6 -4l6 4l-6 4','net-line-br')+G.R(W*.34,y-22,W*.6,22,'net-line-u2',8)+G.span(W*.34,W*.94,y+12,'6 × B','b2',true);return {h:366,s:s}})},
ch2_ps:function(){ch2_NL.box(ch2_h('ps'),{max:620,title:'A packet switch: input ports on the left, output ports on the right, the switching fabric between them and the routing processor above'},function(W){var G=ch2_G,s='',pw=Math.min(112,W*.25),a=pw+26,b=W-pw-26;
  s+=G.G('p:rp',G.R(a,8,b-a,66,'ch2-box',6)+G.T((a+b)/2,32,W>460?'Routing processor':'Routing','b','middle')+G.T((a+b)/2,54,W>460?'and forwarding table':'processor',W>460?'s':'b','middle'))+G.G('p:fab',G.R(a,74,b-a,214,'ch2-soft',6)+G.T((a+b)/2,178,'Switching','b','middle')+G.T((a+b)/2,198,'fabric','b','middle'));
  ['Port 1','Port 2','Port N'].forEach(function(t,i){var y=[96,154,238][i];s+=G.P('M0 '+(y+18)+'H14M'+(14+pw)+' '+(y+18)+'H'+a+'m-6 -4l6 4l-6 4M'+b+' '+(y+18)+'H'+(W-14-pw)+'m-6 -4l6 4l-6 4M'+(W-14)+' '+(y+18)+'H'+W,'net-line-br')+G.G('p:in',G.R(14,y,pw,36,'ch2-box',5)+G.T(14+pw/2,y+23,t,'b','middle'))+G.G('p:out',G.R(W-14-pw,y,pw,36,'ch2-box',5)+G.T(W-14-pw/2,y+23,t,'b','middle'))});
  s+=G.T(14+pw/2,220,'⋮','b','middle')+G.T(W-14-pw/2,220,'⋮','b','middle')+G.T(14+pw/2,82,'Input ports','s','middle')+G.T(W-14-pw/2,82,'Output ports','s','middle');return {h:296,s:s}})}
});

/* calculator ops for the tutor: the same engine as the figures and the keys */
var OPS={};
['encode','decode','signalRate','enc4b5b','dec4b5b','tdm','fdm','nyquist','shannon','wavelength','bitLength','period','bandwidth','phase'].forEach(function(k){OPS[k]=function(a){var r=ch2_NL[k](a);return JSON.parse(JSON.stringify(r))}});
OPS.db=function(a){return a.db!=null?{ratio:ch2_NL.ratio(+a.db)}:{db:ch2_NL.dB(+a.ratio)}};
