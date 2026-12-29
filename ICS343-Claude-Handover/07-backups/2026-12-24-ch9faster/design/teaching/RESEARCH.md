# How to teach a student from zero: research findings for the lesson platform

Written 2026-12-13 by the teaching-method research agent. Purpose: find out what actually makes a student with no prior context understand a topic well enough to score 100% on its exams, and turn it into rules the platform can follow and check. Each finding has its sources, then **what it means for our decks**. Companion files: `DIAGNOSIS-M2.md` (the current deck measured against this), `TEACHING-METHOD.md` (the method), `TEACHING-SYSTEM.md` (the system that enforces it), `PILOT-M2.md` (the first rebuild), `PROPOSED-CHANGES.md` (skill and brief text).

A caution on evidence quality. Some findings are very well replicated (worked examples, testing, spacing, coherence for novices). Some are solid but have boundary conditions (problem-first, concreteness fading, interleaving). Some are practitioner wisdom from great explainers, not experiments. The strength is marked on each.

---

## 1. The ten findings that matter most

### F1. Novices learn a procedure fastest from a complete worked example, not from a rule (strong)
The **worked-example effect** is the best-replicated result of cognitive load theory: novices who study fully worked solutions learn more, and faster, than novices who are given the rule and asked to solve problems. A novice solving from a rule spends working memory on search ("what do I do next?") instead of on the structure of the solution. The benefit shrinks and then reverses as the learner gains expertise (the **expertise reversal effect**), which is why examples must later give way to the student doing the work.
- Sweller, van Merrienboer and Paas, "Cognitive Architecture and Instructional Design: 20 Years Later", Educational Psychology Review (2019): https://link.springer.com/article/10.1007%2Fs10648-019-09465-5
- Overview of the effect and its history (Sweller 1988; Atkinson and Derry 2000): https://en.wikipedia.org/wiki/Worked-example_effect
- NSW CESE, "Cognitive load theory: research that teachers really need to understand": https://education.nsw.gov.au/about-us/education-data-and-research/cese/publications/literature-reviews/cognitive-load-theory.html
- Kalyuga, "Expertise reversal effect and its implications for learner-tailored instruction" (2007): https://link.springer.com/article/10.1007/s10648-007-9054-3
- Kirschner, Sweller and Clark, "Why minimal guidance during instruction does not work" (2006): https://caseresources.hsph.harvard.edu/resource/why-minimal-guidance-during-instruction-does-not-work

**For our decks.** Every computational idea (burst length, Hamming distance, parity, 2D parity, CRC division, checksum, Hamming code) is taught by one complete worked example in which **every intermediate value is on the screen**: the counts of 1s, the XOR rows, the carries. A rule with a finished answer and no intermediate values ("the column-parity row is 01010101") is not a worked example; it is an answer key. A worked example hidden inside a widget that the student must click through is also weaker than the same steps printed in order.

### F2. Fade the example into a problem the student completes (strong, with design choices)
After one or two worked examples, **faded examples** remove steps (usually the last step first: backward fading) until the student solves the whole problem. This bridges studying an example and solving alone better than jumping straight from example to problem. Combining fading with prompts to explain each step helps further.
- Renkl, Atkinson, Maier and Staley (2002), Journal of Experimental Education; Atkinson, Renkl and Merrill (2003), Journal of Educational Psychology; summary of backward fading: https://www.academia.edu/115957501/Backwards_Fading_to_Speed_Task_Learning
- Fading and feedback studies in engineering (Moreno, Reisslein and colleagues): https://faculty.engineering.asu.edu/mre/wp-content/uploads/sites/31/2020/02/Stat_Adapt_Fad_JEE06.pdf

**For our decks.** The sequence for a skill is: worked example on the teaching slide, then the professor's class activity shown solved, then (in Practice, not on the teaching slide) a faded version and finally a full problem. Asim's rule that teaching slides carry no questions still holds; fading lives in Practice and in the quick checks.

### F3. Subgoal labels make the structure of a worked example visible (solid, includes computing education)
Labelling each chunk of a worked solution with its purpose ("find r", "append r zeros", "divide", "replace the zeros with the remainder") improves problem solving and transfer, including in introductory programming. The labels tell the student which steps belong together and why.
- Margulieux, Catrambone and colleagues; subgoal-labelled worked examples in CS1, International Journal of STEM Education (2020): https://link.springer.com/content/pdf/10.1186/s40594-020-00222-7.pdf

**For our decks.** A worked example is a list of steps, each with a short purpose label and the visible result. The platform's step player already holds `why` text; it should also carry the label and show all steps at once by default.

