/* Timed problem 7, one item per part. Every item from:'new'; keys from test-logic, checked in courses/swe326/final/_verify/keys.js. */
QB.push(
{id:'B-fin-7-acc-1', part:'a', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p>Compute and simplify p<sub>a</sub>, the condition under which a determines p.</p>',
 a:{expr:'¬b ∧ ¬c', show:'¬b ∧ ¬c', lhs:'p_a', of:'(a ∧ ¬b) ∨ c', major:'a'},
 steps:[
  'p<sub>a</sub> = p<sub>a=true</sub> ⊕ p<sub>a=false</sub>.',
  '= ((true ∧ ¬b) ∨ c) ⊕ ((false ∧ ¬b) ∨ c) &nbsp;<span class="muted">(replace a by true, then by false)</span>',
  '= (¬b ∨ c) ⊕ c &nbsp;<span class="muted">(true ∧ x = x; false ∧ x = false; false ∨ x = x)</span>',
  '= ((¬b ∨ c) ∧ ¬c) ∨ (¬(¬b ∨ c) ∧ c) &nbsp;<span class="muted">(x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y))</span>',
  '= (¬b ∧ ¬c) ∨ (b ∧ ¬c ∧ c) &nbsp;<span class="muted">(distribute; De Morgan: ¬(¬b ∨ c) = b ∧ ¬c)</span>',
  '= ¬b ∧ ¬c &nbsp;<span class="muted">(¬c ∧ c = false)</span>',
  'So p<sub>a</sub> = <b>¬b ∧ ¬c</b>: a decides p only in rows 4 and 8.'],
 why:'p_a = ¬b ∧ ¬c.'},

{id:'B-fin-7-acc-2', part:'b', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p>Compute and simplify p<sub>b</sub>.</p>',
 a:{expr:'a ∧ ¬c', show:'a ∧ ¬c', lhs:'p_b', of:'(a ∧ ¬b) ∨ c', major:'b'},
 steps:[
  'p<sub>b</sub> = p<sub>b=true</sub> ⊕ p<sub>b=false</sub>.',
  '= ((a ∧ false) ∨ c) ⊕ ((a ∧ true) ∨ c) &nbsp;<span class="muted">(b true makes ¬b false, and the other way round)</span>',
  '= c ⊕ (a ∨ c) &nbsp;<span class="muted">(x ∧ false = false; x ∧ true = x)</span>',
  '= (c ∧ ¬(a ∨ c)) ∨ (¬c ∧ (a ∨ c)) &nbsp;<span class="muted">(x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y))</span>',
  '= (c ∧ ¬a ∧ ¬c) ∨ (¬c ∧ a) &nbsp;<span class="muted">(De Morgan; ¬c ∧ c = false)</span>',
  '= a ∧ ¬c',
  'So p<sub>b</sub> = <b>a ∧ ¬c</b>: rows 2 and 4.'],
 why:'p_b = a ∧ ¬c.'},

{id:'B-fin-7-acc-3', part:'c', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p>Compute and simplify p<sub>c</sub>.</p>',
 a:{expr:'¬a ∨ b', show:'¬a ∨ b', lhs:'p_c', of:'(a ∧ ¬b) ∨ c', major:'c'},
 steps:[
  'p<sub>c</sub> = p<sub>c=true</sub> ⊕ p<sub>c=false</sub>.',
  '= ((a ∧ ¬b) ∨ true) ⊕ ((a ∧ ¬b) ∨ false) &nbsp;<span class="muted">(replace c by true, then by false)</span>',
  '= true ⊕ (a ∧ ¬b) &nbsp;<span class="muted">(x ∨ true = true; x ∨ false = x)</span>',
  '= ¬(a ∧ ¬b) &nbsp;<span class="muted">(true ⊕ x = ¬x)</span>',
  '= ¬a ∨ b &nbsp;<span class="muted">(De Morgan)</span>',
  'So p<sub>c</sub> = <b>¬a ∨ b</b>: rows 1, 2, 5, 6, 7 and 8.'],
 why:'p_c = ¬a ∨ b.'},

{id:'B-fin-7-acc-4', part:'d', kind:'tp-pairs', from:'new', ansFrom:'ours',
 prompt:'<p>List all pairs of rows that satisfy GACC with respect to clause <b>c</b>.</p>',
 a:{pred:'(a ∧ ¬b) ∨ c', clause:'c', crit:'GACC'},
 steps:[
  'Start from p<sub>c</sub> = ¬a ∨ b: c determines p in rows 1, 2, 5, 6, 7 and 8.',
  'Of these, c is true in 1, 5 and 7, and false in 2, 6 and 8.',
  'GACC pairs any of the first three with any of the last three: 3 × 3 = <b>9 pairs</b>: (1, 2), (1, 6), (1, 8), (5, 2), (5, 6), (5, 8), (7, 2), (7, 6), (7, 8).'],
 why:'(1, 2), (1, 6), (1, 8), (5, 2), (5, 6), (5, 8), (7, 2), (7, 6), (7, 8).'},

{id:'B-fin-7-acc-5', part:'e', kind:'tp-pairs', from:'new', ansFrom:'ours',
 prompt:'<p>List all pairs of rows that satisfy CACC with respect to clause <b>c</b>.</p>',
 a:{pred:'(a ∧ ¬b) ∨ c', clause:'c', crit:'CACC'},
 steps:[
  'CACC keeps the GACC pairs in which p also differs.',
  'In rows 1, 5 and 7, p is true (c is true). In rows 2, 6 and 8, p is false. So p differs in every one of the 9 pairs.',
  'All <b>9 pairs</b> again. Here CACC and GACC give the same pairs for c.'],
 why:'The same 9 pairs as GACC.'},

{id:'B-fin-7-acc-6', part:'f', kind:'tp-pairs', from:'new', ansFrom:'ours',
 prompt:'<p>List all pairs of rows that satisfy RACC with respect to clause <b>c</b>.</p>',
 a:{pred:'(a ∧ ¬b) ∨ c', clause:'c', crit:'RACC'},
 steps:[
  'RACC keeps the CACC pairs in which the minor clauses a and b have the same values.',
  'Row 1 is TT for a and b: its partner is row 2 (TT). Row 5 is FT: row 6. Row 7 is FF: row 8.',
  '<b>3 pairs</b>: (1, 2), (5, 6), (7, 8). Pairs like (1, 6) change a, so they are CACC only.'],
 why:'(1, 2), (5, 6), (7, 8).'},

{id:'B-fin-7-acc-7', part:'g', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give a smallest set of rows that satisfies CACC for all three clauses.</p>',
 steps:[
  'Clause a: p<sub>a</sub> = ¬b ∧ ¬c holds in rows 4 and 8 only, and p differs there (T, F). The only pair is (4, 8).',
  'Clause b: p<sub>b</sub> = a ∧ ¬c holds in rows 2 and 4 (p F, T). The only pair is (2, 4).',
  'So rows 2, 4 and 8 are forced. Clause c needs a row with c true (1, 5 or 7): none of 2, 4, 8 has one, so add one, for example row 1, paired with 2 or 8.',
  '<b>4 rows</b>, for example {1, 2, 4, 8}: pairs (4, 8) for a, (2, 4) for b, (1, 2) for c. Three rows are never enough.'],
 why:'4 rows, e.g. {1, 2, 4, 8}: a (4, 8), b (2, 4), c (1, 2) or (1, 8).'}
);
