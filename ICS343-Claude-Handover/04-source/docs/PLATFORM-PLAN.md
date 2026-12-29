# Platform plan: from three deck files to a course platform

Written 2026-12-12 from the architect agent's design (full text is in the session transcript; this is the binding summary).

## Decisions taken (by the assistant, under Asim's "act like a manager" rule; tell him, he can override)
- One artifact per course (ICS 343 = Ch3 + Ch4 + Ch6 for now). Chapters are packages inside it. A cross-subject hub comes later.
- Single-file packing first; multi-file with lazy-loaded chapters when a course passes ~2.5 MB or fonts need self-hosting.
- Publish the combined deck to the Ch3 slug (0cd8f732-...), which holds the most progress. Ch4/Ch6 links get a pointer to it.
- Progress bar is per chapter; rail shows course > chapter > section > slide.
- Storage behind an adapter so the `db` capability (per-person, server-side) can later sync progress between laptop and phone.

## Layers
engine/ (shell, engine.js, registry U1, store with slide-id translation, router for #hash, migrate.js, loader), design/ (lesson.css, qbank.js, tutor2.js unchanged location), systems/<domain>-<name>/ (plug-ins: models, calc ops, question kinds, synonyms, css; promoted from a chapter on the "rule of two"), courses/<course>/ (course.json, tutor.md, synonyms.json, legacy/), courses/<course>/<ch>/ (chapter.json + content).

## Key mechanics
- Build wraps each chapter's files in `U1.chapter(id, function(K){...})` so chapters cannot collide; kit K = esc, lead, plain, predict, typeCheck, stepPlayer, typeset, use(system). predict/typeCheck on a teaching slide fails the tests (enforces Asim's rule).
- Stable slide ids: legacy slides get derived ids kept in ids.lock.json; new chapters must write `id:` on every slide.
- Tutor: 3 tools (calc, lesson, student). calc description built per chapter, <= 1000 bytes UTF-8, with `help` and `find`; dispatcher resolves ns.op, bare names in current chapter first.
- Storage keys u1:<course>:...; migration from ics343-ch3-datalink-v1 / ch4-lans-v1 / ch6-devices-vlans-v1 using legacy/<ch>.order.json (snapshot of the live decks, taken 2026-12-12 BEFORE the Ch3 rebuild ships). Old keys never deleted.
- Deep links: #home #ch4 #ch4-<slide-id> #practice #practice-ch4 #mixed #q-P4-5.

## Markdown export (2026-12-13)
`tools/export_md.py <course>` turns any course into one readable Markdown file plus one per chapter (`08-publish/<course>-course.md`, `<course>-<ch>.md`) for handing to another AI: it reuses build.py's loading and slide ids, renders slide fields (idea, ex, b, steps, key, hint, quick checks, src) and the tutor notes (NOTES / WIDGET_NOTE) as text, and lists the book questions per chapter and section. New field types or question kinds need a line in its `slide_md` / `qb_md`; widget hooks without a tutor note show as "no recorded description", which is a reason to write the note.

## Systems contract (built 2026-12-12; first system: net-stp)
- A system is a folder `systems/<id>/` (id: lowercase words joined by hyphens, `<domain>-<name>`, e.g. `net-stp`) with `system.json`:
  `{"id": "net-stp", "title": "Spanning tree (networks)", "files": ["ports.js"], "registers": {"kinds": ["ports"]}}`.
  `files` are packed in that order (globs allowed). `registers` declares what the code registers; only `kinds` exists so far.
- A course lists the systems it uses in `course.json` `"systems": ["net-stp"]`. `tools/build.py` packs exactly those, in that
  order, after `engine/registry.js` and before the chapters, each wrapped as `U1.system(id, meta, function(K){...})`
  (`esc`, `plain` and `K` are in scope; set `var API={...}` inside to give chapters an api through `K.use(id)`).
