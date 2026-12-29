/* Parts of Book exercise 8.3, question 4, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-3-4-1',
 part:'pa',
 kind:'tp-formula',
 ansFrom:'ours',
 prompt:'<p>For p = (a ∨ (b ∧ c)) ∧ d, compute p<sub>a</sub>, the condition under which clause a determines p. Check it with the tabular method.</p>',
 a:{expr:'(not b or not c) and d', show:'(¬b ∨ ¬c) ∧ d', lhs:'p_a', of:'(a or (b and c)) and d', major:'a'},
 steps:[
  '<p><b>1. XOR.</b> Replace a by true, then by false, and XOR the two:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>a</sub> = p<sub>a=true</sub> ⊕ p<sub>a=false</sub></p>',
  '<p><b>2. Simplify one law at a time.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">= ((true ∨ (b ∧ c)) ∧ d) ⊕ ((false ∨ (b ∧ c)) ∧ d)\n= (true ∧ d) ⊕ (b ∧ c ∧ d)\n= d ⊕ (b ∧ c ∧ d)\n= (d ∧ ¬(b ∧ c ∧ d)) ∨ (¬d ∧ (b ∧ c ∧ d))\n= d ∧ (¬b ∨ ¬c ∨ ¬d)\n= (¬b ∨ ¬c) ∧ d</p>',
  '<p><b>3. Tabular check.</b> In the 16-row truth table (row 1 all true), a determines p in the rows where flipping a alone flips p. Rows 8 apart differ only in a:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">(3, 11)  (5, 13)  (7, 15)</p><p>Exactly these rows satisfy (¬b ∨ ¬c) ∧ d.</p>',
  '<p><b>The answer.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>a</sub> = (¬b ∨ ¬c) ∧ d</p>'],
 why:'p_a = (¬b ∨ ¬c) ∧ d; rows 3, 5, 7, 11, 13, 15.'},

{id:'B-ex-8-3-4-2',
 part:'pb',
 kind:'tp-formula',
 ansFrom:'ours',
 prompt:'<p>For p = (a ∨ (b ∧ c)) ∧ d, compute p<sub>b</sub>, the condition under which clause b determines p. Check it with the tabular method.</p>',
 a:{expr:'not a and c and d', show:'¬a ∧ c ∧ d', lhs:'p_b', of:'(a or (b and c)) and d', major:'b'},
 steps:[
  '<p><b>1. XOR.</b> Replace b by true, then by false, and XOR the two:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>b</sub> = p<sub>b=true</sub> ⊕ p<sub>b=false</sub></p>',
  '<p><b>2. Simplify one law at a time.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">= ((a ∨ (true ∧ c)) ∧ d) ⊕ ((a ∨ (false ∧ c)) ∧ d)\n= ((a ∨ c) ∧ d) ⊕ ((a ∨ false) ∧ d)\n= ((a ∨ c) ∧ d) ⊕ (a ∧ d)\n= ((a ∨ c) ∧ d ∧ ¬(a ∧ d)) ∨ (¬((a ∨ c) ∧ d) ∧ (a ∧ d))\n= ((a ∨ c) ∧ d ∧ (¬a ∨ ¬d)) ∨ (((¬a ∧ ¬c) ∨ ¬d) ∧ (a ∧ d))\n= (¬a ∧ (a ∨ c) ∧ d) ∨ (a ∧ (¬a ∧ ¬c) ∧ d)\n= (¬a ∧ (a ∨ c) ∧ d) ∨ (false ∧ d)\n= (¬a ∧ (a ∨ c) ∧ d) ∨ false\n= ¬a ∧ (a ∨ c) ∧ d\n= ¬a ∧ c ∧ d</p>',
  '<p><b>3. Tabular check.</b> In the 16-row truth table (row 1 all true), b determines p in the rows where flipping b alone flips p. Rows 4 apart differ only in b:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">(9, 13)</p><p>Exactly these rows satisfy ¬a ∧ c ∧ d.</p>',
  '<p><b>The answer.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>b</sub> = ¬a ∧ c ∧ d</p>'],
 why:'p_b = ¬a ∧ c ∧ d; rows 9, 13.'},

{id:'B-ex-8-3-4-3',
 part:'pc',
 kind:'tp-formula',
 ansFrom:'ours',
 prompt:'<p>For p = (a ∨ (b ∧ c)) ∧ d, compute p<sub>c</sub>, the condition under which clause c determines p. Check it with the tabular method.</p>',
 a:{expr:'not a and b and d', show:'¬a ∧ b ∧ d', lhs:'p_c', of:'(a or (b and c)) and d', major:'c'},
 steps:[
  '<p><b>1. XOR.</b> Replace c by true, then by false, and XOR the two:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>c</sub> = p<sub>c=true</sub> ⊕ p<sub>c=false</sub></p>',
  '<p><b>2. Simplify one law at a time.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">= ((a ∨ (b ∧ true)) ∧ d) ⊕ ((a ∨ (b ∧ false)) ∧ d)\n= ((a ∨ b) ∧ d) ⊕ ((a ∨ false) ∧ d)\n= ((a ∨ b) ∧ d) ⊕ (a ∧ d)\n= ((a ∨ b) ∧ d ∧ ¬(a ∧ d)) ∨ (¬((a ∨ b) ∧ d) ∧ (a ∧ d))\n= ((a ∨ b) ∧ d ∧ (¬a ∨ ¬d)) ∨ (((¬a ∧ ¬b) ∨ ¬d) ∧ (a ∧ d))\n= (¬a ∧ (a ∨ b) ∧ d) ∨ (a ∧ (¬a ∧ ¬b) ∧ d)\n= (¬a ∧ (a ∨ b) ∧ d) ∨ (false ∧ d)\n= (¬a ∧ (a ∨ b) ∧ d) ∨ false\n= ¬a ∧ (a ∨ b) ∧ d\n= ¬a ∧ b ∧ d</p>',
  '<p><b>3. Tabular check.</b> In the 16-row truth table (row 1 all true), c determines p in the rows where flipping c alone flips p. Rows 2 apart differ only in c:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">(9, 11)</p><p>Exactly these rows satisfy ¬a ∧ b ∧ d.</p>',
  '<p><b>The answer.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>c</sub> = ¬a ∧ b ∧ d</p>'],
 why:'p_c = ¬a ∧ b ∧ d; rows 9, 11.'},

{id:'B-ex-8-3-4-4',
 part:'pd',
 kind:'tp-formula',
 ansFrom:'ours',
 prompt:'<p>For p = (a ∨ (b ∧ c)) ∧ d, compute p<sub>d</sub>, the condition under which clause d determines p. Check it with the tabular method.</p>',
 a:{expr:'a or (b and c)', show:'a ∨ (b ∧ c)', lhs:'p_d', of:'(a or (b and c)) and d', major:'d'},
 steps:[
  '<p><b>1. XOR.</b> Replace d by true, then by false, and XOR the two:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>d</sub> = p<sub>d=true</sub> ⊕ p<sub>d=false</sub></p>',
  '<p><b>2. Simplify one law at a time.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">= ((a ∨ (b ∧ c)) ∧ true) ⊕ ((a ∨ (b ∧ c)) ∧ false)\n= (a ∨ (b ∧ c)) ⊕ false\n= a ∨ (b ∧ c)</p>',
  '<p><b>3. Tabular check.</b> In the 16-row truth table (row 1 all true), d determines p in the rows where flipping d alone flips p. Rows 1 apart differ only in d:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">(1, 2)  (3, 4)  (5, 6)  (7, 8)  (9, 10)</p><p>Exactly these rows satisfy a ∨ (b ∧ c).</p>',
  '<p><b>The answer.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>d</sub> = a ∨ (b ∧ c)</p>'],
 why:'p_d = a ∨ (b ∧ c); rows 1, 2, 3, 4, 5, 6, 7, 8, 9, 10.'}
);
