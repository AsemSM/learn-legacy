# ch7 bank: checks
- 93 calculation keys recomputed with net-addr and net-time (`node ch7/_verify/make_map.js`): all agree. Concept keys read against the sources: no wrong key found.
- Wording changed: mentions of the textbook removed, powers written as powers, options that needed datagram header fields replaced (Q12, 20, 21, 39), a stray heading cut from Q41 and Q140, Q34 gives its path in words.
- Dropped (out of scope): Q6, 7, 9, 13 to 16, 18, 68, 75. Reasons in bank_map.json.

- Q26, option a: the bank said the packets are delivered one by one as they arrive. That can also happen, so the question had two defensible answers. The option now says they are always delivered in the order sent, which is false. The change is made in `_verify/make_map.js`.
