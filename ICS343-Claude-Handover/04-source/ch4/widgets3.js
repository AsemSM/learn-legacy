/* ===================== LESSON WIDGETS 3 (exam drills) ===================== */
/* Pure generators and checkers live on DR.<drill>.gen()/check(p,input). The drillX(host) functions only draw. */
var DR=(typeof DR!=='undefined'&&DR)||{};
DR.rnd=function(n){return Math.floor(Math.random()*n)};
DR.pick=function(a){return a[DR.rnd(a.length)]};
DR.fmt=function(x,d){var s=(+x).toFixed(d==null?3:d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s};
DR.UNITS={
  m:{'':1,m:1,meter:1,meters:1,metre:1,metres:1,km:1000,kilometer:1000,kilometers:1000,kilometre:1000,kilometres:1000},
  bits:{'':1,b:1,bit:1,bits:1},
  bytes:{'':1,b:1,byte:1,bytes:1,octet:1,octets:1},
  mbps:{'':1,mbps:1,'mb/s':1,'mbit/s':1,gbps:1000,'gb/s':1000,kbps:0.001},
  pct:{'':1,'%':1,percent:1},
  none:{'':1}
};
/* "5120", "5120 m", "5.12 km", "5,120", "5.12x10^3" all work. Returns NaN when it can't read it. */
DR.num=function(str,units){
  var s=String(str==null?'':str).trim().toLowerCase().replace(/−/g,'-');
  s=s.replace(/\s*[x×*]\s*10\s*\^\s*([-+]?\d+)/,'e$1').replace(/(\d),(?=\d{3}(\D|$))/g,'$1');
  var m=s.match(/^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)\s*(.*)$/);if(!m)return NaN;
  var u=m[2].replace(/\.$/,'').trim(),map=DR.UNITS[units||'none']||DR.UNITS.none;
  if(!(u in map))return NaN;return parseFloat(m[1])*map[u];
};
DR.close=function(x,ans,tol){return isFinite(x)&&Math.abs(x-ans)<=tol};
DR.V=function(ok){return ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite.</span> '};
DR.RATE={1e7:{n:'10 Mbps',p:'10⁷'},1e8:{n:'100 Mbps',p:'10⁸'},1e9:{n:'1 Gbps',p:'10⁹'}};

/* shared drill frame: prompt, typed fields, Check, Show working, New problem */
DR.ui={
  shell:function(host){host.innerHTML='<div data-q></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';return {q:host.querySelector('[data-q]'),nb:host.querySelector('[data-new]')}},
  fields:function(area,p,mod){
    var h='<div class="body">'+p.text+'</div>';
    p.fields.forEach(function(f){h+='<div class="ctl" style="margin-top:10px"><label class="lbl" style="min-width:150px">'+f.label+'</label><input class="in" data-f="'+f.k+'" placeholder="'+esc(f.ph||'')+'" inputmode="decimal" autocomplete="off" spellcheck="false" style="max-width:240px"></div>'});
    h+='<div class="ctl" style="margin-top:12px"><button data-chk>Check</button><button data-show>Show working</button></div><div class="note" data-fb style="margin-top:12px"></div>';
    area.innerHTML=h;var fb=area.querySelector('[data-fb]');
    function read(){var o={};area.querySelectorAll('[data-f]').forEach(function(i){o[i.dataset.f]=i.value});return o}
    function chk(){var r=mod.check(p,read());fb.innerHTML=r.html}
    area.querySelector('[data-chk]').onclick=chk;
    area.querySelectorAll('[data-f]').forEach(function(i){i.onkeydown=function(e){if(e.key==='Enter')chk()}});
    area.querySelector('[data-show]').onclick=function(){fb.innerHTML='<b>Working</b><br>'+mod.working(p)};
  }
};

/* ---------- 1. CSMA/CD: Fmin/R ≥ 2·dmax/S ---------- */
DR.csma={
  S:2e8,
  gen:function(){
    var R=DR.pick([1e7,1e8,1e9]),p={R:R,mode:Math.random()<.5?'dmax':'fmin'};
    if(p.mode==='dmax'){
      if(Math.random()<.4){p.bits=512;p.bytes=64;p.given='the minimum frame of 512 bits'}
      else{p.bytes=DR.pick([32,48,64,100,128,200,256,512]);p.bits=p.bytes*8;p.given='a minimum frame of '+p.bytes+' bytes'}
      p.dmax=p.bits*this.S/(2*R);
      p.text='<p>Ethernet at <b>'+DR.RATE[R].n+'</b>, signal speed S = 2×10⁸ m/s. The standard uses '+p.given+'.</p><p>What is the longest cable, <b>d<sub>max</sub></b>, that still lets CSMA/CD catch every collision? Give it to the nearest metre.</p>';
      p.fields=[{k:'d',label:'d<sub>max</sub>',ph:'e.g. 5120 m or 5.12 km'}];
    }else{
      var st=R===1e7?[200,5000,100]:R===1e8?[100,1000,50]:[20,500,10];
      p.d=st[0]+DR.rnd((st[1]-st[0])/st[2]+1)*st[2];
      p.bits=2*p.d*R/this.S;p.bytes=p.bits/8;
      p.text='<p>Ethernet at <b>'+DR.RATE[R].n+'</b>, S = 2×10⁸ m/s. The two farthest stations are <b>'+p.d+' m</b> apart.</p><p>What is the minimum frame size that still lets CSMA/CD catch every collision? Give it in bits and in bytes (decimals are fine).</p>';
      p.fields=[{k:'bits',label:'F<sub>min</sub> in bits',ph:'bits'},{k:'bytes',label:'F<sub>min</sub> in bytes',ph:'bytes'}];
    }
    return p;
  },
  working:function(p){
    var R=DR.RATE[p.R];
    if(p.mode==='dmax')return (p.bytes&&p.given.indexOf('bytes')>0?'F<sub>min</sub> = '+p.bytes+' bytes × 8 = '+p.bits+' bits<br>':'')+
      'F<sub>min</sub> / R ≥ 2·d<sub>max</sub> / S, so d<sub>max</sub> = F<sub>min</sub> · S / (2R)<br>'+
      'd<sub>max</sub> = '+p.bits+' × 2×10⁸ / (2 × '+R.p+') = <b>'+DR.fmt(p.dmax,1)+' m</b>'+
      '<br><span class="muted">Transmission time '+DR.fmt(p.bits/p.R*1e6,3)+' µs must cover the round trip 2d/S.</span>';
    return 'F<sub>min</sub> / R ≥ 2·d / S, so F<sub>min</sub> = 2 · d · R / S<br>'+
      'F<sub>min</sub> = 2 × '+p.d+' × '+R.p+' / 2×10⁸ = <b>'+DR.fmt(p.bits,3)+' bits</b><br>'+
      'In bytes: '+DR.fmt(p.bits,3)+' / 8 = <b>'+DR.fmt(p.bytes,3)+' bytes</b>'+(p.bytes%1?' (round up to '+Math.ceil(p.bytes)+' if you need whole bytes)':'')+
      '<br><span class="muted">Round trip 2d/S = '+DR.fmt(2*p.d/this.S*1e6,3)+' µs, and the frame must still be sending when the collision comes back.</span>';
  },
  check:function(p,inp){
    var ok,parts=[];
    if(p.mode==='dmax'){var d=DR.num(inp.d,'m');ok=DR.close(d,p.dmax,0.6);
      if(!isFinite(d))parts.push('I could not read d<sub>max</sub>. Try a number like 5120 or 5.12 km.');
      else if(!ok){if(DR.close(d,p.dmax*2,1))parts.push('You got about twice the answer. Remember the signal has to go there <b>and back</b>, so it\'s 2d.');
        else if(DR.close(d,p.dmax/8,1)||DR.close(d,p.dmax*8,1))parts.push('Looks like a bits vs bytes slip. Use the frame size in bits.');
        else if(DR.close(d,p.dmax/2,1))parts.push('You got half the answer. Divide by 2R, not by 4R.');}
    }else{var b=DR.num(inp.bits,'bits'),y=DR.num(inp.bytes,'bytes');
      var okb=DR.close(b,p.bits,0.5),oky=DR.close(y,p.bytes,0.011)||y===Math.ceil(p.bytes);ok=okb&&oky;
      if(!isFinite(b)||!isFinite(y))parts.push('Fill in both boxes with numbers.');
      else{if(!okb)parts.push(DR.close(b,p.bits/2,0.5)?'Bits: you forgot the 2 in 2d, the collision has to travel back.':DR.close(b,p.bits/8,0.5)?'Bits: that\'s the byte value. Bits come first, then divide by 8.':'Bits: not right yet.');
        else parts.push('Bits are right.');
        if(!oky)parts.push(DR.close(y,p.bits*8,1)?'Bytes: you multiplied by 8. Bits to bytes means divide by 8.':'Bytes: not right yet. Divide the number of bits by 8.');}
    }
    return {ok:ok,html:DR.V(ok)+parts.join(' ')+'<br>'+this.working(p)};
  }
};
function drillCsma(host){var sh=DR.ui.shell(host);function show(){DR.ui.fields(sh.q,DR.csma.gen(),DR.csma)}sh.nb.onclick=show;show()}

/* ---------- 2. Efficiency = 1/(1+6.4a) ---------- */
DR.eff={
  S:2e8,
  gen:function(){
    var L=100*(1+DR.rnd(30)),F=DR.pick([512,1024,4096,12144]),R=DR.pick([1e7,1e8]);
    var tp=L/this.S,tt=F/R,a=tp/tt;
    return {L:L,F:F,R:R,tp:tp,tt:tt,a:a,eff:100/(1+6.4*a),
      text:'<p>Standard Ethernet math. Cable <b>'+L+' m</b>, frame <b>'+F+' bits</b>, rate <b>'+DR.RATE[R].n+'</b>, S = 2×10⁸ m/s.</p><p>Find <b>a</b> (keep 3 decimals), then the efficiency in percent.</p>',
      fields:[{k:'a',label:'a',ph:'e.g. 0.244'},{k:'e',label:'Efficiency (%)',ph:'e.g. 39'}]};
  },
  working:function(p){
    return 'propagation = L / S = '+p.L+' / 2×10⁸ = '+DR.fmt(p.tp*1e6,3)+' µs<br>'+
      'transmission = F / R = '+p.F+' / '+DR.RATE[p.R].p+' = '+DR.fmt(p.tt*1e6,3)+' µs<br>'+
      'a = propagation / transmission = '+DR.fmt(p.tp*1e6,3)+' / '+DR.fmt(p.tt*1e6,3)+' = <b>'+DR.fmt(p.a,4)+'</b><br>'+
      'efficiency = 1 / (1 + 6.4 × '+DR.fmt(p.a,4)+') = <b>'+DR.fmt(p.eff,1)+' %</b>';
  },
  check:function(p,inp){
    var a=DR.num(inp.a,'none'),e=DR.num(inp.e,'pct'),parts=[];
    if(isFinite(e)&&e<=1&&p.eff>2)e*=100;
    var oka=DR.close(a,p.a,Math.max(0.0015,p.a*0.01));
    var oke=DR.close(e,p.eff,0.5)||(oka&&DR.close(e,100/(1+6.4*a),0.5));
    if(!isFinite(a)||!isFinite(e))parts.push('Fill in both boxes with numbers.');
    else{
      if(!oka)parts.push(DR.close(a,1/p.a,Math.max(0.01,0.01/p.a))?'You flipped a. It\'s propagation over transmission.':DR.close(a,p.a*2,p.a*0.02)?'Your a is double. Propagation is just L/S here, one way.':'a is not right yet. Divide the propagation delay by the transmission delay.');
      else parts.push('a is right.');
      if(!oke)parts.push(DR.close(e,100/(1+p.a),0.6)?'Efficiency: don\'t forget the 6.4 in front of a.':'Efficiency is not right yet. Put a into 1 / (1 + 6.4a) and give it in percent.');
    }
    var ok=oka&&oke;return {ok:ok,html:DR.V(ok)+parts.join(' ')+'<br>'+this.working(p)};
  }
};
function drillEff(host){var sh=DR.ui.shell(host);function show(){DR.ui.fields(sh.q,DR.eff.gen(),DR.eff)}sh.nb.onclick=show;show()}

/* ---------- 3. Addresses on the wire ---------- */
DR.wire={
  hex2:function(n){return ('0'+n.toString(16).toUpperCase()).slice(-2)},
  bin8:function(n){return ('0000000'+n.toString(2)).slice(-8)},
  rev:function(s){return s.split('').reverse().join('')},
  typeOf:function(bytes){return bytes.every(function(b){return b===255})?'broadcast':(bytes[0]&1)?'multicast':'unicast'},
  gen:function(){
    var mode=DR.pick(['bits','type','reverse']),b=[],k,t;
    for(k=0;k<6;k++)b.push(DR.rnd(256));
    if(mode==='type'){
      t=Math.random();
      if(t<.18)b=[255,255,255,255,255,255];
      else if(t<.26){b=[255,255,255,255,255,DR.rnd(255)]}
      else if(t<.36){b[0]=1;b[1]=0;b[2]=0x5E;b[3]&=127}
      else if(t<.68)b[0]|=1;
      else b[0]&=254;
    }else if(mode==='reverse'){if(Math.random()<.5)b[0]|=1;else b[0]&=254}
    var mac=b.map(this.hex2).join(':'),p={mode:mode,bytes:b,mac:mac,type:this.typeOf(b),first:this.hex2(b[0]),bin:this.bin8(b[0])};
    p.wire=this.rev(p.bin);
    if(mode==='bits')p.text='<p>The destination address is <b class="mono">'+mac+'</b>.</p><p>Type the <b>first 8 bits</b> that go out on the wire, in the order they are sent.</p>';
    if(mode==='type')p.text='<p>A frame has destination address <b class="mono">'+mac+'</b>. What type of address is it?</p>';
    if(mode==='reverse')p.text='<p>The first 8 bits of a destination address arrive on the wire in this order:</p><p class="mono" style="font-size:20px;letter-spacing:.18em">'+p.wire.split('').join(' ')+'</p><p class="muted" style="font-size:15px">first bit received on the left</p><p>What is the first byte in hex, and is the address unicast or multicast?</p>';
    return p;
  },
  working:function(p){
    var w='Byte 1 is <b>'+p.first+'</b> = '+p.bin.slice(0,4)+' '+p.bin.slice(4)+' in binary.<br>Bytes go left to right, but each byte goes <b>LSB first</b>, so byte 1 leaves as <b class="mono">'+p.wire+'</b>.';
    if(p.mode==='reverse')w='Received: <span class="mono">'+p.wire+'</span>. That\'s byte 1 sent LSB first, so reverse it: <span class="mono">'+p.bin+'</span> = <b>'+p.first+'</b> in hex.';
    var t=p.type==='broadcast'?'All 48 bits are 1, so it\'s <b>broadcast</b>.':
      'The second hex digit is <b>'+p.first[1]+'</b>, '+((p.bytes[0]&1)?'odd':'even')+', so the LSB of byte 1 is '+(p.bytes[0]&1)+'. That makes it <b>'+p.type+'</b>'+(p.bytes.slice(0,5).every(function(x){return x===255})?' (not broadcast, because not every bit is 1)':'')+'.';
    if(p.mode==='reverse')t='The very first bit on the wire is that LSB: <b>'+p.wire[0]+'</b>, so it\'s <b>'+p.type+'</b>. A receiver knows the type from bit one.';
    return w+'<br>'+t;
  },
  check:function(p,inp){
    var ok,msg='';
    if(p.mode==='bits'){var s=String(inp.bits||'').replace(/[\s_\-:]/g,'');
      if(!/^[01]{8}$/.test(s))return {ok:false,html:'<span class="no-t">Not quite.</span> Type exactly 8 bits, like 0101 0010.<br>'+this.working(p)};
      ok=s===p.wire;if(!ok)msg=s===p.bin?'That\'s byte 1 as written. On the wire each byte goes LSB first, so reverse it.':'';}
    else if(p.mode==='type'){ok=inp.type===p.type;}
    else{var h=String(inp.hex||'').trim().toUpperCase().replace(/^0X/,'').replace(/[:\s]/g,''),okh=/^[0-9A-F]{1,2}$/.test(h)&&parseInt(h,16)===p.bytes[0],okt=inp.type===p.type;ok=okh&&okt;
      if(!okh)msg+=(/^[0-9A-F]{1,2}$/.test(h)&&parseInt(h,16)===parseInt(p.wire,2)?'You read the bits in arrival order. They arrive LSB first, so flip them before converting. ':'The hex byte is off. ')+(okt?'The type is right.':'');
      else msg+='Hex is right. '+(okt?'':'The type is not.');
      if(!inp.type)msg+=' Pick unicast or multicast too.';}
    return {ok:ok,html:DR.V(ok)+msg+'<br>'+this.working(p)};
  }
};
function drillWire(host){
  var sh=DR.ui.shell(host);
  function show(){
    var p=DR.wire.gen(),a=sh.q,pickT=null,h='<div class="body">'+p.text+'</div>';
    if(p.mode==='bits')h+='<div class="ctl" style="margin-top:10px"><label class="lbl" style="min-width:110px">First 8 bits</label><input class="in" data-f="bits" placeholder="e.g. 0101 0010" autocomplete="off" spellcheck="false" style="max-width:240px"></div>';
    if(p.mode==='reverse')h+='<div class="ctl" style="margin-top:10px"><label class="lbl" style="min-width:110px">Byte 1 (hex)</label><input class="in" data-f="hex" placeholder="e.g. 4A" autocomplete="off" spellcheck="false" style="max-width:160px"></div>';
    if(p.mode!=='bits')h+='<div class="choice">'+(p.mode==='type'?['unicast','multicast','broadcast']:['unicast','multicast']).map(function(t){return '<button data-t="'+t+'">'+t+'</button>'}).join('')+'</div>';
    if(p.mode!=='type')h+='<div class="ctl" style="margin-top:8px"><button data-chk>Check</button></div>';
    h+='<div class="note" data-fb style="margin-top:12px"></div>';a.innerHTML=h;
    var fb=a.querySelector('[data-fb]');
    function read(){var o={type:pickT};a.querySelectorAll('[data-f]').forEach(function(i){o[i.dataset.f]=i.value});return o}
    function chk(){fb.innerHTML=DR.wire.check(p,read()).html}
    a.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){
      if(p.mode==='type'){a.querySelectorAll('[data-t]').forEach(function(c){c.disabled=true;if(c.dataset.t===p.type)c.classList.add('right');else if(c===b)c.classList.add('wrong')});pickT=b.dataset.t;chk();return}
      pickT=b.dataset.t;a.querySelectorAll('[data-t]').forEach(function(c){c.setAttribute('aria-pressed',c===b);c.style.borderColor=c===b?'var(--accent)':'';c.style.fontWeight=c===b?'700':''})}});
    var cb=a.querySelector('[data-chk]');if(cb)cb.onclick=chk;
    a.querySelectorAll('[data-f]').forEach(function(i){i.onkeydown=function(e){if(e.key==='Enter')chk()}});
  }
  sh.nb.onclick=show;show();
}

