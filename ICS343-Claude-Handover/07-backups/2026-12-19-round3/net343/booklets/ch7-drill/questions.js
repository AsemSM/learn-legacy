QB.push(
{"id": "B-ch7-drill-1", "part": "a", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Describe the block of one address.</p>", "a": {"gen": "block"}, "why": "Size, first address, last address."},
{"id": "B-ch7-drill-2", "part": "b", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Plan three unequal subnets.</p>", "a": {"gen": "vlsm"}, "why": "Largest first, from the lowest address."},
{"id": "B-ch7-drill-3", "part": "c", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Replace several routes with one.</p>", "a": {"gen": "aggregate"}, "why": "The sizes add up, and the prefix gets shorter."}
);
