BOOKLET={
 "title": "Through a switch, a router and a switch",
 "intro": "Follow one packet and note which addresses change at which box.",
 "booklet": {
  "system": "test-practice",
  "group": "Problem sets",
  "chapter": "ch6",
  "chip": "Problem set",
  "unit": "part",
  "label": "The problem",
  "hint": "kept open beside the parts",
  "ex": "Worked on paper, checked step by step",
  "key": "here",
  "order": 7,
  "views": [
   {
    "kind": "text",
    "title": "The network",
    "html": "<p>H is connected to switch X, X to router R, R to switch Y, and Y to server S.</p><table class=\"plain\"><tr><th>Interface</th><th>IP address</th><th>Link-layer address ends in</th></tr><tr><td>H</td><td>192.168.7.20/24</td><td>20</td></tr><tr><td>R, toward X</td><td>192.168.7.1/24</td><td>71</td></tr><tr><td>R, toward Y</td><td>192.168.9.1/24</td><td>91</td></tr><tr><td>S</td><td>192.168.9.50/24</td><td>50</td></tr></table><p>H sends one packet to S. All ARP tables already know what they need.</p>"
   }
  ]
 }
};
