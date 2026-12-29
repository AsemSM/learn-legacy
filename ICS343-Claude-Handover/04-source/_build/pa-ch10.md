# Prose audit: swe326

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch10 (21 slides)

- used before introduced: 0  |  never introduced (used 2+ slides): 6  |  introduced without saying what kind of thing: 1  |  term dumps: 0  |  long slides with nothing concrete: 1  |  filler phrases: 0

**Never introduced** (slides it appears on, term, first use)
- 7: `parse` first on "A small reader with a crash behind three checks": The function on the right, `parse`, is written in C, the language of most programs fuzzers are pointed at.
- 4: `len` first on "A small reader with a crash behind three checks": Only then does line 6 read a length, `len`, from byte 5, and line 7 copy that many bytes into `buf`, which holds 16.
- 3: `JPEG` first on "A small reader with a crash behind three checks": Lines 3 to 5 check the first three bytes against FF D8 FF, the start of every JPEG image (a common photo file format).
- 2: `buf` first on "A small reader with a crash behind three checks": Only then does line 6 read a length, `len`, from byte 5, and line 7 copy that many bytes into `buf`, which holds 16.
- 2: `Solving` first on "Quick check: The three kinds": A white-box fuzzer, since it reasons over the program's code **Why:** Solving branch conditions from the code is symbolic execution or program analys...
- 2: `About` first on "Quick check: Black box": ``` 1int parse (unsigned char *b) {2 unsigned char buf[16];3 if (b[0] == 0xFF)4 if (b[1] == 0xD8)5 if (b[2] == 0xFF) {6 int len = b[5]; // length, re...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `ff` on "A small reader with a crash behind three checks": Each byte is written as two hex digits: FF is 255, D8 is 216, 10 is 16.

**Long slides with no number, code, example or new term** (possible filler)
- "Quick check: The three kinds" (158 words)
