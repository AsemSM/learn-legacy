QB.push(
{"id": "B-ch2-drill-1", "part": "a", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Draw two line codes for the same bits.</p>", "a": {"gen": "linedraw"}, "why": "Go bit by bit, and remember the level before."},
{"id": "B-ch2-drill-2", "part": "b", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Read the bits from a signal.</p>", "a": {"gen": "lineread"}, "why": "Look at the start or the middle of each bit, whichever the code uses."},
{"id": "B-ch2-drill-3", "part": "c", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Work out the numbers of a TDM link.</p>", "a": {"gen": "tdm"}, "why": "Frames each second, times bits in a frame."},
{"id": "B-ch2-drill-4", "part": "d", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Find the capacity and the number of levels.</p>", "a": {"gen": "limits"}, "why": "Shannon gives the limit, Nyquist gives the levels."}
);
