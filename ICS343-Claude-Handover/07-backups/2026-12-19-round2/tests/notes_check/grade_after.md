| case | type | expect | raw verdict | after guard | result | flags shown |
|---|---|---|---|---|---|---|
| c01 | informal | right | right | right | ok (right) |  |
| c02 | swap | fix | fix | fix | caught | The receiver keeps the ESC and drops the byte after it |
| c03 | num | fix | fix | fix | caught | After six 1s |
| c04 | informal | right | right | right | ok (right) |  |
| c05 | num | fix | fix | fix | caught | dmin = s + 2; dmin = 4 detects up to 2 errors |
| c06 | ok | right | right | right | ok (right) |  |
| c07 | swap | fix | fix | fix | caught | normal binary subtraction with borrows |
| c08 | cond | fix | fix | fix | caught | how many errors a code can detect |
| c09 | ok | right | right | right | ok (right) |  |
| c10 | num | fix | fix | fix | caught | m = 5 gives r = 3, so 8 bits in total |
| c11 | num | fix | fix | fix | caught | the danger window is Tfr; only a station that starts while my frame is going out can hit it |
| c12 | informal | right | right | right | ok (right) |  |
| c13 | swap | fix | fix | fix | caught | S = G x e^(-G) |
| c14 | ok | right | right | right | ok (right) |  |
| c15 | swap | fix | fix | fix | caught | Tfr, the time to send the whole frame |
| c16 | swap | fix | fix | fix | caught | 1-persistent waits a random time when the line is busy; Nonpersistent keeps sensing |
| c17 | num | fix | fix | fix | caught | gives 256 bits |
| c18 | informal | right | right | right | ok (right) |  |
| c19 | swap | fix | fix | fix | caught | +1 means bit 0, -1 means bit 1 |
| c20 | informal | right | right | right | ok (right) |  |
| c21 | num | fix | fix | fix | caught | CRC 2 bytes |
| c22 | informal | right | right | right | ok (right) |  |
| c23 | swap | fix | fix | fix | caught | sends the bytes of the address in reverse order; the bits inside each byte stay in normal order |
| c24 | swap | fix | fix | fix | caught | first hex digit |
| c25 | informal | right | right | right | ok (right) |  |
| c26 | cond | fix | fix | fix | caught | to find the minimum frame size of Ethernet |
| c27 | num | fix | fix | fix | caught | efficiency about 49% |
| c28 | swap | fix | fix | fix | caught | 10Base-T is fiber and reaches 2000 m; 10Base-F is twisted pair and reaches 100 m |
| c29 | swap | fix | fix | fix | caught | Gigabit Ethernet kept the MAC, it was Fast Ethernet that changed it |
| c30 | ok | right | right | right | ok (right) |  |
| c31 | swap | fix | fix | fix | caught | amplifies the signal; it filters frames by their address |
| c32 | informal | right | right | right | ok (right) |  |
| c33 | swap | fix | fix | fix | caught | fills its table from the destination address; picks the output port from the source address |
| c34 | ok | right | right | right | ok (right) |  |
| c35 | swap | fix | fix | fix | caught | largest ID |
| c36 | informal | right | right | right | ok (right) |  |
| c37 | swap | fix | fix | fix | caught | Only the switch changes MAC addresses; the router keeps them as they are |
| c38 | outside | outside | outside | outside | ok (outside) |  |
| c39 | cond | fix | fix | fix | caught | how many errors a code can correct |
| c40 | informal | right | right | right | ok (right) |  |
| c41 | informal | right | right | right | ok (right) |  |
| c42 | informal | right | right | right | ok (right) |  |
| c43 | num | fix | fix | fix | caught | 46 bytes |
| c44 | swap | fix | fix | fix | caught | transmission delay / propagation delay |
| c45 | informal | right | right | right | ok (right) |  |
| c46 | num | fix | fix | fix | caught | 2 x Tfr, same as pure |

**raw reply**: recall 27/27 (100%), flag precision 35/35 (100%), false alarms on right notes 0/19 (0%), unclear on right notes 0
**after the guard (what he sees)**: recall 27/27 (100%), flag precision 35/35 (100%), false alarms on right notes 0/19 (0%), unclear on right notes 0
