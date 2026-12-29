# Ch 7 subnetting, the short version

Read it with a pen and cover each answer before you look. Almost everything here is one idea used again and again: **a block has a size that is a power of 2, and it starts at a multiple of its size.**

## 1. What the slash means

An IPv4 address is 32 bits, written as four bytes, like 14.24.74.0. The left part, the prefix, names the network, and all machines in that network share it. The right part, the suffix, names one machine inside it. The number after the slash says how many bits the prefix has, so /26 means 26 bits for the network and 32 − 26 = 6 bits for the machines.

Those 6 bits can be filled in 2⁶ = 64 ways, so a /26 block has 64 addresses:

**N = 2^(32 − n)**, and backwards, **n = 32 − log₂ N**

One more bit in the prefix means one less for the machines, so the block becomes half as big. This is the table to know by heart, because it answers half of every question. "Mask byte" is the last byte of the mask, which section 2 uses.

| Prefix | Addresses | Mask byte |
|---|---|---|
| /24 | 256 | 0 |
| /25 | 128 | 128 |
| /26 | 64 | 192 |
| /27 | 32 | 224 |
| /28 | 16 | 240 |
| /29 | 8 | 248 |
| /30 | 4 | 252 |

Going up from /24 the size keeps doubling: /23 is 512, /22 is 1,024, /21 is 2,048, /20 is 4,096.

## 2. First and last address of a block

You are given one address somewhere inside a block, and you must find where the block starts and ends. Blocks of 32 can only start at 0, 32, 64, 96 and so on, so you just look for the start at or below your number.

**Example: 167.199.170.82/27.** A /27 has 32 addresses. The multiples of 32 are 0, 32, 64, 96, and 82 lies between 64 and 96. So the first address is **167.199.170.64**, and the last is one before the next block, **167.199.170.95**.

**When the prefix is shorter than 24,** the same thing happens in an earlier byte, because the last byte belongs completely to the suffix. Take 200.107.16.17/18. The prefix covers 16 bits, which is two whole bytes, and 2 bits of the third byte, so the third byte is the one to work in. Its mask byte is 11000000 = 192, and the step between blocks is 256 − 192 = 64. The third byte is 16, which lies between 0 and 64. So the first address is **200.107.0.0** and the last is **200.107.63.255**. Bytes after the working byte are 0 in the first address and 255 in the last.

**The mask** says the same as the slash: ones for the prefix, then zeros. So /27 is 255.255.255.224 and /18 is 255.255.192.0. If a question asks for the method with bits, address AND mask gives the first address, and address OR (NOT mask) gives the last.

## 3. Addresses or hosts?

Two addresses of every block cannot be given to a computer. The first is the name of the network (the network address), and the last means "everyone in this network" (the broadcast address). So:

**usable hosts = N − 2**

A /26 has 64 addresses but only 62 usable hosts. This matters when the question says hosts: 63 hosts need 63 + 2 = 65 addresses, 64 is too small, so you must take 128, a /25. **If it says hosts, add 2 before you round up. If it says addresses, do not.**

## 4. Equal subnets

A company has one block and wants equal parts, one for each department. To tell the parts apart you lend some suffix bits to the prefix. Each borrowed bit doubles the number of parts, so 2 bits give 4 parts and 3 bits give 8.

**Example: split 14.24.74.0/24 into 4.** 4 = 2², so borrow 2 bits: /24 becomes /26, and each part has 64 addresses. They start at .0, .64, .128 and .192.

If you need 5 or 6 subnets, make 8, because 4 are too few and nothing exists between them.

**To find one part without listing them all,** count from 0: start = part number × size. Splitting 130.56.0.0/16 into 1,024 = 2¹⁰ parts gives /26, 64 addresses each. The last part ends where the whole block ends, at 130.56.255.255, so it starts 63 lower, at **130.56.255.192**.

## 5. Unequal subnets (VLSM), the big exam question

Real departments are not the same size, so each one gets a block that fits it. Round every need up to a power of 2, then place the blocks **from large to small**, each one starting right after the last. Large first matters because after a large block you always stand on a number where a smaller block is allowed to start, so no holes appear.

**Example: 14.24.74.0/24, and the departments need 120, 60 and 10 addresses.**

