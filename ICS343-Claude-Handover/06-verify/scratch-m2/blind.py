import json
def mod2(dv,g):
    d=[int(c) for c in dv]; g=[int(c) for c in g]
    for i in range(len(d)-len(g)+1):
        if d[i]:
            for j in range(len(g)): d[i+j]^=g[j]
    return ''.join(map(str,d[-(len(g)-1):]))
def cs(vals,w):
    s=sum(vals); m=(1<<w)-1
    while s>>w: s=(s&m)+(s>>w)
    return s, s^m
print('P3-10', mod2('1010011110000','10111'), mod2('1010011110101','10111'))
print('c34', mod2('1001111','1011'), mod2('1001110','1011'), mod2('1000110','1011'))
print('c46', cs([5,9,14],4))
print('c16', min(bin(int(a,2)^int(b,2)).count('1') for a in ['0000','0111','1011','1100'] for b in ['0000','0111','1011','1100'] if a!=b))
tab={format(d,'04b'):format(d,'04b')+mod2(format(d,'04b')+'000','1011') for d in range(16)}
cw=set(tab.values())
print('P3-7', '1011000' in cw, format(0b0010110^0b1111111,'07b'), format(0b0010110^0b1111111,'07b') in cw, tab['1011'],tab['1101'])
print('P3-5', format(0b01011^0b10111,'05b'))
print('slide38', [hex(x) for x in cs([0x3456,0xABCC,0x02BC,0xEEEE],16)], [hex(x) for x in cs([0x3456,0xABCE,0x02BC,0xEEEE,0x2E32],16)],[hex(x) for x in cs([0x3456,0xABCE,0x02BA,0xEEEE,0x2E32],16)])
print('slide36', cs([7,11,12,0,6],4), cs([7,11,12,0,6,9],4))
ans={
"m2-c4":{"a":1,"reason":"flipped bits at positions 4,6,7; first..last = 4 bits"},
"m2-c10":{"a":1,"reason":"101 is a valid codeword -> extracts 10"},
"m2-c16":{"a":1,"reason":"linear: min weight of nonzero codewords = 2 (1100); pairwise check gives 2"},
"m2-c20":{"a":2,"reason":"even number of flips keeps parity even: syndrome 0, wrong dataword accepted"},
"m2-c25":{"a":3,"reason":"4 errors at rectangle corners cancel in every row and column (slide 21)"},
"m2-c31":{"a":1,"reason":"leftmost bit of window is 0 -> use 0000 divisor (slide 26)"},
"m2-c34":{"a":1,"reason":"error polynomial = 1; 1001111 mod 1011 = 001 (computed)"},
"m2-c40":{"a":1,"reason":"1100101 has 7 bits, r=6; L=7=r+1 -> 1-(1/2)^(r-1)=1-(1/2)^5"},
"m2-c46":{"a":0,"reason":"5+9+14=28=11100; wrap 1+1100=1101=13; complement=0010=2"},
"m2-c49":{"a":1,"reason":"dmin=2t+1 -> t=2 (detects up to 4, not 5)"},
"m2-c57":{"a":2,"reason":"syndrome P4P2P1=110=6"},
"m2-c59":{"a":2,"reason":"checksum and parity are order-blind; CRC is position dependent","note":"Option 3 (2D parity, one word per row) is partly defensible ONLY if the row-parity bits stay in place while the data words swap and the two words have different parity; with the usual layout (each row sent with its own parity bit) a row swap is missed. CRC is the intended answer. Strictly CRC 'can' (not 'always will') detect it."},
"Q3-5":{"a":0,"reason":"slide 3 definition"},
"Q3-6":{"parts":["XOR (exclusive-OR)"],"reason":"slide 14"},
"Q3-7":{"parts":[20,25,5,5],"reason":"k=20,n=25,r=n-k=5"},
"Q3-8":{"parts":[256,768],"reason":"2^8 valid; 2^10-2^8 invalid"},
"Q3-9":{"a":0,"reason":"slide 13 definition"},
"Q3-10":{"answer":3,"reason":"dmin=s+1"},
"Q3-11":{"parts":[4,7],"reason":"n=2^3-1=7,k=7-3=4"},
"Q3-12":{"parts":[3,3,4],"reason":"n-k=3 zeros; remainder 3 bits; divisor 4 bits"},
"Q3-13":{"a":0,"reason":"101: >=2 terms and x^0 coefficient 1; 100 ends in 0; 1 is a single term"},
"Q3-14":{"answers":[0,1],"reason":"10111 and 101101 have an even number of 1s -> divisible by x+1; 111 has three"},
"Q3-15":{"parts":[1,0.96875,0.984375],"reason":"r=6: L=5<=r ->1; L=7=r+1 ->1-(1/2)^5; L=10>r+1 ->1-(1/2)^6"},
"Q3-16":{"a":0,"reason":"addition is commutative (slide 40)"},
"Q3-17":{"st":True,"reason":"Yes: checksum is all 0s when the wrapped sum is all 1s"},
"P3-3":{"parts":[3,24,200,200000],"reason":"rate x 0.002 s"},
"P3-4":{"parts":["00000","11100","01100","complements (flips) every bit"],"reason":"XOR"},
"P3-5":{"a":0,"reason":"01011^10111=11100 not in the code"},
"P3-6":{"parts":[1,2,5,0],"reason":"count differing bits"},
"P3-7":{"parts":["1011000","Yes (dataword 1011)","1101001","Yes (dataword 1101)"],"reason":"table 3.3"},
"P3-8":{"parts":["Yes: more than one term and the rightmost bit is 1","Yes: 6 ≤ r = 8",0.9921875,0.99609375],"reason":"r=8; 9=r+1 ->1-(1/2)^7; 15>r+1 ->1-(1/2)^8"},
"P3-9":{"parts":["0","0","1","0"],"reason":"four, two, one, six 1s"},
"P3-10":{"parts":["1010011110000","0101","1010011110101"],"reason":"mod-2 division computed; codeword mod 10111 = 0000"}
}
json.dump(ans,open('answers-m2.json','w',encoding='utf8'),indent=1,ensure_ascii=False)
