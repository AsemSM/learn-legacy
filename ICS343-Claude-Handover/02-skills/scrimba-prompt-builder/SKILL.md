---
name: "scrimba-prompt-builder"
description: Builds the prompt a student pastes into Scrimba's AI explainer (or a similar tool) together with a lecture slide deck, to get a playlist of short videos. Use this whenever the user asks for a Scrimba prompt, "the prompt for this deck", "the next prompt", a playlist prompt, or uploads slides and wants them turned into something an AI explainer can teach from, even if they only say "make the prompt for this chapter" or "same workflow as last time". Also use it when a finished playlist was unclear or missed things and the student wants a short recap prompt or a follow-up prompt for the missing parts. It works out what is already known, asks short tappable questions about anything still open (for example whether there is a textbook, the exam format, or what the student already knows), checks the slides against any reference material, past exams and class activities for gaps and conflicts, then writes the prompt.
---

# Scrimba prompt builder

## What this is for

The user studies from lecture slides. They upload a deck to Scrimba's explainer (or a similar tool) along with a prompt, and it turns the deck into a playlist of short videos. Your job is to write that prompt, and, before writing it, to work out what the deck leaves out so the prompt can fill the gaps.

Scrimba is already good at splitting a deck into videos, giving the playlist a flow, and explaining a concept when asked plainly. It is also a separate AI with no memory of anything else: it does not know what the student finished last week, what the exam looks like, or what a textbook says that the slides skip. The prompt exists to hand it that context. It should not try to run the playlist for it.

## What we learned the hard way

These come from many rounds of real use. They are the reasons behind the guidance below, so use them to make judgment calls, not as a checklist.

- Guessing the setup leads to wrong prompts. Courses differ: some have a textbook and some don't, exams differ in format, and students differ in what they already know. Anything that changes the prompt and has not been stated should be asked, not assumed.
- Rigid instructions made worse playlists. "Cover every slide, one by one, in this exact teaching pattern for every idea" produced videos in slide order that sometimes had no clear reason to exist. Giving Scrimba freedom over order, grouping, analogies and activities, and stressing that every video needs a clear purpose and a clear link to the one before it, produced much better flow.
- Completeness still matters, because with more freedom small details get dropped. But a strict "never shrink anything" rule plus a long list of extras pushed Scrimba to cram instead of explain. The fix is to ask for full coverage and, in the same breath, say that anything needing more explanation should get more time, not be compressed.
- The prompt can wrongly signal background knowledge. One prompt said the student had "seen this deck in lecture", told Scrimba to refer back to earlier ideas "without re-teaching", and listed book additions as dense facts using undefined terms, with the instruction to "weave them in, not teach them". Scrimba took that as permission to assume the background, and the student spent four times longer making extra videos to fill holes. When the student asked Scrimba plainly about one of those terms, it explained well, so the problem was the prompt.
- The opposite is also bad. Telling Scrimba the student knows nothing at all makes it explain basic things the student already knows and wastes time. The target is the middle: see "Pitch the level" below.
- Small in-slide activities are usually too easy, since they were made to be solved in class. Ask Scrimba to cover them quickly so nothing is skipped, then design its own harder problems. Separate activity sheets and worked class examples are different: instructors often reuse them in exams almost word for word, so treat them as high value and have Scrimba solve them fully as model exam answers.
- Full coverage did not mean understanding. One long playlist covered every slide, and the student still came out knowing only the headline of the idea: not why it exists, not how it works, not how to read its diagram. What fixed it was asking for every idea to be taught as a problem first ("why"), then how the idea solves exactly that problem ("how"), then a case where you'd use it and one where you wouldn't ("when"), with the videos forming one connected story. Clarity beats coverage.
- Asking for "depth" by itself produced long videos that repeated themselves. What worked was saying that a summary is useless to the student, naming the topics that each need real room of their own, and saying that depth must come from examples, on-screen traces and reasoning, not from repeating the same point in new words.
- Stating a number of videos or durations made the playlist rigid. To get fuller videos, describe the depth wanted and which topics need their own room, and let Scrimba decide the count.
- Some diagrams confuse students even when the slides show them clearly: a box with a line pointing back to itself, a class that both inherits from and holds another, a dense flowchart or circuit. Name these explicitly and ask Scrimba to build them on screen piece by piece and explain what each line means.
- Anything the instructor flagged ("you will have to draw this", "focus on these three") must be named in the prompt with precise instructions, for example "draw this table row by row on screen", or it gets a passing mention.
- Copies of decks inside a project can be text-only exports that drop the figures, tables and code images. Rendering the real file changed the prompt: definitions and fixes that looked missing were on image slides. Before calling something a gap or labelling a point "general knowledge", check the real slides.
- Past exams and quizzes from the same instructor are the best guide to what to stress, and graded papers show what wording and answers he actually accepts. When they exist, use them to pick the must-covers and the traps.
- The student's own lecture notes carry what the instructor said aloud: what to focus on, derivations done on the board, examples not on the slides. Mine them for that. They also contain slips, so never tell the student to attach them to Scrimba; put what matters into the prompt in your own words.
- When there is a reference book, slides often have gaps against it: points that are only in the book, outline slides that promise topics the deck never covers, conflicting numbers or definitions, and typos. Finding these is the most valuable part of the job.
- Big decks get skimmed. A deck of roughly 35 slides or fewer per prompt works well. Larger decks, or several decks at once, should be split at topic boundaries, with each prompt able to stand alone.

