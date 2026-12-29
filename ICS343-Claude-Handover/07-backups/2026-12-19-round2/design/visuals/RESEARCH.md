# What the research says about teaching visuals

Short version for the platform. Each section ends with the rule we take from it. Sources are linked; where I only read an abstract or a summary, it says so.

## 1. Mayer's multimedia principles

Richard Mayer's principles come from many controlled experiments with short science and engineering explanations, the same kind of material as ICS 343. The ones that matter here:

| Principle | What it says | What it means for us |
|---|---|---|
| Coherence | People learn better when extraneous words, pictures and sounds are left out. | Every control, preset, counter and status line that does not carry the idea is a cost, not a bonus. |
| Signaling | Cues that highlight the essential organisation help. | One highlighted element per state (the bit that goes first, the port that floods), arrows and leader lines, not a uniform grey drawing. |
| Spatial contiguity | Words placed next to the part of the picture they describe beat words placed apart. | Labels and short notes go on the figure, beside the thing. Not in a status paragraph under a 900 px model. |
| Segmenting | A complex process presented in learner-paced segments beats one continuous run. | Motion is optional and pausable. Stepping exists, but as a mode, not as the only way to see the figure. |
| Pre-training | Knowing the names and parts first makes the process easier to follow. | The static figure with its parts named comes before any motion. |
| Redundancy | Adding on-screen text that repeats narration hurts. | Do not narrate every state in a paragraph that repeats what the figure shows. |

