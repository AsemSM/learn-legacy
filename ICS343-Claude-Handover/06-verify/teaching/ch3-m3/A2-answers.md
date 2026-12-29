# A2 answers (written from the module text only, before opening A2-keys.json)

```json
[
 {"item": "Q3-18", "answer": "Every HDLC exchange is between the one primary and a secondary; secondaries never talk to each other. The primary's address would tell nobody anything, so only the secondary's address is written: as a 'to' address when the primary sends, as a 'from' address when the secondary answers.",
  "steps": [{"step": "every exchange is primary to secondary, one primary", "slide": "ch3:why-one-address-is-enough"}, {"step": "field is 'to' going down, 'from' coming back", "slide": "ch3:why-one-address-is-enough"}],
  "notInDeck": [], "unclear": [{"slide": "ch3:why-one-address-is-enough", "quote": "Every exchange is between the primary and a secondary."}], "confidence": "high"},
 {"item": "CA3-C1", "answer": "a. I-frame, N(S)=2, P/F=1, N(R)=6. b. S-frame RR (00), N(R)=3. c. S-frame REJ (01), N(R)=5.",
  "steps": [{"step": "type bits 0 / 10 / 11", "slide": "ch3:eight-bits-that-run-the-conversation"}, {"step": "S codes RR 00, REJ 01", "slide": "ch3:four-ways-to-say-got-it-or-send-again"}, {"step": "binary to decimal", "slide": "ch3:eight-bits-that-run-the-conversation"}, {"step": "full solution printed", "slide": "ch3:reading-hdlc-frames"}],
  "notInDeck": [], "unclear": [{"slide": "ch3:eight-bits-that-run-the-conversation", "quote": "N(R) = 011 = 0 × 4 + 1 × 2 + 1 × 1 = 3"}], "confidence": "high"},
 {"item": "CA3-C2", "answer": "Establish, 0xC021 (LCP); Authenticate, 0xC023 (PAP); Terminate (password rejected), 0xC021 (LCP); never reached: Network and Open.",
  "steps": [{"step": "phase order and failed-login arrow", "slide": "ch3:when-the-login-fails"}, {"step": "protocol values", "slide": "ch3:one-link-many-protocols-one-label"}],
  "notInDeck": [], "unclear": [{"slide": "ch3:from-no-wire-to-surfing-and-back", "quote": "the phase diagram (no failed-login arrow; only given later on ch3:when-the-login-fails)"}], "confidence": "high"}
]
```

Summary: 3 of 3 items answered fully from the deck. None needed outside knowledge. Note: both class-activity items have their full worked solutions printed on the slide that poses them, so this test measures reading, not mastery.
