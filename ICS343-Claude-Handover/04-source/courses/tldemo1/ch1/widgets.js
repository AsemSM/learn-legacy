/* TLDEMO 1 Chapter 1: one hook per test-logic figure. */
var ch1_TL=K.use('test-logic');
Object.assign(AFTER,{
  ch1_flip:function(){ch1_TL.flip('ch1-flip',{P:'a ∧ (b ∨ c)',major:'a',caption:'Pick the minor values; the two cards show p for both values of a.'})},
  ch1_tt:function(){ch1_TL.truthTable('ch1-tt',{P:'a ∧ (b ∨ c)',major:'a',caption:'The p<sub>a</sub> column marks the rows where a determines p.'})},
  ch1_xor:function(){ch1_TL.xorStepper('ch1-xor',{P:'a ∧ (b ∨ c)',c:'b',caption:'Each line uses one family of laws, named on the right.'})},
  ch1_cmp:function(){ch1_TL.comparator('ch1-cmp',{P:'a ∨ (b ∧ c)',major:'a',rows:[3,8],caption:'a = true, b = false, c = true against a = false, b = false, c = false.'})},
  ch1_pm:function(){ch1_TL.pairMatrix('ch1-pm',{P:'a ∧ (b ∨ c)',major:'a',alt:{P:'a ↔ (b ∧ c)',major:'a'},caption:'The second predicate separates GACC from CACC.'})},
  ch1_th:function(){ch1_TL.trace.panel('ch1-th',{runner:ch1_TL.twins.thermostat,show:['lines','vars','clauses'],caption:'dTemp comes from the programmed setting for the period and day.'})},
  ch1_trash:function(){ch1_TL.trace.panel('ch1-trash',{runner:ch1_TL.twins.trash,inputs:{x:6},show:['lines','vars']})}
});
