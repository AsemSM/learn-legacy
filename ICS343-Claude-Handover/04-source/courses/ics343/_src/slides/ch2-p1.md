# ch2-p1 (261-Ch02-PHY-P1.pdf, 37 pages)

## s01
Physical Layer (Part 1) 
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair
These slides are based on:
Chapter 2, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks

## s02
Outline
 Introduction to physical layer
 Analog and Digital Signals 
 Analog Signal Characteristics
 Signal Decomposition in Frequency Domain
 Signal Impairments 
 Digital Signal Characteristics 
ICS 343: Forouzan-6E-Chapter 3
2

## s03
Introduction
 Physical layer is the only layer that deals with the physical 
connectivity of two different stations. 
 This layer defines the hardware equipment, cabling, wiring, 
frequencies, pulses used to represent binary signals, etc.
 Physical layer provides its services to the Data-link layer. 
 Data-link layer hands over frames to the physical layer
 Physical layer converts them to signals, which represent binary data
 These signals are then sent over the wired or wireless media
ICS 343: Forouzan-6E-Chapter 3
10.3.5-3

## s04
Communication at the Physical Layer
 Alice and Bob need to 
exchange data, 
communication at the 
physical layer means 
exchanging signals. 
 The physical layer 
converts the data to 
signals and transmits it.
 Both data and the signals 
that represent them can 
be either analog or digital
in form.
ICS 343: Forouzan-6E-Chapter 3
10.3.5-4

## s05
Activity
 What are the differences between analog and digital signals?
ICS 343: Forouzan-6E-Chapter 3
10.3.5-5

## s06
Analog and Digital Data
 Data can be analog or digital. 
 Analog data refers to information that is continuous. 
 Digital data refers to information that has discrete states. 
 For example: 
 An analog clock that has hour, minute, and second hands 
gives information in a continuous form. The movements of 
the hands are continuous. 
 A digital clock that reports the hours and the minutes will 
change suddenly from 8:05 to 8:06 (i.e., discrete).
ICS 343: Forouzan-6E-Chapter 3
10.3.5-6

## s07
Analog and Digital Signals
 Like the data they represent, signals can be either analog or digital. 
 Analog signal: has infinitely many levels of intensity over a period of time. 
 Digital signal: on the other hand, can have only a limited number of defined values
 Although each value can be any number, it is often as simple as 1, 0, and -1.
ICS 343: Forouzan-6E-Chapter 3
10.3.5-7

## s08
Periodic and Nonperiodic
 Both analog and digital signals can take one of two forms: 
 Periodic 
 Nonperiodic 
 A periodic signal completes a pattern within a measurable time 
frame, called a period, and repeats that pattern over subsequent 
identical periods.
 The completion of one full pattern is called a cycle. 
 A nonperiodic signal changes without a pattern or cycle that repeats 
over time.
 In data communications, we commonly use: 
 Periodic analog signals
 Nonperiodic digital signals
ICS 343: Forouzan-6E-Chapter 3
10.3.5-8

## s09
Periodic Analog Signals
 Periodic analog signals can be 
classified as 
 Simple
 Composite 
 A simple periodic analog signal, a 
sine wave, cannot be decomposed
into simpler signals. 
 A composite periodic analog signal is 
composed of multiple sine waves.
Note: cosine wave is sine wave shifted 90o
ICS 343: Forouzan-6E-Chapter 3
10.3.5-9

## s10
Sine Wave
 The most fundamental form of a periodic analog signal 
 When visualized, its change over the course of a cycle is smooth and 
consistent, a continuous, rolling flow. 
 Each cycle consists of a single arc above the time axis followed by a 
single arc below it.
 A sine wave is comprehensively defined by its: 
 Amplitude 
 Frequency 
 Phase 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-10

## s11
Two Signals with Two Different Amplitudes
The peak amplitude of a signal is the absolute value of its highest intensity, proportional to the 
energy it carries. For electric signals, peak amplitude is normally measured in volts (or Amps or Watts)
ICS 343: Forouzan-6E-Chapter 3
10.3.5-11

## s12
Phase
 The term phase, or phase shift, describes the position of the 
waveform relative to time 0. 
 If we think of a wave as something that can be shifted backward or 
forward along the time axis, 
phase describes the 
amount of that shift. 
 It indicates the status of 
 the first cycle.
ICS 343: Forouzan-6E-Chapter 3
10.3.5-12

## s13
Example
Phase is measured in degrees or radians [360º is 2π rad; 
1º is 2π/360 rad, and 1 rad is 360/(2π)].
ICS 343: Forouzan-6E-Chapter 3
10.3.5-13

## s14
Two Signals with Same Amplitude & Phase, but Different 
Frequencies
ICS 343: Forouzan-6E-Chapter 3
10.3.5-14

## s15
Wavelength
 Wavelength is another characteristic of a signal traveling through a 
transmission medium. 
 Wavelength binds the frequency of a simple sine wave to the 
propagation speed of the medium.
 Wavelength = propagation speed * period
The wavelength is the 
distance a simple signal can 
travel in one period. 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-15

## s16
Time and Frequency Domains
 A sine wave is comprehensively defined by its amplitude, frequency, 
and phase. 
 We have been showing a sine wave by using what is called a time 
domain plot. 
 The time-domain plot 
 shows changes in 
 signal amplitude with 
 respect to time (it is 
 an Amplitude-vs-Time 
 plot). 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-16

## s17
Time- & Frequency-Domains of Three Sine Waves
ICS 343: Forouzan-6E-Chapter 3
10.3.5-17

