# Chapter 2: The physical layer, part 1 of 2

Topics: Frequency and bandwidth, Damage and speed limits, Line codes

## Frequency and bandwidth

### From a wave to a single spike

Drawing a sine wave cycle after cycle repeats the same news. Only two facts matter: how high and how often.

So draw those two facts instead. This will make it easy to see which frequencies a signal uses, and whether a cable can carry them. Put frequency on the horizontal axis and give each wave one spike, as tall as its peak. A plot over time is the time domain; this new one is the frequency domain, also called the spectrum.

In the upper plot, three signals share one second. One stays at 15 V and never repeats, so its frequency is 0. One reaches 10 V at 8 Hz. One reaches 5 V at 16 Hz. They are hard to tell apart.

In the lower plot, the same three signals are three separate spikes. **One sine wave in time is one spike in frequency.**

*Figure: 15 V at 0 Hz, 10 V at 8 Hz and 5 V at 16 Hz, over time and as three spikes.*

**Remember:** Time domain: amplitude against time. Frequency domain: amplitude against frequency, one spike per sine wave.

### One sine wave carries no message

Why draw a spectrum for many waves, when one wave is so simple? Because one wave alone cannot carry data. The power company sends one 60 Hz sine wave to your house. It carries energy, and it tells you nothing new. A burglar alarm can use one too, and all it can say is "danger".

To carry data a signal has to keep changing, and a changing signal is more than one sine wave. It is a composite signal, a sum of sine waves with different frequencies, amplitudes and phases.

The dashed line is the stepped signal we would like to send. Press the first button to see one sine wave at frequency f. Then add a smaller one at 3f, and a smaller one still at 9f. The sum gets closer to the steps each time.

**Sharper corners need higher frequencies.** A link that cannot carry high frequencies cannot carry sharp steps.

*Figure: Buttons f, f + 3f, f + 3f + 9f add sine waves toward a square wave; opens on all three.*

**Remember:** Any composite signal is a sum of sine waves. Sending data needs several frequencies, not one.

### Bandwidth: how wide the spectrum is

Sharp steps need a whole range of frequencies. How wide is that range? A composite signal occupies a range of frequencies. The width of that range is its bandwidth: the highest frequency minus the lowest.

Both signals on the right run from 1000 Hz to 5000 Hz, so both bandwidths are 5000 − 1000 = 4000 Hz.

They differ in one way. The first is periodic, and its spectrum is a row of separate spikes. The second is nonperiodic, and its spectrum is continuous: every frequency in the range is present. A human voice is like that, with frequencies from 0 to 4 kHz.

A cable or a radio channel has a bandwidth too, the range of frequencies it lets through. **A signal fits only if its whole range fits inside the channel's range.**

*Figure: two spectra from 1000 to 5000 Hz, separate spikes (periodic) and continuous (nonperiodic); both bandwidths 4000 Hz.*

**Remember:** Bandwidth = highest frequency − lowest frequency. Periodic signals have spikes; nonperiodic ones have a continuous spectrum.

### Three bandwidth problems, worked

A signal gets through a channel only if its whole range fits. That is why questions ask for the width of the range, or for one of its ends. There is only one formula behind all of them:

> bandwidth = highest frequency − lowest frequency

**How wide is it?** A signal is the sum of five sine waves at 100, 300, 500, 700 and 900 Hz. The highest is 900 and the lowest is 100, so the bandwidth is 900 − 100 = 800 Hz. The three waves in between change nothing.

**Where does it begin?** A signal is 20 Hz wide and its highest frequency is 60 Hz. The lowest one lies 20 below the highest: 60 − 20 = 40 Hz.

**Where are both ends?** A nonperiodic signal is 200 kHz wide, and its middle is at 140 kHz. Then half of the width, 100 kHz, lies below the middle and half above it. It begins at 140 − 100 = 40 kHz and ends at 140 + 100 = 240 kHz.

**When the middle is given, go half the bandwidth each way, not the whole of it.**

That is all you need about bandwidth. If the signal fits the channel it gets through, but not unharmed. What happens to it on the way comes next.