## Step 1: Work out what is already known

Look at the conversation, the project files and any saved project notes before asking anything. Go through the specs below and sort each one into known (stated by the user, or clearly visible in the files or notes) or open. Something you could only guess at is open, even if the guess seems likely.

| Spec | Why it matters |
|---|---|
| Which deck or sections this prompt is for | Several decks may be uploaded, or the user may want only part of one |
| Reference material: is there a textbook or other source (notes, lab manual, official docs), which edition and sections, and can you read it here | Decides whether step 3 happens and what the "book additions" can draw on |
| Purpose: first-time learning, relearning, or quick revision before an exam | Changes how much the prompt asks Scrimba to explain |
| Exam: whether there is one, its format (multiple choice, short answer, long worked problems, practical) and the scope the instructor gave | Shapes the activities and the revision section |
| Prior knowledge: playlists or topics already finished, and earlier topics that are still shaky | Decides what Scrimba reminds briefly and what it refreshes properly |
| Background level: for example year of study or related courses | Only needed when it cannot be inferred and would change the level |
| Out of scope: topics, sections or skills to skip (for example no code) | Stops Scrimba wasting time |
| Size and split: if the deck is large or there are several decks, how to split them | One prompt per manageable chunk |
| Class activities, past exams and quizzes for this topic, and anything the instructor flagged | Picks the must-covers, the traps and the model-answer problems |
| Time left before the exam | Little time means a tighter prompt that favours clarity over extras |
| Language of the playlist, and the target tool if it isn't Scrimba | Usually known, ask only if unclear |
| How much freedom to give Scrimba | Default is a lot. Ask only if the user has hinted otherwise |

For the deck: extract its text, and also render the slides whose text is thin, because many hold their content in figures. If the only copy you can open is text only, say so and ask for the original file before judging gaps. Judge coverage from what the slides actually show, not from the extracted text alone. If the figures cannot be seen (for example the copy is text only), say so and tell Scrimba to read them from the real deck.

For activities and past papers: read them, note which ones match this deck, and pull out what they test and how. Copy short activity code or questions into the prompt so it works even if the student uploads only the deck. If the student has lecture notes, read them for instructor emphasis and spoken derivations.

For reference material: once you know there is one, read it if it is available in the project or uploaded. If it exists but you cannot read it, say so plainly, ask for the pages or section headings, and do not guess at its content. If you search the web, paraphrase and never reproduce long passages from a book.

## Step 2: Ask about what is still open

Ask about the open specs instead of assuming them. Use the in-chat tappable question tool (`ask_user_input_v0`) with at most three short questions per form and two to four plain options each. Add a "Not sure" or "None" option where that is a realistic answer. If the tool is not available, ask in one short plain message. Typing an answer should always work, so never insist on the buttons.

Ask the open specs that change the prompt most first. Usually that means reference material, the exam, prior knowledge and shaky topics, and purpose. If more than three important specs are open, ask the three most important now. Then either do one more short round, or, for the minor ones, pick a sensible default and list it as an assumption in the handover so the user can correct it. Don't stack up rounds of questions. Two short forms is the practical limit.

Never ask about something the user already stated or that is visible in the files or notes, and reuse earlier answers from the same conversation or project.

This form is only for collecting specifications. Never use it to quiz the student on the material, and do not add comprehension checks while setting things up.

## Pitch the level

