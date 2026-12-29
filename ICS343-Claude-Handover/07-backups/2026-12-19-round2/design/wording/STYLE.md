# Wording style for lesson text

Asim learns every chapter from these slides, from scratch. Text has to be easy to picture, to repeat and to remember.

## 1. Name the things (the main rule)

Short is fine. Blurry is not. A line is blurry when it points at something without naming it.

- Replace placeholder words with the named items, actions or numbers: *jobs, things, stuff, it, this, that, handles, deals with, takes care of, sharing, the rest, both, part.*
- If a line says "the jobs", list the jobs. If it says "handles X", say what it does to X. If it says "part of the capacity", say how the capacity is split.
- Keep the professor's exact terms (DLC, MAC, ARQ, N(R), Tfr, vulnerable time, collision domain...). Exam questions use them word for word.
- Keep every fact, number, formula and unit exactly as it is.

**Test for every line:** can I picture exactly what it means, and could I say it back to a friend? If not, rewrite it. Do not judge by length.

> Before: `DLC: jobs common to both kinds of link. MAC: sharing the medium, needed only on broadcast links.`
> After: `DLC does framing, flow control and error control, on every link. MAC decides which station may send on a shared (broadcast) link, so a point-to-point link does not need it.`

## 2. Write sentences, not shorthand

- Give each sentence a real subject and a verb: "The receiver drops the E", not "Receiver: drop E".
- Avoid colon shorthand (`X: noun. Y: noun.`), `=` used as a word, arrows (→) in prose, and chains of fragments joined by commas or middle dots. In a formula, `=` and arrows are fine.
- One idea per sentence. Cause first, then effect: "Because the link is shared, stations can collide."
- A contrast is a good hook when it is written out: "Pure ALOHA can send at any moment. Slotted ALOHA waits for the next slot boundary."
- A memorable picture helps when it names the real thing next to it ("IP is the passport and stays the same").

## 3. Remember lines

- One or two natural sentences someone could say aloud.
- They name the concrete items. A formula is fine if the sentence also says what it gives.
- Do not pad. If a short line already passes the test, leave it alone.

## 4. Feedback and steps

- `why`, `whyNot`, `hint` and step text name the specific bit, frame, field or station involved, not "this" or "it".
- Hints point to the exact thing to look at ("Count the links, not the routers").

## 5. Do not touch

Slide ids, question answers, option text and order (answers are carried over by an options hash), HTML structure, element ids and hooks. Keep `<b>` and `<mark>` on the key words. No em dashes.