*Figure: spikes at 100 to 900 Hz (bandwidth 800 Hz); a triangle from 40 to 240 kHz with its middle at 140 (bandwidth 200 kHz).*

**Remember:** Highest − lowest = bandwidth. From a middle frequency, go half the bandwidth to each side.

### Quick check: Read the range

A composite signal has a bandwidth of 60 kHz and its middle frequency is 150 kHz. What is its highest frequency?

- A. 210 kHz
- B. 180 kHz
- C. 120 kHz
- D. 90 kHz

**Answer: B.** Half of 60 kHz is 30 kHz, so the range is 120 to 180 kHz.

### Quick check: What kind of signal is it?

The spectrum of a signal is a filled, continuous shape from 300 Hz to 3400 Hz. What can you say about the signal?

- A. It is periodic, because its spectrum has no gaps
- B. It is one sine wave with a frequency of 3100 Hz
- C. It is nonperiodic, because it holds every frequency in a range
- D. It is digital, because its spectrum has two edges

**Answer: C.** Separate spikes mean periodic, a continuous shape means nonperiodic. A voice on a telephone line looks like this.

## Damage and speed limits

### Attenuation: the signal gets weaker

What is received is never exactly what was sent. The damage, transmission impairment, has three forms. The first is loss.

A cable resists the signal and turns some of it into heat. The signal arrives with the same shape as the original but smaller. This is attenuation. An amplifier puts the height back.

How strong is the signal at the end of a long path? Say a cable lets only half of the power through, and an amplifier then makes it 10 times as large. At the end you have 1/2 × 10 = 5 times the power you sent. With many cables and amplifiers this becomes a long multiplication. Engineers avoid it: they turn each ratio into decibels (dB), because decibels are simply added.

> dB = 10 × log10(power after / power before)

Here log10 asks: 10 to which power gives this number? 100 is 10², so log10(100) = 2.

The cable first. After / before is 1/2, and log10(0.5) is −0.3. Times 10, the cable counts −3 dB. The minus says that power was lost. For the amplifier the ratio is 10 and log10(10) is 1. Times 10, it counts +10 dB, a gain. **For the whole path, add them:** −3 + 10 = +7 dB. This agrees with the 5 times from before, because 10 × log10(5) = 10 × 0.7 = 7.

If a question already gives dB, you only add.

*Figure: sent, attenuated (same shape, lower), amplified.*

**Remember:** Attenuation: same shape, lower height. Losses are negative dB, gains are positive, and they add up.

### Distortion: the parts arrive out of step

An amplifier cannot repair everything. A composite signal is a sum of sine waves, and in a cable each frequency travels at its own speed.

At the sender the parts start together and add up to a clean, square-looking shape. On the way the faster part gets ahead. Every part still arrives whole, but shifted against the others, so they no longer start their cycles together: their phases do not match any more.

Adding them up now gives a different shape. A signal whose form has changed has suffered distortion.

**Distortion needs at least two frequencies.** A single sine wave can be delayed, but it has no other part to fall out of step with.

*Figure: two parts in step at the sender, the faster part ahead at the receiver, so the received sum has another shape.*

**Remember:** Distortion changes the shape, because each frequency has its own speed and its own delay.

### Noise: something nobody sent

The third form of damage adds to the signal. Noise is an unwanted signal that mixes with the one you sent, so the receiver gets their sum.

Thermal noise comes from electrons moving at random in the wire. Induced noise comes from outside sources such as motors. Crosstalk is the effect of one wire on the wire beside it.

A little noise does no harm to a strong signal. So what matters is how many times stronger the signal is, and you find that by dividing the two average powers. The result is the signal-to-noise ratio (SNR):

> SNR = signal power / noise power

Take a signal of 10 milliwatts and noise of 1 microwatt. You can divide only if both are in the same unit, so write the signal as 10 000 microwatts. Then the SNR is 10 000 / 1 = 10 000. The signal is ten thousand times as strong as the noise. **A high SNR means a clean signal.**

It is a ratio of two powers, so it can be written in decibels too, with the formula you know: 10 × log10(10 000) = 10 × 4 = 40 dB. Both numbers say the same thing.

