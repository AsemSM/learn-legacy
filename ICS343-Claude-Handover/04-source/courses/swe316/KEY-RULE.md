# KEY rule (swe316)

A question is KEY when its exam point appeared on more than one paper (Midterm 241, earlier Midterm, Quizzes T231/T232/T251, Final 232, Final 241, Practice final, Practice quiz). The set is also a revision path: per chapter it covers the core points a revision cannot skip (marked "Core point"). One KEY item per point, the strongest one (reason, apply, spot the mistake, complete code, tell look-alikes apart). 5 to 8 per chapter. No new items were added: every repeated point already had a strong item. Quizzes in sections O1, FC1 to FC3, S1 carry no term in the source, so each counts as one quiz paper.

## Repeated points and the papers they appeared on
- Public fields break encapsulation: Midterm 241, earlier Midterm
- SRP means one reason to change: Midterm 241, Quiz 2 T231
- Content coupling and its fix by encapsulation: Midterm 241, Final 232, Practice final
- Cohesion vs coupling definitions: Midterm 241, Final 232
- Control coupling (flag/string decides behaviour): Midterm 241, Final 232, Practice final
- OCP, add a class not edit: Midterm 241, Final 241, Practice final
- Abstraction is not abstract classes; same-class objects own state: Midterm 241, Quiz 1 T232
- Static = one shared copy: Midterm 241, Quiz 2 T231
- Double-checked locking getInstance: Final 232, Final 241, Practice final
- Early instantiation safe (JVM at class load): Quiz 3 T232, Final 232
- Write a thread-safe Singleton / two-thread failure: Final 241, Final 232, Practice final
- Lazy vs eager trade-off: Final 241, Final 232, Practice final
- Singleton coding mistakes: Quiz 3 T232, Practice final
- Folder calls child.op() polymorphically, no type checks: Quiz T232, Quiz T251, Final 232, Practice final
- Leaf has no children, composite does: Quiz 3 T232, Quizzes T232/T251, Practice final
- State: new action hard, new state easy: Quiz 4 T232, Quiz 2 T251, Final 232, Practice final
- State holds back reference, Strategy does not: Quiz 2 T251, Final 232, Quiz S1
- Complete a concrete state class: Final 232, Practice final
- Strategy replaces conditional/type string: Midterm 241, Final 241, Practice final
- Observer push vs pull: Quiz O1, Final 241, Practice final, Practice quiz
- Client attaches observers: Quiz T251, Final 232
- Add/remove observers without changing subject: Quiz O1, Final 232, Practice quiz
- Notify after state change: Quiz O1, Practice final, Practice quiz
- Observer disadvantage / subject SRP: Final 232, Practice quiz
- Facade purpose, simplify and reduce coupling: Quiz FC1, Final 232, Final 241, Practice final, Practice quiz
- Least Knowledge chain fix: Quiz FC2, Final 232, Final 241
- Facade does not hide subsystem; Facade vs Adapter: Quiz FC1, Practice final, Practice quiz
- Write a facade / reuse: Practice final, Practice quiz, Final 241
- Command roles invoker/receiver/concrete command: Quiz FC3, Practice final, Practice quiz
- Client creates commands; decouple invoker from receiver: Quiz FC1, Final 232, Practice quiz, Practice final
- Write a concrete command: Practice quiz, Practice final
- Template method final; hook vs primitive: Final 232, Practice final, Practice quiz
- Hollywood Principle: Practice final, Practice quiz
- Trace template order with hooks: Practice final, Practice quiz

## KEY items per chapter (point each covers)

### ch4 (7)
- SW4-P03: Asked on 2 papers: Midterm 241, earlier Midterm (public fields break encapsulation; SRP also on Quiz 2 T231)
- SW4-P04bc: Asked on 3 papers: Midterm 241, Final 232, Practice final (content coupling, fix by encapsulation)
- SW4-P06bc: Asked on 2 papers: Midterm 241, Final 232 (cohesion vs coupling; content coupling)
- SW4-P05a: Asked on 3 papers: Midterm 241, Final 241, Practice final (OCP: add a class, not edit)
- SW4-PF4a: Asked on 3 papers: Midterm 241, Final 232, Practice final (control coupling and its fix)
- SW4-P01: Asked on 2 papers: Midterm 241, Quiz 1 T232 (abstraction, objects of one class, SRP, inheritance misconceptions)
- SW4-P15ac: Asked on 2 papers: Midterm 241, Quiz 2 T231 (static = one shared copy; SRP; abstract class)

