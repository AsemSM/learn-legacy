QB.push(
{
 "kind": "nl-wave",
 "prompt": "<p>Draw 1 1 0 1 0 0 in Manchester.</p>",
 "a": {
  "code": "manchester",
  "bits": "110100"
 },
 "why": "Up, up, down, up, down, down in the middle of the bits.",
 "id": "B-ch4-manchester-1",
 "part": "a",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "kind": "nl-wave",
 "prompt": "<p>Draw the same bits, 1 1 0 1 0 0, in differential Manchester. The line is high just before the first bit.</p>",
 "a": {
  "code": "dmanchester",
  "bits": "110100",
  "start": 1
 },
 "why": "No change at the start for a 1, a change for a 0, and always a change in the middle.",
 "id": "B-ch4-manchester-2",
 "part": "b",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>A Manchester line goes, in the middle of eight bits: down, up, up, up, down, up, down, down. Which bits are they, and which byte in hexadecimal if the first one is the leftmost?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Bits"
    },
    {
     "a": "01110100",
     "norm": "bin",
     "w": 11,
     "slips": {
      "10001011": {
       "why": "That is the opposite rule. Up is 1.",
       "tag": "manchester-polarity"
      }
     }
    }
   ],
   [
    {
     "head": "Byte"
    },
    {
     "a": "74",
     "norm": "hex",
     "w": 5
    }
   ]
  ]
 },
 "steps": [
  "Down is 0 and up is 1: 0 1 1 1 0 1 0 0.",
  "0111 = 7 and 0100 = 4, so the byte is 74."
 ],
 "why": "Read only the middle of each bit.",
 "id": "B-ch4-manchester-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