These are the three kinds of damage: the signal gets weaker, changes its shape, or is mixed with noise. Keep the SNR in mind. It decides how fast a channel can be.

*Figure: sent signal, noise with a spike, received sum.*

**Remember:** SNR = average signal power / average noise power. In decibels it is 10 × log10 of that ratio.

### Quick check: Which damage is it?

A signal built from three frequencies arrives at full strength, with nothing added, yet its shape is different because one frequency came late. What happened?

- A. Attenuation
- B. Crosstalk
- C. Thermal noise
- D. Distortion

**Answer: D.** Different delays for different frequencies change the sum, which is distortion.

### More levels, more bits in every step

We know what a channel does to a signal. The rest of this part answers one question: how many bits per second can we get through it? The signal is now the stepped kind. It does not repeat, so period and frequency say little about it. It is measured by its bit rate, the number of bits sent in one second, in bits per second (bps).

The upper signal has two levels. One level can stand for only one bit, 0 or 1, so eight steps in a second carry 8 bps.

The lower signal also makes eight steps, but it has four levels, and four levels can name the pairs 00, 01, 10 and 11. Two bits per step give 16 bps.

What about 8 levels, or 16? Each extra bit doubles the number of patterns: 1 bit needs 2 levels, 2 bits need 4, 3 bits need 8. So count how many times you double, starting from 1, until you reach the number of levels. This count is called log2, and L is the number of levels:

> bits in each step = log2(L)

To reach 8 you double three times, 2 × 2 × 2, so each step carries 3 bits. With eight steps a second that makes 8 × 3 = 24 bps. With 16 levels it would be 4 bits in each step.

**To double the bits per step you square the number of levels.** The levels crowd together, and a little noise can push one into the next.

*Figure: two levels, 8 bits in 1 s (10110001); four levels, 16 bits in 1 s (11 10 01 01 00 00 00 10).*

**Remember:** Bit rate = bits per second. A signal with L levels carries log2(L) bits in each step.

### How fast must the line be for 100 pages a second?

Bits per second is also how a job is measured. A program must download text at 100 pages per second. Nobody tells you the bit rate, so build it up from something you can picture: one page.

A page has about 24 lines with 80 characters in each. That is 24 × 80 = 1920 characters.

One character is stored in 8 bits, so one page is 1920 × 8 = 15,360 bits.

Every second 100 such pages must arrive: 15,360 × 100 = 1,536,000 bits per second.

> 1,536,000 bps = 1.536 Mbps

**When a question gives you pages, pictures or songs, first ask how many bits one of them has. Then multiply by how many you need in one second.**

| Step | Work | Result |
| --- | --- | --- |
| characters on a page | 24 × 80 | 1,920 |
| bits on a page | 1,920 × 8 | 15,360 |
| bits in a second | 15,360 × 100 | **1,536,000** |

**Remember:** Bits of one page × pages per second = bit rate.

### How long is one bit on the cable?

A stepped signal moves along the cable like any other, so each bit takes up some length of it. That is the bit length, the cousin of the wavelength. It tells you how many bits are on the cable at the same moment. While the sender is still busy with a bit, the front of that bit is already moving away. So the length of the bit is the distance its front covers in that time:

> bit length = propagation speed × bit duration

Let us find it for 1 Mbps. A million bits share one second, so one bit lasts a millionth of a second, 1 µs. In this cable signals move at 2 × 10⁸ metres per second, and in 1 µs that is 200 metres. The drawing shows exactly 200 metres of cable, so one bit fills the whole cable.

At 2 Mbps a bit lasts half as long, so two bits fit. At 10 Mbps each bit is 20 m long and ten bits are on the cable at once. You can also divide the speed by the bit rate directly, because a bit lasts 1 / bit rate.

**A faster rate does not make the signal travel faster. It makes each bit shorter.**

*Figure: 200 m of cable at 2 x 10^8 m/s holds 1 bit at 1 Mbps, 2 at 2 Mbps, 10 at 10 Mbps.*

**Remember:** Bit length = propagation speed / bit rate. Ten times the rate means bits one tenth as long.

### Bandwidth limits how often the signal can step