### ch8 (7)
- SW8-P09: Asked on 3 papers: Final 232, Final 241, Practice final (double-checked locking getInstance)
- SW8-P08b: Asked on 2 papers: Final 232, Quiz 3 T232 (early instantiation safe: JVM creates it at class load)
- SW8-P12: Asked on 3 papers: Final 241, Final 232, Practice final (write a thread-safe Singleton)
- SW8-P13a: Asked on 3 papers: Final 241, Final 232, Practice final (lazy vs eager trade-off)
- SW8-P17: Asked on 2 papers: Quiz 3 T232, Practice final (spot Singleton coding mistakes)
- SW8-P08a: Core point: synchronized getInstance trade-off, thread-safe variants
- SW8-PF5b: Asked on 2 papers: Practice final, Final 232 (what goes wrong with two threads, one fix)

### ch9 (3)
- SW9-P18bc: Asked on 4 papers: Quiz T232, Quiz T251, Final 232, Practice final (Folder calls child.op() polymorphically, no type checks)
- SW9-PF6b: Asked on 2 papers: Final 232, Practice final (write the composite class with recursion)
- SW9-P16c: Asked on 3 papers: Quiz 3 T232, Quiz T232/T251, Practice final (leaf has no children, composite does)

### ch11 (5)
- SW11-P22: Asked on 4 papers: Quiz 4 T232, Quiz 2 T251, Final 232, Practice final (new state easy, new action hard)
- SW11-P21abc: Asked on 3 papers: Quiz 2 T251, Final 232 (state holds back reference to context; no if chain)
- SW11-P24: Asked on 2 papers: Final 232, Practice final (complete a concrete state class)
- SW11-P23b: Core point: State holds a back reference to the context (State vs Strategy)
- SW11-PF7a: Core point: when to use State (conditional smell)

### ch12 (4)
- SW12-PF8a: Asked on 3 papers: Final 241, Midterm 241, Practice final (replace conditional/type string with Strategy)
- SW12-PF8b: Core point: write the context and swap strategy at runtime (Practice final)
- SW12-S1a: Asked on 3 papers: Quiz S1, Quiz 2 T251, Final 232 (strategy has no back reference)
- SW12-S1b: Core point: Strategy intent, one interface many ways

### ch13 (8)
- SW13-PF9b: Asked on 4 papers: Quiz O1, Final 241, Practice final, Practice quiz (push vs pull)
- SW13-PQ3b: Asked on 3 papers: Quiz O1, Final 241, Practice quiz (rewrite as pull)
- SW13-O1c: Asked on 2 papers: Quiz T251, Final 232 (client attaches observers)
- SW13-O2c: Asked on 3 papers: Quiz O1, Final 232, Practice quiz (add/remove observers without changing subject)
- SW13-PF9a: Asked on 3 papers: Quiz O1, Practice final, Practice quiz (notify after state change)
- SW13-PQ3a: Core point: spot mistakes in Subject code (attach/detach/notify)
- SW13-O2a: Core point: why Observer, polling problem (Final 232)
- SW13-O3b: Asked on 2 papers: Final 232, Practice quiz (Observer disadvantage, SRP of subject)

### ch14 (5)
- SW14-FC1d: Asked on 4 papers: Quiz FC1, Final 232, Final 241, Practice final (Facade purpose: simplify, reduce coupling)
- SW14-FC2: Asked on 3 papers: Quiz FC2, Final 232, Final 241 (Least Knowledge chain fix)
- SW14-PF10a: Asked on 2 papers: Practice final, Practice quiz (write a facade method)
- SW14-PQ1ef: Asked on 2 papers: Practice quiz, Practice final (facade does not hide subsystem; Facade vs Adapter)
- SW14-FC5a: Asked on 2 papers: Final 241, Final 232 (facade for reuse of multi-class parts)

### ch15 (6)
- SW15-PF11c: Asked on 4 papers: Quiz FC3, Practice final, Practice quiz (invoker and receiver roles)
- SW15-FC1bc: Asked on 4 papers: Quiz FC1, Final 232, Practice quiz, Practice final (client creates commands; decouple invoker from receiver)
- SW15-PQ4a: Asked on 2 papers: Practice quiz, Practice final (write a concrete command)
- SW15-PF11b: Core point: invoker with slots and undo (Practice final)
- SW15-PQ4c: Core point: MacroCommand and reverse undo (Practice quiz)
- SW15-PF2a: Core point: Command intent, request as an object

### ch16 (7)
- SW16-TM1a: Asked on 3 papers: Final 232, Practice final, Practice quiz (final template method)
- SW16-TM1d: Asked on 3 papers: Final 232, Practice final, Practice quiz (hooks vs primitive/abstract steps)
- SW16-PQ1gh: Asked on 2 papers: Practice quiz, Practice final (hook; parent calls template, subclasses fill steps)
- SW16-PF12d: Asked on 2 papers: Practice final, Practice quiz (trace template order with hooks)
- SW16-PQ6c: Core point: write a subclass overriding a hook (Practice quiz)
- SW16-PF2b: Asked on 2 papers: Practice final, Practice quiz (Hollywood Principle)
- SW16-PQ2c: Core point: Template Method uses inheritance (look-alike with Strategy)