Unless the user has said otherwise, picture the reader Scrimba is teaching as a capable student at their stated level who is new to this deck. If the purpose or background is open and would change this, ask in step 2. With that default:

- **New ideas from this deck or the book additions:** define each one in plain words the first time it appears, with one small example, then use it freely. One clear definition is enough. Don't re-explain it in every video.
- **General background** for the student's level (for a university computing student: programming basics, what a variable, loop or function is, basic math): assume it. Don't explain it.
- **Ideas from finished playlists:** a one-line reminder when they come up is enough, not a re-teach.
- **Ideas from an earlier deck the student is shaky on or hasn't finished:** name the specific ideas this deck depends on and ask for a short refresher of those, with an example, before they are used. Don't write "everything from last time".
- Never write "I've seen this in lecture" or "don't re-teach" about the current deck. Having seen slides is not the same as knowing them.
- Don't write "assume I know nothing" or "explain everything as if I'm new to the subject" either. That overshoots.

For quick last-minute revision, the user may want a lighter touch. Follow what they asked for.

The same rule applies to the prompt's own text. Any term the prompt uses in a book addition or conflict note should either be defined inside that point or be something Scrimba is asked to teach. Stacked undefined jargon in the prompt turns into stacked undefined jargon in the videos.

## Step 3: Compare the slides with the reference

Skip this step if there is no reference material, and tell the user that the prompt is based on the slides alone. If they want, you can add a few points from general knowledge, clearly labelled as such inside the prompt.

When there is a reference, read the deck and the matching sections side by side and note, honestly:

- **Gaps:** points in the reference that the slides omit or only hint at. These become the "book additions" in the prompt.
- **Promised but missing:** outline or objective slides that list topics the deck never actually teaches.
- **Conflicts:** places where the slides and the reference disagree, or where either differs from how the thing really works (a formula counted a different way, a wrong definition, a version number). Decide what to teach for the exam, which is normally the lecture wording, unless the slide is clearly a slip. In that case, teach the reference and mention the slide's version in one sentence so the student is not confused if the exam goes the other way.
- **Slide-only content:** things on the slides that the reference does not have. They are still lecture material and can be tested, so Scrimba should teach them.
- **Typos and mislabels** on the slides, if any.

