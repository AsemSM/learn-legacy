Chapter 2
PRACTICE SET
Answers to Questions
Q2-1.	The period of a signal is the inverse of its frequency and vice versa: T= 1/f and f = 1/T.
Q2-3. 	Fourier series gives the frequency domain of a periodic signal; Fourier analysis gives the frequency domain of a nonperiodic signal.
Q2-5. 	Baseband transmission means sending a signal without modulation using a low-pass channel. Broadband transmission means to modulate signal using a band-pass channel.
Q2-7. 	The Nyquist theorem defines the maximum bit rate of a noiseless channel.
Q2-9. 	A fiber-optic cable uses light (very high frequency). Since f is very high, the wavelength, which is  = c / f, is very low.
Q2-11.	The frequency domain of a voice signal is normally continuous because voice is a nonperiodic signal.
Q2-13.	This is baseband transmission because no modulation is involved.
Q2-15. 	The amplitude measures the value of a signal at any time.
Q2-17. 	Attenuation and noise are two causes of transmission impairment.
Q2-19. 	This is baseband transmission because no modulation is involved.
Q2-21. 	Fourier series gives the frequency domain of a periodic signal; Fourier analysis gives the frequency domain of a nonperiodic signal.
Q2-23. 	Line coding is the example of digital-to-digital conversion.
Q2-25. 	We can say that the most susceptible technique is ASK because the amplitude is more affected by noise than the phase or frequency.
Q2-27. 	FDM and WDM are used to combine analog signals; the bandwidth is shared. TDM is used to combine digital signals; the time is shared.
Q2-29. 	The transmission media is located beneath the physical layer and controlled by the physical layer.
Q2-31. 	The three major categories of guided media are twisted-pair, coaxial, and fiber-optic cables.
Q2-33. 	Omni-directional wave sends signal in all directions.
Q2-35. 	A data element is the smallest entity that can represent a piece of information (a bit). A signal element is the shortest unit of a digital signal. Data elements are what we need to send; signal elements are what we can send. Data elements are being carried; signal elements are the carriers.
Q2-37. 	We can say that the most susceptible technique is ASK because the amplitude is more affected by noise than the phase or frequency.
Q2-39.
a. 	AM changes the amplitude of the carrier
b. 	FM changes the frequency of the carrier
c. 	PM changes the phase of the carrier
Q2-41. 	Multiplexing is the set of techniques that allows the simultaneous transmission of multiple signals across a single data link.
Q2-43. 	FDM and WDM are used to combine analog signals; the bandwidth is shared. TDM is used to combine digital signals; the time is shared.
Q2-45.	Guided media have physical boundaries, while unguided media are unbounded.
Q2-47. 	Twisting ensures that both wires are equally, but inversely, affected by external influences such as noise.
Q2-49. 	We can mention three advantages of optical fiber cable over twisted-pair and coaxial cables: noise resistance, less signal attenuation, and higher bandwidth.
Answers to Questions
P2-1.
| 	T  1 / f 	T  1 / f T  1 / f | 		 1 / (24 Hz)	 0.0417 s	 41.7 ms 		 1 / (8 MHz)	 0.000000125 s	 0.125 ms 		 1 / (140 kHz)	 7.14  10–6 s	 7.14 ms |
P2-3.
90 degrees ( radians)
0 degrees ( radians)
90 degrees ( radians) (Note that it is the same wave as in part a.)
P2-5. 	We know the bandwidth is 2000. The highest frequency must be 100 + 2000 = 2100 Hz. See Figure 2.2.
Figure 2.2  Solution to Problem P2-5
 [image] 
P2-7.
a. 	bit rate = 1/ (bit duration) = 1 / (0.001 s) = 1000 bps = 1 Kbps
b. 	bit rate = 1/ (bit duration) = 1 / (2 ms) = 500 bps
c. 	bit rate = 1/ (bit duration) = 1 / (20 s/10) = 1 / (2 s) = 500 Kbps
P2-9.	The signal is periodic, so the frequency domain is made of discrete frequencies with the bandwidth of 30 − 10 = 20 kHz. See Figure 2.3.
Figure 2.3  Solution to Problem P2-9
 [image] 
P2-11.
a. 	Using the first harmonic, data rate = 2 × 6 MHz = 12 Mbps
b. 	Using three harmonics, data rate = (2 × 6 MHz) /3 = 4 Mbps
c. 	Using five harmonics, data rate = (2 × 6 MHz) /5 = 2.4 Mbps
P2-13. 	We have dB = log10 (P2/P1).
	– 10 = 10 log10 (P2 / 5)  log10 (P2 / 5) = 1  (P2 / 5) = 101  P2 = 0.5 W
P2-15. 	The bandwidth of the channel in bits is Wb and the size of the frame is N bits; it takes t = Wb / N seconds to send out the frame. In this case we have
	t = 100,000 bits / 5 Kbps = 20 s
P2-17. 	Each cycle moves the front of the signal  meter ahead (definition of the wavelength). In this case, we have
	1 m × 1000 = 1000 m = 1 mm