The bit rate is the number of steps per second times the bits in each step. You can already find the bits in a step from the levels. What is missing is the other half: how many steps per second does a channel allow? We leave noise out for now and take a channel that passes frequencies up to 3 kHz.

The fastest movement it lets through is a 3 kHz wave, 3000 cycles in a second. The drawing shows one millisecond of it, so three cycles. Each cycle has one high and one low, so it can carry two steps. Quicker steps would need higher frequencies, and the channel cuts those off.

So count: 3000 cycles a second with two steps in each make 2 × 3000 = 6000 steps per second. If B is the bandwidth in hertz, that is 2 × B. Each step carries log2(L) bits, where L is the number of levels: 1 bit with 2 levels, 2 bits with 4, 3 bits with 8. Multiply the two, and you have the Nyquist bit rate, the most a channel without noise can carry:

> bit rate = 2 × B × log2(L)

In an exam: *A noiseless channel has a bandwidth of 3 kHz. The signal has four levels. What is the highest bit rate?* "Noiseless" means Nyquist. The bandwidth goes in as 3000 hertz, and four levels are 2 bits in each step: 2 × 3000 × 2 = 12 000 bits per second. Press 8 and 16: the steps stay, only the bits on them grow.

**Bandwidth fixes the number of steps. The formula puts no limit on L, so something else must.**

*Figure: Buttons 2, 4, 8, 16 levels on a 3 kHz channel, 1 ms long: always 6 steps (2 per cycle of the fastest wave), 1, 2, 3 or 4 bits each: 6, 12, 18, 24 kbps.*

**Remember:** Nyquist, noiseless channel: bit rate = 2 × bandwidth × log2(levels).

### Noise limits how many levels you can tell apart

In the Nyquist formula more levels always mean more bits per second, so you could go as fast as you like. In a real channel noise puts an end to that. The sender has limited power, so its signal has a limited height. More levels must share that height and move closer together.

Noise shakes every level up and down. The strip around each level shows where it can arrive. With 8 levels the strips just touch. Press 4: there is clear space between them. Press 16: they overlap, and a value in the overlap could belong to two levels.

Can we calculate how many levels fit? The SNR tells us. An SNR of 63 means that the signal has power 63 when the noise has power 1. The receiver gets both together, so a power of 64.

But the picture shows heights, and power is the square of the height. So we take the root: everything together is √64 = 8 high, and the strip of noise is √1 = 1 high. Every level needs a strip of its own, or the receiver could mix two of them up. Strips of height 1 fit into 8 exactly eight times. With this SNR you can use about 8 levels, and 16 would be too many.

**The noise, not the bandwidth, decides how many levels are useful.** A cleaner channel has thinner strips and room for more of them.

*Figure: Buttons 4, 8, 16 levels in a fixed height, noise strips one eighth of it (SNR 63): clear, just touching, overlapping.*

**Remember:** Levels must be further apart than the noise shakes them. The higher the SNR, the more levels fit.

### Noise sets a ceiling

Put the two limits together for a channel of 1 MHz with an SNR of 63. The bandwidth allows two steps for each hertz, so 2 million steps per second. The noise leaves room for 8 levels, as you just saw, and 8 levels carry 3 bits. Together that is 2 million × 3 = 6 Mbps.

Shannon proved that no signal, however clever, can do better. His formula says it in one line, the Shannon capacity:

> capacity = B × log2(1 + SNR)

You know both parts of it. B is the bandwidth in hertz, and 1 + SNR is signal and noise together, the 64 from the last slide. Now put in the numbers: 64 = 2⁶, so log2(64) = 6, and the capacity is 1 000 000 × 6 = 6 Mbps. The formula gives in one line what we found in two.

SNR is the plain ratio. If a problem gives it in dB, turn it back first: divide by 10, then raise 10 to that power. 30 dB: 30 ÷ 10 = 3, and 10³ = 1000.

If a question gives an SNR, or calls the channel noisy, it wants Shannon.

16 levels carry 4 bits in each step, so at 2 million steps per second they would give 8 Mbps. That is above the ceiling, so it cannot work. Drag the slider for a cleaner channel. Doubling a high SNR helps little: it adds about 1 bit per second for each hertz. With 127 instead of 63, log2 is 7 instead of 6. Doubling the bandwidth doubles the ceiling.

