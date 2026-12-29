"""Writes ch3b/bank_map.json (what to keep, fix and draw for bank questions 27 to 119). Run from 04-source:
python -P courses/net343/ch3b/_verify/map.py && python -P courses/net343/_tools/bank.py ch3b"""
import json, os
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = {}
def fix(n, **k): F.setdefault(str(n), {}).update(k)
def miss(n, *a):
    """(option letter, reason, tag) ..."""
    F.setdefault(str(n), {})['miss'] = {str('abcd'.index(l)): {'why': w, 'tag': t} for l, w, t in a}
T5 = '<table class="plain"><tr><th>dataword</th><th>codeword</th></tr><tr><td>00</td><td>00000</td></tr><tr><td>01</td><td>01011</td></tr><tr><td>10</td><td>10101</td></tr><tr><td>11</td><td>11110</td></tr></table>'
T3 = 'In the code 00 → 000, 01 → 011, 10 → 101, 11 → 110, '
HAM = '(Hamming (7, 4), even parity, parity bits at positions 1, 2 and 4, position 1 on the right.)'
# figures
fix(27, figjs="{sys:'net-code',kind:'strip',numbers:'left',numbersTop:true,max:460,rows:[{label:'sent',word:'010010110100'},{label:'received',word:'010111011100'}]}",
    why='The first wrong bit is bit 4 and the last is bit 9: 9 − 4 + 1 = 6 bits. Bits inside the burst need not all be wrong; only 4 are.')
miss(27, ('a', 'That counts the wrong bits. The length also includes the good bits between them.', 'burst-counts-wrong'), ('c', 'That is 9 − 4. Both ends count, so add 1.', 'burst-off-by-one'), ('d', 'That counts past the last wrong bit. Stop at the last position that differs.', 'burst-last-bit'))
fix(28, prompt='<p>Each row is a received 12-bit unit; the marked bits are wrong. Which unit has a burst error of length 5?</p>', o=['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4'],
    why='Count from the first to the last wrong bit. In unit 1 they are bits 5 and 9: 9 − 5 + 1 = 5. The others are a single-bit error, a burst of 4 and a burst of 7.',
    figjs="{sys:'net-code',kind:'strip',numbers:'left',numbersTop:true,max:460,rows:[{label:'unit 1',word:'011010001101',roles:{5:'hit',6:'hit',9:'hit'}},{label:'unit 2',word:'110001011001',roles:{7:'hit'}},{label:'unit 3',word:'101100101100',roles:{3:'hit',6:'hit'}},{label:'unit 4',word:'010111010011',roles:{2:'hit',4:'hit',8:'hit'}}]}")
miss(28, ('b', 'Only one bit is wrong, so this is a single-bit error.', 'burst-vs-single'), ('c', 'Bits 3 to 6: 6 − 3 + 1 = 4.', 'burst-off-by-one'), ('d', 'Bits 2 to 8: 8 − 2 + 1 = 7.', 'burst-off-by-one'))
fix(38, prompt='<p>' + T3 + 'the sender sends 011 and the receiver gets 000. What happens?</p>')
fix(39, prompt='<p>' + T3 + 'the receiver gets 111. What happens?</p>', why='111 is not one of the four codewords, so the receiver knows an error happened and discards it. This code only detects; it cannot correct.')
fix(40, prompt='<p>What is the minimum Hamming distance of this code?</p>' + T5)
fix(41, prompt='<p>This code is used for error detection only. Up to how many errors is it sure to detect?</p>' + T5)
fix(65, prompt='<p>This two-dimensional even-parity block was received (shaded cells are parity bits). Which data bit is wrong?</p>', figjs="{sys:'net-code',kind:'block',max:380,block:['11001111','10110011','01110010','01010011','01010101']}")
miss(65, ('a', 'Column 4 has an even number of 1s. Count each column with its parity bit.', '2d-miscount'), ('b', 'Row 3 has four 1s, an even number, so it passes.', '2d-miscount'), ('c', 'Row 1 has six 1s, an even number, so it passes.', '2d-miscount'))
fix(66, prompt='<p>The receiver checks this two-dimensional even-parity block (shaded cells are parity bits). What can it conclude?</p>', figjs="{sys:'net-code',kind:'block',max:380,block:['11001111','10111011','00110110','01010011','01010101']}")
miss(66, ('b', 'Columns 2 and 6 have an odd number of 1s. One failed check is enough to prove an error.', 'one-fail-enough'), ('c', 'A single wrong bit makes one row and one column odd. Here no row is odd.', '2d-single-pattern'), ('d', 'The receiver cannot know that. Two wrong data bits in one row look the same.', '2d-assume-parity'))
fix(69, prompt='<p>Which block is a correct two-dimensional even-parity block (shaded cells are parity bits)?</p>', o=['The first block', 'The second block', 'The third block', 'The fourth block'],
    why='In the first block every row and every column has an even number of 1s. The second has a wrong parity bit in row 2, the third in column 3, and the fourth in the corner.',
    figjs="[{sys:'net-code',kind:'block',max:210,block:['10111','01100','11101','00110']},{sys:'net-code',kind:'block',max:210,block:['10111','01101','11101','00110']},{sys:'net-code',kind:'block',max:210,block:['10111','01100','11101','00010']},{sys:'net-code',kind:'block',max:210,block:['10111','01100','11101','00111']}]")
