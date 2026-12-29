# SWE 326, Chapter 11: Determination by XOR and Row pairs

The last two sections of Chapter 11 (Logic coverage). Every slide is here, with every clickable example written out in full.

Notation used throughout:

- **p** is the predicate (the whole condition). **c** is the clause we are studying, called the **major clause**. The other clauses are the **minor clauses**.
- **c determines p** means: with the minor clauses fixed, flipping c flips p.
- **p_c** (read "p sub c") is the condition on the minor clauses under which c determines p.
- **p_c=true** is p with every c replaced by true. **p_c=false** is p with every c replaced by false.
- **⊕** is exclusive or (XOR): true when exactly one side is true, not both.
- **¬** is not, **∧** is and, **∨** is or, **↔** is "equals" (true when both sides have the same value).

---

## Section 6: Determination by XOR

### Slide 1. Turning determination into a formula

**Why we need a method.** Trying truth-table rows one by one to see where a clause determines p gets slow on bigger predicates.

**Two copies of the predicate.** Determination says that c = true and c = false must give different values of p. So we build two copies of p (c must appear once in p):

- **p_c=true**: p with every c replaced by true.
- **p_c=false**: p with every c replaced by false.

**Their exclusive or.** Both copies contain only the minor clauses. They differ exactly when their exclusive or is true. That exclusive or is p_c, the condition under which c determines p:

> **p_c = p_c=true ⊕ p_c=false**
>
> p_c is true exactly where c determines p.

**A first example.** In p = a ∨ b, clause a determines p when b is false:

p_a = (true ∨ b) ⊕ (false ∨ b) = true ⊕ b = ¬b

**The laws you need (the slide's reference panel):**

XOR truth table:

| x | y | x ⊕ y |
|---|---|---|
| F | F | F |
| F | T | T |
| T | F | T |
| T | T | F |

XOR identities (the important ones):

- false ⊕ x = x
- true ⊕ x = ¬x
- x ⊕ x = false
- x ⊕ ¬x = true
- x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y) (the expansion, for when nothing else applies)

And, or and De Morgan:

- true ∧ x = x, false ∧ x = false
- true ∨ x = true, false ∨ x = x
- ¬(x ∧ y) = ¬x ∨ ¬y, ¬(x ∨ y) = ¬x ∧ ¬y

These identities do almost every simplification in this section.

**Remember:** p_c = p_c=true ⊕ p_c=false is true exactly where c determines p. Learn the ⊕ identities.

---

### Slide 2. First derivations: or, and, and an equivalence

Every derivation makes **three moves**:

1. Write the two copies of p, with c replaced by true and by false.
2. Simplify each copy with the identities for true and false.
3. Simplify the exclusive or.

The four examples, in full (on the slide you pick one at a time):

**(1) p = a ∨ b, clause a**

| Line | Law used |
|---|---|
| p_a = (true ∨ b) ⊕ (false ∨ b) | replace a by true, then by false |
| = true ⊕ b | true ∨ x = true; false ∨ x = x |
| = ¬b | true ⊕ x = ¬x |

a determines p exactly when b is false.

**(2) p = a ∧ b, clause a**

| Line | Law used |
|---|---|
| p_a = (true ∧ b) ⊕ (false ∧ b) | replace a by true, then by false |
| = b ⊕ false | true ∧ x = x; false ∧ x = false |
| = b | false ⊕ x = x |

a determines p exactly when b is true.

**(3) p = a ∨ (b ∧ c), clause a**

| Line | Law used |
|---|---|
| p_a = (true ∨ (b ∧ c)) ⊕ (false ∨ (b ∧ c)) | replace a by true, then by false |
| = true ⊕ (b ∧ c) | true ∨ x = true; false ∨ x = x |
| = ¬(b ∧ c) | true ⊕ x = ¬x |
| = ¬b ∨ ¬c | De Morgan |

a determines p when b or c (or both) is false.

**(4) p = a ↔ b, clause a**

| Line | Law used |
|---|---|
| p_a = (true ↔ b) ⊕ (false ↔ b) | replace a by true, then by false |
| = b ⊕ ¬b | true ↔ x = x; false ↔ x = ¬x |
| = true | x ⊕ ¬x = true |