/* ---------- 4. Read the Manchester waveform ---------- */
DR.man={
  gen:function(){var n=6+DR.rnd(3),s='';for(var k=0;k<n;k++)s+=DR.rnd(2);return {bits:s,scheme:Math.random()<.5?'ieee':'diff'}},
  /* half-bit levels, 1 = high. IEEE 802.3: 1 = low→high, 0 = high→low. Differential: flip at start for 0, none for 1, always flip mid; line low before bit 1. */
  levels:function(bits,scheme){var out=[],lv=0;bits.split('').forEach(function(b){
      if(scheme==='ieee'){out.push(b==='1'?0:1,b==='1'?1:0)}
      else{if(b==='0')lv=1-lv;out.push(lv,1-lv);lv=1-lv}});return out},
  name:function(s){return s==='ieee'?'Manchester (IEEE 802.3)':'Differential Manchester'},
  svg:function(p){
    var L=this.levels(p.bits,p.scheme),n=p.bits.length,W=52,X0=84,YH=34,YL=92,y=function(l){return l?YH:YL},VW=X0+n*W+16;
    var s='<svg viewBox="0 0 '+VW+' 140" role="img" aria-label="'+this.name(p.scheme)+' waveform of '+n+' bits">';
    s+='<text x="16" y="'+(YH+5)+'" style="font-size:14px;fill:var(--muted)">high</text><text x="16" y="'+(YL+5)+'" style="font-size:14px;fill:var(--muted)">low</text>';
    for(var k=0;k<=n;k++){var x=X0+k*W;s+='<line x1="'+x+'" y1="18" x2="'+x+'" y2="108" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4"/>';
      if(k<n){s+='<line x1="'+(x+W/2)+'" y1="103" x2="'+(x+W/2)+'" y2="110" style="stroke:var(--muted);stroke-width:1"/><text x="'+(x+W/2)+'" y="128" text-anchor="middle" style="font-size:14px;fill:var(--muted)">'+(k+1)+'</text>'}}
    var d;
    if(p.scheme==='diff'){d='M'+(X0-34)+' '+YL+' L'+X0+' '+YL+' L'+X0+' '+y(L[0]);s+='<text x="'+(X0-17)+'" y="'+(YL+18)+'" text-anchor="middle" style="font-size:13px;fill:var(--muted)">before</text>'}
    else d='M'+X0+' '+y(L[0]);
    for(var j=0;j<L.length;j++){var xs=X0+j*W/2;if(j>0&&L[j]!==L[j-1])d+=' L'+xs+' '+y(L[j]);d+=' L'+(xs+W/2)+' '+y(L[j])}
    s+='<path d="'+d+'" style="fill:none;stroke:var(--accent);stroke-width:2.6;stroke-linejoin:round"/>';
    return s+'</svg>';
  },
  why:function(p,k){var L=this.levels(p.bits,p.scheme),a=L[2*k],b=L[2*k+1];
    if(p.scheme==='ieee')return a<b?'goes up mid-bit, so 1':'goes down mid-bit, so 0';
    var before=k===0?0:L[2*k-1];return before!==a?'flips at the start, so 0':'no flip at the start, so 1'},
  check:function(p,input){var s=String(input||'').replace(/[^01]/g,'');var res=p.bits.split('').map(function(b,k){return s[k]===b});
    var ok=s===p.bits,self=this,rows='';
    p.bits.split('').forEach(function(b,k){rows+='<tr><td>'+(k+1)+'</td><td>'+self.why(p,k)+'</td><td><b>'+b+'</b></td><td>'+(s[k]==null?'<span class="muted">none</span>':s[k]===b?'<span class="ok-t">'+s[k]+'</span>':'<span class="no-t">'+s[k]+'</span>')+'</td></tr>'});
    var rule=p.scheme==='ieee'?'In IEEE 802.3 Manchester, look only at the middle of each bit: low→high is 1, high→low is 0.':'In differential Manchester, ignore the middle (it always flips). Look at the start of each bit: a flip means 0, no flip means 1. The line was low before bit 1.';
    var msg=s.length!==p.bits.length?'You typed '+s.length+' bits; there are '+p.bits.length+'. ':'';
    return {ok:ok,res:res,html:DR.V(ok)+msg+'The bits are <b class="mono">'+p.bits+'</b>.'+(ok?' '+rule:'<br>'+rule+'<table class="plain" style="margin-top:8px"><tr><th>Bit</th><th>What the line does</th><th>Value</th><th>You</th></tr>'+rows+'</table>')};
  }
};
function drillManchester(host){
  var sh=DR.ui.shell(host);
  function show(){var p=DR.man.gen(),a=sh.q;
    a.innerHTML='<div class="body"><p>This is <b>'+DR.man.name(p.scheme)+'</b>. Dashed lines are bit boundaries. What bits were sent?</p></div><div class="dg" style="margin-top:8px">'+DR.man.svg(p)+'</div>'+
      '<div class="ctl" style="margin-top:10px"><label class="lbl">Bits</label><input class="in" placeholder="'+p.bits.length+' bits, e.g. '+'10110100'.slice(0,p.bits.length)+'" autocomplete="off" spellcheck="false" inputmode="numeric" style="max-width:240px"><button data-chk>Check</button></div><div class="note" data-fb style="margin-top:12px"></div>';
    var i=a.querySelector('input'),fb=a.querySelector('[data-fb]');function chk(){fb.innerHTML=DR.man.check(p,i.value).html}
    a.querySelector('[data-chk]').onclick=chk;i.onkeydown=function(e){if(e.key==='Enter')chk()}}
  sh.nb.onclick=show;show();
}

