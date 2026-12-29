<!-- pdf 770 -->
743
APPENDIX E
Checksum 
An error-detection method, which is prevalent in TCP/IP protocol suite is the check￾sum. We discuss this method in this appendix.
for22096_appE_A743-A750.indd 743 28/11/20 3:28 PM
ISTUDY

<!-- pdf 771 -->
744 APPENDIX E CHECKSUM
E.1 TRADITIONAL CHECKSUM
Let us first discuss the traditional checksum that has been used in the Internet. We later 
show some new methods that are different from the traditional one. 
E.1.1 Idea
The idea of the traditional checksum is very simple. We show this idea using a simple 
example. 
Example E.1
Suppose our data is a list of five 4-bit numbers that we want to send to a destination. In addition 
to sending these numbers, we send the sum of the numbers. For example, if the set of numbers is 
(7, 11, 12, 0, 6), we send (7, 11, 12, 0, 6, 36), where 36 is the sum of the original numbers. The 
receiver adds the five numbers and compares the result with the sum. If the two are the same, the 
receiver assumes no error, accepts the five numbers, and discards the sum. Otherwise, there is an 
error somewhere and the data are not accepted. 
One’s Complement Addition
Example E.1 has one major drawback. Each number can be written as a 4-bit word (each 
is less than 15) except for the sum. One solution is to use one’s complement arithmetic. 
In this arithmetic, we can represent unsigned numbers between 0 and 2n ! 1 using only 
n bits. If the number has more than n bits, the extra leftmost bits need to be added to the 
n rightmost bits (wrapping). 
Example E.2
In the previous example, the decimal number 36 in binary is (100100)2
. To change it to a 4-bit 
number we add the extra two left-most bits to the right four bits as show below: 
(10)2
 + (0100)2
 = (0110)2 ! (6)10
Instead of sending 36 as the sum, we can send 6 as the sum (7, 11, 12, 0, 6, 6). The 
receiver can add the first five numbers in one’s complement arithmetic. If the result is 6, 
the numbers are accepted; otherwise, they are rejected.
Checksum
We can make the job of the receiver easier if we send the complement of the sum, 
called the checksum. In one’s complement arithmetic, the complement of a number is 
found by completing all bits (changing all 1s to 0s and all 0s to 1s). This is the same as 
subtracting the number from 2n ! 1. In one’s complement arithmetic, we have two 0s: 
positive and negative, which are complements of each other. The positive zero has all 
n bits set to 0; the negative zero has all bits set to 1 (it is 2n ! 1). If we add a number 
with its complement, we get a negative zero (a number with all bits set to 1). When the 
receiver adds all five numbers (including the checksum), it gets a negative zero. The 
receiver can complement the result again to get a positive zero. 
for22096_appE_A743-A750.indd 744 28/11/20 3:28 PM
ISTUDY

<!-- pdf 772 -->
SECTION E.1 TRADITIONAL CHECKSUM 745
Example E.3
Let us use the idea of checksum in Example E.2. The sender adds all five numbers in one’s 
complement to get the sum = 6. The sender then complements the result to get the checksum 
= 9, which is 15 ! 6. Note that 6 = (0110)2
 and 9 = (1001)2
; they are complements of each 
other. The sender sends the five data numbers and the checksum (7, 11, 12, 0, 6, 9). If there is 
no corruption in transmission, the receiver receives (7, 11, 12, 0, 6, 9) and adds them in one’s 
complement to get 15. The sender complements 15 to get 0. This shows that data have not been 
corrupted. Figure E.1 shows the process. 
Figure E.1 Process
7, 11, 12, 0, 6, 9
Sender
Packet
Receiver 7
11
12
0
6
9
15
0
Received Checksum
Sum (in one’s complent)
Calculated Checksum
7
11
12
0
6
0
6
9
Initialized checksum
Sum (in one’s complent)
Actual checksum
E.1.2 Internet Checksum
Traditionally, the Internet has used a 16-bit checksum. The sender and the receiver 
follow the steps depicted in Table E.1. The sender uses five steps, but the receiver uses 
only four. 
Table E.1 Procedure to Calculate the Traditional Checksum
Sender Receiver
1. The message is divided into 16-bit words. 1. The message is divided into 16-bit words.
2. The value of the checksum word is initially 
set to zero.
2. All words are added using one’s comple￾ment addition.
3. All words including the checksum are added 
using one’s complement addition.
3. The sum is complemented and becomes 
the new checksum.
4. The sum is complemented and becomes the 
checksum.
4. If the value of checksum is 0, the message 
is accepted; otherwise, it is rejected.
5. The checksum is sent with the data.
Algorithm
We can use the flow diagram of Figure E.2 to show the algorithm for calculation of the 
checksum. A program in any language can be easily written based on the algorithm. 
for22096_appE_A743-A750.indd 745 28/11/20 3:28 PM
ISTUDY

