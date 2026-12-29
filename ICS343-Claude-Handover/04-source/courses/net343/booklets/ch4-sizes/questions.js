QB.push(
{
 "prompt": "<p>Packets P and Q: fill in every stage. Count the frame without preamble and SFD.</p>",
 "a": {
  "head": [
   "",
   "Padding",
   "Frame, bytes",
   "Bits",
   "μs at 10 Mbps",
   "μs at 100 Mbps"
  ],
  "rows": [
   [
    "P",
    {
     "a": "18",
     "norm": "num",
     "w": 5
    },
    {
     "a": "64",
     "norm": "num",
     "w": 5
    },
    {
     "a": "512",
     "norm": "num",
     "w": 5
    },
    {
     "a": "51.2",
     "norm": "num",
     "w": 5
    },
    {
     "a": "5.12",
     "norm": "num",
     "w": 5
    }
   ],
   [
    "Q",
    {
     "a": "0",
     "norm": "num",
     "w": 5
    },
    {
     "a": "318",
     "norm": "num",
     "w": 5,
     "slips": {
      "326": {
       "why": "That counts preamble and SFD.",
       "tag": "preamble-counted"
      }
     }
    },
    {
     "a": "2544",
     "norm": "num",
     "w": 5
    },
    {
     "a": "254.4",
     "norm": "num",
     "w": 5
    },
    {
     "a": "25.44",
     "norm": "num",
     "w": 5
    }
   ]
  ]
 },
 "steps": [
  "P: 46 − 28 = 18 bytes of padding, frame 46 + 18 = 64 bytes = 512 bits.",
  "Q is long enough: frame 300 + 18 = 318 bytes = 2544 bits.",
  "Time = bits / rate. At 10 Mbps, 10 bits leave per microsecond."
 ],
 "why": "Time in μs = bits / rate in Mbps.",
 "id": "B-ch4-sizes-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Packet R has 3200 bytes. How is it carried, with every frame as full as possible?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Number of frames"
    },
    {
     "a": "3",
     "norm": "num",
     "w": 5
    }
   ],
   [
    {
     "head": "Data in the last frame (bytes)"
    },
    {
     "a": "200",
     "norm": "num",
     "w": 6,
     "slips": {
      "218": {
       "why": "That is the last frame. The question asks for its data.",
       "tag": "data-vs-frame-min"
      }
     }
    }
   ],
   [
    {
     "head": "Length of the longest frame (bytes)"
    },
    {
     "a": "1518",
     "norm": "num",
     "w": 6,
     "slips": {
      "1500": {
       "why": "1500 is the data. The frame has 18 bytes more.",
       "tag": "data-vs-frame-min"
      }
     }
    }
   ],
   [
    {
     "head": "All frames together (bytes)"
    },
    {
     "a": "3254",
     "norm": "num",
     "w": 6,
     "slips": {
      "3218": {
       "why": "Every frame has its own 18 bytes, not only one.",
       "tag": "header-per-frame"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "3200 = 1500 + 1500 + 200, so three frames.",
  "Frames: 1518, 1518 and 218 bytes.",
  "Together 1518 + 1518 + 218 = 3254 bytes, which is 3200 + 3 × 18."
 ],
 "why": "Each frame pays its own 18 bytes.",
 "id": "B-ch4-sizes-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Inside packet P there are only 8 bytes of real message. What share of the whole frame is that?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Share, in percent"
    },
    {
     "a": "12.5",
     "norm": "num",
     "w": 7,
     "tol": 0.1,
     "slips": {
      "17.4": {
       "why": "That divides by the 46-byte data field. The frame is 64 bytes.",
       "tag": "data-vs-frame-min"
      },
      "28.6": {
       "why": "That divides by the packet. The frame is 64 bytes.",
       "tag": "data-vs-frame-min"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "The frame of P is 64 bytes.",
  "8 / 64 = 0.125, which is 12.5%."
 ],
 "why": "Short messages waste most of a frame.",
 "id": "B-ch4-sizes-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