## s18
Composite Signals
 So far, we have focused on simple sine waves. 
 Simple sine waves have some applications in daily life, e.g. we can 
send a single sine wave to carry electric energy from one place to 
another. 
 Examples
1. the power company sends a single sine wave with a frequency of 
60 Hz to distribute electric energy to houses and businesses 
2. we can use a single sine wave to send an alarm to a security 
center when a thief opens a door or window in the house. 
In the first case, the sine wave is carrying energy. 
In the second, the sine wave is a signal of danger.
ICS 343: Forouzan-6E-Chapter 3
10.3.5-18

## s19
A Composite Periodic Signal
any composite signal is a combination of
simple sine waves with different frequencies, amplitudes, and phases
ICS 343: Forouzan-6E-Chapter 3
10.3.5-19

## s20
Decomposition of Composite Periodic Signal in Time 
and Frequency Domains
ICS 343: Forouzan-6E-Chapter 3
10.3.5-20

## s21
The time and frequency domains of a nonperiodic signal
In a time-domain representation of this composite signal, there are an infinite number of simple 
sine frequencies. Although the number of frequencies in a human voice is infinite,. A normal 
human being can create a continuous range of frequencies between 0 and 4 kHz
ICS 343: Forouzan-6E-Chapter 3
10.3.5-21

## s22
Bandwidth
 The range of frequencies contained in a composite signal is its bandwidth. 
 The bandwidth is normally a difference between two numbers. 
 For example, if a composite signal contains frequencies between 1000 and 
5000, its bandwidth is 5000 − 1000, or 4000.
frequencies are
continuous. 
all integer frequencies 
between 1000 and 5000 
(1000, 1001, 1002,
ICS 343: Forouzan-6E-Chapter 3
10.3.5-22

## s23
Example 1
ICS 343: Forouzan-6E-Chapter 3
10.3.5-23

## s24
Example 2
ICS 343: Forouzan-6E-Chapter 3
10.3.5-24

## s25
Example 3
ICS 343: Forouzan-6E-Chapter 3
10.3.5-25

## s26
Transmission Impairment
 Signals travel through transmission media, which are not perfect. 
 The imperfection causes signal impairment. 
 This means that the signal at the beginning of the medium is not the same as 
the signal at the end of the medium. 
 What is sent is not what is received. 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-26

## s27
Attenuation
 Attenuation means a loss of energy. 
 When a signal, simple or composite, travels through a medium, it 
loses some of its energy in overcoming the resistance of the medium. 
 That is why a wire carrying electric signals gets warm, if not hot, after a 
while. 
 Some of the electrical energy in the signal is converted to heat. 
 To compensate for this loss, amplifiers are used to amplify the signal. 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-27

## s28
Distortion
 Distortion means that the signal changes its form or shape. 
 Distortion can occur in a composite signal made of different 
frequencies. 
 Each signal component has its own propagation speed through a 
medium and, therefore, its own delay in arriving at the final 
destination. 
 Differences in delay may create a difference in phase if the delay is not 
exactly the same as the period duration. 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-28

## s29
Noise
 Noise is another cause of impairment. 
 Several types of noise, such as thermal noise, induced noise, 
and crosstalk, may corrupt the signal. 
 Thermal noise is the random motion of electrons in a wire, which creates 
an extra signal not originally sent by the transmitter. 
 Induced noise comes from sources such as motors. 
 Crosstalk is the effect of one wire on the other.
ICS 343: Forouzan-6E-Chapter 3
10.3.5-29

## s30
Digital Signals
 In addition to being represented by an analog signal, information can also be 
represented by a digital signal. 
 For example, a bit value 1 can be encoded as a positive voltage and a 0 as 
zero voltage. 
 A digital signal can have more than two levels. 
 In this case, we can send more than 1 bit for each level. 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-30

## s31
Two digital signals: one with two signal levels and the 
other with four signal levels
ICS 343: Forouzan-6E-Chapter 3
10.3.5-31

## s32
Bit Rate
 Most digital signals are nonperiodic, and thus period and frequency are not 
appropriate characteristics. 
 Another term—bit rate (instead of frequency)—is used to describe digital 
signals. 
 The bit rate is the number of bits sent in 1s, expressed in bits per second (bps). 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-32

## s33
Two digital signals: one with two signal levels and the 
other with four signal levels
ICS 343: Forouzan-6E-Chapter 3
10.3.5-33

## s34
Example
ICS 343: Forouzan-6E-Chapter 3
10.3.5-34

## s35
Bit Length
 We discussed the concept of the wavelength for an analog signal.
 We can define something similar for a digital signal: the bit length. 
 The bit length is the distance one bit occupies on the transmission medium.
 Bit length = propagation speed x bit duration
ICS 343: Forouzan-6E-Chapter 3
10.3.5-35

## s36
Data Rate Limit 
 A very important consideration in data communications is how fast we can 
send data, in bits per second, over a channel. 
 Data rate depends on three factors:
 The bandwidth available
 The level of the signals we use
 The quality of the channel (the level of noise)
 Noiseless Channel: Nyquist Bit Rate
 Noisy Channel: Shannon Capacity
ICS 343: Forouzan-6E-Chapter 3
10.3.5-36

## s37
Example
 We have a channel with a 1-MHz bandwidth. The SNR for this channel is 63. What are 
the appropriate bit rate and signal level?
◼ Ans.
◼ Use Shannon formula to find the upper limit
◼ For better performance, we choose something lower, e.g. 4 Mbps
◼ Use the Nyquist formula to find the number of signal levels
ICS 343: Forouzan-6E-Chapter 3
10.3.5-37