**Above the ceiling, more levels only bring more errors.**

*Figure: Slider SNR 3, 15, 63, 255 on a 1 MHz channel: Shannon ceiling 2, 4, 6, 8 Mbps, against the Nyquist rates 2, 4, 6, 8 Mbps for 2, 4, 8, 16 levels. Opens on SNR 63, ceiling 6 Mbps.*

**Remember:** Shannon, noisy channel: capacity = bandwidth × log2(1 + SNR), with SNR as a ratio.

### Nyquist or Shannon? Look for the noise

**1. What the problem gives**

A channel has a bandwidth of 1 MHz and an SNR of 63. Find a suitable bit rate and the number of levels. **Noise is mentioned, so Shannon comes first.** His formula gives the highest rate a noisy channel can have: B × log2(1 + SNR), with the bandwidth in hertz and the SNR as a plain ratio. Without a word about noise, you would use Nyquist alone.

**2. The ceiling**

Capacity = 10⁶ × log2(1 + 63) = 10⁶ × 6 = 6 Mbps. No choice of levels beats this.

**3. Choose a rate**

Right at the ceiling, errors are hard to avoid. Engineers stay below it, at 4 Mbps say.

**4. The levels**

Which number of levels gives 4 Mbps? Nyquist connects the two: bit rate = 2 × B × log2(L), where L is the number of levels. Put in what you know: 4 million = 2 × 1 million × log2(L). The bandwidth gives 2 million steps per second, so each step must carry 4 / 2 = 2 bits: log2(L) = 2. Two bits per step need 2² = 4 levels, so L = 4.

**5. If both are given**

Some problems give the levels and the SNR. Compute both rates; the smaller one is the limit. With 16 levels on this channel Nyquist says 8 Mbps and Shannon 6, so the answer is 6.

**Shannon says how fast the channel can go. Nyquist says how many levels reach that rate.**

Practice has this with new numbers: "Decibels, Nyquist and Shannon".

That settles the question of speed. Next, the sender has to decide what the signal looks like.

| Step | Work |
| --- | --- |
| Given | B = 1 MHz, SNR = 63 |
| Ceiling | Shannon: 10⁶ × log2(64) = **6 Mbps** |
| Choice | below it: **4 Mbps** |
| Levels | Nyquist: 4 = 2 × 1 × log2(L), so **L = 4** |
| Both | L = 16: Nyquist 8, Shannon 6, so **6 Mbps** |

| The problem says | Use | It answers |
| --- | --- | --- |
| noiseless, with levels | Nyquist | the bit rate |
| SNR as a ratio | Shannon | the highest possible rate |
| SNR in dB | SNR = 10^(dB / 10), then Shannon | the highest possible rate |
| SNR, and asks for levels | Shannon, then Nyquist | a rate, then the levels |

**Remember:** Noiseless with levels: Nyquist. SNR: Shannon. Both given: compute both and take the smaller.

### Quick check: Which limit answers it?

Choose the formula for each question, then answer the last one.

|  |  |
| --- | --- |
| A noiseless 4 kHz line with 8 levels: what is its bit rate? |  |
| A 3 kHz line with an SNR of 31: what is its highest bit rate? |  |
| A 2 MHz line, SNR 15, and the sender uses 32 levels: what is the highest reliable bit rate? |  |
| The last answer in Mbps |  |

**Answer:**

|  |  |
| --- | --- |
| A noiseless 4 kHz line with 8 levels: what is its bit rate? | **Nyquist** |
| A 3 kHz line with an SNR of 31: what is its highest bit rate? | **Shannon** |
| A 2 MHz line, SNR 15, and the sender uses 32 levels: what is the highest reliable bit rate? | **both, the smaller** |
| The last answer in Mbps | **8** |

Levels without noise: Nyquist. Noise without levels: Shannon. Both given: compute both. Nyquist 2 × 2 × 5 = 20, Shannon 2 × 4 = 8, so 8 Mbps.

### Quick check: A noisy line

