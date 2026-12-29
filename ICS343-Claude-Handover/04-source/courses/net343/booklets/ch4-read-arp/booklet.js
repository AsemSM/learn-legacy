BOOKLET={
 "title": "Read a captured ARP frame",
 "intro": "A capture shows the first 42 bytes of one Ethernet frame, without preamble and SFD. Read it like the header dumps in the written exam.",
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
  "order": 1,
  "views": [
   {
    "kind": "text",
    "title": "The bytes",
    "html": "<p>The captured bytes:</p><table class=\"plain\"><tr><th>Bytes</th><th>In hexadecimal</th></tr><tr><td>1 to 8</td><td><code>FF FF FF FF FF FF 3C 22</code></td></tr><tr><td>9 to 16</td><td><code>FB 10 4A 08 08 06 00 01</code></td></tr><tr><td>17 to 24</td><td><code>08 00 06 04 00 01 3C 22</code></td></tr><tr><td>25 to 32</td><td><code>FB 10 4A 08 C0 A8 04 11</code></td></tr><tr><td>33 to 40</td><td><code>00 00 00 00 00 00 C0 A8</code></td></tr><tr><td>41 to 42</td><td><code>04 01</code></td></tr></table><p>The bytes after byte 14 are an ARP message of 28 bytes. Its layout:</p><table class=\"plain\"><tr><th>Bytes of the ARP message</th><th>Meaning</th></tr><tr><td>1 to 6</td><td>hardware and protocol type, address sizes</td></tr><tr><td>7 and 8</td><td>operation: 00 01 request, 00 02 reply</td></tr><tr><td>9 to 14</td><td>link-layer address of the sender</td></tr><tr><td>15 to 18</td><td>IP address of the sender</td></tr><tr><td>19 to 24</td><td>link-layer address of the target</td></tr><tr><td>25 to 28</td><td>IP address of the target</td></tr></table><p>Types: 08 00 is IP, 08 06 is ARP.</p>"
   }
  ],
  "groupLine": "One sheet each, in the written style of the exam: one mark per blank, then the worked solution a step at a time."
 }
};

/* Final exam scope (given by the course, 2026-12-21): Chapter 3 without 3.2.3 and 3.4, Chapter 4 only 4.1. These items teach or test what is outside it, so the page leaves them out. The items themselves stay in this file; delete an id from the list to bring it back. */
BOOKLET=null;
