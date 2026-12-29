# Chapter 2: The physical layer, part 2 of 2

Topics: Line codes (continued), Block codes and devices, Sharing by frequency, Sharing by time, Spreading and switching, Mixed review

## Line codes (continued)

### One row of bits, five answers

Every code was shown with bits that suit it. For a fair comparison all of them get the same bits. Here are the same bits in five codes. The note beside each name is its longest stretch without a change. Press **All 0s** and compare the notes.

With all 0s, NRZ-L, NRZ-I and AMI are flat for the whole row. Now press **All 1s**. Only NRZ-L is flat this time, because in NRZ-I and AMI every 1 is a change.

Manchester and Differential Manchester never stay flat for longer than one bit, whatever you press. Compare how busy they are.

**The same bits can be told apart by the wave alone, if you know which code drew it.** Without the name of the code, a waveform has no meaning.

*Figure: Buttons Mixed, All 0s, All 1s, or tap bits. NRZ-L, NRZ-I, Manchester, Differential Manchester and AMI, each with its longest stretch without a change. Flat on all 0s: NRZ-L, NRZ-I, AMI. Flat on all 1s: NRZ-L only.*

**Remember:** Long 0s flatten NRZ-L, NRZ-I and AMI. Long 1s flatten only NRZ-L. The Manchester codes never go flat.

### What each family pays and gets

Time to collect what we found out about the codes. The codes fall into families by the voltages they use. Unipolar stays on one side of zero. Polar uses both sides. Bipolar uses both sides and zero, with pulses that alternate.

Each code was judged by three questions: what does it cost, when does it lose the clock, and does its average leave zero? The table has a column for each. The cost is the signal rate: how often the wave changes per second, compared with the bit rate N.

Compare the cost with the clock. **The codes that never lose the clock are exactly the ones that run at N.**

For 1 Mbps, NRZ-I averages 500 kbaud and Manchester 1 Mbaud.

Two more families exist: multilevel codes such as 2B/1Q, which pack several bits into each level, and the multitransition code MLT-3.

| Family | Codes | Average signal rate | Clock is lost on | DC component |
| --- | --- | --- | --- | --- |
| Unipolar | NRZ | N/2 | long 0s or 1s | always |
| Polar | NRZ-L | N/2 | long 0s or 1s | on long runs |
|  | NRZ-I | N/2 | long 0s | on long runs |
|  | RZ | N | never | depends on the bits |
|  | Manchester, differential | N | never | none |
| Bipolar | AMI | N/2 | long 0s | none |

**Remember:** Codes that average N/2 are cheap but can lose the clock. RZ and the Manchester codes run at N and never lose it.

### On paper: draw a code bit by bit

An exam gives you a row of bits and the name of a code. The layout is always the same.

**First,** write the bits with one column for each. The Manchester codes need a line down the middle of every column too.

**Second,** mark what came before bit 1. NRZ-I and Differential Manchester need the level, AMI needs the sign of the last pulse. Here the line was high, and the last pulse was negative.

**Third,** go from left to right and ask the code's own question in every column. NRZ-L: which level? NRZ-I and Differential Manchester: a change at the start or not? Manchester: up or down in the middle? AMI: a pulse or nothing? Drag the slider back to bit 1, say what comes next, then move on one bit and compare.

One wrong bit in NRZ-I, Differential Manchester or AMI spoils what follows, so check each bit before the next. Practice has this with new bits: "One byte, four waveforms" and "Pulses: RZ, AMI and pseudoternary".

*Figure: Five codes (NRZ-L, NRZ-I, Manchester, Differential Manchester, AMI) of 011001, drawn up to the bit chosen with the slider, with the reason for that bit. High before bit 1; last AMI pulse negative.*

**Remember:** One column per bit, the level before bit 1, then the code's own question in every column.

### From a waveform back to the bits

**1. Know the rule first**

Now backwards: three 8-bit waveforms, and the bits are missing. Before reading one, say what carries the data: the level, a change at the start of the bit, or a pulse.

**2. NRZ-I**

Compare each bit with the level before it. The line was low before bit 1, so the jump up is a 1. Then two bits with no change, 0 and 0. A change, 1. A change, 1. Two bits flat, 0 and 0. A change, 1. The bits are 10011001.

