QB.push(
{"id": "B-ch3b-drill-1", "part": "a", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Find the codeword at the sender.</p>", "a": {"gen": "crcsend"}, "why": "Append zeros, divide, and put the remainder in their place."},
{"id": "B-ch3b-drill-2", "part": "b", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Check a received word.</p>", "a": {"gen": "crcrecv"}, "why": "A zero syndrome means accept."},
{"id": "B-ch3b-drill-3", "part": "c", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Calculate an Internet checksum.</p>", "a": {"gen": "checksum"}, "why": "Add the columns, add the last carry back, then take the complement."},
{"id": "B-ch3b-drill-4", "part": "d", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Encode a word, or correct one. New numbers goes back and forth between the two.</p>", "a": {"gen": "hamming"}, "why": "Each parity bit looks at its own positions."}
);
