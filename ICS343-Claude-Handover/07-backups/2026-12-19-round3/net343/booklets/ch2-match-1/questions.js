function n(a,tol,slips,ask,w){return {a:a,norm:'num',tol:tol||0,slips:slips||{},ask:ask||'',w:w||8}}
function s(why,tag){return {why:why,tag:tag}}
function h(x){return {head:x}}
QB.push(
{id:'B-ch2-match-1-1',part:'a',kind:'np-grid',ansFrom:'ours',from:'new',prompt:'<p>Match the descriptions to the twelve terms in the list.</p>',
 a:{head:['Description','Term'],chain:false,rows:[["A conversation on one wire is heard on the wire beside it",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'4',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["An unused strip of frequencies between two channels",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'8',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["The highest frequency in a signal minus the lowest",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'1',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["Slots are given only to inputs that have data",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'11',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["The unit for signal elements per second",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'6',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["The signal arrives with its shape intact but with less energy",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'2',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["Dummy bits added to a slow input until its rate fits",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'10',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["Enough level changes for the receiver to keep its clock in step",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'7',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["The carrier changes after every short interval, in an order both ends know",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'12',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["The distance that one bit occupies on the cable",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'5',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["One extra bit per frame, in a known pattern",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'9',ask:'Is it about a signal, a line code or sharing a link?'}],
  ["The signal changes its shape because its frequencies arrive at different times",{sel:["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],a:'3',ask:'Is it about a signal, a line code or sharing a link?'}]]},steps:['Start with the descriptions that name a thing you can point at: a strip of frequencies, a bit in a frame, dummy bits.','Then the pairs that are easy to mix up. Attenuation loses height, distortion changes shape, crosstalk adds something.'],why:'Twelve marks, one per line.'}
);
