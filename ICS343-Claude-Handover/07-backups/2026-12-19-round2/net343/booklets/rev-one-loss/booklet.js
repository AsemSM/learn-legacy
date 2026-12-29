BOOKLET={
 "title": "One loss, three answers",
 "intro": "The same lost packet under Go-Back-N, Selective Repeat and TCP. The table you fill is the whole difference between them.",
 "booklet": {
  "system": "test-practice",
  "group": "Problem sets",
  "chapter": "rev",
  "chip": "Problem set",
  "unit": "part",
  "label": "The problem",
  "hint": "kept open beside the parts",
  "ex": "Go-Back-N, Selective Repeat and TCP side by side",
  "key": "here",
  "order": 2,
  "views": [
   {
    "kind": "text",
    "title": "The situation",
    "html": "<p>A sender has a window of <b>5</b> and sends packets <b>2, 3, 4, 5, 6</b>. Everything before 2 has been confirmed.</p><p>Packet <b>3</b> is lost. The others arrive in order, no ACK is lost, and then the timer runs out.</p><p>In the TCP part the five pieces are segments of <b>200 bytes</b>, and the first byte has the number <b>2001</b>. The second segment is lost, and the receiver answers each segment at once.</p>"
   }
  ],
  "groupLine": "One sheet each, in the written style of the midterm: one mark per blank, then the worked solution a step at a time."
 }
};