### F4. Activate a need before giving the answer: problem-first, then explicit teaching (moderate; boundary conditions)
Merrill's **First Principles of Instruction** (a synthesis of many design theories) says learning is promoted when it is centred on real problems and follows four phases: **activation** of prior knowledge, **demonstration** of the new skill, **application** by the learner, **integration** into their own use. Gagne's nine events begin the same way: gain attention, state the objective, recall prior learning, then present. Kapur's **productive failure** research finds that a short attempt at a problem before instruction improves conceptual understanding (meta-analysis of 53 studies), but only when instruction follows and explains the canonical solution; the benefit is smaller and less certain than headlines claim. For full novices, explicit guidance still wins (F1).
- Merrill, "First Principles of Instruction" (2002), ETR&D 50(3): https://link.springer.com/content/pdf/10.1007/bf02505024.pdf ; summary: https://en.wikipedia.org/wiki/First_Principles_of_Instruction
- Gagne's nine events (and the warning that the order can change and not every event is needed): https://www.niu.edu/citl/resources/guides/instructional-guide/gagnes-nine-events-of-instruction.shtml
- Sinha and Kapur, Review of Educational Research (2021), and the later comparative meta-analysis: https://www.research-collection.ethz.ch/handle/20.500.11850/492056
- Brilliant's description of its design, "start each lesson with a problem right on the edge of your understanding, then name the technique": https://blog.brilliant.org/solving-equations/ and https://brilliant.org/resources/choosing-brilliant/how-brilliant-teaches-math/

**For our decks.** Each idea is introduced through **the problem it solves** (often set up by the slide before), stated concretely ("one parity bit missed these two flipped bits; how could the receiver catch them?"), and the slide then answers it. This is a sentence or a picture, not a quiz: Asim's no-questions rule is about graded interactions, not about posing the question the slide answers. The answer always follows on the same slide (explicit instruction, F1), so this is problem-first framing, not discovery learning.

### F5. Concrete first, then the general rule; fade toward the abstract (moderate)
**Concreteness fading** moves from a concrete instance, to an iconic representation, to the abstract symbol or formula. It tends to beat starting abstract, and beats staying concrete for transfer. Great explainers say the same: Grant Sanderson (3Blue1Brown) warns against starting with the general abstract thing and filling in examples later, and lists "concrete before abstract; give examples before general frameworks" in his advice to creators. Bret Victor's "ladder of abstraction" is the interactive version: climb down to a specific case, then up to the pattern.
- Fyfe, McNeil, Son and Goldstone, "Concreteness fading in mathematics and science instruction: a systematic review" (2014): https://www.doi.org/10.1007/S10648-014-9249-3 ; a 2020 critique on how far it generalises: https://link.springer.com/article/10.1007/s10648-020-09581-7
- 3Blue1Brown FAQ (advice to explainers): https://www.3blue1brown.com/faq/ ; interview on opening with a motivating example: https://blog.dropbox.com/topics/work-culture/grant-sanderson-channels-his-passion-for-math-into-marvelously-i
- Bret Victor, Explorable Explanations: https://worrydream.com/ExplorableExplanations/ and Up and Down the Ladder of Abstraction: https://worrydream.com/LadderOfAbstraction/

**For our decks.** Inside a slide: the specific case with the professor's numbers first, then the rule in symbols (k, r, n, 2^k, d_min = s + 1). Across slides: when the professor states the general idea on one page and gives the example two pages later (block coding on page 9, the C(3, 2) example on page 11), the deck brings the example forward into the slide that states the idea. A decimal analogy before mod-2 division (make 1000 divisible by 7 by subtracting its remainder 6) is the "concrete" rung below CRC.

### F6. The why, said out loud, is what turns a procedure into understanding (moderate to strong)
**Self-explanation** (explaining each step to yourself) and **elaborative interrogation** (asking "why is this true?") both improve learning; Dunlosky and colleagues rate them moderate utility, strongest when learners have some prior knowledge. For novices, the material itself must supply the why, because they cannot yet generate it (F1, F9). Causal explanations are also remembered far better than sequences of facts (F7).
- Dunlosky, Rawson, Marsh, Nathan and Willingham, "Improving students' learning with effective learning techniques" (2013): https://www.psychologicalscience.org/journals/pspi/1529100612453266/

**For our decks.** Every rule carries its reason in one or two sentences a student could repeat: parity misses an even number of errors **because each flip changes the count of 1s by one, so two flips bring it back to even**; 2D parity catches two errors in one row **because they cancel in the row but land in two different columns**; the Hamming syndrome is the error position **because each position is checked by a different set of parity bits, whose positions add up to it**. A Remember line that only repeats the rule has no why and teaches nothing new.

