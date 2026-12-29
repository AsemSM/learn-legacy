# Write-in conversions (2026-12-14)

Find-the-mistake and produce-the-answer questions now ask the student to write the answer, as the exam does. The new kind `fixit` (design/qbank.js) gives a Line box, checked on the page, and a Fix editor that the tutor grades. Slide quick checks can use any write-in kind through `kind:` (engine.js renderKindCheck), and they still count as checks. Kept as MCQ/TF: true/false traps, "which pattern fits" and role-picking items, and items that are MCQ in the exam itself. Backups are in ../07-backups/2026-12-14-fixit/.

| id | file | from | to | why |
|---|---|---|---|---|
| SW8-P17 | ch8/questions.js | written | fixit | exam: line + issue + code fix (lines 3, 17) |
| SW8-PF5a | ch8/questions.js | written | fixit | exam: three mistakes, lines 2, 4, 8 |
| check-past-p17a | ch8/content.js | mcq | fixit | student feedback: write the line and the fix |
| check-past-p17b | ch8/content.js | mcq | fixit | same, line 17 |
| check-practice-5a | ch8/content.js | mcq | fixit | exam: three mistakes |
| check-practice-5b | ch8/content.js | mcq | written | short answer: race plus one fix |
| check-past-p08c | ch8/content.js | mcq | written | the disadvantage, as a short answer |
| check-past-p09 | ch8/content.js | mcq | written (code) | exam: complete double-checked getInstance |
| check-past-p12 | ch8/content.js | mcq | written (code) | exam: write the thread-safe lines |
| check-mixed-b | ch8/content.js | mcq | fixit | spot the detail: line 3 protected to private |
| SW8-N3 | ch8/questions.js | mcq | written | short why: getInstance is static |
| SW8-N5 | ch8/questions.js | mcq | written | short why: the second null check |
| SW9-P18bc | ch9/questions.js | written | fixit | (b) lines 14 to 18 + issue, (c) the code fix |
| CA9-FSC1 | ch9/questions.js | written | fixit | class activity: three repairs |
| SW9-N1 | ch9/questions.js | mcq | fill | recall the intent's key words |
| SW9-N3 | ch9/questions.js | mcq | fill | name the principle |
| SW9-PF6a | ch9/questions.js | written | fill | exam blanks: Leaf, Composite |
| check-choice1 | ch9/content.js | mcq | fill | name the principle |
| check-practice-6a | ch9/content.js | mcq | fill | exam is fill in the blank |
| check-past-p10 | ch9/content.js | mcq | written (code) | write Folder's print() |
| check-practice-6b | ch9/content.js | mcq | written (code) | write Manager's getSalary() |
| check-past-p18b | ch9/content.js | mcq | fixit (issue) | exam: line + issue |
| check-past-p18c | ch9/content.js | mcq | written (code) | write the loop that replaces lines 12 to 19 |
| SW4-P03 | ch4/questions.js | written | fixit (issue) | Movie: line + principle + explanation |
| SW4-P20b | ch4/questions.js | written | fixit (issue) | public balance and unchecked setter: lines 2, 6 |
| check-area | ch4/content.js | mcq | written | exam asks in writing what to add and modify |
| check-stamp | ch4/content.js | mcq | written | name the coupling and how to reduce it |
| SW11-N4 | ch11/questions.js | fill (select) | fill (typed) | write the getter names |
| SW11-N10 | ch11/questions.js | written | fixit | find two mistakes: lines 3, 7 |
| check-problem | ch11/content.js | mcq | fill | name the principle |
| check-hasquarter | ch11/content.js | mcq | written (code) | write the missing setState line |
| SW12-N5 | ch12/questions.js | written | fixit | find two mistakes |
| check-problem | ch12/content.js | mcq | written | short why |
| check-delegate | ch12/content.js | mcq | written (code) | write the delegation line |
| SW13-N5 | ch13/questions.js | written | fixit | find two mistakes |
| SW13-PQ3a | ch13/questions.js | written | fixit | quiz: line, issue and fix (lines 8, 15 to 17) |
| SW13-N11 | ch13/questions.js | mcq | type | compute the number (24) |
| check-polling | ch13/content.js | mcq | written | the original is short answer |
| check-new-view | ch13/content.js | mcq | written | the original lists the classes to add or change |
| SW14-FC2 | ch14/questions.js | written | fixit | violation + fixed line 4 |
| SW14-N2 | ch14/questions.js | fill (select) | fill (typed) | recall the intent wording |
| SW16-N1 | ch16/questions.js | mcq | written | recall the intent phrase |
| SW16-N6 | ch16/questions.js | written | fixit | find two mistakes: lines 2, 5 to 6 |
| check-prevspeed | ch15/content.js | mcq | written | short why |
| check-chess | ch16/content.js | mcq | written (output) | exam asks for the printed output |