A line has a bandwidth of 3 kHz and an SNR of 15. You raise the signal from 4 levels to 16. What happens to the highest rate the line can carry reliably?

- A. It doubles from 12 to 24 kbps, because log2(16) is twice log2(4)
- B. It stays at 12 kbps, because the noise sets the limit
- C. It stays at 45 kbps, because 3 kHz is multiplied by 15
- D. It falls to 6 kbps, because the levels are closer together

**Answer: B.** Capacity = 3000 × log2(1 + 15) = 3000 × 4 = 12 kbps. The number of levels does not appear in it.

## Line codes

### Choosing a voltage for 0 and for 1

The speed limit is known. Now the sender has to choose the signal itself. Turning a row of bits into a digital signal is line coding, or encoding. Turning it back at the receiver is decoding.

The simplest choice uses a voltage for 1 and no voltage for 0. In the figure, the bits 10110 become high, zero, high, high, zero. The voltage is never negative, so the code is unipolar. It holds its level for the whole bit and does not return to zero in the middle. Such codes are called NRZ, non-return-to-zero.

Press a bit to flip it and watch the wave.

**It is very simple, and hardly anyone uses it.** It wastes power, and it has two deeper problems. The next two slides show them.

*Figure: Tap a bit to flip it. Unipolar NRZ of 10110.*

**Remember:** Line coding turns bits into a digital signal. Unipolar NRZ: 1 is a positive voltage, 0 is zero volts.

### The wire stayed high. How many 1s was that?

The first of the two problems is counting. A receiver sees only a voltage. To cut it into bits it needs a clock that ticks once per bit, and no two clocks run at exactly the same speed.

This receiver's clock is a little fast. The sender sends eight 1s. The wire stays high the whole time, the ticks creep ahead of the bits, and the receiver reads nine. The voltage was perfect. The counting was wrong.

Press the second button. The clock is just as fast, but now the level changes every few bits. At each change a new bit must begin, so the receiver sets its clock right there. The error never has time to grow, and all eight bits are correct.

A signal with enough changes to keep the two clocks in step is self-synchronizing.

**First question for every line code: how long can the signal stay flat?**

*Figure: Two buttons. A clock one eighth too fast reads eight 1s as nine; on 10110001 each level change sets the clock right and all eight bits are read correctly.*

**Remember:** Receivers count bits with a clock and correct it at every level change. Long unchanged runs lose the count.

### What counts as high? The moving baseline

The second problem is the voltage itself. The signal lost some height in the cable, so the receiver does not know in advance how high a 1 will be.

It compares instead. It keeps the average of what arrived lately, the baseline. In this code, above it is a 1 and below it is a 0. With mixed bits the baseline stays near the middle.

Now send a long run of 1s. The average climbs after the signal, and the distance between them shrinks until a little noise can turn a 1 into a 0. This is baseline wandering.

An average that is not zero also means that the signal has a constant part, a frequency of 0, called the DC component. Many links, such as telephone lines, do not pass it, so the signal arrives out of shape.

**Second question for every line code: is it above zero as much as below?**

*Figure: Two buttons. The dashed baseline is the running average of the received signal: near the middle for mixed bits, close to the high level after a long run of 1s, so the distance for telling 1 from 0 almost disappears.*

**Remember:** Levels are judged against a running average. Long runs pull that baseline away. A nonzero average is a DC component.

### NRZ-L looks at the level, NRZ-I looks for a change

So we are looking for a code that changes often, and that is above zero as much as below. A polar code uses a positive and a negative voltage, so mixed bits average close to zero. The first two hold their level for the whole bit, so both are NRZ.

In NRZ-L the Level is the bit. A positive voltage, at the + line, is a 0. A negative one, at the − line, is a 1.

In NRZ-I the Inversion is the bit. At the start of each bit the level either flips, for a 1, or stays, for a 0. To draw it you need the level just before the first bit, here high.

Flip the second bit. In NRZ-L only that bit changes. In NRZ-I everything after it turns over, because each bit builds on the one before.

**A long run of 1s now changes in every bit under NRZ-I. A long run of 0s still does not.** NRZ-L loses the clock on both, and any flat run moves the baseline.

