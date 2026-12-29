# rev: notes on the 52 midterm questions

All 52 kept, every key checked against the decks (ch1, ch9, ch10). No wrong key. Reworded, because the original wording misleads:
- Q16: "the client contacts each server": on the slide (ch10-3 s18) it is the local server that does. Now "the side that is looking for the address".
- Q25: says packet 1 and ACK(2) are lost. When packet 1 is lost, a Go-Back-N receiver never sends ACK 2. The sentence was dropped; the key (1, 2, 3, 4) stands. "Packet 0 only" became "Packets 0, 1, 2, 3, 4".
- Q50: "limits the size of the receiver's buffer": flow control does not limit the buffer, it keeps the sender from overflowing it.
- Q39: "error control" is now "error control with resending", since UDP does have a checksum. Q9: "on a link" added.
- Q26, Q33: the message is shown as a listing. Q19: the diagram was redrawn. Q31, Q37, Q49: one far-off option replaced by a real slip.
Decks: ch9-3 s78 to s81 write "Taho"; the usual spelling is Tahoe.
