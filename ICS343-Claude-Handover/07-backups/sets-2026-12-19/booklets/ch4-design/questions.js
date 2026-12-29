QB.push(
{
 "prompt": "<p>The files. Spread the downloads evenly over the day.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Bits in one file (millions)"
    },
    {
     "a": "80",
     "norm": "num",
     "w": 7,
     "slips": {
      "10": {
       "why": "10 million is the number of bytes.",
       "tag": "bits-bytes"
      }
     }
    }
   ],
   [
    {
     "head": "Downloads of all employees in a day"
    },
    {
     "a": "1000",
     "norm": "num",
     "w": 7
    }
   ],
   [
    {
     "head": "Seconds in the working day"
    },
    {
     "a": [
      "28800",
      "28,800"
     ],
     "norm": "num",
     "w": 8
    }
   ],
   [
    {
     "head": "Average rate (Mbps)"
    },
    {
     "a": [
      "2.78",
      "2.8"
     ],
     "norm": "num",
     "w": 7,
     "tol": 0.02
    }
   ]
  ]
 },
 "steps": [
  "10 × 8 = 80 million bits per file.",
  "100 employees × 10 = 1000 downloads.",
  "8 × 3600 = 28,800 seconds.",
  "1000 × 80 / 28,800 = 2.78 million bits per second."
 ],
 "why": "About 2.78 Mbps. The published solution prints 277,778 bps for this part, a factor of ten too small: its own numbers give 2,777,778.",
 "id": "B-ch4-design-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "src": "Book, Ch. 4, P4-5"
},
{
 "prompt": "<p>The Internet traffic and the e-mails.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Internet (Mbps)"
    },
    {
     "a": "2.5",
     "norm": "num",
     "w": 7
    }
   ],
   [
    {
     "head": "E-mail, number of receivers at once"
    },
    {
     "a": "50",
     "norm": "num",
     "w": 6
    }
   ],
   [
    {
     "head": "E-mail (kbps)"
    },
    {
     "a": "111",
     "norm": "num",
     "w": 7,
     "tol": 1,
     "slips": {
      "13.9": {
       "why": "That forgets the 8 bits in a byte.",
       "tag": "bits-bytes"
      },
      "222": {
       "why": "Only half of the employees receive at the same time.",
       "tag": "who-is-active"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "10 × 250 kbps = 2500 kbps = 2.5 Mbps.",
  "Half of 100 is 50 employees.",
  "50 × 10 × 100,000 × 8 = 400 million bits per hour. Divided by 3600 that is about 111 kbps."
 ],
 "why": "2.5 Mbps and 111 kbps.",
 "id": "B-ch4-design-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "src": "Book, Ch. 4, P4-5"
},
{
 "prompt": "<p>Add the three loads. Which is the slowest Ethernet that carries them on average, and which one is needed if a single file must arrive in one second?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Sum (Mbps)"
    },
    {
     "a": [
      "5.39",
      "5.4"
     ],
     "norm": "num",
     "w": 7,
     "tol": 0.03
    }
   ],
   [
    {
     "head": "Slowest Ethernet for the sum"
    },
    {
     "a": "Standard, 10 Mbps",
     "sel": [
      "Standard, 10 Mbps",
      "Fast, 100 Mbps",
      "Gigabit, 1 Gbps"
     ]
    }
   ],
   [
    {
     "head": "Rate for one file in one second (Mbps)"
    },
    {
     "a": "80",
     "norm": "num",
     "w": 6
    }
   ],
   [
    {
     "head": "Slowest Ethernet for that"
    },
    {
     "a": "Fast, 100 Mbps",
     "sel": [
      "Standard, 10 Mbps",
      "Fast, 100 Mbps",
      "Gigabit, 1 Gbps"
     ]
    }
   ]
  ]
 },
 "steps": [
  "2.78 + 2.5 + 0.11 = 5.39 Mbps on average.",
  "That is below 10 Mbps.",
  "One file in one second: 80 million bits per second = 80 Mbps, above 10 and below 100."
 ],
 "why": "An average hides the peaks: 5.4 Mbps on paper, 80 Mbps for one impatient employee.",
 "id": "B-ch4-design-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "src": "Book, Ch. 4, P4-5"
}
);
