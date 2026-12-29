BOOKLET={
 "title": "Read the answer, with less help",
 "intro": "The next frame of a different capture. The layout of the ARP message is the same as before, but this time you find the fields yourself.",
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
  "order": 2,
  "views": [
   {
    "kind": "text",
    "title": "The bytes",
    "html": "<p>The captured bytes, without preamble and SFD:</p><table class=\"plain\"><tr><th>Bytes</th><th>In hexadecimal</th></tr><tr><td>1 to 8</td><td><code>02 1F 33 5A 00 9C A0 B1</code></td></tr><tr><td>9 to 16</td><td><code>C2 00 07 5E 08 06 00 01</code></td></tr><tr><td>17 to 24</td><td><code>08 00 06 04 00 02 A0 B1</code></td></tr><tr><td>25 to 32</td><td><code>C2 00 07 5E 0A 00 06 01</code></td></tr><tr><td>33 to 40</td><td><code>02 1F 33 5A 00 9C 0A 00</code></td></tr><tr><td>41 to 42</td><td><code>06 2C</code></td></tr></table><p>An ARP message: 6 bytes of types and sizes, 2 bytes of operation, then link-layer and IP address of the sender, then link-layer and IP address of the target.</p>"
   }
  ]
 }
};

/* Final exam scope (given by the course, 2026-12-21): Chapter 3 without 3.2.3 and 3.4, Chapter 4 only 4.1. These items teach or test what is outside it, so the page leaves them out. The items themselves stay in this file; delete an id from the list to bring it back. */
BOOKLET=null;
