/* TLDEMO 1 Chapter 1: tutor data (docs/BRIEF-NEW-CHAPTER.md section 5.5).
   WIDGET_NOTE: one sentence per AFTER hook (key = hook name): what the interactive does, which slide figure it uses, and its
   correct values. A hook with no note is a build warning; treat it as an error.
   OPDOC: optional doc per calculator op (key = op name), read by the tutor through calc help; an op's own .doc works too.
   SCOPE: one or two sentences listing every topic the slides cover. */
var WIDGET_NOTE={
  ch1_flip:'Determination flip on a and (b or c): minor toggles, p for a = true and a = false side by side.',
  ch1_tt:'Truth table of a and (b or c) with the major clause chooser; a determines p in rows 1, 2, 3, 5, 6, 7.',
  ch1_xor:'XOR derivation of p_b for a and (b or c), ending in a and not c (deck 11 s29).',
  ch1_cmp:'Pair comparator for a or (b and c), rows 3 and 8: GACC and CACC, not RACC (deck 11 s16).',
  ch1_pm:'Pair matrix for a and (b or c) (9, 9, 3 pairs) and a iff (b and c) (16, 10, 4).',
  ch1_th:'Thermostat trace panel, the PC true test of Figure 8.4.',
  ch1_trash:'trash/takeOut trace panel; x = 6 gives m = 4, n = 12.'};
var OPDOC={};
var SCOPE="A demo of the logic coverage figures: determination, truth tables, p_c by XOR, GACC, CACC and RACC pairs, and code traces.";