First round up: 120 → 128, 60 → 64, 10 → 16. Then check that they fit: 128 + 64 + 16 = 208, which is not more than 256. Now place them, using last = first + size − 1:

| Need | Gets | Block | First to last |
|---|---|---|---|
| 120 | 128 | 14.24.74.0/25 | .0 to .127 |
| 60 | 64 | 14.24.74.128/26 | .128 to .191 |
| 10 | 16 | 14.24.74.192/28 | .192 to .207 |

**What is left** is .208 to .255, 48 addresses, and a full answer lists it as blocks. 48 is not a power of 2, so it must be cut. Start at .208 and ask for the largest block that may start there. 208 ÷ 32 is not a whole number, but 208 ÷ 16 = 13 is, so take **.208/28**. The next free address is .224, and 224 ÷ 32 = 7, so the last 32 are **.224/27**.

**When the blocks are larger than 256,** count in steps of the third byte, because one step there is 256 addresses. A block of 1,024 is 4 steps, so its third byte must be a multiple of 4. A block of 512 is 2 steps, so its third byte must be even.

**Example: 150.20.16.0/20 with needs 1,000, 500, 200 and 60:**

| Need | Gets | Block | Last address |
|---|---|---|---|
| 1,000 | 1,024 | 150.20.16.0/22 | 150.20.19.255 |
| 500 | 512 | 150.20.20.0/23 | 150.20.21.255 |
| 200 | 256 | 150.20.22.0/24 | 150.20.22.255 |
| 60 | 64 | 150.20.23.0/26 | 150.20.23.63 |

## 6. When the plan is impossible

Some questions are traps, and the right answer is "it cannot be done", with the reason. Always compare the **rounded** sizes with the block, never the needs. For example, 100, 70 and 20 add up to only 190, but rounded they are 128 + 128 + 32 = 288, which does not fit in a /24.

The other trap gives a number of subnets and a number of hosts together. **6 subnets with 25 hosts each from a /24:** 25 hosts need 27 addresses, so 32, which means /27 at most. 6 subnets need 3 borrowed bits, so /27 at least. Both agree on **/27**. **With 40 hosts each,** the hosts need 64 addresses, so /26 at most, but the subnets still need /27 at least. No prefix does both, so it is impossible.

## 7. Joining blocks (aggregation)

This is subnetting backwards. If four customers of one provider sit side by side, distant routers do not need four lines in their tables, because one larger block covers them all. Joining 2 equal blocks makes the prefix 1 shorter, and joining 4 makes it 2 shorter.

**Example:** 160.70.14.0/26, .64/26, .128/26 and .192/26 join into **160.70.14.0/24**.

Two blocks join only if all three are true: they have the same size, they are side by side, and the first one starts at a multiple of the **double** size. That last one is the trap:

- 10.1.0.0/24 + 10.1.1.0/24 → **10.1.0.0/23**, because 0 is even.
- 10.1.1.0/24 + 10.1.2.0/24 → **no**, because 1 is odd, and a /23 must start at an even third byte.

If the sizes differ, join the smallest pair first, and then see if the result has a partner of its own size.

## Your turn (about 10 minutes)

1. First address, last address and mask of 192.168.5.77/28.
2. First and last address of the block of 172.16.45.9/20.
3. A network needs 126 hosts. Which prefix? And 127 hosts?
4. From 200.1.1.0/24, give blocks to departments needing 25, 100 and 50 addresses, and list what is left.
5. Do 20.5.6.0/24 and 20.5.7.0/24 join? Do 20.5.7.0/24 and 20.5.8.0/24?

### Answers

1. /28 is 16 addresses, and 77 lies between 64 and 80. First **.64**, last **.79**, mask **255.255.255.240**.
2. The prefix goes 4 bits into the third byte, so the mask byte is 240 and the step is 16. 45 lies between 32 and 48. First **172.16.32.0**, last **172.16.47.255**.
3. 126 + 2 = 128, so **/25**. 127 + 2 = 129 is over 128, so 256 addresses, **/24**.
4. Large to small: 100 → 128, **.0/25** (.0 to .127). 50 → 64, **.128/26** (.128 to .191). 25 → 32, **.192/27** (.192 to .223). Left: **.224/27** (.224 to .255).
5. The first pair joins into **20.5.6.0/23**, because 6 is even. The second does not, because 7 is odd.