**3. Differential Manchester**

Ignore the middles and look only at the starts. No change at the start of bit 1, so 1. None at bit 2, so 1. Changes at bits 3, 4 and 5, so 0, 0, 0. None at bit 6, so 1. Changes at bits 7 and 8. The bits are 11000100.

**4. AMI**

Zero volts is 0 and any pulse is 1, whatever its sign. The bits are 01110001. The signs are still useful: **two pulses in a row with the same sign mean that an error happened.**

The set "Reading waveforms" has more of these.

With this you can draw every code and read it back. One weakness is still open: the long runs of 0s in NRZ-I.

*Figure: three waveforms with the decoded bits under each: NRZ-I 10011001, Differential Manchester 11000100, AMI 01110001.*

**Remember:** Ask what carries the bit: the level (NRZ-L), a change at the start (NRZ-I, Differential Manchester), the direction in the middle (Manchester), or a pulse (AMI).

### Quick check: Name the code

The bits 1 0 0 1 1 0 1 0 were sent as this signal. Which line code is it?

10011010

- A. Pseudoternary
- B. RZ
- C. AMI
- D. NRZ-I

**Answer: A.** 1 is zero volts, and the 0s are pulses that alternate in sign. That is pseudoternary.

## Block codes and devices

### 4B/5B: remove the long runs before they reach the wire

NRZ-I is cheap and has one weakness, long runs of 0s. Instead of changing the line code, change the bits.

Block coding cuts the data into groups and replaces each group with a longer one. In 4B/5B every 4 bits become 5. No replacement starts with more than one 0 or ends with more than two, so at most three 0s can ever meet.

Here twelve bits contain a run of 0s nine bits long. After the swap the longest run is two. NRZ-I then gives the receiver frequent changes.

The cost is one extra bit in every five sent, so 100 Mbps of data needs a line of 125 Mbps. **That is far cheaper than Manchester, which doubles the signal rate.** 8B/10B does the same with groups of 8.

*Figure: 0100 0000 0001 becomes 01010 11110 01001 with 4B/5B, then NRZ-I starting high.*

**Remember:** 4B/5B turns each 4 bits into 5, so long runs of 0s never reach NRZ-I. The line runs 5/4 times the data rate.

### The codes that are not data

4B/5B uses five bits where four would do. What happens to the codes that are left over? Four bits have 16 values. Five bits have 32. So 4B/5B uses half of the five-bit codes for data and has 16 left over.

Eight of the spare ones carry control messages between the two ends. J and K mark the start of data, T marks its end, and I fills the line when nobody is sending. They cannot be confused with data, because no data group uses those five bits.

The other eight are never sent. If one arrives, some bit was damaged on the way. That is a small, built-in error check that comes free with the extra bit.

You do not need the table by heart to use it. Split the stream into groups of four, look each one up, and write the answers in a row. For example 0100 becomes 01010 and 0000 becomes 11110.

**Redundancy buys synchronization and some error detection.** The set "From data to 4B/5B to the wire" drills the look-up.

*Figure: the 4B/5B table, 16 data codes and 8 control codes.*

**Remember:** 16 of the 32 five-bit codes carry data, 8 are control codes, and 8 are invalid, so receiving one reveals an error.

### Quick check: What does the line see?

An application sends 40 Mbps. The network uses 4B/5B and then NRZ-I. At what rate do bits reach the NRZ-I encoder?

- A. 32 Mbps
- B. 40 Mbps
- C. 50 Mbps
- D. 80 Mbps

**Answer: C.** Every 4 bits become 5, so 40 × 5/4 = 50 Mbps.

### Modem: digital data over a telephone line

All these codes produce sharp steps, and sharp steps need a cable that passes high frequencies. Not every line does. A home telephone line was built for voices. It passes about 3 kHz of bandwidth. The steps of a digital signal need high frequencies, so on this line they would arrive badly distorted.

A modem solves it. It changes the bits of computer A into an analog signal that fits the line. At the other end a second modem turns the signal back into bits for computer B. The name joins the two jobs, **mo**dulation and **dem**odulation.

Inside the telephone company, between its offices, the signal is digital again.