a determines p for **every** value of b. That is why GACC could serve clause a with the rows TT and FF.

**Each result reads as a rule:** in a ∧ b, a decides p when b is true.

**Remember:** a ∨ b: p_a = ¬b. a ∧ b: p_a = b. a ∨ (b ∧ c): p_a = ¬b ∨ ¬c. a ↔ b: p_a = true.

---

### Slide 3. A more subtle example: a clause that never matters

> p = (a ∧ b) ∨ (a ∧ ¬b)

This predicate seems to use two clauses.

**Clause a.** Replacing a by true leaves b ∨ ¬b, which is true. Replacing a by false leaves false.

| Line | Law used |
|---|---|
| p_a = ((true ∧ b) ∨ (true ∧ ¬b)) ⊕ ((false ∧ b) ∨ (false ∧ ¬b)) | replace a by true, then by false |
| = (b ∨ ¬b) ⊕ (false ∨ false) | true ∧ x = x; false ∧ x = false |
| = true ⊕ false | b ∨ ¬b = true |
| = true | true ⊕ x = ¬x |

So a determines p in **every** test.

**Clause b.** Both copies simplify to a.

| Line | Law used |
|---|---|
| p_b = ((a ∧ true) ∨ (a ∧ ¬true)) ⊕ ((a ∧ false) ∨ (a ∧ ¬false)) | replace b by true, then by false |
| = (a ∨ false) ⊕ (false ∨ a) | true ∧ x = x; ¬true = false; false ∧ x = false; ¬false = true |
| = a ⊕ a | false ∨ x = x |
| = false | x ⊕ x = false |

p_b is false: **b never determines p**. Flipping b never changes p, so the predicate is really just p = a.

**What p_c = false means.** When p_c = false, every active clause requirement for c is **infeasible**. A clause that cannot affect its predicate is **redundant**, which is a strong sign of a fault: perhaps a different clause was meant.

**Remember:** p_c = false means c never determines p. It is redundant, ACC for it is infeasible, and the predicate is likely wrong.

---

### Slide 4. An extra subtle example: p = a ∧ (b ∨ c)

> p = a ∧ (b ∨ c)

**Clause a.** The copies are b ∨ c and false, so p_a = b ∨ c.

| Line | Law used |
|---|---|
| p_a = (true ∧ (b ∨ c)) ⊕ (false ∧ (b ∨ c)) | replace a by true, then by false |
| = (b ∨ c) ⊕ false | true ∧ x = x; false ∧ x = false |
| = b ∨ c | false ⊕ x = x |

That allows **three** settings of b and c (TT, TF, FT), not one. This freedom is exactly where CACC and RACC part ways.

**Clause b: the copies.** b = true makes b ∨ c true, so the first copy is a. b = false leaves c, so the second copy is a ∧ c. That leaves a ⊕ (a ∧ c), where **no identity for true or false applies**.

**Expand the exclusive or.** Write ⊕ with and, or and not, here with x = a and y = a ∧ c:

x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y)

a ⊕ (a ∧ c) = (a ∧ ¬(a ∧ c)) ∨ (¬a ∧ a ∧ c)

**Simplify, one law per line.** Two laws do the rest:

- A clause and its negation are never both true: x ∧ ¬x = false.
- De Morgan's law moves a not inside a bracket and swaps and with or: ¬(x ∧ y) = ¬x ∨ ¬y.

The full derivation of p_b:

| Line | Law used |
|---|---|
| p_b = (a ∧ (true ∨ c)) ⊕ (a ∧ (false ∨ c)) | replace b by true, then by false |
| = (a ∧ true) ⊕ (a ∧ c) | true ∨ x = true; false ∨ x = x |
| = a ⊕ (a ∧ c) | true ∧ x = x |
| = (a ∧ ¬(a ∧ c)) ∨ (¬a ∧ (a ∧ c)) | x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y) |
| = a ∧ ¬(a ∧ c) | ¬a ∧ a ∧ c = false, so drop it (false ∨ x = x) |
| = a ∧ (¬a ∨ ¬c) | De Morgan: ¬(x ∧ y) = ¬x ∨ ¬y |
| = (a ∧ ¬a) ∨ (a ∧ ¬c) | distribute the and |
| = a ∧ ¬c | a ∧ ¬a = false, so drop it |

