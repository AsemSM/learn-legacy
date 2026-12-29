BOOKLET={
 "title": "VLANs on two switches",
 "intro": "Two switches, three VLANs, one trunk. Decide where each frame goes and what it carries.",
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
  "order": 8,
  "views": [
   {
    "kind": "text",
    "title": "The network",
    "html": "<table class=\"plain\"><tr><th>Port</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>Switch X</td><td>VLAN 1</td><td>VLAN 1</td><td>VLAN 2</td><td>VLAN 3</td><td>VLAN 2</td><td>trunk</td></tr><tr><td>Switch Y</td><td>VLAN 2</td><td>VLAN 1</td><td>VLAN 3</td><td>VLAN 3</td><td>VLAN 1</td><td>trunk</td></tr></table><p>The trunk joins port 6 of X and port 6 of Y. Frames on the trunk are tagged with their VLAN (IEEE 802.1Q). There is no router.</p>"
   }
  ]
 }
};