<!-- pdf 773 -->
746 APPENDIX E CHECKSUM
Performance
The traditional checksum uses a small number of bits (16) to detect errors in a mes￾sage of any size (sometimes thousands of bits). However, it is not as strong as the 
cyclic redundancy check (CRC) in error-checking capability. For example, if the value 
of one word is incremented and the value of another word is decremented by the same 
amount, the two errors cannot be detected because the sum and checksum remain 
the same. Also if the values of several words are incremented but the sum and the 
checksum do not change, the errors are not detected. Fletcher and Adler have proposed 
some weighted checksums, in which each word is multiplied by a number (its weight) 
that is related to its position in the text. This will eliminate the first problem we men￾tioned. However, the tendency in the Internet, particularly in designing new protocols, 
is to replace the checksum with a CRC. 
E.2 FLETCHER
As mentioned before, there is one major problem with the traditional checksum calcu￾lation. If two 16-bit items are transposed in transmission, the checksum cannot catch 
this error. The reason is that the traditional checksum is not weighted: it treats each 
data item equally. In other words, the order of data item is immaterial to the calcu￾lation. The Fletcher checksum was devised to weight each data item according to its 
position. 
Figure E.2 Algorithm to calculate traditional checksum
Sum = 0
[yes]
[no]
More words?
Start
Stop
Sum = Sum + Next Word
[yes]
Word and Checksum are each 16 bits, 
but Sum is 32 bits.
Left (Sum) can be found by shifting
Sum16 bits to the right.
Right (Sum) can be found by ANDing
Sum with (0000FFFF)16 .
After Checksum is found, it is 
truncated to 16 bits. 
Notes
Left(sum)
is nonzero?
Sum = Left(Sum) + Right(Sum)
Checksum = Complement (Sum)
for22096_appE_A743-A750.indd 746 28/11/20 3:28 PM
ISTUDY

<!-- pdf 774 -->
SECTION E.2 FLETCHER 747
Fletcher has proposed two algorithms: 8-bit and 16-bit. The first, 8-bit Fletcher, cal￾culates on 8-bit data items and creates a 16-bit checksum. The second, 16-bit Fletcher, 
calculates on 16-bit data items and creates a 32-bit checksum. 
Eight-Bit Fletcher
The 8-bit Fletcher is calculated over data octets (bytes) and creates a 16-bit checksum. 
The calculation is done modulo 256 (28
), which means the intermediate results are di￾vided by 256 and the remainder is kept. The algorithm uses two accumulators, L and R. 
The first simply adds data items together; the second adds a weight to the calculation. 
There are many variations of the 8-bit Fletcher algorithm; we show a simple one in 
Figure E.3. 
Figure E.3 Algorithm to calculate an 8-bit Fletcher checksum
L 16-bit
checksum R
R = L = 0
R = (R + Di L = (L + R) mod 256 ) mod 256
Checksum = L × 256 + R
[yes]
[no]
More data?
Start
Stop
Notes
L: Left 8-bit checksum
R: Right 8-bit checksum
Di
: Next 8-bit data item
It can be proved that the accumulator L is a weighted sum of the data items. 
We have
R = D1
 + D2
 + " + Dn
L = nD1
 + (n ! 1)D2
 + " + Dn
