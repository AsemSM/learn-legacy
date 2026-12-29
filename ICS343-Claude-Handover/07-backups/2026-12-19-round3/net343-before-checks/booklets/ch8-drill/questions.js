QB.push(
{"id": "B-ch8-drill-1", "part": "a", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Fill the Dijkstra table.</p>", "a": {"gen": "dijkstra"}, "why": "The smallest cost joins, then its neighbors are checked again."},
{"id": "B-ch8-drill-2", "part": "b", "kind": "np-drill", "from": "new", "ansFrom": "ours", "prompt": "<p>Do one round of distance vector at router A.</p>", "a": {"gen": "dvround"}, "why": "Link plus claim for each neighbor, and keep the smaller."}
);