Give the student an honest rough coverage estimate (a percentage of the reference's content that the slides cover, labelled as a rough estimate).

## Step 4: Write the prompt

Write it in the student's voice, in plain natural language, with no em dashes and no corporate polish. It should read like a thoughtful person briefing a good teacher. It is not a template, so adapt the length and emphasis to the deck. Leave out any ingredient that doesn't apply (no exam, no reference). These are the ingredients and why each is there:

1. **Course, purpose and scope.** Course name, the reference and its edition if there is one, the purpose (learning, relearning, exam revision), the exam and its question types if there is one, the exact topic and sections, and anything out of scope so Scrimba does not waste time on it.
2. **The level.** One or two sentences that carry "Pitch the level": this deck is new to me, so define each new term once with a small example before building on it; don't explain basics I already have. Then list finished playlists as things to remind briefly, and name the specific earlier ideas that need a short refresher. Name what has not been studied yet and tell Scrimba to explain just enough of it to follow along and say it is covered later.
3. **The deck is attached.** Do not describe it slide by slide and do not give slide counts. Scrimba reads the slides itself.
4. **How to teach each idea.** Ask for every idea to be taught why first, then how, then when: first the problem and why it hurts (real code or a real situation that works but is painful), then how the idea solves exactly that pain, then a concrete case where it applies and one where it doesn't or that looks similar but is different. Say that clarity matters most: the student must come out understanding why the idea exists, how it works, and how to read its diagram, not just its name.
5. **Freedom and flow.** Give Scrimba full freedom over the order, grouping, analogies, examples and activities, and invite creativity. Don't state a number of videos or durations. Ask for one continuous story: each video ends on the question that is still open and the next one starts from it, every video has an obvious reason to exist, and prerequisites come first. Offer a short suggested story arc when it helps, as a suggestion. Say the slide order is not sacred. Add the anti-padding line: no long intros or recaps, no repeating a point in new words; depth comes from examples, on-screen traces and reasoning.
6. **Depth and topics that need their own room.** If the student wants depth, say plainly that a summary is useless to them, then list the topics that each need real room of their own rather than a mention inside another video. Name any confusing diagram here and ask for it to be built on screen piece by piece with each line explained.
7. **Coverage.** Everything on the slides (diagrams, tables, examples, questions, activities) and every book addition should be taught somewhere and come back in the revision section. Tell Scrimba which slides hold their content in images so it reads them from the figures. Regrouping is welcome. If something needs more explanation, give it more time instead of compressing it.
8. **Must-covers from the instructor and the activities.** Anything the instructor flagged, and every derivation taught in class, named with precise instructions (for example "draw this table row by row on screen"). Activity sheets and past exam questions on this topic: include their content in the prompt and ask for them to be solved fully as model exam answers.
9. **Activities.** Cover the slide activities quickly so nothing is skipped, then ask Scrimba to design its own harder problems shaped like the real exam, or like real use of the material if there is no exam. Offer a few example ideas that suit the topic, as suggestions only. If an activity needs something Scrimba cannot run, tell it to use clearly labelled illustrative values and not present invented values as real.
10. **Book additions** (only when there is a reference). A numbered block of the points the slides leave out. Ask Scrimba to teach each one properly wherever it fits best, not to drop it in as a side fact. Write each point in plain language at the level from "Pitch the level": define any new term inside the point, one idea per sentence, no stacked jargon. Keep the exact numbers, names and examples, because those are what exams test. If a point comes from general knowledge and not from the reference or slides, say so inside the point.
11. **Where sources differ** (only when there is a reference). A short list of the conflicts from step 3, each with what to teach and the one-sentence note.
12. **The revision section.** Ask for an ending that fits the purpose. For exam revision: tricky multiple choice with an explanation of why each wrong option is wrong, worked problems with full model answers in the exam's style, the common traps and the specific easily confused pairs for this topic (name them), and a mixed practice set with explanations, spread across as many videos as it needs rather than squeezed into one. For learning without an exam, a shorter recap and practice set is enough.

Two samples of the style for a book-addition point:

"A socket address is an IP address plus a port number, 32 bits plus 16 bits. The IP address identifies the computer and the port number identifies the process on it. The server's local socket address stays fixed, and its remote socket address arrives inside the client's request."

"A du-path is a path for one variable that starts where the variable gets a value (a def) and ends where the value is read (a use), with no new value given to it in between. It has to be a simple path, meaning no node repeats, though it may end at the node it started from."

## Step 5: Hand it over

The prompt goes to another AI, so be upfront before the student pastes it. Put these in this order, keeping each part short and natural:

- A few lines before the prompt: the rough coverage estimate if there was a reference, the gaps and conflicts you found, every default you picked instead of asking (so the user can correct it), and anything that could go wrong, such as Scrimba skipping content or the playlist running long.
- What to upload with it: the original deck file (a PDF export if the tool won't take the original, never a text copy, or the figures are lost), and what not to attach (the student's own notes, files whose content is already written into the prompt).
- The prompt itself in a single code block so it is easy to copy.
- A few things to check after the playlist, which are the specific points most likely to be dropped or shortened. Keep this to the handful that matter for this deck.

Do not end with a string of offers, and do not quiz the student.

## After the playlist

If the student pastes the playlist headings or transcripts back, compare them against the slides and the must-cover points. Be honest about what titles alone can and cannot show: a good title does not prove the content is there. If something looks dropped, say which point and offer to explain it directly or write a short follow-up prompt.

Video titles and lengths are a quick signal: around two minutes per video for a large deck means summary pace, and topics missing from the titles may be missing from the videos. Say so and suggest watching the most important videos first.

If pieces are missing, write a short follow-up prompt that asks only for those pieces as extra videos, not a regenerated playlist.

If the playlist covered everything but left the student unclear, write a short recap prompt instead of a bigger one: say plainly what the student does and does not understand, rebuild the idea from the problem with one running example (ideally the class activity), explain the confusing diagram slowly, cover the main variants briefly, and end with one short practice round. Keep it tight and drop side topics.

Treat the student's reactions as feedback on the prompt. "It assumed things I didn't know" or "I had to make extra videos" means the level was pitched too high: define more, name refresher topics. "It explained obvious things" means too low. "The flow was unclear" or "a video had no point" means adjust the freedom or flow wording. "It was long but I still don't get it" means strengthen the why-how-when instruction and name the confusing diagram, not ask for more content. "Make the videos longer" means describe depth and name the topics that need room, without giving a count. Carry the adjustment into the next prompt.

## Keep it alive

This is a working method, not a script. If the student asks for different wording, a shorter prompt, a different level of freedom, or a new rule, follow that over anything written here, and carry it into the later prompts in the same project.
