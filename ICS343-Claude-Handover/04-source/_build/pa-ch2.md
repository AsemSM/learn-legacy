# Prose audit: net343

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch2 (77 slides)

- used before introduced: 2  |  never introduced (used 2+ slides): 29  |  introduced without saying what kind of thing: 8  |  term dumps: 2  |  long slides with nothing concrete: 6  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 4 slides early: `WDM` on "One wire for four conversations" -> introduced on "WDM: the same idea with colours". First use: This is frequency-division multiplexing (FDM), or wavelength-division multiplexing (WDM) when the signal is light.
- 1 slides early: `FDM` on "One wire for four conversations" -> introduced on "FDM: move each voice to its own band". First use: This is frequency-division multiplexing (FDM), or wavelength-division multiplexing (WDM) when the signal is light.

**Never introduced** (slides it appears on, term, first use)
- 22: `bandwidth` first on "Finish": Listed so you know what the deck can calculate. - `encode`: {code, bits, start?, last?} -> levels per half bit with a reason for each bit. code: unip...
- 7: `wavelength` first on "Finish": Listed so you know what the deck can calculate. - `encode`: {code, bits, start?, last?} -> levels per half bit with a reason for each bit. code: unip...
- 6: `period` first on "Finish": Listed so you know what the deck can calculate. - `encode`: {code, bits, start?, last?} -> levels per half bit with a reason for each bit. code: unip...
- 6: `TDM` first on "One wire for four conversations": Digital signals share by time, which is time-division multiplexing (TDM).
- 4: `Shannon` first on "Noise sets a ceiling": His formula says it in one line, the Shannon capacity: capacity = B × log2(1 + SNR) Here that is 10⁶ × log2(64) = 6 Mbps, the same number.
- 4: `Frequency` first on "The sine wave: how high and how often": **The period T and the frequency f are each one divided by the other.** T = 1 / f and f = 1 / T **Remember:** Frequency counts cycles per second; the...
- 4: `Eight` first on "Quick check: Spreading": What changes on the air? - **A.** The signal jumps between 8 frequencies, one for each chip - **B.** The rate falls to 12.5 kbps, because 8 chips rep...
- 4: `Differential` first on "Differential Manchester: ask about the start": That is Differential Manchester, used in token ring networks.
- 4: `DC` first on "What counts as high? The moving baseline": An average that is not zero also means that the signal has a constant part, a frequency of 0, called the DC component.
- 4: `Compare` first on "From a waveform back to the bits": NRZ-I Compare each bit with the level before it.
- 3: `phase` first on "Finish": Listed so you know what the deck can calculate. - `encode`: {code, bits, start?, last?} -> levels per half bit with a reason for each bit. code: unip...
- 3: `RZ` first on "Put a change inside every bit": RZ, return-to-zero, does it with three levels.
- 3: `Nyquist` first on "Bandwidth limits how often the signal can step": Together they give the Nyquist bit rate: bit rate = 2 × B × log2(L) Four levels give 2 × 3000 × 2 = 12 000 bps.
- 3: `Half` first on "Quick check: Bandwidth": What is its highest frequency? - **A.** 210 kHz - **B.** 180 kHz (correct) - **C.** 120 kHz - **D.** 90 kHz **Answer:** B. 180 kHz **Why:** Half of 6...
- 3: `Digital` first on "TDM: take turns, very quickly": The deadline Digital signals share in a different way.

**Term dumps** (4+ new terms in one sentence)
- "Quick check: Damage": Attenuation, Crosstalk, Distortion, Thermal. What happened? - **A.** Attenuation - **B.** Crosstalk - **C.** Thermal noise - **D.** Distortion (correct) **Answer:**...
- "Finish": bandwidth, bitLength, dec4b5b, decode, enc4b5b, encode, nyquist, period, phase, shannon, signalRate, tdm, wavelength. Listed so you know what the deck can calculate. - `encode`: {code, bits, start?, last?} -> levels per half bit with a r...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `hz` on "The sine wave: how high and how often": **The period T and the frequency f are each one divided by the other.** T = 1 / f and f = 1 / T **Remember:** Frequency...
- `snr` on "Noise: something nobody sent": Over 1 microwatt of noise its SNR is 10 000.
- `level` on "NRZ-L looks at the level, NRZ-I looks for a change": In NRZ-L the Level is the bit.
- `inversion` on "NRZ-L looks at the level, NRZ-I looks for a change": In NRZ-I the Inversion is the bit.
- `ami` on "AMI: silence and alternating pulses": **A long run of 1s changes in every bit, but a long run of 0s in AMI is a flat line at zero,** and the clock is lost ag...
- `all 0s` on "One row of bits, five answers": Press **All 0s** and compare the notes.
- `all 1s` on "One row of bits, five answers": Now press **All 1s**.
- `fdm` on "FDM: move each voice to its own band": **Remember:** FDM is analog: each signal modulates a different carrier, so all of them travel at once in separate bands.

**Long slides with no number, code, example or new term** (possible filler)
- "Distortion: the parts arrive out of step" (123 words)
- "Quick check: Devices" (137 words)
- "One wire for four conversations" (119 words)
- "Quick check: Which TDM?" (137 words)
- "Direct sequence: spread each bit over many chips" (171 words)
- "Inside a packet switch" (170 words)

## Symbols (courses/<course>/symbols.json)

A symbol must arrive on the running example, and each formal definition must be worked on it right away.

**Back after a long gap with no plain words** (1, first 12)
- ch2 "What do the extra changes cost?": `N` (back after 105 slides with no plain words): With N as the bit rate, a code needs at most S = N / r Equal neighbours merge into one longer eleme...