# net-line: line codes, multiplexing, capacity

`var NL=use('net-line')`. Levels are 1, 0, -1; a waveform is a list of HALF-bit levels (two per bit). Rules: `ICS343-CONVENTIONS.md`.
Codes: `unipolar nrzl nrzi rz manchester dmanchester ami pseudo`. Test: `node systems/net-line/_verify/engine.test.js`.

## Engine (each returns the steps or the numbers)
- `encode({code,bits,start?,last?})` -> `{levels, steps:[{i,bit,h:[a,b],why}], changes}`. `start` = level just before bit 1 (NRZ-I, Differential Manchester; default 1, high). `last` = last pulse before bit 1 (AMI, pseudoternary; default -1).
- `decode({code,levels,perBit?,start?,last?})` -> `{bits, steps, errors}`; `identify({bits,levels,perBit})` -> codes that fit; `check({code,bits,start,last,answer})` -> `{ok, first, tag, why}`.
- `signalRate({N,code}|{N,r,c})`, `enc4b5b({bits})`, `dec4b5b({bits})`, `runZero(bits)`.
- `tdm({n,rate,unit,framing}|{rates,unit,framing})` -> `{frameRate, frameTime, frameBits, linkRate, inputUnit, outputSlot}`; `slotFrames({inputs,slots})` (synchronous and statistical); `fdm({n,b,guard,from})`.
- `nyquist({B,L}|{B,rate})`, `shannon({B,snr|snrdb})`, `dB(ratio)`, `ratio(dB)`, `wavelength({v,f})`, `bitLength({v,N})`, `period({f|T})`, `bandwidth({f:[..]}|{lo,hi})`, `phase({cycle})`.

## Figures (drawn at the real width; open complete)
Slide hook: `NL.waves(document.getElementById('ch4-man'), {...})`. Practice item: `fig:{sys:'net-line', kind:'waves', ...}`. Common: `max`, `title` (aria), `caption`, `legend`.
```js
// Manchester, the figure Ethernet needs. Tap a bit to flip it (flip:true is its one control). mid:true puts an arrow on each middle change.
NL.waves(host,{bits:'010011',traces:[{code:'manchester',mid:true}],flip:true,max:560})
NL.waves(host,{bits:'010011',traces:[{code:'manchester'},{code:'dmanchester',start:1}]})  // two codes on one ruler
NL.waves(host,{hide:true,numbers:true,traces:[{levels:[1,0,-1],perBit:true,name:''}]})    // a waveform to decode, bits hidden
// flat:true prints each trace's longest stretch without a change beside its name
// upto:3 draws only the first 3 bits; a trace's answer:'1001' prints the decoded bits under it (key ans:<id>)
NL.multi(host,{signals:[{n:4,levels:[3,2,1,1,0,0,0,2],labels:['11','10','01','01','00','00','00','10'],note:'16 bits in 1 s'}]})
NL.sine(host,{T:1,rows:[{name:'6 Hz',parts:[{A:5,f:6,ph:0}],peak:'5 V',period:'T = 1/6 s',second:'1 s'}]})  // square:f adds the dashed square wave; each:true draws parts apart
NL.spectrum(host,{lines:[[100,10],[300,10]],unit:'Hz',peak:'10 V',bw:'200 Hz'})           // or area:[[40,0],[140,20],[240,0]]
NL.bands(host,{n:5,b:100,guard:10})                                                       // from:20 prints the edges
NL.tdm(host,{inputs:[{name:'A',units:['A1','A2']},...],T:'T',slot:'T/3',framing:[1,0,1],stat:true})
```
Link keys (`data-ln`): waves `tr:<code>`, `bit:n` (column), `b:n` (the digit), `st:n`, `inv`, `noinv`, `mid:n`; sine `wave:n part:n peak:n period:n second:n shift:n`; spectrum `f:<f> bw area`; bands `ch:n guard total`; tdm `u:A1 src:n frame:n slot:f,i fb empty`.

## Answer kind `nl-wave`
`{kind:'nl-wave', prompt, a:{code:'manchester', bits:'010011', start?:1|-1, last?:1|-1}, steps:[...optional...], why}`. Tap, drag or arrow keys set half bits (whole bits for codes that hold a level). It names the first wrong bit and the slip; the right waveform with one reason per bit is added as the last worked step. Works in `questions.js` and in problem sets (needs `test-practice`).
