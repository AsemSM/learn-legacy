---
id: ch3:check-checksum-fe71
type: check
order: 72
title: "Quick check: checksum"
checks:
  - q: "4-bit traditional checksum. The data is **5, 9, 14**. What checksum is sent?"
    options: ["2", "3", "12", "13"]
    answer: 0
    why: "The sum is 5 + 9 + 14 = 28 = 11100. Wrapping the carry gives 1 + 1100 = 1101 (13). The checksum is its complement, **0010 = 2**."
    whyNot:
      - ""
      - "That complements 28 mod 16 = 12. You dropped the carry instead of wrapping it."
      - "12 is the sum with the carry thrown away."
      - "13 is the wrapped sum. The checksum is its complement."
    hint: "Add the three numbers, wrap the carry back into the low 4 bits, then complement."
src: "Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 37"
---
