/* net-time: space-time diagrams and timing. engine.js defines NTE (pure engine), figures.js defines NTF (figures).
   API and examples: README.md. CSS classes start with net-time-. */
API={};
Object.keys(NTE).forEach(function(k){API[k]=NTE[k]});
Object.keys(NTF).forEach(function(k){API[k]=NTF[k]});
API.play=NTP.play;API.paintTime=NTP.paintTime;
/* waiting and sharing (channel.js, channel-fig.js) */
Object.keys(NTC).forEach(function(k){API[k]=NTC[k]});API.ch=NTCF;
API.figure=function(h,o){return NTCF.KIND[o.type]?NTCF.KIND[o.type](typeof h==='string'?document.getElementById(h):h,o):NTF.figure(h,o)};
