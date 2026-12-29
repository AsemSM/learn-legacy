# Chapter 11 · Multimedia

## 11.6.2 Questions

### Q11-1

In dictionary coding, if there are 60 characters in the message, how many times is the loop in the compression algorithm iterated? Explain.

### Q11-2

In dictionary coding, should all dictionary entries that are created in the process be used for encoding or decoding?

### Q11-3

In an alphabet with 20 symbols, what is the number of leaves in a Huffman tree?

### Q11-4

Is the following code an instantaneous one? Explain.

```text
00  01  10  11  001  011  111
```

### Q11-5

Assume a message is made up of four characters (A, B, C, and D) with equal probability of occurrence. Guess what the encoding Huffman table for this message would be. Does encoding here really decrease the number of bits to be sent?

### Q11-6

In arithmetic coding, could two different messages be encoded in the same interval? Explain.

### Q11-7

In predictive coding, differentiate between DM and ADM.

### Q11-8

In predictive coding, differentiate between DPCM and ADPCM.

### Q11-9

Compare the number of bits transmitted for each PCM and DM sample for the following maximum quantized values.

- **a.** 12
- **b.** 30
- **c.** 50

### Q11-10

Answer the following questions about predictive coding.

- **a.** What are slope overload distortion and granular noise distortion in DM coding?
- **b.** Explain how ADM coding solves the errors listed in part a.

### Q11-11

What is the difference between DM and DPCM?

### Q11-12

What is the problem with a speech signal that is compressed using the LPC method?

### Q11-13

In transform coding, when a sender transmits the M matrix to a receiver, does the sender need to send the T matrix used in the calculation? Explain.

### Q11-14

In JPEG, do we need less than 24 bits for each pixel if our image is using one or two primary colors? Explain.

### Q11-15

In JPEG, explain why the values of the Q(m, n) in the quantization matrix are not the same. In other words, why is each element in M(m, n) not divided by one fixed value instead of a different value?

### Q11-16

Explain why using Q10 gives a better compression ratio but a poorer image quality than using Q90 (see Figure 11.18).

![Figure 11.18](figures/figure-11.18.png)

### Q11-17

In JPEG, explain why we need to round the result of division in the quantization step.

### Q11-18

Explain why the combination of quantization/dequantization steps in JPEG is a lossy process even though we divide each element of the matrix M by the corresponding value in matrix Q when quantizing and multiply it by the same value when dequantizing.

### Q11-19

In multimedia communication, assume a sender can encode an image using only JPEG encoding, but the potential receiver can only decode an image if it is encoded in GIF. Can these two entities exchange multimedia data?

### Q11-20

When we stream stored audio/video, what is the difference between the first approach (Figure 11.24) and the second approach (Figure 11.25)?

![Figure 11.24](figures/figure-11.24.png)

![Figure 11.25](figures/figure-11.25.png)

### Q11-21

When we stream stored audio/video, what is the difference between the second approach (Figure 11.25) and the third approach (Figure 11.26)?

![Figure 11.25](figures/figure-11.25.png)

![Figure 11.26](figures/figure-11.26.png)

### Q11-22

In the fourth approach to streaming audio/video, what is the role of RTSP?

### Q11-23

What is the main difference between live audio/video and real-time interactive audio/video?

### Q11-24

When we use audio/video on demand, which of these three types of multimedia communication takes place: streaming stored audio/video, streaming live audio/video, or real-time interactive audio/video?

### Q11-25

In Figure 11.26, can the web server and media server run on different machines?

![Figure 11.26](figures/figure-11.26.png)

### Q11-26

In real-time interactive audio/video, what will happen if a packet arrives at the receiver site after the scheduled playback time?

### Q11-27

Assume we devise a protocol with the packet size so large that it can carry all chunks of a live or real-time multimedia stream in one packet. Do we still need sequence numbers or timestamps for the chunks? Explain.

### Q11-28

Explain why RTP cannot be used as a transport-layer protocol without being run on the top of another transport-layer protocol such as UDP.

### Q11-29

Both TCP and RTP use sequence numbers. Do sequence numbers in these two protocols play the same role? Explain.

### Q11-30

Can UDP without RTP provide an appropriate service for real-time interactive multimedia applications?

### Q11-31

If we capture RTP packets, most of the time we see the total size of the RTP header as 12 bytes. Can you explain this?

### Q11-32

Are encoding and decoding of the multimedia data done by RTP? Explain.

### Q11-33

Assume an image is sent from the source to the destination using 10 RTP packets. Can the first five packets define the encoding as JPEG and the last five packets as GIF?

