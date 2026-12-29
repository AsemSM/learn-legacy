/* Mock final 2, part 2, one item per part. Every item from:'new'; keys checked in courses/swe326/final/_verify/mocks.js. */
var mk2w_client={nodes:['1','2','3','4','5','6','7','8'], edges:'1-2, 1-3, 2-3, 3-4, 4-3, 3-5, 5-6, 6-7, 6-8, 7-8', initial:['1'], final:['8'],
 label:{'2':'scanCard ()','4':'addBook (b)','5':'finish ()','7':'addBook (late)','8':'finish ()'},
 pos:{'1':[0,0],'2':[1,1],'3':[0,2],'4':[1,2],'5':[0,3],'6':[0,4],'7':[1,5],'8':[0,6]}};
QB.push(
/* ---------- Task 1: the use case (ch9) ---------- */
{id:'B-mock-final-2-written-1', part:'a', kind:'tp-sketch', from:'new', ansFrom:'ours',
 prompt:'<p><b>Task 1, the use case.</b> Draw the activity graph of Borrow Books: one action state per step, one decision per "if" or choice, with a guard on each edge out of a decision. Mark the initial node and the final nodes.</p>',
 a:{graph:'set', names:['1','2','3','4','5','6','7','8','9','10','11'], numbered:false, marks:true, typeHint:'1-2, 2-3, 2-4, ...',
    finalWhy:'Every run ends at Show Welcome; nothing follows it.'},
 steps:[
  'Step 1 is node 1, Scan Card. Step 2 decides on the card: decision 2, with [valid] to 4, Show Loans, and [not valid] to 3, Show Error. The first alternative sends 3 to the welcome screen, 11.',
  'Step 3 is node 5, Place Book. Step 4 decides with rule L: decision 6, with [L allows] to 7, Add Book, and [L refuses] to 8, Not Allowed. Both go on at step 5.',
  'Step 5 is a choice: decision 9, with [another book] back to 5 and [Finish] to 10, Print Receipt.',
  'Step 7: 10 → 11, Show Welcome. Initial node 1; final node 11.',
  {html:'11 nodes (8 action states, 3 decisions) and 13 edges.', fig:{graph:'set'}}],
 why:'Edges 1-2, 2-4 [valid], 2-3 [not valid], 3-11, 4-5, 5-6, 6-7 [L allows], 6-8 [L refuses], 7-9, 8-9, 9-5 [another], 9-10 [Finish], 10-11. Initial 1, final 11.'},

{id:'B-mock-final-2-written-2', part:'b', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give a smallest set of test paths for Node Coverage, and say why one path is not enough.</p>',
 steps:[
  'Show Error (3) is only on the invalid-card path, and Show Loans (4) only on the valid one: decision 2 sends a run to one or the other, so at least 2 paths.',
  'Path 1: <code>[1, 2, 3, 11]</code>.',
  'Path 2 must reach both 7 and 8. The loop 9 → 5 lets one run do it: a book that is lent, then one that is refused. <code>[1, 2, 4, 5, 6, 7, 9, 5, 6, 8, 9, 10, 11]</code>.',
  '2 test paths: [1, 2, 3, 11] and [1, 2, 4, 5, 6, 7, 9, 5, 6, 8, 9, 10, 11].'],
 why:'[1, 2, 3, 11] and [1, 2, 4, 5, 6, 7, 9, 5, 6, 8, 9, 10, 11].'},

{id:'B-mock-final-2-written-3', part:'c', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give a smallest set of test paths for Edge Coverage. Is it bigger than for Node Coverage?</p>',
 steps:[
  'The edges beyond the nodes are the decision outcomes: 2-3 and 2-4, 6-7 and 6-8, 9-5 and 9-10.',
  'The two paths from part (b) already take 6-7, 6-8, 9-5 (the second book) and 9-10, and the first takes 2-3 and 3-11.',
  'Edge 2-3 and edge 2-4 still need two paths, so 2 is the minimum.',
  'The same 2 paths: no, edge coverage needs no extra test here, because the loop lets one run take both outcomes of decisions 6 and 9.'],
 why:'The same two paths cover all 13 edges.'},

{id:'B-mock-final-2-written-4', part:'d', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Complete paths are not finite here, because of the loop 9 → 5. If a member may place at most two books per visit, how many complete paths are there? What does that make of complete path coverage?</p>',
 steps:[
  'Invalid card: one path, [1, 2, 3, 11].',
  'One book: it is lent (7) or refused (8): 2 paths.',
  'Two books: each book is lent or refused: 2 × 2 = 4 paths.',
  'With the bound, complete path coverage becomes feasible, as for the ATM\'s three PIN tries; these paths are also the candidates for scenarios.',
  'Total: 1 + 2 + 4 = 7 complete paths.'],
 why:'7 complete paths: 1 for an invalid card, 2 with one book, 4 with two.'},

/* ---------- Task 2: sequencing constraints on the client (ch8) ---------- */
{id:'B-mock-final-2-written-5', part:'e', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p><b>Task 2, sequencing constraints.</b> Draw the control flow graph of the client, with the kiosk call on each node that makes one.</p>',
 steps:[
  'Line 1 decides on the card: edges 1-2 and 1-3. Node 2 is scanCard (), and it goes on to 3.',
  'Line 3 is the for loop: 3-4 for each book (node 4, addBook (b)) and back 4-3; 3-5 when the pile is done.',
  'Node 5 is finish (). Line 6 decides on the late book: 6-7 (addBook (late)) and 6-8, with 7-8.',
  {html:'8 nodes, 10 edges: 1-2, 1-3, 2-3, 3-4, 4-3, 3-5, 5-6, 6-7, 6-8, 7-8. Initial 1, final 8.', fig:{graph:mk2w_client}}],
 why:'Edges 1-2, 1-3, 2-3, 3-4, 4-3, 3-5, 5-6, 6-7, 6-8, 7-8; calls on 2, 4, 5, 7, 8.'},

{id:'B-mock-final-2-written-6', part:'f', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Static checking: for each of the four rules, give one path in the graph that breaks it, or say that none exists.</p>',
 steps:[
  'Rule 1 (scan before every add): skip node 2 and reach an add. From the start, 1-3 then 3-4.',
  'Rule 2 (scan before every finish): skip node 2 and reach node 5 with an empty pile: 1-3, 3-5.',
  'Rule 3 (no add after a finish unless a scan between): finish at 5, then add at 7, and the graph has no scan in between.',
  'Rule 4, a should rule (no finish after a finish unless an add between): finish at 5, then straight to finish at 8.',
  'Rule 1: [1, 3, 4]. Rule 2: [1, 3, 5]. Rule 3: [5, 6, 7]. Rule 4 (should, a potential fault): [5, 6, 8].'],
 why:'Rule 1 [1, 3, 4]; rule 2 [1, 3, 5]; rule 3 [5, 6, 7]; rule 4 [5, 6, 8].'},

{id:'B-mock-final-2-written-7', part:'g', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Dynamic checking: give input values (card, the number of books in pile, late) that make the client really break rule 1, rule 3 and rule 4. Which of the three is only a potential fault?</p>',
 steps:[
  'Rule 1: card null and one book, no late book. The run is [1, 3, 4, 3, 5, 6, 8]: addBook with no scanCard (it breaks rule 2 too, at 5).',
  'Rule 3: a card, an empty pile and a late book. The run is [1, 2, 3, 5, 6, 7, 8]: finish, then addBook (late) with no scanCard between.',
  'Rule 4: a card, two books, no late book. The run is [1, 2, 3, 4, 3, 4, 3, 5, 6, 8]: finish twice with no addBook between. In fact every run without a late book does this.',
  'Rules 1 and 3 are must rules: faults. Rule 4 is a should rule: a potential fault, perhaps the second finish () belongs inside the if.'],
 why:'Rule 1: no card, one book, no late. Rule 3: card, no books, late book. Rule 4: card, books, no late (potential fault only).'},

/* ---------- Task 3: rule L as a predicate (ch11) ---------- */
{id:'B-mock-final-2-written-8', part:'h', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p><b>Task 3, logic coverage.</b> Write rule L as a predicate p over a, b, c, d, then compute and simplify p<sub>c</sub>.</p>',
 a:{expr:'a ∧ b ∧ ¬d', show:'a ∧ b ∧ ¬d', lhs:'p_c', of:'a ∧ b ∧ (¬c ∨ d)', major:'c'},
 steps:[
  'p = a ∧ b ∧ (¬c ∨ d): c is "reserved", so "not reserved" is ¬c.',
  'p<sub>c</sub> = (a ∧ b ∧ (false ∨ d)) ⊕ (a ∧ b ∧ (true ∨ d)) = (a ∧ b ∧ d) ⊕ (a ∧ b).',
  'With y = a ∧ b: (y ∧ d) ⊕ y is true exactly when y is true and d is false.',
  'So p<sub>c</sub> = <b>a ∧ b ∧ ¬d</b>: fees paid, few overdue, not staff.'],
 why:'p_c = a ∧ b ∧ ¬d.'},

{id:'B-mock-final-2-written-9', part:'i', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p>Compute and simplify p<sub>a</sub>.</p>',
 a:{expr:'b ∧ (¬c ∨ d)', show:'b ∧ (¬c ∨ d)', lhs:'p_a', of:'a ∧ b ∧ (¬c ∨ d)', major:'a'},
 steps:[
  'p<sub>a</sub> = (b ∧ (¬c ∨ d)) ⊕ false.',
  'x ⊕ false = x.',
  'So p<sub>a</sub> = <b>b ∧ (¬c ∨ d)</b>: in an and, a clause decides when all the others are true. p<sub>b</sub> = a ∧ (¬c ∨ d) the same way.'],
 why:'p_a = b ∧ (¬c ∨ d).'},

{id:'B-mock-final-2-written-10', part:'j', kind:'tp-pairs', from:'new', ansFrom:'ours',
 prompt:'<p>List all pairs of rows that satisfy CACC with respect to clause <b>b</b> (rows 1 to 16, row 1 all true, a changing slowest).</p>',
 a:{pred:'a ∧ b ∧ (¬c ∨ d)', clause:'b', crit:'CACC'},
 steps:[
  'p<sub>b</sub> = a ∧ (¬c ∨ d): a true, and (c, d) is TT, FT or FF.',
  'With b true: rows 1 (c, d = TT), 3 (FT), 4 (FF). With b false: rows 5, 7, 8.',
  'p is true in rows 1, 3, 4 and false in 5, 7, 8, so every true row pairs with every false row.',
  'Nine pairs: (1, 5), (1, 7), (1, 8), (3, 5), (3, 7), (3, 8), (4, 5), (4, 7), (4, 8).'],
 why:'(1,5) (1,7) (1,8) (3,5) (3,7) (3,8) (4,5) (4,7) (4,8).'},

{id:'B-mock-final-2-written-11', part:'k', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Find a smallest set of rows that satisfies CACC for all four clauses, and say which pair serves each. How many RACC pairs does clause a have?</p>',
 steps:[
  'Clause c: p<sub>c</sub> = a ∧ b ∧ ¬d leaves one pair, (2, 4). Clause d: p<sub>d</sub> = a ∧ b ∧ c leaves one pair, (1, 2). So rows 1, 2, 4 are forced.',
  'Clause a pairs a true row from {1, 3, 4} with a false row from {9, 11, 12}: take (1, 9). Clause b: take (1, 5). Neither 9 nor 5 can be shared, as a needs a false and b needs b false in their second row.',
  'So 5 rows, and no 4-row set works.',
  'RACC for a keeps b, c, d fixed: (1, 9), (3, 11), (4, 12): 3 pairs.',
  'Rows 1, 2, 4, 5, 9: a (1, 9), b (1, 5), c (2, 4), d (1, 2). Clause a has 3 RACC pairs.'],
 why:'Rows 1, 2, 4, 5, 9 (a (1, 9), b (1, 5), c (2, 4), d (1, 2)); 3 RACC pairs for a.'}
);