Voiceband modems stayed inside the voice channel and went from 300 bps up to 56 kbps, by using many different levels in each step. Broadband modems, such as DSL, ADSL and cable TV modems, use a much wider range of frequencies and reach megabits per second.

**A modem converts digital to analog and back. It does not amplify or route anything.**

*Figure: computer A, modem, analog home line, telephone office, digital network, and the same back to computer B.*

**Remember:** Modem = modulator + demodulator: digital data out as an analog signal, and back.

### Walking along a link: the devices that only see signals

The bits are now on their way, as a digital or as an analog signal. Which devices do they meet? Follow a cable out of a laptop. It starts at the network interface card (NIC), which works partly in the physical layer and partly in the data-link layer. A copper cable of twisted pairs, called UTP, with a plug called RJ-45 leads to a hub, which sends every signal out of all its other ports.

The signal is now weak. A repeater regenerates it: it reads the bits, then makes a fresh, clean signal. An amplifier would have made the noise bigger too. A hub is in fact a repeater with many ports.

A media converter then changes the electrical signal into light for the fibre, whose plugs are of type SC or ST. An L1 switch connects an input port to an output port without reading the frames.

**None of them, except the NIC, knows what a frame or an address is.**

Up to here one sender had the whole link. The rest of the chapter is about sharing it.

*Figure: NIC, hub, repeater, media converter and L1 switch along a link, with the signal after each.*

**Remember:** A repeater regenerates the signal, a hub is a repeater with many ports, and a media converter joins copper to fibre.

### Quick check: Pick the device

A copper segment has reached its length limit. The signal is weak and a little noisy, and the next segment is copper too. Which device belongs there?

- A. A media converter, since the signal must change its form
- B. An amplifier, since only the height of the signal is wrong
- C. A modem, since the signal must be made digital again
- D. A repeater, since the bits must be read and sent afresh

**Answer: D.** A repeater regenerates the signal, so the noise collected so far is left behind.

## Sharing by frequency

### One wire for four conversations

Four computers in one building talk to four in another. One cable per pair means four cables, each idle most of the time.

Multiplexing sends several signals over a single link at the same time. A multiplexer (MUX) combines the inputs at one end. A demultiplexer (DEMUX) separates them at the other. Each conversation gets a share of the link, called a channel.

Analog signals share by frequency. This is frequency-division multiplexing (FDM), or wavelength-division multiplexing (WDM) when the signal is light. Digital signals share by time, which is time-division multiplexing (TDM).

**FDM and WDM divide the bandwidth. TDM divides the time.**

*Figure: four pairs with four links, and the same four pairs over one link with a multiplexer and a demultiplexer.*

**Remember:** Multiplexing carries several signals over one link. Analog: FDM and WDM. Digital: TDM.

### FDM: move each voice to its own band

Three callers share one link. Each voice occupies 0 to 4 kHz, so if they were simply added, they would mix beyond repair.

The link offers the range from 20 to 32 kHz. FDM shifts each voice to a different part of it. A device called a modulator multiplies the voice by a carrier, a high-frequency sine wave. The result is the same voice, moved up by the frequency of the carrier. With a carrier of 20 kHz, 0 to 4 kHz becomes 20 to 24 kHz.

The first voice moves to 20 to 24 kHz, the second to 24 to 28, the third to 28 to 32. All three now travel at the same time and do not overlap.

At the far end a filter passes one band and blocks the rest, and a demodulator shifts the voice back to 0 to 4 kHz.

**FDM works only if the link's bandwidth is at least the sum of the signals' bandwidths.** Cable TV sends its many channels down one cable this way.

*Figure: three 0 to 4 kHz voices shifted to 20-24, 24-28 and 28-32 kHz and added on the link.*

**Remember:** FDM is analog: each signal modulates a different carrier, so all of them travel at once in separate bands.

### Leave a gap between neighbours

Filters are not perfectly sharp, so channels that touch would leak into each other. FDM leaves an unused strip between neighbours, a guard band.

The link must have room for the channels and for the gaps between them, so we add up both. Take five channels of 100 kHz each, with guard bands of 10 kHz. The channels need 5 × 100 = 500 kHz. Now count the gaps in the drawing: five channels side by side have only four gaps, and they need 4 × 10 = 40 kHz. Together:

> 5 × 100 + 4 × 10 = 540 kHz