### F7. Coherence: a causal chain between ideas, not a list of them (strong)
Low-knowledge readers understand and remember much more from text whose connections are explicit (**coherent text**); experts can fill gaps themselves, novices cannot. Stories are "psychologically privileged" because of their **causal** structure: "the king died and the queen died of grief" is remembered better than "the king died and then the queen died". Ausubel's **advance organizer** is a short, more general framework given first that tells the learner where each new idea will hang; it is different from a summary.
- McNamara, Kintsch, Songer and Kintsch, "Are good texts always better?", Cognition and Instruction 14 (1996), and McNamara and Kintsch, Discourse Processes 22 (1996): coherence helps low-knowledge readers most.
- Willingham, "Ask the cognitive scientist: the privileged status of story", American Educator (2004): https://www.aft.org/periodical/american-educator/summer-2004/ask-cognitive-scientist
- Ausubel's meaningful learning revisited (2023): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10130311/
- Mayer's coherence principle (cut what is not essential): see F10.

**For our decks.** A module is written as a **causal chain**: noise flips bits, *so* the sender adds checkable redundancy; how well a code detects depends on *how far apart* its codewords are; the cheapest code (one parity bit) has distance 2, *so* it catches one error and misses two; 2D parity *patches that hole* and *even locates* one error; real links suffer *bursts*, *so* they use CRC, whose division makes *position* matter; and so on. Slides pick up where the previous one left off and state the link in their prose ("This code catches every odd number of errors but no even number. The next slide fixes the two-errors-in-a-row case."). The opening slide is an advance organizer: the chain in five sentences, not a list of topic names the student does not know yet.

### F8. Sequence by prerequisites and make students master each step before the next (strong)
Bloom's mastery learning (teach, test, correct, retest before moving on) produced about one standard deviation of improvement; one-to-one tutoring with mastery about two (the "2 sigma problem"). Rosenshine's principles (from cognitive science and observation of the most effective teachers) include: review prerequisites, present new material in small steps, provide models (worked examples), check for understanding, obtain a high success rate, and scaffold difficult tasks. Khan Academy builds its exercises on mastery levels and, historically, on a prerequisite knowledge map.
- Bloom, "The 2 sigma problem" (1984): https://en.wikipedia.org/wiki/Bloom%27s_2_sigma_problem (full text: https://www.gwern.net/doc/psychology/1984-bloom.pdf)
- Rosenshine, "Principles of Instruction", American Educator (Spring 2012): https://www.aft.org/sites/default/files/media/2014/ae_spring2012.pdf
- Khan Academy, introduction to its learning science: https://blog.khanacademy.org/?p=934