### Q11-34

UDP does not create a connection. How are different chunks of data, carried in different RTP packets, glued together?

### Q11-35

Assume an application program uses separate audio and video streams during an RTP session. How many SSRCs and CSRCs are used in each RTP packet?

### Q11-36

Can we say UDP plus RTP is the same as TCP?

### Q11-37

Why does RTP need the service of another protocol, RTCP, but TCP does not?

### Q11-38

Does SIP need to use the service of RTP? Explain.

### Q11-39

We mentioned that SIP is an application-layer program used to provide a signaling mechanism between the caller and the callee. Which party in this communication is the server, and which one is the client?

### Q11-40

Assume two parties need to establish IP telephony using the service of RTP. How can they define the two ephemeral port numbers to be used by RTP, one for each direction?

### Q11-41

In which situation, a unicast session or a multicast session, can feedback received from an RTCP packet about the session be handled more easily by the sender?

### Q11-42

Can the combination of RTP/RTCP and SIP operate in a wireless environment? Explain.

### Q11-43

Do some research, and find out if SIP can provide the following services provided by modern telephone sets.

- **a.** caller-ID
- **b.** call-waiting
- **c.** multiparty calling

### Q11-44

In Internet telephony, explain how a call from Alice can be directed to Bob when he can be in his office or at home?

### Q11-45

Do you think H.323 is actually the same as SIP? What are the differences? Make a comparison between the two.

### Q11-46

Can H.323 also be used for video?

## 11.6.3 Problems

### P11-1

Given the following message, find the compressed data using run-length coding.

```text
AAACCCCCCBCCCCDDDDDAAAABBB
```

### P11-2

Given the following message, find the compressed data using the second version of run-length coding with the count expressed as a 4-bit binary number.

```text
10000001000001000000000000010000001
```

### P11-3

In dictionary coding, can you easily find the code if the message is one of the following (the message alphabet has only one character)?

- **a.** “A”
- **b.** “AA”
- **c.** “AAA”
- **d.** “AAAA”
- **e.** “AAAAA”
- **f.** “AAAAAA”

### P11-4

In LZW coding, the message “AACCCBCCDDAB” is given.

- **a.** Encode the message. (See Figure 11.2.)
- **b.** Find the compression ratio if we use 8 bits to represent a character and 4 bits to represent a digit (hexadecimal).

![Figure 11.2](figures/figure-11.2.png)

### P11-5

In LZW coding, the code “0026163301” is given. Assuming that the alphabet is made up of four characters: “A”, “B”, “C”, and “D”, decode the message. (See Figure 11.3.)

![Figure 11.3](figures/figure-11.3.png)

### P11-6

Given the message “AACCCBCCDDAB”, in which the probabilities of symbols are P(A) = 0.50, P(B) = 0.25, P(C) = 0.125, and P(D) = 0.125, complete the following.

- **a.** Encode the data using Huffman coding.
- **b.** Find the compression ratio if each original character is represented by 8 bits.

### P11-7

In Huffman coding, the following coding table is given.

A → 0 B → 10 C → 110 D → 111

Show the original message if the code “00110110011110111111010” is received.

### P11-8

Given the message “ACCBCAAB\*”, in which the probabilities of symbols are P(A) = 0.4, P(B) = 0.3, P(C) = 0.2, and P(\*) = 0.1, complete the following.

- **a.** Find the compressed data using arithmetic coding with a precision of 10 binary digits.
- **b.** Find the compression ratio if we use 8 bits to represent a character in the message.

### P11-9

In arithmetic coding, assume we have received the code 100110011. If we know that the alphabet is made up of four symbols with the probabilities of P(A) = 0.4, P(B) = 0.3, P(C) = 0.2, and P(\*) = 0.1, find the original message.

### P11-10

In predictive coding, assume we have the following sample (x<sub>n</sub>).

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| x<sub>n</sub> | 13 | 24 | 46 | 60 | 45 | 32 | 30 | 40 | 30 | 27 | 20 |

![P11-10 data table](figures/p11-10-data-table.png)

- **a.** Show the encoded message sent if we use delta modulation (DM). Let y<sub>0</sub> = 10 and Δ = 8.
- **b.** From the calculated q<sub>n</sub> values, what can you say about the given Δ?

### P11-11

In predictive coding, we have the following code. Show how we can calculate the reconstructed value (y<sub>n</sub>) for each sample if we use delta modulation (DM). We know that y<sub>0</sub> = 8 and Δ = 6.

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C<sub>n</sub> | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |

![P11-11 data table](figures/p11-11-data-table.png)

