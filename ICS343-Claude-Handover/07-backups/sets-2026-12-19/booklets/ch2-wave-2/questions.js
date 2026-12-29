function n(a,tol,slips,ask,w){return {a:a,norm:'num',tol:tol||0,slips:slips||{},ask:ask||'',w:w||8}}
function s(why,tag){return {why:why,tag:tag}}
function h(x){return {head:x}}
function y(a){return {sel:['keeps','loses'],a:a,slips:{},ask:'Draw three equal bits. Is the line flat?'}}
QB.push(
{id:'B-ch2-wave-2-1',part:'a',kind:'nl-wave',from:'new',ansFrom:'ours',prompt:'<p>Draw the bits in RZ.</p>',a:{code:'rz',bits:'10011'},why:'Each bit returns to zero in its middle.'},
{id:'B-ch2-wave-2-2',part:'b',kind:'nl-wave',from:'new',ansFrom:'ours',prompt:'<p>Draw the bits in AMI.</p>',a:{code:'ami',bits:'10011',last:-1},why:'The 1s are pulses and alternate.'},
{id:'B-ch2-wave-2-3',part:'c',kind:'nl-wave',from:'new',ansFrom:'ours',prompt:'<p>Draw the bits in pseudoternary.</p>',a:{code:'pseudo',bits:'10011',last:-1},why:'The 0s are pulses and alternate.'},
{id:'B-ch2-wave-2-4',part:'d',kind:'np-grid',from:'new',ansFrom:'ours',prompt:'<p>For each code, does the receiver keep its clock on a long run of 0s, and on a long run of 1s?</p>',
 a:{head:['Code','Long run of 0s','Long run of 1s'],chain:false,rows:[[h('RZ'),y('keeps'),y('keeps')],[h('AMI'),y('loses'),y('keeps')],[h('Pseudoternary'),y('keeps'),y('loses')],[h('NRZ-L'),y('loses'),y('loses')],[h('NRZ-I'),y('loses'),y('keeps')],[h('Manchester'),y('keeps'),y('keeps')]]},
 steps:['Draw three equal bits in each code and look for a flat line.','Flat on 0s: AMI (zero volts), NRZ-L and NRZ-I (one level). Flat on 1s: pseudoternary and NRZ-L.','RZ and Manchester change in every bit.'],why:'A flat line gives the clock nothing to follow.'}
);
