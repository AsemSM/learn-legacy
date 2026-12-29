QB.push(
{
 "prompt": "<p>Fill in what the frame says.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Destination of the frame"
    },
    {
     "a": "02:1F:33:5A:00:9C",
     "norm": "hex",
     "w": 19
    }
   ],
   [
    {
     "head": "Kind of destination"
    },
    {
     "a": "unicast",
     "sel": [
      "unicast",
      "multicast",
      "broadcast"
     ]
    }
   ],
   [
    {
     "head": "Source of the frame"
    },
    {
     "a": "A0:B1:C2:00:07:5E",
     "norm": "hex",
     "w": 19
    }
   ],
   [
    {
     "head": "Request or reply"
    },
    {
     "a": "reply",
     "sel": [
      "request",
      "reply"
     ]
    }
   ],
   [
    {
     "head": "The sender says: my IP address is"
    },
    {
     "a": "10.0.6.1",
     "norm": "ip",
     "w": 15
    }
   ],
   [
    {
     "head": "and my link-layer address is"
    },
    {
     "a": "A0:B1:C2:00:07:5E",
     "norm": "hex",
     "w": 19
    }
   ]
  ]
 },
 "steps": [
  "Destination: 02 1F 33 5A 00 9C. The digit 2 is even, so unicast.",
  "Source: A0 B1 C2 00 07 5E. Type 08 06: ARP.",
  "Operation 00 02: a reply.",
  "Sender: A0 B1 C2 00 07 5E with IP 0A 00 06 01 = 10.0.6.1. The same link-layer address as the source of the frame."
 ],
 "why": "A reply goes to one station and names its sender twice: in the frame and in the message.",
 "id": "B-ch4-read-arp-2-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Work backwards: what did the request look like that caused this reply?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Destination of the request frame"
    },
    {
     "a": [
      "FF:FF:FF:FF:FF:FF",
      "broadcast"
     ],
     "norm": "hex",
     "w": 19,
     "slips": {
      "A0B1C200075E": {
       "why": "The asker did not know this address yet. That was the question.",
       "tag": "arp-broadcast-reason"
      }
     }
    }
   ],
   [
    {
     "head": "Source of the request frame"
    },
    {
     "a": "02:1F:33:5A:00:9C",
     "norm": "hex",
     "w": 19
    }
   ],
   [
    {
     "head": "IP address it asked for"
    },
    {
     "a": "10.0.6.1",
     "norm": "ip",
     "w": 15
    }
   ]
  ]
 },
 "steps": [
  "The asker is the station that now gets the reply: 02:1F:33:5A:00:9C, with IP 10.0.6.44.",
  "It asked for 10.0.6.1, the address that now answers.",
  "It did not know whom to ask, so it sent a broadcast."
 ],
 "why": "Request to all, reply to one.",
 "id": "B-ch4-read-arp-2-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
