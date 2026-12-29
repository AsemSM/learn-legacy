# Context audit: text that assumes the reader saw sheets, files or lectures (2026-12-14)

Scope: teaching text in `content.js` (idea, b, ex, key, steps, whyNot, headings, concept index) and `widgets.js` (captions, labels, src lines) for ch4, ch8, ch9, ch11 to ch16 and review. questions.js, design/ and engine/ were out of scope. File-header comments and `reading:` source lists are maintainer notes or bibliography and were left alone.

| Where | Text that assumed context | Decision |
|---|---|---|
| ch8 `many-objects-problem` ex | "In the class activity, Class A and Class B..." | Rewritten: opens on a company program that gives employees and tasks IDs. |
| ch8 `structure` ex | "...or the activity" | Now "or the IDGenerator". |
| ch8 `why-static` idea | "Class activity: Why does it have to be static?", "Worked answer" | Rewritten as a natural question every Singleton raises; "The answer." |
| ch8 `activity-id-generator` | Heading "Class activity: ...", "Task (class activity)", "Worked solution (the posted IDGenerator.java)", "exactly as the activity sheet asks" | Rewritten: situation (employee and task IDs, no repeats), requirements as part of the story, "Here is one way to build it"; heading "Building it: a unique ID generator". Code, trace and key kept; id kept. Concept index row updated. |
| ch8 `what-is-a-thread` idea | "From the Threads handout." | Dropped. |
| ch8 widgets `ch8-journey`, `ch8-twogen` src | "Class activity, Unique ID Generator (2026-02-05)" | Now "Course example: the unique ID generator". |
| ch8 widgets UML select / src | "ID Generator activity" | Now "IDGenerator code" / "the IDGenerator example". |
| ch9 section name, checks | "The code and the activity", "Check · Activity" | Now "The code, right and wrong", "Check · Flawed code". |
| ch9 `structure` ex | "in the activity...", "In exam P10..." | Now "the file system code later in this chapter", "the electronic-documents exam question". |
| ch9 `leaf-add` b, ex | "The activity puts this default...", "the activity's FSC_App" | Now "A file system version...", "its client program, FSC_App". |
| ch9 `activity-improper` | Heading "Class activity: ...", "Task (class activity)", "Discussion 1-4", "exactly the posted Folder.java" | Rewritten: a developer's file browser, what display() should do, then the hunt; step notes stand alone. Heading "A display() that asks every child its type". Concept index updated. |
| ch9 `check-past-p18b` whyNot | "common wrong answer on the graded quiz" | Now "a common wrong answer". |
| ch9 `ch9_ACT` (check src) | PDF and .java file names | Now "Course example: improper use of the Composite pattern (file system)". |
| ch9 widgets UML select / src | "Class activity (file system)", "Exam P10 (EDocument)", "File system activity" | Now "File system code", "Exam question (EDocument)", "file system example". |
| ch12 `weapon-activity` heading, index | "Activity: choosing a weapon" | Now "A game character chooses a weapon" (body already told the story). |
| ch12 widgets src | "(Activity: a possible solution)" | Now "(a possible solution)". |
| ch12 `payment-exam` | "A classic exam question shows this design" | Kept: it states the setting itself; no outside material needed. |
| ch13 `activity` heading, index | "Activity: features, problems, related patterns"; index cell "Activity" | Now "Self-test: ..."; body already self-contained. |
| ch13 check whyNot | "In the lecture the observers..." | Now "In the PollData example...". |
| ch14 check whyNot | "The lecture names weak coupling..." | Now "Weak coupling is the headline benefit". |
| ch14 javac output "MovieNight.java:4" | File name in compiler output | Kept: it is the program's own output, not a reference. |
| ch16 `sort-template` idea | "A past exam gave this class and asked..." | Now "Here is a class called SortTemplate, a favourite exam question: ..." |
| ch16 `weakness` table | Column "Activity question" | Now "Ask yourself". |
| ch16 widgets select | "Registration (lecture)" | Now "Registration example". |
| ch16 widgets file tabs | "UndergradRegistration.java" etc. | Kept: tab labels for the code shown, not a posted file. |
| ch4 `coupling-types`, `cohesion-types`, control check | "The lecture lists nine", "The lecture names seven", "not in the lecture's list", "the lecture's own example" | Now "nine in all", "The standard list has seven", "not one of the seven", "the textbook case". |
| ch11, ch15, review | No hits beyond src citations of slide numbers | No change. |
| All chapters, `src` lines "ChN slides, slide K", "Lecture 16, ..." | Provenance citations under figures and checks | Kept as citations (readable on their own); worth a later pass under the "no slide-N references" rule. |
| ch8 questions.js SW8-N7/N8 src, ch9 questions.js "In the activity's Folder.display()" | Activity references in questions | Out of scope (questions.js); flag for the question owner. |
