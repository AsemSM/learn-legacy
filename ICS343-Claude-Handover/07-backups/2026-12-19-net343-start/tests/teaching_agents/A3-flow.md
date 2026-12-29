# A3. Flow check and delete-test (prompt for a fresh agent)

The module should read like a chapter of a good book: one voice, momentum, each slide picking up where the last left off, every meaning said explicitly, never implied or only referred to.

**Pass 1 (spine).** You get only each slide's title plus its first and last sentence, in order (`SPINE` below). From these alone:
1. Retell the module's story in 5 to 10 sentences joined by *so*, *but*, *because*.
2. Mark every **seam**: a slide whose first sentence does not follow from the previous slide's last sentence. Quote both sentences.
3. Quote every first or last sentence that refers to something instead of saying it ("this", "as shown", "the above", "recall that", "the same way", a term used as if already known), and say what is missing.

**Pass 2 (full text).** You get the full module (`MODULE` below).
4. For each slide: would a student miss anything if it were deleted? List the slides whose content is fully present elsewhere (say where).
5. List every place where the wording, the teaching or the flow is unclear, quoting it, per slide, including every place where meaning is implied or referred to instead of stated.

Output: the retelling; the seams table (slide id, previous last sentence, this first sentence); the implied-meaning table per slide (slide id, quote, what is missing); the delete-test list; the unclear-places table. Then compare your retelling with the plan's chain (`CHAIN` below): which chain sentences you recovered, which you did not.

Do not rewrite slides. Do not praise. Be exact.