A link with less than 540 kHz cannot carry all five.

Move the slider to widen the guard bands. The channels keep their size and the total grows by four gaps each time.

**There is always one guard band fewer than there are channels,** because nothing needs protecting at the two outer edges. The set "Packing channels into a band" has more.

*Figure: Slider: guard band 5 to 25 kHz between five 100 kHz channels. At 10 kHz the total is 540 kHz.*

**Remember:** Add up the channels, then one guard band for each gap. Five channels have four gaps.

### Telephone companies did it again and again

A long-distance cable can carry thousands of calls, far more than one multiplexer combines. So telephone companies did it in levels: one multiplexed line becomes an input of a larger multiplexer.

At the bottom, 12 voice channels of 4 kHz make a group of 48 kHz. Five groups make a supergroup. Ten supergroups make a master group, and six of those make a jumbo group of 3600 calls.

Check the arithmetic on the way up. Five groups of 48 kHz are exactly 240 kHz. But ten supergroups would be 2.4 MHz, and the master group uses 2.52 MHz. The extra 0.12 MHz is guard bands.

**From the master group up, the bandwidth is more than the sum of its parts, because neighbours need gaps.**

| Level | Made of | Voice channels | Bandwidth |
| --- | --- | --- | --- |
| Group | 12 voice channels | 12 | 48 kHz |
| Supergroup | 5 groups | 60 | 240 kHz |
| Mastergroup | 10 supergroups | 600 | 2.52 MHz |
| Jumbogroup | 6 master groups | 3600 | 16.984 MHz |

**Remember:** Group 12 calls, supergroup 60, master group 600, jumbo group 3600. The analog ladder is FDM on FDM.

### WDM: the same idea with colours

An optical fibre can carry far more data than a copper cable. One sender cannot fill it, so a fibre with a single signal wastes most of what it can do.

WDM puts several beams of light into one fibre, each with its own wavelength. For light, a different wavelength is a different colour.

A glass prism bends each colour by a different angle. That is all a multiplexer needs. One prism merges the beams into the fibre, and a second one at the far end spreads them apart again.

Wavelength and frequency are two ways to name the same wave, since one is the speed divided by the other. **So WDM is FDM for light.** Both are analog techniques, and only the devices differ.

That was sharing by frequency. It works for analog signals. Digital signals share a link in another way: they take turns.

*Figure: three wavelengths, a prism as multiplexer, one fibre, a prism as demultiplexer.*

**Remember:** WDM combines light beams of different wavelengths in one fibre. It is FDM at the frequencies of light.

### Quick check: Count the gaps

Eight channels of 50 kHz each are multiplexed with FDM, with guard bands of 2 kHz. What is the smallest bandwidth the link can have?

- A. 402 kHz
- B. 400 kHz
- C. 414 kHz
- D. 416 kHz

**Answer: C.** 8 × 50 + 7 × 2 = 414 kHz.

## Sharing by time

### TDM: take turns, very quickly

**1. The deadline**

Digital signals share in a different way. Each input gets the whole link, but only for a moment. Here three inputs each send one bit every millisecond. A1, B1 and C1 arrive together, and one millisecond later the next three arrive. So the first three must leave within that millisecond.

**2. Cut it into slots**

Three bits in 1 ms: each gets 1/3 ms, its time slot. The multiplexer sends A1, then B1, then C1. This is TDM.

**3. One round is a frame**

One full round of slots is a frame. It lasts 3 × 1/3 = 1 ms, exactly as long as one input bit. It is not the data-link layer's frame, only one round of turns.

**4. Repeat**

Every millisecond brings three new bits and one more frame: 1000 frames per second, 3 bits in each, 3 kbps. **With three inputs the link is three times faster and each slot three times shorter.**

Move the slider. More inputs make thinner slots, and the frame keeps its length.

*Figure: Slider 2 to 6 inputs of 1 kbps, 1-bit units; opens at 3. Frame always 1 ms, output slot 1/n ms, link n kbps.*

**Remember:** One frame holds one slot per input and lasts as long as one input unit.

### TDM on paper: zoom from a second to a bit

**1. The problem**

You know what a frame is. Now we want to know how fast the shared link must be, and how long one slot lasts. Both follow from what a frame contains.