**The result:** p_b = a ∧ ¬c. b decides p when a is true and c is false (rows 2 and 4 of the truth table).

**Clause c, by the same steps:**

| Line | Law used |
|---|---|
| p_c = (a ∧ (b ∨ true)) ⊕ (a ∧ (b ∨ false)) | replace c by true, then by false |
| = (a ∧ true) ⊕ (a ∧ b) | x ∨ true = true; x ∨ false = x |
| = a ⊕ (a ∧ b) | true ∧ x = x |
| = (a ∧ ¬(a ∧ b)) ∨ (¬a ∧ a ∧ b) | expand ⊕ |
| = a ∧ (¬a ∨ ¬b) | drop the false part; De Morgan |
| = a ∧ ¬b | a ∧ ¬a = false |

c decides p when a is true and b is false (rows 3 and 4).

**Remember:** a ∧ (b ∨ c): p_a = b ∨ c, p_b = a ∧ ¬c, p_c = a ∧ ¬b. Stuck on x ⊕ y? Expand it, then use De Morgan and x ∧ ¬x = false.

---

### Quick check: Derive p_b

**p = a ∨ (b ∧ c). Which expression is p_b?**

- A. c
- B. ¬a ∨ c
- C. a ∧ c
- D. ¬a ∧ c

**Answer: D, ¬a ∧ c.**

p_b = (a ∨ (true ∧ c)) ⊕ (a ∨ (false ∧ c)) = (a ∨ c) ⊕ a. Expand: ((a ∨ c) ∧ ¬a) ∨ (¬(a ∨ c) ∧ a). The second part is (¬a ∧ ¬c ∧ a) = false. The first part is (a ∧ ¬a) ∨ (c ∧ ¬a) = ¬a ∧ c. So b decides p when a is false and c is true: a must not already make p true, and c must let b through the and.

### Key practice question for this section

**p = a ∧ b. What is p_a?** Answer: p_a = (true ∧ b) ⊕ (false ∧ b) = b ⊕ false = **b**.

---

## Section 7: Row pairs

### Slide 5. The tabular shortcut: read determination off the truth table

**Pair the rows.** The truth table offers a shortcut to p_c. For a major clause, pair each row with the row that has the **same minor values** and the **opposite major value**. If p differs between the two rows, the major clause determines p in **both** rows.

**Clause a.** On p = a ∧ (b ∨ c), the pairs for clause a are:

(1, 5)  (2, 6)  (3, 7)  (4, 8)

p differs in the first three pairs, not in (4, 8).

**It matches the formula.** So a determines p in rows 1, 2, 3, 5, 6, 7, which matches p_a = b ∨ c. For b, only the pair (2, 4) changes p. For c, only (3, 4).

The full truth table with all three p_c columns (on the slide you choose one clause at a time; T means the clause determines p in that row, blank means it does not):

| Row | a | b | c | p | p_a | p_b | p_c |
|---|---|---|---|---|---|---|---|
| 1 | T | T | T | T | T | | |
| 2 | T | T | F | T | T | T | |
| 3 | T | F | T | T | T | | T |
| 4 | T | F | F | F | | T | T |
| 5 | F | T | T | F | T | | |
| 6 | F | T | F | F | T | | |
| 7 | F | F | T | F | T | | |
| 8 | F | F | F | F | | | |

The pairs per clause:

- **Clause a** (flip a, keep b and c): (1, 5), (2, 6), (3, 7), (4, 8). p changes in the first three. So a determines p in rows 1, 2, 3, 5, 6, 7: p_a = b ∨ c.
- **Clause b** (flip b, keep a and c): (1, 3), (2, 4), (5, 7), (6, 8). p changes only in (2, 4). So p_b is T in rows 2 and 4: p_b = a ∧ ¬c.
- **Clause c** (flip c, keep a and b): (1, 2), (3, 4), (5, 6), (7, 8). p changes only in (3, 4). So p_c is T in rows 3 and 4: p_c = a ∧ ¬b.

