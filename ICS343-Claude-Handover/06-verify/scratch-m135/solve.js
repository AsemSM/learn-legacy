function bitstuff(s){let o='',r=0;for(const b of s){o+=b;if(b==='1'){r++;if(r===5){o+='0';r=0}}else r=0}return o}
function bytestuff(s){return [...s.replace(/\s/g,'')].map(c=>c==='E'||c==='F'?'E'+c:c).join('')}
const p='0001111111001111101000111111111110000111';
console.log(bitstuff(p),bitstuff(p).length, bitstuff(p)==='00011111011001111100100011111011111010000111');
console.log(bytestuff('DEDDFDDEEDFD'),bytestuff('DEDDFDDEEDFD').length);
console.log(bitstuff('0111111111111111').length-16);
console.log(bitstuff('0111110'));
