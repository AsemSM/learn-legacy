# net-route: routing engine and figures

`use('net-route')`. Engine (pure, node): `_verify/test.js` runs the slides' examples, homework 3, published odd answers and 200 random graphs against Floyd-Warshall. A graph is `'A-B 2, B-C 5'` or `{nodes, edges, pos:{A:[x,y]}}`; ready ones: `G7` (slides), `GH` (homework 3), `GX` (slides' second), `G4` (book 8.41).
- `dijkstra(G, root, {order})` rows with D, P, changed, calc; ties alphabetical, or checks a given order. `tree`, `table`, `allPaths`, `pathCost`.
- `bellman(G,x,y,claims)`, `dvInit`, `dvRounds(G,{mode,dests,inf})` frozen rounds, `failure(G,'A-C',{dests})`, `receive` one message (rule `slide` or `rip`), `messages` a script, `advertise(state,x,v,'plain'|'split'|'poison')`, `countToInfinity`.
- `lsdb`, `lsp`, `flood`, `pvInit/pvReceive/pvStable(G,{E:['C']})`, `ripReceive`, `netTables(nets,costs)`, `ibgp(n)`, `bgpBest`.

Figures: `figure(host,{G:'G7', treeOf:'A' | root, tree, ten, alt, cut, next, costs, noCost, max, html})`, also as a question's `fig:{sys:'net-route',...}`; `html(opts)` gives the same as a string (checks). `show:'graphs'` with `list` = small pictures, `show:'chain'` = N1 to N4 with routers, `show:'internet'` = the four ASs (`sessions`, `hot` one path, `arrows` any list of [from,to], `now`).
Slides: `dijkstraFig(host,{G,from})`, `vectorsFig`, `failFig(host,{G,link,dest})`, `board(host,{G,html,over,stack,state})`, `bar` + `wire` (one kind of control), `tab`. For worked solutions: `dijkstraTable(G,from)`, `failTable({G,link,dest})`.
Never name an option `src`: the public build strips that key.
