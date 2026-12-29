# Facts shared across chapters

Numbers and rules that more than one chapter states. Each row is checked by `tools/lint_content.py` over the teaching text of every chapter (title, label, idea, worked example, board, steps, Remember line, and a quick check's question, why and hint; never the options or the why-not lines, which state wrong ideas on purpose).

- **forbid**: no text field may match **Pattern**.
- **require**: a text field that matches **Pattern** must also match **Also needs** somewhere in the same field.

Patterns are Python regular expressions, matched case-insensitively. Add a row whenever a new chapter restates one of these, or adds a fact a later chapter will reuse.

| Id | The fact | Kind | Pattern | Also needs |
|---|---|---|---|---|
| frame-max | Ethernet frame is 64 to 1518 bytes; the data field is 46 to 1500 bytes | forbid | `(maximum|largest|longest|max) (ethernet )?frame[^.]{0,30}\b1500 bytes` | |
| frame-max-mix | Do not pair a frame minimum with a data maximum | forbid | `minimum of 64 bytes and a maximum of 1500` | |
| frame-min-data | The minimum data field is 46 bytes, the minimum frame 64 | forbid | `(minimum|smallest) (ethernet )?frame[^.]{0,20}\b46 bytes` | |
| switch-no-collisions | A switch has no collisions only with full-duplex links | require | `switch[^.]{0,120}\bno collisions\b|\bno collisions\b[^.]{0,60}switch` | `full.duplex` |
| no-csma-cd | CSMA/CD is dropped only in full duplex | require | `(no need for|not needed|isn't needed|needs no|without) csma/cd` | `full.duplex|two (separate )?links|nothing can collide` |
| aloha-peaks | Pure ALOHA peaks at 18.4% (G = ½), slotted at 36.8% (G = 1) | forbid | `slotted aloha[^.]{0,40}18\.4|pure aloha[^.]{0,40}36\.8` | |
| ieee-8021 | 802.1d is transparent switches; 802.1Q is VLAN frame tagging | forbid | `802\.1d[^.]{0,30}(vlan|tagging)|802\.1q[^.]{0,30}(transparent|spanning|learning switch)` | |
| ethernet-errors | Ethernet detects errors with CRC-32 and drops the frame; it never resends | forbid | `ethernet (resends|retransmits|corrects)` | |
| hdlc-codes | S-frame codes RR 00, RNR 10, REJ 01, SREJ 11 | forbid | `\brnr\W{0,3}(is |= |code )?01\b|\brej\W{0,3}(is |= |code )?10\b` | |
| min-frame-rule | CSMA/CD needs T_fr ≥ 2 × T_p (a round trip) | forbid | `t_?fr ≥ t_?p\b|tfr >= tp\b` | |