/* ---------- 5. 4B5B and the standards tables ---------- */
DR.b45={
  FACTS:[
    {q:'IEEE <b>802.3z</b> is the standard for…',o:['Standard Ethernet','Fast Ethernet','Gigabit Ethernet','10 Gigabit Ethernet'],a:2,why:'802.3z took Ethernet to 1 Gbps. 10 Gigabit came later as 802.3ae.'},
    {q:'10 Gigabit Ethernet is standard…',o:['802.3','802.3z','802.3ae','802.5'],a:2,why:'10 Gigabit Ethernet is 802.3ae. 802.3z is Gigabit Ethernet, and 802.5 is Token Ring.'},
    {q:'How many nodes per segment does <b>10Base5</b> allow?',o:['30','100','185','1024'],a:1,why:'10Base5 uses thick coax. A segment can be 500 m long with 100 nodes.'},
    {q:'How many nodes per segment does <b>10Base2</b> allow?',o:['30','100','185','1024'],a:0,why:'10Base2 uses thin coax. A segment can be 185 m long with 30 nodes.'},
    {q:'How many nodes per segment does <b>10Base-T</b> allow?',o:['30','100','500','1024'],a:3,why:'10Base-T is a twisted-pair star. A segment can be 100 m long with 1024 nodes.'},
    {q:'How many nodes per segment does <b>10Base-F</b> allow?',o:['30','100','2000','1024'],a:3,why:'10Base-F is a fiber star. A segment can be 2000 m long with 1024 nodes.'},
    {q:'Maximum segment length of <b>10Base2</b>?',o:['100 m','185 m','500 m','2000 m'],a:1,why:'10Base2 uses thin coax, which reaches 185 m with 30 nodes.'},
    {q:'Maximum segment length of <b>10Base5</b>?',o:['100 m','185 m','500 m','2000 m'],a:2,why:'10Base5 uses thick coax, which reaches 500 m. That\'s the "5" in the name.'},
    {q:'Maximum segment length of <b>10Base-F</b>?',o:['100 m','185 m','500 m','2000 m'],a:3,why:'10Base-F uses fiber, which reaches 2000 m. That makes it the best choice between buildings.'},
    {q:'Which Fast Ethernet implementation does <b>not</b> use 4B5B?',o:['100Base-TX','100Base-FX','100Base-T4'],a:2,why:'100Base-T4 uses 8B/6T over 4 Cat 3 pairs. TX and FX both use 4B5B.'},
    {q:'100Base-TX uses 4B5B plus…',o:['NRZ-I','MLT-3','8B/6T','Manchester'],a:1,why:'100Base-TX uses 4B5B and MLT-3 over 2 pairs. 100Base-FX uses 4B5B and NRZ-I over fiber.'},
    {q:'100Base-FX uses 4B5B plus…',o:['NRZ-I','MLT-3','8B/6T','Manchester'],a:0,why:'100Base-FX uses 4B5B and NRZ-I over two fibers.'}
  ],
  gen:function(){
    if(Math.random()<.5){var f=DR.pick(this.FACTS);return {kind:'mc',text:'<p>'+f.q+'</p>',o:f.o,a:f.a,why:f.why}}
    var k=DR.pick(['rate','rate','rev','group','extra','over']),p={kind:'num',sub:k};
    if(k==='rate'){p.x=DR.pick([100,100,40,80,200,400,1000]);p.ans=p.x*5/4;p.unit='mbps';p.text='<p>A station hands <b>'+p.x+' Mbps</b> of data to a 4B5B encoder. What bit rate comes out onto the line?</p>';p.label='Line rate (Mbps)';
      p.work='4B5B turns every 4 data bits into 5 line bits, so the line runs 5/4 as fast: '+p.x+' × 5/4 = <b>'+DR.fmt(p.ans)+' Mbps</b>.'+(p.x===100?' That\'s the slide\'s 4 × 25 Mbps in, 125 Mbps out.':'')}
    if(k==='rev'){p.x=DR.pick([125,250,50,500,1250]);p.ans=p.x*4/5;p.unit='mbps';p.text='<p>A 4B5B link carries <b>'+p.x+' Mbps</b> on the line. How much of that is real data?</p>';p.label='Data rate (Mbps)';
      p.work='Only 4 of every 5 line bits are data: '+p.x+' × 4/5 = <b>'+DR.fmt(p.ans)+' Mbps</b>.'}
    if(k==='group'){p.ans=5;p.unit='bits';p.text='<p>In 4B5B, each <b>4-bit</b> group of data becomes how many bits on the line?</p>';p.label='Bits';p.work='The name says it: 4 bits in, <b>5</b> bits out. The extra bit buys enough transitions to keep the clock in sync.'}
    if(k==='extra'){p.n=DR.pick([100,400,1000,64,48]);p.ans=p.n*5/4;p.unit='bits';p.text='<p>You send <b>'+p.n+' data bits</b> through 4B5B. How many bits go on the line?</p>';p.label='Line bits';p.work=p.n+' / 4 = '+(p.n/4)+' groups, × 5 = <b>'+DR.fmt(p.ans)+' bits</b>.'}
    if(k==='over'){p.ans=20;p.unit='pct';p.text='<p>With 4B5B, what <b>percent of the bits on the line</b> are overhead, not data?</p>';p.label='Overhead (%)';p.work='1 bit in every 5 is extra: 1/5 = <b>20 %</b>. (Seen from the data side the line is 25 % faster, but as a share of line bits it\'s 20 %.)'}
    return p;
  },
  check:function(p,inp){
    if(p.kind==='mc'){var ok=+inp===p.a;return {ok:ok,html:DR.V(ok)+(ok?'':'It\'s <b>'+p.o[p.a]+'</b>. ')+p.why}}
    var v=DR.num(inp,p.unit);if(p.unit==='pct'&&isFinite(v)&&v<1)v*=100;
    var ok2=DR.close(v,p.ans,0.01),hint='';
    if(!ok2&&isFinite(v)){if(p.sub==='rate'&&DR.close(v,p.x*4/5,0.01))hint='That\'s 4/5. The line has to run <b>faster</b> than the data, not slower. ';
      if(p.sub==='rev'&&DR.close(v,p.x*5/4,0.01))hint='That\'s 5/4. Data is the smaller number. ';
      if(p.sub==='over'&&DR.close(v,25,0.1))hint='25 % is how much faster the line runs. As a share of line bits it\'s 1 in 5. ';}
    return {ok:ok2,html:DR.V(ok2)+(isFinite(v)?hint:'I could not read that number. ')+p.work};
  }
};
function drill4b5b(host){
  var sh=DR.ui.shell(host);
  function show(){var p=DR.b45.gen(),a=sh.q;
    if(p.kind==='mc'){a.innerHTML='<div class="body">'+p.text+'</div><div class="choice">'+p.o.map(function(o,j){return '<button data-j="'+j+'">'+o+'</button>'}).join('')+'</div><div class="note" data-fb></div>';
      a.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){a.querySelectorAll('[data-j]').forEach(function(c){c.disabled=true;if(+c.dataset.j===p.a)c.classList.add('right');else if(c===b)c.classList.add('wrong')});a.querySelector('[data-fb]').innerHTML=DR.b45.check(p,b.dataset.j).html}});return}
    a.innerHTML='<div class="body">'+p.text+'</div><div class="ctl" style="margin-top:10px"><label class="lbl" style="min-width:130px">'+p.label+'</label><input class="in" inputmode="decimal" autocomplete="off" style="max-width:200px"><button data-chk>Check</button></div><div class="note" data-fb style="margin-top:12px"></div>';
    var i=a.querySelector('input'),fb=a.querySelector('[data-fb]');function chk(){fb.innerHTML=DR.b45.check(p,i.value).html}
    a.querySelector('[data-chk]').onclick=chk;i.onkeydown=function(e){if(e.key==='Enter')chk()}}
  sh.nb.onclick=show;show();
}

/* the lesson script runs inside a strict IIFE, so hand the drills to window explicitly */
if(typeof window!=='undefined'){window.DR=DR;window.drillCsma=drillCsma;window.drillEff=drillEff;window.drillWire=drillWire;window.drillManchester=drillManchester;window.drill4b5b=drill4b5b}
