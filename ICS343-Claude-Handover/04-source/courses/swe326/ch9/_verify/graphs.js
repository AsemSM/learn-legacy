// The problem sets' activity graphs (one source): layout for the chapter's SVG kit (ch9_svg in content.js) and the
// plain graph for test-graph. Used by fill.js (writes the SVGs into the booklets) and keys.js (checks every key).
// Node tuple: [x, y, 'a' action | 'b' branch, label]. Edge tuple: as ch9_E in content.js.
const TOP_N = {1:[300,40,'a','Insert ATM Card'],2:[300,110,'b'],3:[540,110,'a','Eject Card'],4:[300,180,'a','Prompt for PIN'],
  5:[300,250,'a','Enter PIN'],6:[300,320,'b'],7:[540,320,'b'],8:[760,320,'a','Confiscate Card'],9:[300,400,'a','Prompt for Transaction']};
const TOP_E = [[1,2,'b','t'],[2,4,'b','t',null,'[card recognized]',[288,150,'end']],[2,3,'r','l',null,'[card not\nrecognized]',[400,78]],
  [4,5,'b','t'],[5,6,'b','t'],[6,9,'b','t',null,'[valid PIN]',[288,362,'end']],[6,7,'r','l',null,'[invalid PIN]',[420,308]],
  [7,4,'t','r',[[540,180]],'[< 3 tries]',[548,240,'start']],[7,8,'r','l',null,'[>= 3 tries]',[614,300]],[9,10,'b','t']];
// A: Get Balance (book exercise 7.6 Q1, first use case, key worked out here)
const A = {N:Object.assign({},TOP_N,{10:[300,470,'a','Select Account'],11:[300,540,'b'],12:[300,620,'a','Display Balance'],
    13:[540,540,'a','Eject Card'],14:[300,690,'a','Eject Card'],15:[300,765,'a','Print Welcome\nMessage']}),
  E:TOP_E.concat([[10,11,'b','t'],[11,12,'b','t',null,'[valid account]',[288,582,'end']],[11,13,'r','l',null,'[invalid account]',[395,528]],
    [12,14,'b','t'],[14,15,'b','t']]),
  ends:{s:[300,-25,1],e:[300,835,15]},vb:'90 -45 790 905',final:[3,8,13,15]};
// B: Transfer Funds (second use case)
const B = {N:Object.assign({},TOP_N,{10:[300,470,'a','Select Accounts, Amount'],11:[300,540,'b'],12:[300,610,'b'],13:[560,610,'a','Eject Card'],
    14:[300,680,'a','Transfer Funds'],15:[300,750,'a','Print Receipt'],16:[300,820,'a','Eject Card'],17:[300,895,'a','Print Welcome\nMessage']}),
  E:TOP_E.concat([[10,11,'b','t'],[11,12,'b','t',null,'[accounts valid]',[288,578,'end']],[11,13,'r','t',[[560,540]],'[account invalid]',[430,528]],
    [12,14,'b','t',null,'[enough funds]',[288,648,'end']],[12,13,'r','l',null,'[not enough funds]',[405,632]],
    [14,15,'b','t'],[15,16,'b','t'],[16,17,'b','t']]),
  ends:{s:[300,-25,1],e:[300,965,17]},vb:'90 -45 790 1035',final:[3,8,13,17]};
// C: Borrow Book at a library kiosk (generated set ex-7-6-draw)
const C = {N:{1:[300,40,'a','Scan Library Card'],2:[300,110,'b'],3:[540,110,'a','Show Error'],4:[300,180,'a','Show Member Name'],
    5:[300,250,'a','Check Fines'],6:[300,320,'b'],7:[580,320,'a','Show Amount Owed'],8:[300,400,'a','Prompt for Book'],9:[300,470,'a','Scan Book'],
    10:[300,540,'b'],11:[300,610,'a','Record Loan'],12:[580,610,'a','Show Reserved\nMessage'],13:[300,690,'a','Ask for Another Book'],14:[300,760,'b'],
    15:[300,830,'a','Print Receipt'],16:[300,900,'a','Show Start Screen']},
  E:[[1,2,'b','t'],[2,4,'b','t',null,'[card recognized]',[288,150,'end']],[2,3,'r','l',null,'[card not\nrecognized]',[405,78]],
    [4,5,'b','t'],[5,6,'b','t'],[6,8,'b','t',null,'[no fines]',[288,362,'end']],[6,7,'r','l',null,'[fines owed]',[395,308]],
    [8,9,'b','t'],[9,10,'b','t'],[10,11,'b','t',null,'[not reserved]',[288,578,'end']],[10,12,'r','t',[[580,540]],'[reserved]',[440,528]],
    [11,13,'b','t'],[12,13,'b','r',[[580,690]]],[13,14,'b','t'],
    [14,8,'l','l',[[150,760],[150,400]],'[another\nbook]',[142,575,'end']],[14,15,'b','t',null,'[no more books]',[312,798,'start']],[15,16,'b','t']],
  ends:{s:[300,-25,1],e:[300,965,16]},vb:'20 -45 860 1035',final:[3,7,16]};
// the professor's ATM graph (numbering ours), for the ATM set's tests
const ATM_E=[[1,2],[2,4],[2,3],[4,5],[5,6],[6,8],[6,7],[7,8],[7,9],[9,10],[10,12],[10,11],[11,4],[11,8],[12,13],[13,14],[14,15],[15,16],[15,19],[16,17],[16,19],[17,18],[17,19],[18,20],[18,19],[20,21],[21,22],[22,23]];
const plain = g => ({nodes:Object.keys(g.N).map(Number),edges:g.E.map(e=>[e[0],e[1]]),init:[1],final:g.final});
module.exports = {A,B,C,ATM_E,plain};