fix(70, why='One bit per row (4), one per column (7) and the corner bit: 4 + 7 + 1 = 12.')
miss(70, ('a', 'That leaves out the corner bit.', '2d-corner'), ('c', 'That counts only the column parities and the corner. The four rows need a bit each.', '2d-corner'), ('d', 'That is the number of data bits, 4 × 7.', '2d-data-bits'))
fix(83, prompt='<p>The last XOR of this sender\'s division is still missing. The dataword is 1010 and the divisor is 1011. What codeword is sent?</p>', figjs="{sys:'net-code',kind:'division',data:'1010',div:'1011',upto:3,max:420}",
    why='The last four bits are 0011. They start with 0, so they are XORed with 0000, and the remainder is 011. The codeword is the dataword 1010 followed by the remainder: 1010011.')
miss(83, ('b', 'That keeps the zeros. The remainder takes their place.', 'crc-keeps-zeros'), ('c', 'Check the last row: 0011 starts with 0, so the remainder is 011.', 'crc-division'), ('d', 'That is the codeword of the dataword 1001.', 'crc-wrong-data'))
fix(84, prompt='<p>With the divisor 1011, what codeword is sent for the dataword 1001?</p>')
miss(84, ('b', 'That appends the last bits of the divisor. Append the remainder of the division.', 'crc-appends-divisor'), ('c', 'That keeps the zeros. The remainder takes their place.', 'crc-keeps-zeros'), ('d', 'A slip in the division: the remainder is 110, not 101.', 'crc-division'))
fix(88, prompt='<p>Which standard CRC is used in LANs?</p>', why='CRC-32 protects frames on LANs. CRC-8 and CRC-10 are used in ATM, and CRC-16 in HDLC.')
fix(89, prompt='<p>Test the cyclic property of the code made with the divisor 1011 (4 data bits, 3 redundant bits): rotate the codeword 0101100 one bit to the left. What is the result?</p>', why='Rotating left moves the first 0 to the end: 0101100 becomes 1011000. That is the codeword of the dataword 1011.')
miss(89, ('a', 'That rotates to the right.', 'rotate-side'), ('b', 'The last bits are wrong: only the first 0 moves to the end.', 'rotate-slip'), ('d', 'A rotation changes the word unless all its bits are equal.', 'rotate-slip'))
fix(90, prompt='<p>Test the linear property of the code made with the divisor 1011 (4 data bits, 3 redundant bits): what is 0010110 ⊕ 1111111?</p>', why='XOR with all 1s flips every bit: 1101001. That is the codeword of the dataword 1101.')
fix(93, why='In this arithmetic there are no carries and no borrows, so adding and subtracting are both XOR.')
fix(103, why='a + b = b + a, so the sum, and therefore the checksum, is the same in any order.')
fix(107, why='Asking again takes at least one more round trip, which a live call cannot wait for. FEC lets the receiver repair errors itself and uses the spare bandwidth for the redundant bits.')
fix(117, prompt='<p>The figure shows the positions of a Hamming (7, 4) codeword. Which positions does parity bit r2 check?</p>', figjs="{sys:'net-code',kind:'hamming',names:true,word:'0000000',only:[],label:'bit',max:360}")
miss(117, ('a', 'That is the group of r1: the positions whose sum contains 1.', 'ham-group'), ('b', 'That is the group of r4: the positions whose sum contains 4.', 'ham-group'), ('c', 'Position 4 is checked only by r4, and 5 = 4 + 1. The group of 2 is 2, 3, 6, 7.', 'ham-group'))
# reasons for calculations
miss(29, ('b', 'Check the product: 12,000 × 0.002 = 24.', 'noise-units'), ('c', 'That is the noise of 1 ms. This burst lasts 2 ms.', 'noise-units'), ('d', 'That uses 20 ms. Two milliseconds are 0.002 s.', 'noise-units'))
miss(30, ('a', 'That is the answer at 100 kbps. Mega is a million.', 'noise-units'), ('b', 'That uses 1 Mbps. The rate is 100 Mbps.', 'noise-units'), ('c', 'That uses 10 Mbps. The rate is 100 Mbps.', 'noise-units'))
miss(34, ('a', 'That is the count for one wrong bit.', 'locations'), ('b', 'That doubles the case of one error. Count pairs of positions instead.', 'locations'), ('d', 'That is 8 × 8. It counts each pair twice and also pairs a bit with itself.', 'locations'))
miss(35, ('a', 'That swaps k and n. The dataword is the shorter one.', 'k-n-r'), ('b', 'That adds the two lengths. The codeword already contains the dataword.', 'k-n-r'), ('c', 'That swaps k and r.', 'k-n-r'))
miss(36, ('a', 'That is every 10-bit pattern. Only one per dataword is valid.', 'valid-all-patterns'), ('c', 'That is the number of invalid patterns.', 'valid-vs-invalid'), ('d', 'That is the codeword length in bits.', 'k-n-r'))
miss(37, ('a', 'That is the number of valid codewords.', 'valid-vs-invalid'), ('b', 'That is every 10-bit pattern, the valid ones included.', 'valid-all-patterns'), ('d', 'Subtract the 256 valid ones from all 1024 patterns.', 'valid-vs-invalid'))
miss(40, ('a', 'Count the 1s of 01011: there are three.', 'dmin-count'), ('b', 'That is the largest distance. The minimum decides.', 'dmin-largest'), ('c', 'That is the length of the codewords.', 'dmin-length'))
miss(41, ('a', 'At three wrong bits one codeword can turn into another. Subtract 1.', 'dmin-off-by-one'), ('c', 'That uses the largest distance.', 'dmin-largest'), ('d', 'That is how many it could correct.', 'detect-vs-correct'))
miss(46, ('a', 'With distance 2, two wrong bits can reach another codeword.', 'dmin-off-by-one'), ('c', 'That would detect 3 errors, more than needed.', 'dmin-off-by-one'), ('d', 'That is the rule for correcting: 2 × 2 + 1.', 'detect-vs-correct'))
miss(48, ('a', 'That is enough to detect 2 errors, not to correct them.', 'detect-vs-correct'), ('c', '2t is not enough: a word in the middle would be equally close to two codewords.', 'correct-rule'), ('d', 'One more than needed: 2 × 2 + 1 = 5.', 'correct-rule'))
miss(57, ('b', 'That would be even parity. Odd parity needs an odd total.', 'parity-odd-even'), ('c', 'A parity check adds one bit only.', 'parity-one-bit'), ('d', 'Count the 1s: there are four, so the bit follows.', 'parity-one-bit'))
miss(58, ('a', 'Count again: 11010011 has five 1s.', 'parity-count'), ('b', 'The word has 8 bits: 7 data bits and the parity bit.', 'parity-one-bit'), ('c', 'An odd number of 1s is enough to decide.', 'parity-count'))
miss(59, ('a', 'Two flips change the count twice, so it stays even.', 'parity-even-missed'), ('b', 'Parity never corrects, and here it does not even detect.', 'detect-vs-correct'), ('d', 'It would ask only if it saw an error. The count is still even.', 'parity-even-missed'))
miss(60, ('a', 'What counts is the number of wrong bits. Five is odd.', 'parity-odd-caught'), ('c', 'Parity says only that something is wrong, not where.', 'detect-vs-correct'), ('d', 'More than one is not the test. Only even numbers are missed.', 'parity-odd-caught'))
miss(71, ('a', 'The divisor is one bit longer than the remainder.', 'crc-r-count'), ('b', 'r = 8 − 5 = 3, so three zeros.', 'crc-r-count'), ('c', 'Eight is the codeword length.', 'k-n-r'))
miss(72, ('a', 'That is the length of the divisor.', 'crc-r-count'), ('c', 'That is the dataword.', 'k-n-r'), ('d', 'That is the codeword.', 'k-n-r'))
miss(76, ('a', 'That is the value for L = 7. Here L = 5 is not more than r = 6.', 'burst-rule'), ('c', 'That is the value for bursts longer than 7.', 'burst-rule'), ('d', 'No rule gives one half here.', 'burst-rule'))
miss(77, ('a', 'Certain detection ends at L = r = 6.', 'crc-r-count'), ('b', 'That uses the power r. At L = r + 1 the power is r − 1.', 'burst-power'), ('d', 'That is the chance of missing it.', 'burst-miss-vs-detect'))
miss(78, ('a', 'That uses the power r − 1, which is only for L = 7.', 'burst-power'), ('c', 'Certain detection ends at L = r = 6.', 'burst-rule'), ('d', 'That is the chance of missing it.', 'burst-miss-vs-detect'))
miss(79, ('a', 'That uses the power r = 8. At L = r + 1 the power is 7.', 'burst-power'), ('c', 'Certain detection ends at L = 8. The divisor itself is a burst of 9.', 'crc-r-count'), ('d', 'That uses the power 9.', 'burst-power'))
miss(81, ('b', 'That uses the power 7, which is only for L = 9.', 'burst-power'), ('c', 'Certain detection ends at L = 8.', 'burst-rule'), ('d', 'No rule gives one half here.', 'burst-rule'))
miss(85, ('a', 'Divide again: the remainder is 011, so it is not accepted.', 'crc-division'), ('c', 'The syndrome is right, but anything other than 000 means discard.', 'crc-nonzero-accept'), ('d', 'These are the last three bits of the received word. The syndrome is what the division leaves.', 'crc-syndrome-is-tail'))
miss(87, ('a', 'That is the degree. The divisor is one bit longer.', 'crc-r-count'), ('b', 'The divisor is longer than the remainder, not shorter.', 'crc-r-count'), ('d', 'Nothing doubles here: 32 + 1 = 33.', 'crc-r-count'))
miss(97, ('a', 'That is the wrapped sum. Complement it.', 'checksum-skip-complement'), ('b', 'That is what the receiver gets before the complement.', 'checksum-skip-complement'), ('c', 'That is the plain sum. It must fit in 4 bits.', 'checksum-no-wrap'))
miss(99, ('a', 'That is the wrapped sum. Complement it.', 'checksum-skip-complement'), ('c', 'That complements 3, the sum without its carry. Add the carry 2 first.', 'checksum-drop-carry'), ('d', 'Zero would need a wrapped sum of 15.', 'checksum-skip-complement'))
miss(100, ('b', 'That is the wrapped sum. Complement it.', 'checksum-skip-complement'), ('c', 'Check each digit: the complement of 0x0B55 is F, 4, A, A.', 'checksum-complement'), ('d', 'Take 15 minus each digit of 0x0B55.', 'checksum-complement'))
miss(101, ('a', 'That is the sum. Complement it.', 'checksum-skip-complement'), ('b', 'Take 15 minus each digit of 0xF4B2.', 'checksum-complement'), ('d', 'Check the addition: the sum is 0xF4B2.', 'checksum-forget-carry'))
miss(102, ('a', 'That is the sum. Complement it.', 'checksum-skip-complement'), ('c', 'That is the first word.', 'checksum-complement'), ('d', 'Take 15 minus each digit of 0xD71A.', 'checksum-complement'))
miss(109, ('a', '2³ = 8, but 10 + 3 + 1 = 14.', 'ham-size'), ('b', 'Five works, but four is already enough: 16 ≥ 15.', 'ham-size'), ('d', 'One parity bit per data bit is far too many.', 'ham-size'))
miss(118, ('a', 'Only the syndrome 000 means no error.', 'ham-syndrome'), ('c', 'Parity bits sit at 1, 2 and 4. Position 5 is a data bit.', 'ham-syndrome'), ('d', 'The syndrome names one position. Two failing checks do not mean two wrong bits.', 'ham-flips-parity'))
for n, t in {110: '1011', 111: '0110', 112: '1101'}.items(): fix(n, prompt=f'<p>Encode the dataword {t} using a Hamming code. {HAM}</p>')
for n, t in {113: '1010110', 114: '0111001', 115: '1100101'}.items(): fix(n, prompt=f'<p>The Hamming codeword {t} is received. {HAM} Which is correct?</p>')
KEY = [27, 40, 56, 61, 67, 79, 82, 84, 85, 97, 103, 109, 116]
for n in KEY: fix(n, keyWhy='A worked example or class exercise of the course')
M = {'sec': {'27-39': 1, '40-47,49-55': 2, '56-70': 3, '71-72,82-85,89-93': 4, '73-81,86-88,94-96': 5, '97-106': 6, '48,107-119': 7}, 'drop': {}, 'imp': ','.join(map(str, KEY)), 'fix': F}
json.dump(M, open(os.path.join(D, 'bank_map.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
print(len(F), 'fixes')
