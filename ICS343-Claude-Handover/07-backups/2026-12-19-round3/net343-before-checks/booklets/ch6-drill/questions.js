QB.push(
{"id": "B-ch6-drill-1", "part": "a", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Run the switch, frame by frame.</p>", "a": {"gen": "learntable"}, "why": "Look up the destination, learn the source."},
{"id": "B-ch6-drill-2", "part": "b", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Find the root, the hops and the blocked cables.</p>", "a": {"gen": "sptree"}, "why": "Smallest ID, shortest paths, join, block the rest."},
{"id": "B-ch6-drill-3", "part": "c", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Count the domains and follow a frame from A.</p>", "a": {"gen": "domains"}, "why": "A switch ends a collision domain, a router ends a broadcast domain."},
{"id": "B-ch6-drill-4", "part": "d", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Say which ports each frame leaves by.</p>", "a": {"gen": "vlanports"}, "why": "A frame never leaves its VLAN on a switch."}
);