*Figure: Tap a bit to flip it. NRZ-L and NRZ-I of 01001110, NRZ-I starting high. Filled dot: inversion, a 1. Hollow dot: no inversion, a 0.*

**Remember:** NRZ-L: 0 is positive, 1 is negative. NRZ-I: 1 inverts the level at the start of the bit, 0 keeps it.

### Quick check: Draw four bits

The line was low (−) just before bit 1. Give the level of each bit in NRZ-I.

| Bit | 0 | 1 | 1 | 0 |
| --- | --- | --- | --- | --- |
| Level |  |  |  |  |

**Answer:**

| Bit | 0 | 1 | 1 | 0 |
| --- | --- | --- | --- | --- |
| Level | **−** | **+** | **−** | **−** |

In NRZ-I a 1 changes the level and a 0 keeps it: −, +, −, −.

### Put a change inside every bit

A long run of 0s still defeats NRZ-I. The level never changes, so the receiver loses count of the bits, and the baseline drifts away. The cure is to change the level inside every bit, whatever its value.

RZ, return-to-zero, does it with three levels. A 1 is positive and then returns to zero in the middle of the bit. A 0 is negative and then returns to zero.

Manchester needs only two levels. You met it on Ethernet. It moves in the middle of the bit, and the direction is the data: high to low is 0, low to high is 1.

Both give the receiver a tick in every bit. The two halves of a Manchester bit also cancel, one above zero and one below, so the baseline stays put and there is no DC component.

Press bits to make a run of 0s: the wave never goes flat. It never rests either. NRZ-L changes once per bit at most, Manchester can change twice.

**Manchester answers both questions and pays for it with extra changes.**

*Figure: Tap a bit to flip it. RZ and Manchester of 010011. Arrows mark the direction in the middle of each Manchester bit.*

**Remember:** RZ: 1 is + then 0, 0 is − then 0. Manchester: 0 goes high to low, 1 goes low to high, in the middle of the bit.

### Differential Manchester: ask about the start

Combine the two ideas, Manchester and NRZ-I. Keep a change in the middle of every bit for the clock, and put the data in a change or no change, like NRZ-I. That is Differential Manchester, used in token ring networks.

Here the middle says nothing about the bit. Look at the start of each bit. A change there means 0. No change means 1.

Draw it bit by bit. The line is high before the first bit. Bit 1 is a 0, so it drops to low at the start, then rises in the middle. Bit 2 is a 1, so it stays high across the boundary, then falls in the middle. Bit 3 is a 0, so it changes at the start, to high, and falls in the middle.

It resists noise better than Manchester, since a change is easier to detect than a direction, but it is more complicated.

**NRZ-I changes for a 1. Differential Manchester changes for a 0.** Mixing them up is the usual mistake.

*Figure: Tap a bit to flip it. Manchester and Differential Manchester of 010011, starting high. Filled dot: a change at the start, a 0. Hollow dot: no change, a 1.*

**Remember:** Differential Manchester: always a change in the middle. A change at the start means 0, no change at the start means 1.

### Quick check: Is there a change at the start?

Both codes change in the middle of every bit. Is there also a change at the start of this bit? Manchester: 0 goes high to low, 1 goes low to high.

| This bit | Manchester | Differential Manchester |
| --- | --- | --- |
| 1 after a 1 |  |  |
| 0 after a 1 |  |  |
| 0 after a 0 |  |  |

**Answer:**

| This bit | Manchester | Differential Manchester |
| --- | --- | --- |
| 1 after a 1 | **yes** | **no** |
| 0 after a 1 | **no** | **yes** |
| 0 after a 0 | **yes** | **yes** |

In Manchester the middle change carries the bit, and the start only gets the line ready for it. In Differential Manchester the start carries the bit: a change means 0.

### What do the extra changes cost?

**1. Two things to count**

Manchester never loses the clock, but its wave changes more often, and more changes need more bandwidth. How much more? To find out, count two things.

A data element is one bit: what you want to send. A signal element is the shortest flat piece of the wave: what travels on the wire.

Now ask: how many bits does one piece carry? Call that r. In case a, NRZ-L, one piece carries one bit, so r = 1.

