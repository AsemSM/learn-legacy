/* db-art: the drawing in the Continue card of the course home, one for each chapter of db321. It shows what the chapter does, with
   names from the course's own examples. Colours are the figure roles (--fk-*, --bx-*), so every theme draws it in its own material.
   engine.js courseHTML asks U1.homeArt.big(chapter id) and U1.homeArt.small(chapter id) when course.json has "ui": 2. */
U1.homeArt=(function(){
 function R(x,y,w,h,c,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r==null?6:r)+'" class="'+c+'"/>'}
 function T(x,y,s,c){return '<text x="'+x+'" y="'+y+'"'+(c?' class="'+c+'"':'')+'>'+s+'</text>'}
 function W(d,i,c){return '<path d="'+d+'" pathLength="1" class="w'+(c?' '+c:'')+'" style="--i:'+i+'"/>'}
 function H(x,y,i,c,up){return '<path d="'+(up?'M'+(x-5)+' '+(y+9)+'L'+x+' '+y+'L'+(x+5)+' '+(y+9)+'Z':'M'+(x-9)+' '+(y-5)+'L'+x+' '+y+'L'+(x-9)+' '+(y+5)+'Z')+'" class="hd'+(c?' '+c:'')+'" style="--i:'+i+'"/>'}
 /* a box with a name bar and rows; a row that starts with * is the one the eye should find */
 function B(x,y,w,name,rows,r){var h=26+rows.length*20+4,s='<g class="ha-b">'+R(x,y,w,h,'bg',r)+'<path d="M'+x+' '+(y+26)+'V'+(y+r)+'a'+r+' '+r+' 0 0 1 '+r+' '+-r+'h'+(w-2*r)+'a'+r+' '+r+' 0 0 1 '+r+' '+r+'V'+(y+26)+'Z" class="hb"/>'+R(x,y,w,h,'ol',r)+T(x+w/2,y+18,name,'b m');
  rows.forEach(function(t,i){var yy=y+30+i*20;if(t.charAt(0)==='*'){s+=R(x+3,yy,w-6,20,'mk',3);t=t.slice(1)}s+=T(x+12,yy+15,t)});return s+'</g>'}
 /* a small table of cells; tint(r,c) names the fill of a cell */
 function G(x,y,ws,rows,tint,plain){var w=ws.reduce(function(a,b){return a+b},0),h=rows.length*22,s='<g class="ha-b">'+R(x,y,w,h,'bg',4);rows.forEach(function(r,i){var cx=x;r.forEach(function(c,k){var f=tint&&tint(i,k);if(i===0&&!plain)s+=R(cx,y,ws[k],22,'hb',0);if(f)s+=R(cx,y+i*22,ws[k],22,f,0);s+=T(cx+9,y+i*22+16,c,i||plain?'':'b');cx+=ws[k]});if(i)s+='<path d="M'+x+' '+(y+i*22)+'h'+w+'" class="hr"/>'});return s+R(x,y,w,h,'ol',4)+'</g>'}
 var A={
  ch6:function(){return B(8,14,136,'Flight',['FlightNumber','DepartureTime'],9)+B(300,14,132,'Airport',['AirportCode','AirportName'],9)+
    W('M144 50H300',1)+W('M144 40 158 50 144 60M158 41v18M284 41v18M290 41v18',1)+T(222,42,'ArrivesAt','m i')+
    W('M222 74v28',2,'q')+'<path d="M216 98l6 10 6-10Z" class="hd q" style="--i:2"/>'+
    B(48,122,176,'Flight',['FlightNumber','DepartureTime','*ArrivalAirportCode'],3)+B(300,142,132,'Airport',['AirportCode','AirportName'],3)+
    W('M224 202h38v-20h36',3,'a')+H(300,182,3,'a')},
  ch7:function(){var f=function(r,c){return r&&c<2&&r<3?'tb':r&&c>2&&(r===1||r===3)?'ta':''};return G(30,10,[96,102,76,96],[['Passenger','Name','Class','Zone'],['222','Elvira Yin','First','1'],['222','Elvira Yin','Economy','3'],['444','Mary Hutcher','First','1']],f)+
    W('M120 106C120 126 92 126 92 142',1,'b')+W('M330 106C330 126 356 126 356 142',1,'o')+
    G(4,146,[88,104],[['Passenger','Name'],['222','Elvira Yin'],['444','Mary Hutcher']],function(r){return r===1?'tb':''})+G(276,146,[84,66],[['Class','Zone'],['First','1'],['Economy','3']],function(r){return r===1?'ta':''})},
  ch8a:function(){var s='';[['100','102','105'],['110','114','118'],['121','127','130']].forEach(function(b,i){s+=G(270,8+i*78,[56,96],[[b[0],'Saudia'],[b[1],i%2?'Flynas':'Delta'],[b[2],'Flyadeal']],function(r){return i===1&&r===1?'mk':''},1)});
    return G(20,64,[78,72],[['Key','Block'],['100','1'],['110','2'],['121','3']],function(r){return r===2?'tb':''})+s+W('M170 97C214 97 222 40 264 40',1)+H(270,40,1)+W('M170 119H264',2,'a')+H(270,119,2,'a')+W('M170 141C214 141 222 197 264 197',1)+H(270,197,1)},
  ch8b:function(){function N(x,y,ks,hit){var s='<g class="ha-b">'+R(x,y,ks.length*42,28,'bg',5);ks.forEach(function(k,i){if(i===hit)s+=R(x+i*42+2,y+2,38,24,'mk',3);s+=T(x+i*42+21,y+19,k,'m'+(i===hit?' b':''));if(i)s+='<path d="M'+(x+i*42)+' '+y+'v28" class="hr"/>'});return s+R(x,y,ks.length*42,28,'ol',5)+'</g>'}
    return W('M200 40C200 66 82 62 82 92M242 40C242 66 380 62 380 92',1)+W('M221 40V92',2,'a')+W('M200 122C200 150 74 146 74 178M242 122C242 150 368 146 368 178',2)+W('M221 122V178',3,'a')+N(179,12,['40','80'],0)+N(40,94,['12','25'])+N(179,94,['52','66'],0)+N(338,94,['91','97'])+N(32,180,['40','47'])+N(179,180,['52','58'],1)+N(326,180,['66','73'])+T(221,226,'three blocks read','m i')},
  ch9a:function(){function O(x,y,s,c){return '<g class="ha-b">'+R(x,y,78,28,c||'bg',6)+R(x,y,78,28,'ol',6)+T(x+39,y+19,s,'m')+'</g>'}
    return W('M66 62H432',0,'q')+W('M66 162H432',0,'q')+T(8,67,'T1','b l')+T(8,167,'T2','b l')+O(76,48,'read X')+O(186,48,'write X')+O(346,48,'commit')+O(116,148,'read X','tr')+O(296,148,'write X','tr')+W('M225 78C225 118 335 104 335 142',2,'r')+H(335,136,2,'r',false).replace(/M[^Z]+Z/,'M330 136 335 146 340 136Z')+T(300,112,'overwritten','i')},
  ch9b:function(){var L=['start T1','T1, seat 12A, free, held','checkpoint','T2, fare, 300, 280','commit T1','failure'],s='<g class="ha-b">'+R(96,8,250,170,'bg',8);L.forEach(function(t,i){if(i===2)s+=R(98,8+i*28,246,28,'tb',0);if(i===5)s+=R(98,8+i*28,246,28,'tr',0);if(i)s+='<path d="M96 '+(8+i*28)+'h250" class="hr"/>';s+=T(112,27+i*28,t,i===2||i===5?'b':'')});
    return s+R(96,8,250,170,'ol',8)+'</g>'+W('M346 162h34V78h-26',2,'a')+'<path d="M359 73 350 78 359 83Z" class="hd a" style="--i:2"/>'+T(388,124,'redo T1','l')+W('M96 162H62V106H88',3,'r')+H(94,106,3,'r')+T(4,138,'undo','')+T(10,155,'T2','')}
 };
 var S={
  ch6:'<rect x="1" y="3" width="22" height="16" rx="3"/><path d="M1 9h22M23 11h16M23 7.5l5 3.500-5 3.500M36 7v8"/><rect x="39" y="3" width="22" height="16" rx="3"/><path d="M39 9h22M31 21v5M28.500 24l2.500 3 2.500-3"/><rect x="15" y="29" width="34" height="14"/><path d="M15 34h34M26 29v14M37 29v14"/>',
  ch7:'<rect x="8" y="1" width="48" height="16"/><path d="M8 6h48M20 1v16M32 1v16M44 1v16M20 19c0 5-7 3-7 8M44 19c0 5 7 3 7 8"/><rect x="1" y="29" width="24" height="14"/><path d="M1 34h24M13 29v14"/><rect x="39" y="29" width="24" height="14"/><path d="M39 34h24M51 29v14"/>',
  ch8a:'<rect x="1" y="11" width="18" height="22"/><path d="M1 18h18M1 25h18M10 11v22M19 14c8 0 8-7 18-7M19 22h18M19 29c8 0 8 8 18 8"/><rect x="39" y="1" width="24" height="11"/><rect x="39" y="16" width="24" height="11"/><rect x="39" y="32" width="24" height="11"/>',
  ch8b:'<rect x="23" y="1" width="18" height="9" rx="2"/><path d="M27 10 11 18M32 10v8M37 10l16 8M32 27v7M29 27 11 34M35 27l18 7"/><rect x="2" y="18" width="18" height="9" rx="2"/><rect x="23" y="18" width="18" height="9" rx="2"/><rect x="44" y="18" width="18" height="9" rx="2"/><rect x="2" y="34" width="18" height="9" rx="2"/><rect x="23" y="34" width="18" height="9" rx="2"/><rect x="44" y="34" width="18" height="9" rx="2"/>',
  ch9a:'<path d="M1 11h62M1 33h62M30 17c0 6 14 4 14 10"/><rect x="7" y="5" width="13" height="12" rx="2"/><rect x="24" y="5" width="13" height="12" rx="2"/><rect x="15" y="27" width="13" height="12" rx="2"/><rect x="38" y="27" width="13" height="12" rx="2"/>',
  ch9b:'<rect x="14" y="2" width="34" height="40" rx="3"/><path d="M14 12h34M14 22h34M14 32h34M20 7h16M20 17h20M20 27h12M20 37h18M48 37h9V17h-6M54 14l-3 3 3 3"/>'};
 return {big:function(id){return A[id]?'<svg class="ha" viewBox="0 0 440 236" aria-hidden="true">'+A[id]()+'</svg>':''},
  small:function(id){return S[id]?'<svg class="ha-s" viewBox="0 0 64 44" width="80" height="55" aria-hidden="true">'+S[id]+'</svg>':''}}})();
