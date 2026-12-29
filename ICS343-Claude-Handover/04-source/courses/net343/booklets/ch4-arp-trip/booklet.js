BOOKLET={
 "title": "A packet that has to leave the LAN",
 "intro": "Follow one packet from a host, through its router, to a server on another LAN. Who asks whom, and which addresses go where?",
 "booklet": {
  "system": "test-practice",
  "group": "Problem sets",
  "chapter": "ch4",
  "chip": "Problem set",
  "unit": "part",
  "label": "The problem",
  "hint": "kept open beside the parts",
  "ex": "Worked on paper, checked step by step",
  "key": "here",
  "order": 5,
  "views": [
   {
    "kind": "text",
    "title": "The network",
    "html": "<p>Two LANs, joined by router R.</p><table class=\"plain\"><tr><th>Interface</th><th>IP address</th><th>Link-layer address</th></tr><tr><td>Host H</td><td>10.2.3.40/24</td><td>02:00:00:00:00:40</td></tr><tr><td>R, on the LAN of H</td><td>10.2.3.1/24</td><td>02:00:00:00:00:01</td></tr><tr><td>R, on the LAN of S</td><td>10.2.8.1/24</td><td>02:00:00:00:00:81</td></tr><tr><td>Server S</td><td>10.2.8.15/24</td><td>02:00:00:00:00:15</td></tr></table><p>H sends one packet to S. All ARP tables are empty at the start. In the tables below write only the last byte of a link-layer address, for example 40.</p>"
   }
  ]
 }
};

/* Final exam scope (given by the course, 2026-12-21): Chapter 3 without 3.2.3 and 3.4, Chapter 4 only 4.1. These items teach or test what is outside it, so the page leaves them out. The items themselves stay in this file; delete an id from the list to bring it back. */
BOOKLET=null;