### P11-12

In predictive coding, assume we have the following sample (x<sub>n</sub>). Show the encoded message sent if we use adaptive DM (ADM). Let y<sub>0</sub> = 10, Δ<sub>1</sub> = 4, M<sub>1</sub> = 1. Also assume that M<sub>n</sub> = 1.5 × M<sub>n−1</sub> if q<sub>n</sub> = q<sub>n−1</sub> (no change in q<sub>n</sub>) and M<sub>n</sub> = 0.5 × M<sub>n−1</sub> otherwise.

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| x<sub>n</sub> | 13 | 15 | 15 | 17 | 20 | 20 | 18 | 16 | 16 | 17 | 18 |

![P11-12 data table](figures/p11-12-data-table.png)

### P11-13

Assume we have the following code. Show how we can calculate the reconstructed value (y<sub>n</sub>) for each sample if we use ADM. Let y<sub>0</sub> = 20, Δ<sub>1</sub> = 4, M<sub>1</sub> = 1. Also assume that M<sub>n</sub> = 1.5 × M<sub>n−1</sub> if q<sub>n</sub> = q<sub>n−1</sub> (no change in q<sub>n</sub>) and M<sub>n</sub> = 0.5 × M<sub>n−1</sub> otherwise.

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C<sub>n</sub> | 1 | 1 | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |

![P11-13 data table](figures/p11-13-data-table.png)

### P11-14

In one-dimensional DCT, if N = 1, the matrix transformation is changed to simple multiplication. In other words, M = T × p, in which T, p, and M are numbers (scalar value) instead of matrices. What is the value of T in this case?

### P11-15

In DCT, is the value of T(m, n) in transform coding always between −1 and 1? Explain.

### P11-16

In transform coding, show that a receiver that receives an M matrix can create the original p matrix.

### P11-17

Calculate the T matrix for DCT when N = 1, N = 2, N = 4, and N = 8.

### P11-18

Using one-dimensional DCT encoding, calculate the M matrix from the following three p matrices (which are given as row matrices but need to be considered as column matrices). Interpret the result.

p<sub>1</sub> = [1 2 3 4 5 6 7 8]  
p<sub>2</sub> = [1 3 5 7 9 11 13 15]  
p<sub>3</sub> = [1 6 11 16 21 26 31 36]

### P11-19

Assume an image uses a palette of size 8 out of the table used by JPEG (GIF uses the same strategy, but the size of the palette is 256), with the combination of the following colors with the indicated level of intensities.

red: 0 and 7 blue: 0 and 5 green: 0 and 4

Show the palette for this situation, and answer the following questions.

- **a.** How many bits are sent for each pixel?
- **b.** What are the bits sent for the following pixels: red, blue, green, black, white, and magenta (red and blue, but no green)?

### P11-20

In the first approach to streaming stored audio/video (Figure 11.24), assume that we need to listen to a compressed song of 4 Mbytes (a typical situation). If our connection to the Internet is via a 56-kbps modem, how long will we need to wait before the song can be started (downloading time)?

![Figure 11.24](figures/figure-11.24.png)

### P11-21

In Figure 11.31, what is the amount of data in the playback buffer at each of the following times?

- **a.** 00:00:17
- **b.** 00:00:20
- **c.** 00:00:25
- **d.** 00:00:30

![Figure 11.31](figures/figure-11.31.png)

### P11-22

Figure 11.43 shows the generated and the arrival time for 10 audio packets. Answer the following questions.

- **a.** If we start our player at t<sub>8</sub>, which packets cannot be played?
- **b.** If we start our player at t<sub>9</sub>, which packets cannot be played?

![Figure 11.43](figures/figure-11.43.png)

### P11-23

Given an RTP packet with the first eight hexadecimal digits as (86032132)<sub>16</sub>, answer the following questions.

- **a.** What is the version of the RTP?
- **b.** Is there any padding for security?
- **c.** Is there any extension header?
- **d.** How many contributors are defined in the packet?
- **e.** What is the type of payload carried by the RTP packet?
- **f.** What is the total header size in bytes?

### P11-24

In a real-time multimedia communication, assume we have one sender and 10 receivers. If the sender is sending multimedia data at 1 Mbps, how many RTCP packets can be sent by the sender and each receiver in a second? Assume the system allocates 80 percent of the RTCP bandwidth to the receivers and 20 percent to the sender. The average size of each RTCP packet is 1000 bits.

### P11-25

Explain why TCP, as a byte-oriented stream protocol, is not suitable for applications such as live or real-time multimedia streaming.
