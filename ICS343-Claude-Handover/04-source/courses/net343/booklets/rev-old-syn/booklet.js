BOOKLET={
 "title": "An old SYN arrives late",
 "intro": "The first question of homework 2 with other numbers: a delayed SYN, two answers, and how the client tells them apart.",
 "booklet": {
  "system": "test-practice",
  "group": "Problem sets",
  "chapter": "rev",
  "chip": "Problem set",
  "unit": "part",
  "label": "The problem",
  "hint": "kept open beside the parts",
  "ex": "In the form of homework 2, question 1",
  "key": "here",
  "order": 4,
  "views": [
   {
    "kind": "text",
    "title": "The situation",
    "html": "<p>Alice and Bob had a TCP connection and closed it. Alice now opens a new one with the same addresses and ports. A delayed copy of her <b>old SYN</b> reaches Bob before the new one.</p><table class=\"plain\"><tr><td>Sequence number of Alice's old SYN</td><td><b>2500</b></td></tr><tr><td>Sequence number of Alice's new SYN</td><td><b>6300</b></td></tr><tr><td>Bob's first number in his answer to the old SYN</td><td><b>8800</b></td></tr><tr><td>Bob's first number in his answer to the new SYN</td><td><b>9400</b></td></tr></table><p>A segment that answers nothing the receiver has sent is refused with the flag RST (reset).</p>"
   }
  ],
  "groupLine": "One sheet each, in the written style of the midterm: one mark per blank, then the worked solution a step at a time."
 }
};