- Question kind hook: `K.kind(name, {label, render(w,q,r,done,H), answerText(q,v,H)?, keyText(q,H)?})`. `render` works like a
  built-in kind in design/qbank.js (`w` work box, `q` item, `r` saved record, `done('ok'|'half'|'no', extraHTML)`;
  `H = {esc, plain, save}`). `answerText` / `keyText` tell the tutor the student's answer and the key (design/tutor2.js).
  Registered kinds live in `U1.kinds`; qbank.js adds them to its built-in kinds (mcq, tf, multi, fill, type, order, written)
  and never lets a system replace a built-in one.
- The build fails with a plain message on: an unknown system id, a bad or incomplete system.json, a missing file, code that
  registers different kinds from what system.json declares, a kind that is built in or registered twice, and a book question
  whose kind is neither built in nor registered by a listed system. It prints each included system with its kinds and files.
- Not built yet (add when a real system needs them): calc ops (engine/calc.js already resolves `kind:'system'` namespaces),
  widgets for slides beyond `K.use(id)`, tutor reply visuals, system CSS (the ports CSS still sits in design/lesson.css) and
  system CSS in the overlap check.
- (Until 2026-12-13 the old standalone decks from build_all.py also got the registry and the course's systems. That build is retired; see Phase 4.)
- Test: `tests/test_systems.py` compares the ports questions step by step with a build from before the move.

## Phases
0. Snapshot (DONE 2026-12-12: tools/legacy_order.py -> courses/ics343/legacy/ch{3,4,6}.order.json) and a probe of localStorage scope / relative scripts / fonts (pending; needs Asim to open a probe page).
1. Combined ICS 343 deck, single file: new engine/*, courses/ics343/*, tools/build.py, tests/test_course.py, tests/test_migrate.py. Does not edit design/qbank.js, design/tutor2.js, ch3 parts or ch4/ch6 questions.js (other agents). Ship target.
2. Practice across chapters (chapter chips, mixed queue, routes) and tutor polish in qbank.js/tutor2.js, after the KEY agent lands.
3. Course home + study set; first system (DONE 2026-12-12: systems/net-stp holds the `ports` kind); synonyms to course.
4. Retire build_all.py and the three .tpl.html files (DONE 2026-12-13). Nothing the course build needs lived only in a template: the
   templates held the page shell (replaced by engine/shell.html), their own copy of the engine (engine/engine.js was cut from it;
   no chapter uses a name defined only there) and the tutor config (TUTOR_SYS -> courses/ics343/tutor.md + chapter.json tutor;
   WIDGET_NOTE, calc op docs and SCOPE -> courses/ics343/ch4|ch6/tutor.js, Ch3's WN3 / DL / CH3_SCOPE already in ch3/ sources).
   CSS was always injected from design/lesson.css. Moved with the same relative paths to 07-backups/2026-12-13-legacy-build/04-source/:
   build_all.py, ch3|ch4|ch6/<ch>.tpl.html and the older routes that read the templates (design/merge.py, design/build.py,
   ch3/build3.sh, design/r5tools/build.sh, design/ux/tools/patch_practice_pages.py), plus the empty ch3/widgets.js and ch3/widgets2.js that only build_all.py read. The standalone Ch4/Ch6 artifacts stay published
   unchanged and are not rebuilt. Tests now all run on the course build (test_ch3/4/6, test_qb, test_tutor2 retargeted; test_systems
   no longer compares with a standalone Ch6 deck). Build before and after the move: identical apart from other agents' concurrent
   shell.html / course.css edits. Still open from the original Phase 4: folder normalisation (ICS 343 content still sits in
   04-source/ch3|ch4|ch6, reached through course.json "dirs"; moving it under courses/ics343/<ch>/ is a separate step).
5. Multi-file + lazy loading when triggered.
6. Second course (ICS 321 likely) via tools/new_course.py and docs/BRIEF-NEW-CHAPTER.md.

## Risks
localStorage scope across artifacts unknown (probe); old index-based progress partly misaligned already; hidden single-chapter assumptions in the engine (finish, hero, tutor progress, hooks reading s.s); global CSS classes across chapters (build overlap check); fonts from fonts.googleapis.com may be blocked by CSP; real tutor quality still untested.
