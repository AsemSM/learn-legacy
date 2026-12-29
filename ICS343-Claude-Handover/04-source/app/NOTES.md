# app/ migration notes (step 1)

Done: Vite + Preact (React API via @preact/preset-vite, which aliases react to preact/compat) + vite-plugin-singlefile; `npm run build` gives one self-contained dist/index.html (163 kB, 54 kB gzip).
Content: format in CONTENT-FORMAT.md; proof section is Ch3 Module 2 slides 72 to 74 in content/ics343/ch3/m2/ (quick check, Fix it without asking again, d_min = 2t + 1).
Components: SlideView (label, title, Markdown prose via marked, <mark> marker highlight, read-only check, figure placeholder), RememberBox, Nav (Back/Next, arrow keys).
Tokens: src/tokens.css is a copy of the :root block and --marker from design/lesson.css; app.css is minimal.
Proof: proof.png (slide 2 of 3, no page errors). The old deck in 04-source is untouched and still the live build.
Known gaps: checks are not interactive yet; figures are a labelled slot only; RememberBox marker paints as one block, not per line (needs inline wrapper); the yaml parser adds most of the bundle size (parse front-matter at build time instead).
Next step: write a converter that splits all of 08-publish/ics343-ch3.md into per-slide files, then port the Check component and one figure (correction-territories) and compare against the current deck.
