function n(a,tol,slips,ask,w){return {a:a,norm:'num',tol:tol||0,slips:slips||{},ask:ask||'',w:w||8}}
function s(why,tag){return {why:why,tag:tag}}
function h(x){return {head:x}}
QB.push(
{id:'B-ch2-4b5b-1-1',part:'a',kind:'np-grid',ansFrom:'sol',src:'Book, Ch. 2, P2-29',prompt:'<p>Encode the input stream.</p>',
 a:{head:['Group','Data','Sent as'],chain:false,rows:[['0100','01010'],['0000','11110'],['0000','11110'],['0000','11110'],['0000','11110'],['0001','01001']].map(function(r,i){return [h(String(i+1)),r[0],{a:r[1],norm:'bin',w:7,ask:'Which row of the table has '+r[0]+' under Data?'}]})},
 steps:['Split the stream into groups of 4 bits.','Look each group up: 0100 becomes 01010, 0000 becomes 11110, 0001 becomes 01001.'],why:'01010 11110 11110 11110 11110 01001.'},
{id:'B-ch2-4b5b-1-2',part:'b',kind:'np-grid',ansFrom:'sol',src:'Book, Ch. 2, P2-29',prompt:'<p>Compare the two streams.</p>',
 a:{head:['','Input','Output'],chain:false,rows:[[h('Number of bits'),n('24',0,{},'Six groups of four?',5),n('30',0,{'24':s('Each group of 4 became 5 bits.','4b5b-ignored')},'Six groups of five?',5)],[h('Longest run of 0s'),n('21',0,{'16':s('The run continues into the first and the last group.','run-across-groups'),'19':s('Count the 0s at both ends of the run as well.','run-across-groups')},'Where does the run begin and where does it end?',5),n('2',0,{'1':s('Look at 01001.','run-across-groups')},'Look inside the groups and across their borders.',5)]]},
 steps:['The input run starts after the 1 in 0100, so it has 2 + 16 + 3 = 21 zeros.','In the output the longest run is the 00 inside 01001.'],why:'21 zeros in a row become at most 2.'},
{id:'B-ch2-4b5b-1-3',part:'c',kind:'np-grid',ansFrom:'ours',from:'new',prompt:'<p>Decode the stream 10010 11101 01011 and answer the last line.</p>',
 a:{head:['Received','Data'],chain:false,rows:[['10010',{a:'1000',norm:'bin',w:6,ask:'Find it under Sent as.'}],['11101',{a:'1111',norm:'bin',w:6,ask:'Find it under Sent as.'}],['01011',{a:'0101',norm:'bin',w:6,ask:'Find it under Sent as.'}],['Line rate needed for 80 Mbps of data',{parts:[n('100',0,{'64':s('The line runs faster than the data, not slower.','4b5b-inverted'),'160':s('Doubling is the cost of Manchester.','4b5b-vs-manchester')},'80 × 5/4?',6),'Mbps']}]]},
 steps:['Search the column Sent as: 10010 is 1000, 11101 is 1111, 01011 is 0101.','Five bits travel for every four: 80 × 5/4 = 100 Mbps.'],why:'Decoding is the same table read backwards.'},
{id:'B-ch2-4b5b-1-4',part:'d',kind:'nl-wave',ansFrom:'ours',from:'new',prompt:'<p>The data 0000 leaves the 4B/5B encoder. Draw what NRZ-I puts on the wire.</p>',a:{code:'nrzi',bits:'11110',start:1},steps:['0000 becomes 11110. Four 1s, so four changes. Without 4B/5B there would be none.'],why:'Four changes instead of a flat line.'}
);
