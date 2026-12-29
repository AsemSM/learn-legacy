const M=require('./load.js')();const strip=h=>String(h).replace(/<[^>]*>/g,'');
for(const s of M.S){if(!s.steps)continue;console.log('=====',s.h);s.steps.forEach((st,i)=>{let sh=typeof st.show==='function'?st.show(i):st.show;
  // for bit rows show buttons compactly
  sh=sh.replace(/<span class="m2-cell"><small>([^<]*)<\/small><button[^>]*class="m2-b ([^"]*)"[^>]*>([^<]*)<\/button><\/span>/g,'[$1:$3$2]').replace(/<button[^>]*class="m2-b ([^"]*)"[^>]*>([^<]*)<\/button>/g,'$2').replace(/<\/tr>/g,'\n');
  console.log('--step',i,'\n'+strip(sh),'\nWHY:',strip(st.why))})}
console.log(strip(M.m2_divPre('1010011110000','10111',9,{zerosAt:9})));
console.log(strip(M.m2_divPre('110101'+'00','101',6,{zerosAt:6})));