**2. More pieces, or fewer**

Case b is Manchester. Every bit needs two pieces, so each piece carries half a bit: r = 1/2.

Case c has four levels. Each level can stand for two bits (00, 01, 10 or 11), so r = 2.

**3. Bits that share pieces**

Case d has three levels and uses three pieces together. That makes 3 × 3 × 3 = 27 different patterns. Four bits have 2 × 2 × 2 × 2 = 16 values. Two pieces would give only 3 × 3 = 9 patterns, too few, but 27 are enough. Four bits travel on three pieces: r = 4/3.

**4. Pieces per second**

The number of signal elements per second is the signal rate S, in baud. Divide the bit rate N by the bits each piece carries:

> S = N / r

Manchester at 1 Mbps: 1 ÷ 1/2 = 2 million pieces a second, 2 Mbaud.

**5. That is the most. The average is half**

When two neighbouring pieces have the same level, the wave does not change between them, and they join into one longer piece. So ordinary data needs fewer.

**The usual average is half of N / r.** In NRZ one piece carries one bit, so the most is N and the average N/2. In Manchester a piece carries only half a bit, so the most is 2 × N and the average N. Manchester needs twice the bandwidth.

*Figure: r = 1, 1/2, 2 and 4/3 bits per signal element.*

**Remember:** Signal rate: at most N / r baud, and half of that on average, with r the bits per signal element.

### AMI: silence and alternating pulses

Can a code balance the voltage without doubling the signal rate? The bipolar codes do it with three levels, at the N/2 of NRZ.

In AMI a 0 is zero volts. A 1 is a pulse, and the pulses take turns: positive, negative, positive. The name says so, alternate mark inversion, where "mark" is an old word for 1. Each pulse cancels the one before, so there is no DC component. This made AMI common on long-distance lines.

Pseudoternary swaps the roles. A 1 is zero volts, and the 0s alternate.

To draw either one, you need the last pulse before the first bit. Here it was negative, so the next one is positive.

**A long run of 1s changes in every bit, but a long run of 0s in AMI is a flat line at zero,** and the clock is lost again.

*Figure: Tap a bit to flip it. AMI and pseudoternary of 010010; the last pulse before was negative.*

**Remember:** AMI: 0 is zero volts, 1s alternate + and −. Pseudoternary: 1 is zero volts, 0s alternate.

### Somebody shows you a wave. Which code is it?

You now know the codes by their rules. The same rules let you go the other way, from a wave to the name of its code. The bits 0 1 0 1 0 1 1 0 0 1 are written above the wave on the right, but not the name of the code. Find it by crossing out the codes that do not fit.

**How many levels?** The wave uses three: above, below and zero. NRZ-L, NRZ-I and the two Manchester codes use only two. They are out. RZ, AMI and pseudoternary are left.

**Does anything happen in the middle of a bit?** No, every pulse lasts the whole bit. RZ always returns to zero in the middle, so RZ is out.

**Which bits are the pulses?** Every 0 lies on the zero line, and every 1 is a pulse. In pseudoternary it would be the other way around. So it is AMI.

**Check it:** in AMI the pulses must take turns. Here they go up, down, up, down, up. It fits.

The same bits in NRZ-L are easy to add below: every 0 is high and every 1 is low.

*Figure: 0101011001 in AMI (first pulse positive) and in NRZ-L; the student names the code by crossing out.*

**Remember:** Count the levels, look at the middle of a bit, then see which bit value makes the pulses.

### Quick check: Read a waveform

This NRZ-I signal was low just before bit 1. Which bits does it carry?

123456

- A. 001110
- B. 101001
- C. 010110
- D. 110001

**Answer: B.** Low to high: 1. Stays: 0. Falls: 1. Stays: 0. Stays: 0. Rises: 1. The bits are 101001.

### Quick check: A run of 1s

Which description fits a long run of 1s in Differential Manchester?

- A. A change at the start and in the middle of every bit
- B. A change only at the start of each bit, none in the middle
- C. No change at all until the next 0 arrives
- D. A change in the middle of every bit, none at the starts

**Answer: D.** The middle change is in every bit. A 1 has no change at its start.
