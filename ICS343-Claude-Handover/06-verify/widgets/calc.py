import math, itertools
def xor(a, b): return ''.join('0' if x == y else '1' for x, y in zip(a, b))
def crc_rem(dv, g):
    r = len(g) - 1; a = list(map(int, dv)); gg = list(map(int, g))
    for i in range(len(a) - r):
        if a[i]:
            for j in range(len(gg)): a[i + j] ^= gg[j]
    return ''.join(map(str, a[len(a) - r:])) if r else ''
def crc_quot_steps(dv, g):
    r = len(g) - 1; k = len(dv) - r; cur = dv[:r + 1]; steps = []
    for i in range(k):
        q = cur[0]; sub = g if q == '1' else '0' * (r + 1); x = xor(cur, sub); rem = x[1:]
        nb = dv[r + 1 + i] if i < k - 1 else ''
        steps.append(dict(cur=cur, q=q, sub=sub, x=x, rem=rem, nb=nb, next=(rem + nb) if i < k - 1 else None))
        if i < k - 1: cur = rem + nb
    return steps
def crc_encode(d, g):
    r = len(g) - 1; return d + crc_rem(d + '0' * r, g)
def hd(a, b): return sum(x != y for x, y in zip(a, b))
def ham_r(m):
    r = 0
    while 2 ** r < m + r + 1: r += 1
    return r
def ham_enc(data):
    m = len(data); r = ham_r(m); n = m + r; b = {}; it = iter(data)
    for p in range(n, 0, -1):
        if p & (p - 1): b[p] = int(next(it))
    for i in range(r):
        q = 1 << i; b[q] = sum(b[p] for p in range(1, n + 1) if (p & q) and p != q) % 2
    return ''.join(str(b[p]) for p in range(n, 0, -1))
def ham_syn(rx):
    n = len(rx); b = {n - j: int(c) for j, c in enumerate(rx)}; s = 0; q = 1; checks = []
    while q <= n:
        o = sum(b[p] for p in range(1, n + 1) if p & q); checks.append((q, o))
        if o % 2: s |= q
        q <<= 1
    return s, checks
def cksum(items, bits):
    M = (1 << bits) - 1; s = sum(items)
    while s > M: s = (s >> bits) + (s & M)
    return s, (~s) & M
def poly(bits):
    n = len(bits) - 1; t = []
    for j, c in enumerate(bits):
        if c == '1':
            p = n - j; t.append('1' if p == 0 else 'x' if p == 1 else 'x%d' % p)
    return ' + '.join(t)