If, for example, D1
 and D2
 are swapped during the transmission, the calculation of 
L at the receiver is different from the one done at the sender. 
As an example, let us calculate the eight-bit Fletcher checksum for the string 
“Forouzan”. We change each character to its equivalent ASCII value and calculate the 
values of R and L in Table E.2. Note that calculation is done modulo 255, which means 
if a sum is greater than 256, the number 256 is divided by 256 and only the remainder 
is used in the calculation. 
for22096_appE_A743-A750.indd 747 28/11/20 3:28 PM
ISTUDY

<!-- pdf 775 -->
748 APPENDIX E CHECKSUM
Table E.2 Example of an 8-bit Fletcher Checksum
Byte Di R = 0 L = 0
F
o
r
o
u
z
a
n
 70
111
114
111
117
122
##97
110
R = 0 + 70 = 70
R = 70 +111 = 181
R = 181 + 114 = 39
R = 39 + 111 = 150
R = 150 + 117 = 11
R = 11 + 122 = 133
R = 133 + 97 = 230
R = 230 + 110 = 84
L = 0 + 70 = 70
L = 70 + 181 = 251
L = 251 + 39 = 34
L = 34 + 150 = 184
L = 184 + 11 = 195
L = 195 + 133 = 72
L = 72 + 230 = 46
L = 46 + 84 = 130
Checksum = L $ 256 + R = 33,364
The 16-bit checksum in this case is (8254)16. Note that the checksum is actually the 
concatenation of L = (82)16 and R = (54)16. In other words, when R and L are calculated, 
L goes to the leftmost byte and R to the rightmost byte. 
Sixteen-Bit Fletcher
The 16-bit Fletcher checksum is calculated over 16-bit data items and creates a 32-bit 
checksum. The calculation is done modulo 65536. 
E.3 ADLER
The Adler checksum is a 32-bit checksum. Figure E.4 shows a simple algorithm in 
flowchart form. 
Figure E.4 Algorithm for calculating Adler checksum
L
32-bit checksum
R
R = (R + Di
) mod 65521
Checksum = L × 65536 + R
[yes]
[no]
More data?
Start
Stop
Notes
L: Left 16-bit checksum
R: Right 16-bit checksum
Di
: Next 16-bit data item R = 1 L = 0
L = (L + R) mod 65521
for22096_appE_A743-A750.indd 748 28/11/20 3:28 PM
ISTUDY

<!-- pdf 776 -->
SECTION E.3 ADLER 749
It is similar to the 16-bit Fletcher with three differences. First, calculation is done 
on single bytes instead of 2 bytes at a time. Second, the modulus is a prime number 
(65,521) instead of 65,536. Third, L is initialized to 1 instead of 0. It has been proved 
that a prime modulo has a better detecting capability in some combinations of data. 
Let us calculate the Adler checksum for the string “Forouzan”. We change each 
character to its equivalent ASCII value and calculate the values of R and L in Table E.3. 
The 32-bit checksum in this case is (0E8A0355)16. Note that the checksum is actually 
the concatenation of L = (0E8A)16 and R = (0355)16. 
Table E.3 Example of Adler Checksum
Byte Di R = 1 L = 0
F
o
r
o
u
z
a
n
 70
111
114
111
117
122
##97
110
R = 1 + 70 = 71
R = 71 +111 = 182
R = 182 + 114 = 296
R = 296 + 111 = 407
R = 407 + 117 = 524
R = 524 + 122 = 646
R = 646 + 97 = 743
R = 743 + 110 = 853
L = 0 + 71 = 71
L = 71 + 182 = 253
L = 253 + 296 = 549
L = 549 + 407 = 956
L = 956 + 524 = 1,480
L = 1480 + 646 = 2,126
L = 2126 + 743= 2,869
L = 2869 + 853 = 3,722
Checksum = 3,722 $ 65,536 + 853 = 243,925,845
for22096_appE_A743-A750.indd 749 28/11/20 3:28 PM
ISTUDY

<!-- pdf 777 -->
This page intentionally left blank 
ISTUDY