# net-code: parity, CRC, checksum and Hamming code (ICS 343)

`var NC = K.use('net-code')`. Words are strings of 0 and 1, leftmost bit first. Every op takes one object, returns its steps and throws a plain sentence on bad input. Conventions: `ICS343-CONVENTIONS.md`, "Error codes".

**Ops** `xor{x,y}`, `flip{word,pos,from}` (pos from the right unless `from:'left'`), `burst{sent,received}`, `noise{rate,seconds}`, `locations{n,errors}`, `block{k,r|n}`, `distance{x,y}`, `dmin{words}`, `linear{words}`, `cyclic{words}`, `rotate{word}`, `parity{data,odd}`, `parityCheck{word,odd}`, `parity2d{rows}`, `check2d{block}`, `divide{dividend,div}`, `crc{data,div}`, `crcCheck{word,div}`, `copies{data|dividend,div}`, `poly{bits}`, `polyDivide{dividend,div}`, `generator{div}`, `burstChance{div|r,L}`, `checksum{words,bits}`, `checksumCheck{words,bits}`, `hexColumns{words,bits}`, `hamSize{m}`, `covers{n,p}`, `hamEncode{data}`, `hamCheck{word}`.

**Drawings** `NC.html.<name>(o)` returns HTML (usable in a prompt or a worked step); `NC.figure(host,{kind:'<name>',...})` mounts it, so a question can say `fig:{sys:'net-code',kind:'division',data:'1001',div:'1011'}`.

| name | options | data-ln keys |
|---|---|---|
| `strip` | `rows:[{label,word,roles:{3:'hit'},split:3,key,note}], numbers:'left'/'right', numbersTop, moves, burst:{from,to,text}` | `w0`, `w0:3`, `hit`, `burst` |
| `division` | `data` or `dividend`, `div`, `notes`, `hit`, `upto`, `rem` | `div`, `data`, `zeros`, `dividend`, `quo`, `q:1`, `use:1`, `win:2`, `st:1`, `zerorow`, `rem` |
| `polydiv`, `polylines` | `data` or `dividend`, `div` (polylines is the table form for long dividends) | `quo`, `div`, `dividend`, `use:1`, `rem` |
| `copies` | `data` or `dividend`, `div`, `upto`, `move`, `hit` (copies of the divisor taken off the word) | `cw`, `cp:1`, `left:1`, `rem` |
| `spell` | `n`, `at`, `flip` (positions in binary, one row per Hamming check) | `col:7`, `chk:4`, `res:4` |
| `block` | `block`, `hit:[[row,col]]`, `check`, `flip`, `labels`, `blank` | `r:2`, `c:3`, `fr:2`, `fc:3`, `rowpar`, `colpar`, `hit` |
| `sum` | `words`, `bits`, `rx`, `changed`, `labels` | `it:1`, `carries`, `raw`, `over`, `wrap`, `sum`, `out` |
| `hamming` | `data` (sender) or `word` (receiver), `hit`, `flip`, `only`, `names` | `n:7`, `p:7`, `chk:4`, `res:4`, `data`, `parity`, `hit` |

With `flip:true` the bits are buttons carrying `data-b`; the caller redraws (see `courses/net343/ch3b/widgets.js`, `ch3b_bits`).

Test: `node systems/net-code/_verify/engine.test.js` (worked examples, homework 3, published odd answers, 200 random cases by a second method).