**Remember:** pair rows with equal minor clauses and a different major clause; where p differs, the major clause determines p.

---

### Slide 6. The whole written procedure, done once

A typical written question gives a predicate and asks for its clauses, p_c for each clause, the truth table and the pairs. Here is the full answer for p = a ∧ (b ∨ c).

**The procedure:**

1. List the clauses.
2. For each clause c, simplify p_c=true ⊕ p_c=false (expand ⊕, then De Morgan and x ∧ ¬x = false, as on the extra subtle example).
3. Write the truth table, row 1 all true, with a p_c column per clause: T where p_c is true.
4. **GACC** for c: pair every row with c true and p_c T with every row with c false and p_c T.
5. **CACC**: keep the pairs where p differs. **RACC**: keep the pairs whose minor clauses match.

Write a pair as row numbers, the row with c true first, like (2, 4). An empty list means the requirement is infeasible.

**The worked answer:**

**1. Clauses:** a, b, c.

**2. p_c for each clause:**

- p_a = (true ∧ (b ∨ c)) ⊕ (false ∧ (b ∨ c)) = b ∨ c
- p_b = a ⊕ (a ∧ c) = (a ∧ ¬(a ∧ c)) ∨ (¬a ∧ a ∧ c) = a ∧ (¬a ∨ ¬c) = a ∧ ¬c
- p_c = a ⊕ (a ∧ b) = a ∧ ¬b, by the same steps

**3. Truth table:**

| Row | a | b | c | p | p_a | p_b | p_c |
|---|---|---|---|---|---|---|---|
| 1 | T | T | T | T | T | | |
| 2 | T | T | F | T | T | T | |
| 3 | T | F | T | T | T | | T |
| 4 | T | F | F | F | | T | T |
| 5 | F | T | T | F | T | | |
| 6 | F | T | F | F | T | | |
| 7 | F | F | T | F | T | | |
| 8 | F | F | F | F | | | |

**4. GACC:**

- a: rows with a true and p_a T are {1, 2, 3}; rows with a false and p_a T are {5, 6, 7}. Every combination: {1, 2, 3} × {5, 6, 7}, **nine pairs**: (1,5), (1,6), (1,7), (2,5), (2,6), (2,7), (3,5), (3,6), (3,7).
- b: (2, 4).
- c: (3, 4).

**5. CACC:** the same as GACC for every clause, because in each pair p goes from T to F.

**RACC:** keep only pairs whose minor clauses match exactly.

- a: (1, 5), (2, 6), (3, 7).
- b: (2, 4).
- c: (3, 4).

b and c have one pair each, which already matches; only a loses pairs.

**Remember:** clauses, p_c, truth table with p_c columns, GACC (cross product), CACC (p differs), RACC (minors equal).

---

### Quick check: The CACC pairs for b

**p = a ∧ (b ∨ c), major clause b. Which pairs of rows satisfy CACC?**

| Row | a | b | c | p |
|---|---|---|---|---|
| 1 | T | T | T | T |
| 2 | T | T | F | T |
| 3 | T | F | T | T |
| 4 | T | F | F | F |
| 5 | F | T | T | F |
| 6 | F | T | F | F |
| 7 | F | F | T | F |
| 8 | F | F | F | F |

- A. (2, 4) only
- B. (1, 3), (2, 4), (5, 7) and (6, 8)
- C. (2, 4) and (6, 8)
- D. (1, 3) and (2, 4)

**Answer: A, (2, 4) only.** b determines p only where p_b = a ∧ ¬c is true, which is rows 2 and 4, and p differs there (T then F). Option B lists every row pair that flips b, but in (1, 3), (5, 7) and (6, 8) p does not change. C and D each include a pair where p stays the same.

### Practice question for this section

**p = a ∧ (b ∨ c). In the tabular shortcut, which pairs of rows are compared to find where b determines p?** The rows that differ only in b: (1, 3), (2, 4), (5, 7), (6, 8). Of these, only (2, 4) changes p.