Sources: Mayer, research summary with effect sizes, [UNH-hosted PDF](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf); Mayer (2008), "Applying the science of learning", *American Psychologist* 63(8), summarised by [NUS](https://medicine.nus.edu.sg/medixperience/scholarly-article/mayers-12-principles-of-multimedia-instruction/); *Cambridge Handbook of Multimedia Learning*, chapter on reducing extraneous processing ([Cambridge](https://cambridge.org/core/books/cambridge-handbook-of-multimedia-learning/principles-for-reducing-extraneous-processing-in-multimedia-learning/F29A19FCD34C542806F736E0661C05F5)); Mayer and Moreno (2003), "Nine ways to reduce cognitive load in multimedia learning", *Educational Psychologist* 38(1), doi:10.1207/S15326985EP3801_6.

**Rule:** cut what does not carry the idea, put words on the figure, name the parts before you move them.

## 2. Cognitive load and the expertise reversal effect

Working memory is small. Load from how the material is presented (extraneous load) competes with the load of the idea itself (intrinsic load). Operating an unfamiliar control panel is extraneous load: the student is learning the widget instead of the network.

The **expertise reversal effect** (Sweller, Ayres, Kalyuga and Chandler 2003; Kalyuga 2007) says support that helps novices can stop helping, or hurt, once the learner knows the material, and the reverse: open-ended exploration that suits an expert overloads a novice. Asim learns most of this course **from scratch**, so on teaching slides he is the novice: worked, finished figures help him most. Open sandboxes suit him later, in Practice, when the parts are familiar.

Sources: Kalyuga (2007), "Expertise reversal effect and its implications for learner-tailored instruction", *Educational Psychology Review* 19, 509 to 539 ([Springer](https://link.springer.com/article/10.1007%2Fs10648-007-9054-3), [PDF](https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf)); overview on [Wikipedia](https://en.wikipedia.org/wiki/Expertise_reversal_effect) (secondary). Read from abstracts and summaries.

**Rule:** teaching slides get the finished, worked figure; free exploration and "your own input" belong in Practice.

## 3. Static, animated or interactive?

- **Tversky, Morrison and Betrancourt (2002), "Animation: can it facilitate?"** Reviewing studies that claimed an advantage for animation, they found most compared an animation with a static picture that showed less information, or added interactivity, so the comparisons were not fair. Their two principles: **congruence** (the form of the graphic should match the form of the idea: change over time can be shown by change over time) and **apprehension** (the graphic must be readily perceived; animations are often too fast and too complex to perceive, and people think of events as **discrete steps**). Animation earns its place for things that really are continuous, for example timing and motion. [PDF (Stanford)](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf), [PDF (UW)](https://faculty.washington.edu/aragon/classes/hcde411/w13/readings/Tversky_AnimationFacilitate_IJHCS02.pdf).
- **Hoffler and Leutner (2007), meta-analysis** of 26 studies (76 comparisons): an overall medium advantage for animation, strongest when the animation is **representational** (it shows the actual change to be learned) and for procedural motor knowledge, weaker when it is decorative. [IPN summary](https://www.leibniz-ipn.de/en/research/publications/instructional-animation-versus-static-pictures-a-meta-analysis), [PDF](https://wikicap.ulb.be/images/e/ef/Hoffler_Leutner_2007.pdf). Berney and Betrancourt (2016) updated it with a smaller effect (g = 0.23). Ploetzner, Berney and Betrancourt (2021) argue animation helps most "if the specifics of the displayed changes need to be learned" ([Springer](https://link.springer.com/article/10.1007/s11251-021-09541-w)). Read from abstracts.
- **Mayer, Hegarty, Mayer and Campbell (2005), "When static media promote active learning: annotated illustrations versus narrated animations"**, *J. Experimental Psychology: Applied* 11(4): across four experiments (lightning, toilet tank, ocean waves, brakes), **annotated static illustrations were as good as or better than narrated animations**. The static versions let readers control the pace and invite them to animate the steps in their head. doi:10.1037/1076-898X.11.4.256. (From memory of the paper; not re-fetched.)
- **Hegarty, Kriz and Cate (2003)** found much the same for a mechanical system: a static diagram plus prompting the learner to predict the motion matched an animation. *Cognition and Instruction* 21(4). (From memory.)
- **Lowe (2003, 2004)**: novices watching weather-map animations attend to what is visually loud, not to what matters, and use interactive controls poorly. *Learning and Instruction* 13(2). Summarised in [this review](https://escholarship.org/content/qt9m22176h/qt9m22176h.pdf).
- **Schwan and Riempp (2004)**, learning nautical knots: learners who could stop, replay and slow a video learned faster than those who could only replay it from the start. User control of **pace** helps; it is a different thing from many parameters. [Record](https://manuscript.isc.ac/Inventory/10/433670.htm).
- **Distill, "Communicating with Interactive Articles" (Hohman et al. 2020)**: a review of the evidence. Prediction prompts help recall, segmenting with play and pause helps, details on demand helps; but "not everything needs to be interactive", interactivity is often unused, and controls can distract. [distill.pub](https://distill.pub/2020/communicating-with-interactive-articles/).

**Rules:**
1. Default to the **annotated static figure**, complete. It is as good as an animation for most explanations and it never hides the idea.
2. Use **animation** only when the idea is a change over time that the student must see (a frame spreading down a cable, a token moving round a ring), make it short, and let the student start, pause and scrub it. Never auto-play a long one.
3. Use **interaction** only when the act of changing something is the lesson (move the bridge and watch the domain split), with one or two controls on the figure itself.

## 4. Practice from great explanatory visuals

- **Textbook figures (Forouzan; Kurose and Ross; Tanenbaum).** Networking textbooks lean on a few reliable figure types: the **space-time (ladder) diagram** for timing, the **frame strip** with byte counts above each field, **topology drawings with real device icons** (computer, hub, switch, router), **layer stacks**, and **small multiples** of the same network in different states. Labels sit on the figure and every figure has a caption that states its point. The professor's slides are mostly these figures, which is why Asim's exam questions look like them.
- **Edward Tufte** (*The Visual Display of Quantitative Information*; *Envisioning Information*): maximise data ink, erase non-data ink, avoid chartjunk, and use **small multiples** ("the same design shown for each state, so the eye compares the changes"). Layering and separation: one strong layer, the rest quiet.
- **Bret Victor, "Explorable Explanations" (2011)** and "Up and Down the Ladder of Abstraction": a reactive document lets the reader **change a number in the text or drag the figure** and see the consequence, with the prose steering attention. The control is the content itself, not a panel beside it. [worrydream.com/ExplorableExplanations](https://worrydream.com/ExplorableExplanations/), [LadderOfAbstraction](https://worrydream.com/LadderOfAbstraction/).
- **Nicky Case**: an explorable is "something that teaches" and is "more interactive than a boring quiz"; open sandboxes make learners "drown", so start with a "kiddy pool" and put any full sandbox at the end. [Design patterns](https://blog.ncase.me/explorable-explanations-4-more-design-patterns/), [How I make one](https://blog.ncase.me/how-i-make-an-explorable-explanation/).
- **Bartosz Ciechanowski** (gears, cameras, bicycles, GPS, [ciechanow.ski](https://ciechanow.ski/)): each figure answers one question raised by the paragraph just above it, most have one slider or one draggable object, and the very first state is already meaningful. Many figures in a row, each tiny, rather than one big machine.
- **Amit Patel, Red Blob Games** ([redblobgames.com](https://www.redblobgames.com/)): handles are drawn on the diagram (drag the start point, drag the wall), never a form beside it.
- **3Blue1Brown**: motion is used to show **one transformation** at a time, with a pause on the result; the colour of an object means the same thing for the whole video.
- **Brilliant**: one small visual per screen, one action, immediate visible consequence; questions are separate screens.
- **David Macaulay, *The Way Things Work***: technical cutaways next to a recurring, slightly absurd real-world analogy (the mammoth). The analogy is **drawn**, not just mentioned, and sits next to the mechanism.
- **Julia Evans (wizardzines.com)**: networking concepts as hand-lettered one-page drawings, each panel one fact, people and speech bubbles standing in for hosts and packets. Proof that networking explanations land faster with drawn actors than with boxes.
- **Apple's explanatory visuals** (keynote and support illustrations): one subject, a lot of empty space, thin precise line art, colour used only for the one thing being explained, short motion that ends in a still frame.

**Rules taken from practice:** one question per figure; the first state is meaningful; handles drawn on the figure; small multiples for sequences; caption states the point; real objects drawn as objects; analogies drawn next to the mechanism; colour means the same thing everywhere.

## 5. The concrete rules (feed into VISUAL-LANGUAGE.md)

1. **Static annotated figure beats animation** when the idea is a structure, a comparison, a rule or a short sequence of discrete states (bit order, frame fields, flood vs forward, which ports block). Use small multiples for 2 to 6 states.
2. **Animation is worth it** when the idea is a continuous change in time or space that the static figure can only imply (propagation along a cable, signals adding, a token moving). Complete figure first, "Play it" on request, under about 10 s, holds on each key moment, ends on the complete figure.
3. **Interaction is worth it** when doing the change is the lesson: the student predicts by moving something and sees the result at once (move the bridge, drag the frame, cut a cable). One control is ideal, two is the limit, and it is a handle on the figure. Presets, random, "your own input" and builders go to Practice.
4. **How many controls are too many**: more than two on a teaching figure, or any row of buttons whose labels must be read before the figure means anything. The audit's median teaching figure has 4.
5. **Real-world analogies** are drawn into the figure or as a small companion drawing next to it (a receptionist's notebook for the switch table, a corridor for propagation delay, a post office for the router), using the same colour roles as the mechanism.
6. **A visual language separate from the app UI**: line-art objects, labels and leader lines instead of boxes and chips, a caption that states the point, colour roles not decoration. Details in VISUAL-LANGUAGE.md.
