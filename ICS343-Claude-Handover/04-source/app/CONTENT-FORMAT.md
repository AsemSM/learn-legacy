# Per-slide content format

One Markdown file per slide: `content/<course>/<chapter>/<module>/NN-slug.md`. The `NN-` prefix sets the order inside the module.

Front-matter (YAML between `---` lines):

- `id` (required): stable id from the current deck, e.g. `ch3:d-min-2t-1`. Never change it; progress and links key on it.
- `type` (required): `teach` or `check` (later: `practice`, `summary`).
- `title` (required), `label` (optional small heading above the title).
- `order`: slide number in the current deck, for cross-checking during migration.
- `figure`: `{ name, values }`. `name` picks a registered figure component; `values` are the professor's example values the figure opens on.
- `remember`: the one-line takeaway shown in the Remember box.
- `checks`: list of `{ q, options, answer (0-based), why, whyNot (one per option, "" for the correct one), hint }`.
- `src`: source citation (PDF and slide number).

Body: plain Markdown prose. Use `**bold**` for key terms and `<mark>...</mark>` for the one marker-highlighted sentence. `## Worked example` starts the worked example. No em dashes.