**For our decks.** Each chapter carries a **concept and prerequisite map**: every concept, which concepts it needs, and where it is used later (CRC is needed in HDLC and PPP frames, and Ethernet's CRC-32 in Chapter 4). The build checks that nothing is used before it is taught (for example, a quick check that relies on "mod-2 division is linear" when no slide teaches it). Quick checks sit right after the idea they verify, and a failed check sends the student back to the exact slide that teaches it.

### F9. Faultless communication: design the examples so only one interpretation is possible; teach against misconceptions explicitly (solid, mostly from Direct Instruction)
Engelmann's **Theory of Instruction** designs every presentation so that the sequence of examples and non-examples admits only one interpretation (for instance, show the minimal difference that changes the answer), and treats a learner's error as a flaw in the communication to fix. The Stockard et al. (2018) meta-analysis of half a century of Direct Instruction programs found consistently positive effects. Separately, **refutation texts** (state the common wrong idea, say it is wrong, explain the right one) correct misconceptions better than plain exposition (meta-analysis g = 0.41).
- Engelmann's theory of instruction (summary): https://psyc.athabascau.ca/open/engelmann/theory.php ; Stockard, Wood, Coughlin and Rasplica Khoury, "The effectiveness of Direct Instruction curricula", Review of Educational Research (2018); list of related work: https://pages.uoregon.edu/jeans/dipub_7.20.html
- Schroeder and Kucera, "Refutation text facilitates learning: a meta-analysis" (2022): https://link.springer.com/article/10.1007/s10648-021-09656-z

**For our decks.** A misconception is named where it actually arises in the material, in refutation form: "Burst length is not the number of flipped bits: it runs from the first flipped bit to the last, good bits included." Examples are chosen as minimal pairs: the same codeword with one flip (detected) and with two flips (undetected); the same division with the leftmost bit 1 and 0. A no-context reader who misreads a slide is treated as a bug in the slide, never in the reader (this is the basis of the read-through gate).

### F10. Multimedia: words and pictures together, nothing extra, the eye guided (strong)
Mayer's principles, each tested in many experiments: **coherence** (cut extraneous material; 18 of 19 tests), **signaling** (highlight the essential; 26 of 28), **segmenting** (learner-paced chunks), **pre-training** (teach the names and parts before the process), **spatial and temporal contiguity** (put the words next to the thing they describe), and the redundancy principle. Bret Victor's explorables add: guide the reader's attention to one phenomenon; do not hand over a sandbox.
- Mayer, "Research-based principles for designing multimedia instruction": https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- Pre-training and segmenting summary: https://u.osu.edu/multimedialearning/?p=11

**For our decks.** A figure carries the explanation **on itself**: the count of 1s next to each row, the failing check marked where it fails, the cancelled pair circled. A figure whose meaning lives only in a separate paragraph, or in a tutor note the student never sees, breaks contiguity. Pre-training explains why "the names first" slides (codeword, dataword, syndrome) are worth their place, but only when they are immediately used.

---

## 2. Retrieval, spacing and interleaving: where checks and practice belong (strong)
Practice testing and distributed practice are the two techniques rated high utility by Dunlosky et al. (2013). Interleaving problem types improves the ability to pick the right method (72% versus 38% in one study, though a large classroom trial found smaller, shorter-lived gains).
- Rohrer, Dedrick and Burgess (2014), interleaved mathematics practice: https://link.springer.com/article/10.3758/s13423-014-0588-3

**For our decks.** Checks verify; they do not teach a new idea. Each check is placed right after the idea it tests and targets a known trap (a check that restates the slide's Remember line verbatim is recall of a sentence, not a test of understanding). Spacing and interleaving belong in Practice (mixed practice queue, mixed review at the chapter end), not in extra slides in the middle of a module. Asim studies in bursts before exams (memory note), so the chapter-end mixed review and the Practice pages carry the spaced and interleaved retrieval.

---

## 3. How the best explainers and textbooks do it

- **Feynman Lectures on Physics.** Each topic starts from a phenomenon and a question, derives the rule in front of the reader, and keeps saying why each step is taken; he openly marks what the student need not remember. Free online: https://www.feynmanlectures.caltech.edu/
- **Kurose and Ross, Computer Networking: A Top-Down Approach.** The whole book is ordered by motivation: start from applications the student already uses and move down to the layers that make them possible, so each layer is introduced as the answer to a need. https://gaia.cs.umass.edu/kurose_ross/about.php
- **Forouzan (the course book).** Each concept is a short definition followed by a numbered Example with a figure, often a small, fully enumerated case (a whole code table, one division written out). The professor's slides inherit these examples (C(3, 2), C(5, 4), 1001 divided by 1011, the 1001101 Hamming code). Our decks should keep those exact examples and add what slides omit for time: the intermediate counts and the reason for each step.
- **Khan Academy.** One worked example per video, narrated step by step, then exercises with hints that reveal one step at a time, organised by mastery and prerequisites.
- **3Blue1Brown.** Opens with the motivating problem or the key example, builds the visual so the idea is seen before it is named, and names the formal object last.
- **Brilliant.** A problem at the edge of the learner's understanding, a visual model to act on, then the name and the rule.

Common pattern across all six: **need, concrete case, every step visible, the reason, the general rule, where it leads next.** None of them is organised as "concept card, model, check, practice" per idea.

---

## 4. What makes a student understand from zero (synthesis)

1. **A reason to care, first.** The problem the idea solves, in concrete terms (F4, F7).
2. **One concrete case, every step visible.** The professor's example, with all intermediate values printed and each step labelled with its purpose (F1, F3, F5).
3. **The rule, after the case.** Stated in the professor's terms and symbols (F5).
4. **The why.** One or two sentences of cause that the student could say back (F6, F7).
5. **The trap.** The wrong idea a novice will form, named and corrected (F9).
6. **The link.** What this idea fixes from the previous slide and what problem it leaves for the next; where it is used later in the course (F7, F8).
7. **A figure that carries its own explanation** (F10).
8. **Verification right after, not instead.** A check on the trap, then the professor's activity solved, then faded and full problems in Practice (F2, retrieval).
9. **Nothing extra.** Every slide must be on the causal chain or carry a professor page; anything else costs attention (F10 coherence).
10. **Tested on a real novice reading.** Faultless communication means the author checks the material against a reader with no context and fixes every place the reader got lost (F9). This is what our "no-context student" gate does.