Four channels, P, Q, R and S, each send 100 bytes per second. The multiplexer takes 1 byte from each channel at a time. Sort these numbers first. "100 bytes per second" is the rate of one input. "1 byte at a time" is what fits into one slot. "Four channels" is the number of slots in a frame. Everything else follows from these three. The top line is one second of the link.

**2. Frame size**

Open one frame. It holds one unit from every channel: 4 bytes, or 4 × 8 = 32 bits.

**3. Frame rate**

Look at channel P only. It has 100 bytes to send each second, and every frame takes one of them. **So there must be 100 frames per second.**

**4. Frame duration**

100 frames share one second, so a frame lasts 1/100 s = 10 ms.

**5. Link rate**

Frames per second × bits per frame = 100 × 32 = 3200 bps. Check it: each channel sends 800 bps, and 4 × 800 is also 3200.

**6. Slot and bit**

Keep dividing. Four slots share the 10 ms, so one slot lasts 2.5 ms. Eight bits share the slot, so one bit lasts 2.5 / 8 = 0.3125 ms. That is also 1 / 3200 s, one divided by the link rate.

Practice has this with new numbers: "TDM step by step".

*Figure: Static zoom: one second holds 100 frames; a frame of 10 ms holds 4 slots of 1 byte; a slot of 2.5 ms holds 8 bits of 0.3125 ms. Four channels of 100 bytes/s, 32-bit frames, 3200 bps.*

**Remember:** Frame rate = one input's rate / unit. Link rate = frame rate × frame size. Each duration is 1 divided by its rate.

### Quick check: Work from the unit to the link

Three inputs send 60 kbps each. A frame takes 2 bits from every input.

|  |  |
| --- | --- |
| Bits in a frame |  |
| Frames per second |  |
| Link rate in kbps |  |

**Answer:**

|  |  |
| --- | --- |
| Bits in a frame | **6** |
| Frames per second | **30000** |
| Link rate in kbps | **180** |

A frame has 3 × 2 = 6 bits. One input needs 60,000 ÷ 2 = 30,000 frames per second. 30,000 × 6 = 180 kbps.

### Which slot is mine?

All these numbers are useless if the receiver does not know which slot belongs to whom. Picture a switch at each end of the link. The sender's touches input A, then B, then C, which is called interleaving. The receiver's must touch output A, B, C at the same moments.

Press **One slot late**. The receiver's switch lags by a single slot, and every output gets somebody else's data. Nothing in the data reveals it.

So the multiplexer adds an extra bit at the start of each frame, a framing bit. These bits follow a pattern known to both ends, such as 1, 0, 1, 0. A receiver that finds the pattern at equal distances knows where each frame starts.

The framing bits belong to no input, so the link runs a little faster than the inputs together. With 100 frames per second, one bit each adds 100 bps.

**Add framing bits to the frame size, never to the frame rate.**

*Figure: Three buttons. In step: each output gets its own units. One slot late: output A gets B1 B2 B3, B gets C1 C2 C3, C gets A2 A3. With framing bits 1, 0, 1 in front of the frames each output gets its own data.*

**Remember:** Framing bits keep the two ends in step. They enlarge the frame and the link rate; the frame rate stays the same.

### Quick check: Add a framing bit

Three inputs send 64 kbps each. TDM takes 8 bits from each input per frame and adds 1 framing bit. What is the link rate?

- A. 192 kbps
- B. 193 kbps
- C. 216 kbps
- D. 200 kbps

**Answer: D.** Frame rate = 64 000 / 8 = 8000 per second. Frame size = 3 × 8 + 1 = 25 bits. Link rate = 8000 × 25 = 200 kbps.

### The T-1 line, bit by bit

The classic TDM link carries 24 telephone calls at once. How fast must it be? We find out with everything you know about TDM: first the rate of one voice, then the size of a frame, then the number of frames per second.

A voice reaches 4 kHz. To make it digital, measure the height of its wave 8000 times a second, twice its highest frequency. This is the idea you know from Nyquist, two steps in every cycle. A 4 kHz wave has 4000 cycles a second, each with one high and one low, and you need a measurement on both. Write each measurement, called a sample, as an 8-bit number. This is PCM, pulse code modulation. One voice becomes 8000 × 8 = 64 kbps.

