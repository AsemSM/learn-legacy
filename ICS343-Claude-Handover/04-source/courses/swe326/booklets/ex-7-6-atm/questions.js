/* Parts of the generated ATM set. Keys worked out here; every set and count is checked in courses/swe326/ch9/_verify/keys.js. */
QB.push(
{id:'B-ex-7-6-atm-1', part:'a', kind:'tp-tests', from:'new', ansFrom:'ours',
 prompt:'<p>From the candidate tests, pick a minimal test set that achieves Node Coverage on the activity graph.</p>',
 a:{crit:'NC', minimal:true, keys:[['t1','t2','t5','t10']]},
 tip:'Start with the final nodes: each test ends at exactly one of them.',
 steps:[
  'Node Coverage needs every one of the 23 nodes on some test. Start from the ends: a test path stops at a final node, and there are four (3, 8, 19, 23), so at least four tests, one ending at each.',
  'Node 3 is reached only by t1. Node 23 is reached by t9 and t10. Node 19 by t5 to t8. Node 8 by t2, t3 and t4.',
  'Branch 11 is the catch: only a test with a wrong PIN passes it. t10 (cash after one wrong PIN) passes 11 and reaches 23, so it covers both at once. With t9 instead, 11 must come from t4.',
  'So {t1, t2, t5, t10}: t1 gives 3, t2 gives 8, t5 gives 19, t10 gives 11 and 16 to 23. Dropping any one loses its final node, so the set is minimal.',
  '<b>{t1, t2, t5, t10}</b>. Other minimal sets work too, such as {t1, t4, t6, t9} (t4 then covers 11 and 8).'
 ],
 why:'For example {t1, t2, t5, t10}: one test per final node, with t10 also passing branch 11.'},

{id:'B-ex-7-6-atm-2', part:'b', kind:'tp-tests', from:'new', ansFrom:'ours',
 prompt:'<p>From the candidate tests, pick a minimal test set that achieves Edge Coverage.</p>',
 a:{crit:'EC', minimal:true, keys:[['t1','t2','t3','t4','t5','t6','t7','t8','t9'],['t1','t2','t3','t4','t5','t6','t7','t8','t10']]},
 tip:'Count the edges that end at a final node.',
 steps:[
  'Count the edges into final nodes: (2, 3) into 3; (6, 8), (7, 8), (11, 8) into 8; (15, 19), (16, 19), (17, 19), (18, 19) into 19; (22, 23) into 23. That is 1 + 3 + 4 + 1 = 9, and each test takes exactly one, so at least nine tests.',
  'Each of those edges is the last edge of one alternative or of the main path: t1 (2, 3), t2 (6, 8), t3 (7, 8), t4 (11, 8), t5 (15, 19), t6 (16, 19), t7 (17, 19), t8 (18, 19), and t9 or t10 for (22, 23).',
  'The two loop edges, (10, 11) and (11, 4), ride along in t4, which goes round the loop on its way to Confiscate Card. Every other edge lies on the shared front part of these paths.',
  '<b>{t1, t2, t3, t4, t5, t6, t7, t8, t9}</b>, or the same with t10 in place of t9: the main path plus one test per alternative.'
 ],
 why:'{t1, ..., t9} (or t10 for t9): nine edges end at a final node, one test each.'},

{id:'B-ex-7-6-atm-3', part:'c', kind:'tp-paths', from:'new', ansFrom:'ours',
 prompt:'<p>The path <code>[1, 2, 4, 5, 6, 7, 9, 10, 11, 8]</code> is a test path of the graph, yet no customer can make the ATM follow it. Why? Write the test path the ATM really runs when a customer enters a wrong PIN three times.</p>',
 a:{boxes:[{label:'Three wrong PINs', one:true, ph:'[1, 2, 4, ...]', paths:[['1','2','4','5','6','7','9','10','11','4','5','6','7','9','10','11','4','5','6','7','9','10','11','8']], why:'Branch 11 sends the first two wrong PINs back to node 4.'}]},
 steps:[
  'Every edge of [1, 2, 4, 5, 6, 7, 9, 10, 11, 8] is in the graph, so it is a test path. But branch 11 takes (11, 8) only under [>= 3 tries], and the try count is a variable inside the ATM, not part of the graph.',
  'On the first visit to node 11 the count is 1, so [< 3 tries] holds and the run must go back to Prompt for PIN, node 4. The path is infeasible.',
  'The run passes node 11 three times: tries 1 and 2 go back to 4 through 5, 6, 7, 9 and 10; try 3 goes to 8.',
  '<b>[1, 2, 4, 5, 6, 7, 9, 10, 11, 4, 5, 6, 7, 9, 10, 11, 4, 5, 6, 7, 9, 10, 11, 8]</b>'
 ],
 why:'The try count is 1 on the first visit to 11. The real path loops twice: [1, 2, 4, 5, 6, 7, 9, 10, 11, 4, 5, 6, 7, 9, 10, 11, 4, 5, 6, 7, 9, 10, 11, 8].'},

{id:'B-ex-7-6-atm-4',imp:1,keyWhy:'Counting scenarios of a use case graph with a loop limit.', part:'d', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>With the 3-try limit, how many complete paths does the graph have? Which of them would domain knowledge drop as scenarios, and how many scenarios are left?</p>',
 steps:[
  'Group the complete paths by how the run ends, and count how many wrong PINs can come first. Branch 11 allows 0, 1 or 2 wrong PINs before a right one; the third wrong PIN ends the run at Confiscate Card.',
  'Card not recognized: 1 path (no PIN yet). Card expired, card lost: 1 path each with no wrong PIN, and 1 each after 1 or after 2 wrong PINs, because the loop goes back through the expiry and lost checks: 2 × 3 = 6. Three wrong PINs: 1.',
  'After a right PIN the run ends in one of five ways: invalid account, daily limit, account funds, ATM out of cash, or cash. Each can follow 0, 1 or 2 wrong PINs: 5 × 3 = 15.',
  'Complete paths: 1 + 6 + 1 + 15 = <b>23</b>.',
  'Four of them have the card turn expired or lost between two PIN tries (expired or lost, on try 2 or 3). A card does not expire or get reported lost while its owner stands at the ATM, so these make no sense to users. <b>23 − 4 = 19 scenarios.</b>'
 ],
 why:'23 complete paths; dropping the 4 where the card turns expired or lost between PIN tries leaves 19 scenarios.'},

{id:'B-ex-7-6-atm-5', part:'e', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Write the test case for t5 (invalid account): the inputs, in order, and the expected result.</p>',
 steps:[
  'Walk the path of t5, [1, 2, 4, 5, 6, 7, 9, 10, 12, 13, 14, 15, 19], from the precondition: the ATM shows the idle welcome message.',
  'Node 1 and [card recognized]: insert a card the ATM can read. [card not expired] and [card not lost]: the card must be in date and not reported. Node 5 and [valid PIN]: enter the card\'s PIN.',
  '[select withdraw]: choose Withdraw Funds. Node 14 and [invalid account]: enter an account number the card cannot access, such as 999. Any amount will do, because the run stops before the amount is checked.',
  'The expected result comes from the alternative in the use case text: the system displays an error message, ejects the card, and the welcome message is displayed. No cash is dispensed.',
  '<b>Inputs:</b> a readable, valid card; its PIN; Withdraw Funds; account 999; any amount. <b>Expected:</b> error message, card ejected, welcome message, no cash.'
 ],
 why:'Valid card, right PIN, Withdraw Funds, an account the card cannot access; expect an error message, the card ejected and the welcome message.'}
);