P2-19. 	The file contains 2,000,000 × 8 = 16,000,000 bits.
a. 	With a 56-Kbps channel, it takes 16,000,000/56,000 = 289 s  5 minutes.
b. 	With a 1-Mbps channel, it takes 16,000,000/1,000,000 = 16 s.
P2-21. 	We have
SNR = (200 mW) / (10  2  W) = 10,000 
SNRdB = 10 log10 SNR = 10 log1010000 = 40
P2-23. 	We can approximately calculate the capacity as
a. 	C = B × (SNRdB /3) = 20 KHz × (40 /3) = 267 Kbps
b. 	C = B × (SNRdB /3) = 200 KHz × (4 /3) = 267 Kbps
c. 	C = B × (SNRdB /3) = 1 MHz × (20 /3) = 6.67 Mbps
P2-25.	We can use the approximate formula
	C = B  (SNRdB /3) or SNRdB = (3  C) / B
	We can say that the minimum of SNRdB is
	SNRdB = 3  100 Kbps / 4 KHz = 75
	This means that the minimum
	SNR = 10 SNRdB/10 = 107.5  31,622,776
P2-27. 	The bit duration is the inverse of the bandwidth. We have
	(bit length) = (propagation speed)  (bit duration)
a. 	Bit length = (2 ×108 m) × [(1 / (1 Mbps)] = 200 m. This means a bit occupies 200 meters on a transmission medium.
b. 	Bit length = (2 × 108 m) ×  [(1 / (10 Mbps)] = 20 m. This means a bit occupies 20 meters on a transmission medium.
c. 	Bit length = (2 × 108 m) ×  [(1 / (100 Mbps)] = 2 m. This means a bit occupies 2 meters on a transmission medium.
P2-29.
a. 	The output stream is 01010 11110 11110 11110 11110 01001.
b. 	The maximum length of consecutive 0s in the input stream is 21.
c. 	The maximum length of consecutive 0s in the output stream is 2.
P2-31.
a. 	The number of bits per sample and the bit rate are
		nb = log21024 = 10 bits/sample 	N = 400 KHz × 10 = 4 Mbps
b. 	The value of nb = 10. We can easily calculate the value of SNRdB
		SNRdB = 6.02 = nb + 1.76 = 61.96
c. 	The value of nb = 10. The minimum bandwidth can be calculated as
			BPCM = nb × Banalog = 10 × 200 KHz = 2 MHz
P2-33.	We can first calculate the sampling rate (fs) and the number of bits per sample (nb)
		fmax = 0 + 4 = 4 KHz		fs = 2  4 = 8000 sample/s
	We then calculate the number of bits per sample.
		nb = 30000 / 8000 = 3.75
	We need to use the next integer nb = 4. The value of SNRdB is
		SNRdB = 6.02   nb + 1.72   = 25.8
P2-35.	We use the formula N = r × S, but first we need to calculate the value of r for each case.
| a.   r  log22 | = 1 |  | N  (1)  (1000 bps) |  1000 bps |
| b.   r = log22 | = 1 |  | N  (1)  (1000 bps) |  1000 bps |
| c.   r = log22 | = 1 |  | N  (1)  (1000 bps) |  1000 bps |
| d.   r  log216 | = 4 |  | N  (4)  (1000 bps) |  4000 bps |
P2-37.	The number of points define the number of levels, L. The number of bits per baud is the value of r. Therefore, we use the formula r = log2L for each case.
a. 	log22		= 1
b. 	log24		= 2
c.	log216		= 4
d. 	log21024	= 10
P2-39.	We use the formula N = [1/(1 + d)]  r  B, but first we need to calculate the value of r for each case.
| a.   r = log22 = 1 |  | N [1/(1 + 0)]  1  (4 KHz) |  4 kbps |
| b.   r = log24 =2 |  | N  [1/(1 + 0)]  2  (4 KHz) |  8 kbps |
| c.   r = log216 = 4 |  | N  [1/(1 + 0)]  4  (4 KHz) |  16 kbps |
| d.   r = log264 = 6 |  | N  [1/(1 + 0)]  6  (4 KHz) |  24 kbps |
P2-41.	To multiplex 10 voice channels, we need nine guard bands. The required bandwidth is then B = (4 KHz) × 10 + (500 Hz) × 9 = 44.5 KHz
P2-43.
a. 	BAM = 2 × B = 2 × 5					= 10 KHz
b. 	BFM = 2 × (1 + β) × B = 2 × (1 + 5) × 5 		= 60 KHz
c. 	BPM = 2 × (1 + β) × B = 2 × (1 + 1) × 5 		= 20 KHz
P2-45. 	The delay = distance / (propagation speed). Therefore, we have:
a. 	Delay = 10/(2  108) = 0.05 ms
b. 	Delay = 100/(2  108) = 0.5 ms
c. 	Delay = 1000/(2  108) = 5 ms
P2-47. 	Each signal is a simple signal in this case. The bandwidth of a simple signal is zero. So the bandwidth is the same for both signals.
P2-49. 	We use the formula N = r × S, but first we need to calculate the value of r for each case.
		a. 	r = log22 	= 1 	 	N = (1) × (1000 bps) 		= 1000 bps
		b. 	r = log22 	= 1 	 	N = (1) × (1000 bps) 		= 1000 bps
		c. 	r = log216 	= 4 	  	N = (4) × (1000 bps)		= 4000 bps
		P2-51. 	The number of points define the number of levels, L. The number of bits per baud is the value of r. Therefore, we use the formula r = log2L for each case.
	a. 	log22		= 1
	b. 	log24 		= 2
	c. 	log216 		= 4
	d. 	log21024 	= 10
P2-53.	The second choice, fs = 2f, which is the Nyquist rate, can create the original signal.