The multiplexer puts one 8-bit sample from each of the 24 channels into a frame and adds 1 framing bit. The frame has 24 × 8 + 1 = 193 bits.

Each voice gives 8000 samples a second, so there are 8000 frames a second, one every 125 µs. Frames per second times bits per frame is the rate of the link:

> 8000 × 193 = 1 544 000 bps = 1.544 Mbps

**The voices take 24 × 64 = 1536 kbps. The other 8 kbps are the framing bits.**

*Figure: T-1 frame, 1 + 24 x 8 = 193 bits in 125 microseconds, 8000 frames per second, 1.544 Mbps.*

**Remember:** T-1: 24 × 8 + 1 = 193 bits per frame, 8000 frames per second, 1.544 Mbps.

### The digital ladder: DS services and T lines

T-1 lines are multiplexed again, as the analog groups were. In the American system the service is called a digital signal, DS, and the line that carries it is a T line. A single 64 kbps voice is DS-0, and DS-1 travels on a T-1 line.

Four DS-1 signals make a DS-2. Four times 1.544 is 6.176, yet the table says 6.312 Mbps. The difference is overhead, extra bits for framing at that level.

Europe has its own ladder, the E lines. E-1 has 30 voice channels at 2.048 Mbps.

**At every step the rate is a little more than the sum of its inputs, because each multiplexer adds its own framing.**

| Service | Line | Rate (Mbps) | Voice channels |
| --- | --- | --- | --- |
| DS-1 | T-1 | 1.544 | 24 |
| DS-2 | T-2 | 6.312 | 96 |
| DS-3 | T-3 | 44.736 | 672 |
| DS-4 | T-4 | 274.176 | 4032 |

| Line (Europe) | Rate (Mbps) | Voice channels |
| --- | --- | --- |
| E-1 | 2.048 | 30 |
| E-2 | 8.448 | 120 |
| E-3 | 34.368 | 480 |
| E-4 | 139.264 | 1920 |

**Remember:** DS names the service, T names the line. T-1 carries 24 voices at 1.544 Mbps; E-1 carries 30 at 2.048 Mbps.

### When the inputs have different speeds

So far all inputs had the same rate, so one slot each was fair. Real inputs differ. But every slot in a frame has the same size, so a fast input and a slow one do not fit together as they are. There are three ways to even them out, one per button.

Multilevel multiplexing joins the slow inputs first. Two lines of 20 kbps become one of 40 kbps, and it now matches the other three.

Multiple-slot multiplexing works the other way. A 50 kbps line among 25 kbps lines is given two slots in every frame.

Both need rates that are multiples of each other. If they are not, pulse stuffing adds dummy bits to the slow line. A 46 kbps input is filled up to 50 kbps, and the receiver throws the extra bits away.

**All three end in the same place: every slot in the frame carries the same rate.**

*Figure: Buttons: multilevel (20+20, 40, 40, 40 gives 160 kbps), multiple-slot (50, 25, 25, 25 gives 125 kbps, five slots), pulse stuffing (46 filled to 50, gives 150 kbps).*

**Remember:** Join slow inputs (multilevel), give a fast input more slots (multiple-slot), or pad with dummy bits (pulse stuffing).

### Empty slots, and how to avoid them

In the TDM seen so far each slot belongs to one input forever. This is synchronous TDM. If an input has nothing to send, its slot travels empty.

On the right input 1 is busy, and the other two pause now and then. The synchronous link sends 12 slots and 3 of them are empty.

Statistical TDM, also called asynchronous, hands out slots on demand. It looks at the inputs in turn and skips the silent ones. The same data fits into three full frames instead of four.

There is a price. The position of a slot no longer tells whose data it is, so each slot must also carry the address of its output.

**Reserved slots need no address. Slots on demand need one.**

*Figure: the same nine units in four synchronous frames (3 empty slots) and in three full statistical frames.*

**Remember:** Synchronous TDM: fixed slots, some empty. Statistical TDM: slots on demand, each carrying an address.

### Quick check: Ten quiet terminals

Ten terminals share a link, and on average two of them have data at any moment. Which choice uses the link best, and what does it cost?

