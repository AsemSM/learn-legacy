# Scripts kept from the last ICS 343 session (examples to adapt, run from 04-source/)
- `dumpq.js <out.json>`: every past-final question as JSON (id, prompt, options, key, why).
- `ideas.py ideas.txt`: adds the general idea with a fresh example to the `why` of each past-final question. One line per idea: `ID ID|text`. Safe to run again, it replaces its own text.
- `miss.py miss.txt q.json`: gives each wrong option a line that says what it really describes. Lists any option without one.
- `wrong.py <html> <out.png> <start> <step>`: picks a wrong option in the past finals and checks that the explanation shows.
- `drawt.py <html> <outdir>`: draws a right and a wrong answer in the drawing questions, at two widths.
- `shot2.py`, `look.py`, `lc.py`: screenshots of slides, question cards and one interactive slide.
- `build_finals.py`, `recall.py`: how the exam transcription became `finals.js` (figures redrawn as SVG, matching turned into typed recall). Their input was private and is not here.