- A. Synchronous TDM, and each slot needs an address
- B. Statistical TDM, and each slot needs an address
- C. Synchronous TDM, and the link must run ten times faster
- D. Statistical TDM, and eight slots in ten travel empty

**Answer: B.** Statistical TDM gives slots only to terminals with data. A slot no longer has a fixed owner, so it carries an address.

### One box joins them, or they share by a rule

In FDM and TDM the signals meet at one device. The lines of A, B and C run into the multiplexer, and it alone decides which band or which slot each of them gets. A single signal leaves it.

Sharing the channel was another problem. Stations in different places used the same channel, and no box stood in front of it. So every station must keep to its own band or slot by itself. That is multiple access, and its names end in A: FDMA and TDMA.

The cut is the same: F cuts the band, T cuts the time. What differs is who makes it. **Multiplexing is done by a device, in the physical layer. Multiple access is a rule that all stations follow, in the data-link layer.**

With this you know the ways to put many signals into one link without wasting bandwidth.

MultiplexingABCMUXone linkDEMUXMultiple accessone shared channelABCD

**Remember:** FDM, TDM: one device joins the signals. FDMA, TDMA: the stations share a channel by a rule.

### Quick check: One device, or many stations?

Choose the name for each case.

|  |  |
| --- | --- |
| One multiplexer puts 12 voice channels side by side in the bands of a cable |  |
| Every phone in a radio cell sends on its own band, and no device joins them |  |
| One multiplexer takes a byte from each of 24 lines in turn |  |
| Ground stations take turns: each sends in its own slot |  |

**Answer:**

|  |  |
| --- | --- |
| One multiplexer puts 12 voice channels side by side in the bands of a cable | **FDM** |
| Every phone in a radio cell sends on its own band, and no device joins them | **FDMA** |
| One multiplexer takes a byte from each of 24 lines in turn | **TDM** |
| Ground stations take turns: each sends in its own slot | **TDMA** |

One device that joins signals before the link is multiplexing. Stations that share a channel by a rule of access have the A: FDMA, TDMA. The F and the T say whether they share the band or the time.

## Spreading and switching

### Frequency hopping: never stay in one place

Multiplexing tries to save bandwidth. For radio we sometimes want the opposite. A radio signal on one fixed frequency is easy to overhear and easy to ruin with noise. Spread spectrum protects it by using much more bandwidth than it needs.

The first way is FHSS, frequency hopping. The sender changes its carrier after every short interval. Both ends run the same generator, a program that produces a random-looking list of numbers, and both start it in the same way. It gives a new code of k bits for every hop. Here k = 3, so the table has 2³ = 8 rows. The first code is 101. Look up its row: the first hop uses 700 kHz. The next code, 111, gives 900 kHz.

The codes look random, but the receiver has the same ones and hops along. A listener without it hears only short pieces, and noise on one frequency spoils one hop out of many.

Compare the two grids. In FDM a user keeps one frequency all the time. In FHSS four users still never collide, because they **hop to different frequencies in every interval**.

*Figure: 3-bit hop codes and frequencies 200 to 900 kHz (101 is 700 kHz); grids for FDM (fixed) and FHSS (hopping).*

**Remember:** FHSS changes the carrier again and again, in an order that only the two ends know.

### Direct sequence: spread each bit over many chips

The second way keeps the carrier and changes the bits. In DSSS, direct sequence, each data bit becomes a row of shorter bits called chips, which follow a spreading code.

Here each data bit is combined with the six chips of the code. Write the two levels as +1 and −1. For a 1, the code itself is sent. For a 0, every chip is turned around. The chips come six times as fast as the bits, so the signal changes six times as often. Faster changes need more bandwidth, so the bandwidth is six times as large too.

The receiver multiplies each chip by the same chip of the code and adds the six results. Equal chips give +1, because +1 × +1 and −1 × −1 are both +1. Opposite chips give −1. So a 1 adds up to +6 and a 0 to −6. Without the code, the signal looks like noise.

You have seen this before. When every station gets its own code, several can send at once in the same band. That is CDMA, and second and third generation mobile networks used it.

**FHSS spreads by moving a narrow signal around. DSSS spreads by making the signal itself wide.**

*Figure: two data bits times a 6-chip code; the bandwidth grows six times.*

**Remember:** DSSS replaces each bit by several chips. Six chips per bit means six times the bandwidth. Different codes give code division.

### Inside a packet switch

Sharing one link is settled. But every link ends somewhere, and there the packets must change to another link. The device at the junction of many links, a switch or a router, must move each packet from the link it came in on to the link it goes out on. Such a device, a packet switch, has four parts.

An input port does the physical and data-link work: it turns the signal into bits and takes the packet out of its frame.

The routing processor works at the network layer. It looks up the destination address in the forwarding table to find the output port.

The switching fabric is the hardware that carries the packet across, from the input side to the output side.

An output port does the reverse of an input port. Packets may wait there in a queue, then go out as a new frame and a new signal.

**The processor decides, the fabric moves, the ports connect to the links.**

*Figure: input ports, output ports, routing processor and switching fabric.*

**Remember:** A packet switch has input ports, output ports, a routing processor and a switching fabric.

### Quick check: Two ways to spread

A 100 kbps signal is sent with DSSS using an 8-chip code. What changes on the air?

- A. The signal jumps between 8 frequencies, one for each chip
- B. The rate falls to 12.5 kbps, because 8 chips replace one bit
- C. Eight signals are sent in separate bands, with guard bands
- D. The chip rate is 800 kbps, so the bandwidth grows 8 times

**Answer: D.** Each bit becomes 8 chips in the same time: 8 × 100 = 800 thousand chips per second, and 8 times the bandwidth.

## Mixed review

### Quick check: Along the path

A signal loses 3 dB on a cable, passes an amplifier of +7 dB, then loses 4 dB on a second cable. How does the final power compare with the power sent?

- A. It is the same
- B. It is 14 times as large
- C. It is 7 times as large
- D. It is zero, because 0 dB means no power

**Answer: A.** −3 + 7 − 4 = 0 dB, and 0 dB means that the power ratio is 1.

### Quick check: The price of a clock

You must send 10 Mbps. How do the average signal rates of NRZ-I and Manchester compare?

- A. Both are 10 Mbaud, because the bit rate is the same
- B. NRZ-I needs 10 Mbaud and Manchester needs 5 Mbaud
- C. NRZ-I needs 5 Mbaud and Manchester needs 10 Mbaud
- D. NRZ-I needs 5 Mbaud and Manchester needs 20 Mbaud

**Answer: C.** The average is half of N / r. NRZ-I has r = 1, so 5 Mbaud. Manchester has r = 1/2, so 10 Mbaud.

### Quick check: A shorter T-1

A company builds a line like T-1 with 10 voice channels: 8 bits per channel and 1 framing bit in each frame, 8000 frames per second. What is its rate?

- A. 640 kbps
- B. 648 kbps
- C. 641 kbps
- D. 720 kbps

**Answer: B.** The frame has 10 × 8 + 1 = 81 bits, and 8000 × 81 = 648 kbps.

### Can you tell the story without the slides?

Each line on the right is a problem. Say what solves it and why it works, then open the line.

The order matters. Every answer leaves the next problem behind, so if you can go from top to bottom you hold the whole chapter.

**If a line stops you, its section is the one to read again.**

A cable carries voltages, not bits.

A line code: every bit becomes a level or a change of level.

The channel passes only 3 kHz.

It can show 2 × 3000 steps per second. Nyquist: more bits need more levels.

The levels crowd together and noise shakes them.

Only so many can be told apart. Shannon: no rate above B × log2(1 + SNR).

A long run leaves the wire flat.

The clock loses count and the baseline drifts. Manchester changes inside every bit.

Manchester needs twice the signal rate.

AMI alternates its pulses at N/2, and 4B/5B removes long runs of 0s before NRZ-I.

Several analog voices, one cable.

FDM gives each its own carrier and band, with a guard band in every gap.

Several digital inputs, one link.

TDM gives each a slot. One frame lasts as long as one input unit.

The receiver slips by one slot.

Framing bits mark where each frame starts. They enlarge the frame, not the frame rate.

Most slots travel empty.

Statistical TDM gives slots on demand, and each one then needs an address.

Someone listens on the one radio frequency.

Hop between frequencies (FHSS), or spread every bit over many chips (DSSS).

**Remember:** Signal, limits, code, sharing: each answer leaves the next problem.
