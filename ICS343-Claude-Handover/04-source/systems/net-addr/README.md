# net-addr: IPv4 address blocks
`var NA=K.use('net-addr')`. Pure `engine.js` (NAE, runs in node) and `figures.js` (NAF, HTML in the figure kit frame). Sizes count **addresses**; `hosts:true` adds the 2 reserved ones.

**Ops:** `block('a.b.c.d/n')` (first, last, N, mask, usable, key byte, steps), `fit(need,hosts)`, `split(cidr,count)`, `vlsm(cidr,needs,{hosts})` (rows, left, free blocks, ok, steps), `cover(first,last)`, `aggregate([cidr])` (out, single, levels, steps), `mergeWhy(a,b)`, `cls(ip)`, `mask(n)`, `maskToPrefix(mask)` (null when not a mask), `aligned`, `contains`, `bits`, `hex`, `comma`.

**Figures** (slide or question: `fig:{sys:'net-addr',type:'vlsm',...}`)
- `bitsFig(h,{ip,n,min,max32,control:false})` 32 bits with a prefix slider. Keys: `prefix suffix byte:1..4 range size cidr`.
- `notation(h,{ip})` three notations, bits flip. Keys: `binary decimal hex weights byte:N`.
- `work(h,{n,rows:[{label,ip,ln,rule}]})` the byte table, key byte opened in bits.
- `vlsmFig(h,{cidr,needs:[{name,need}],hosts,vary:{i,values,label}})` bar and paper table. Keys: `whole sub:A r:A gets:A pre:A fst:A lst:A free r:free total`.
- `plan(h,{cidr,needs})` the same plan one written step at a time (buttons Needs, Round up, Place A ..., What is left). `order(h,{cidr,orders:[[120,60,10],[10,120,60]]})` holes left by another order. `coverFig(h,{cidr,first,last,before})` a free range cut into blocks, with the sizes tried.
- `splitFig(h,{cidr,counts,at})`, `merge(h,{span,states:[{label,cidrs}]})` (keys `lev:0.. result`), `align(h,{span,n,starts,bits:true})`, `bars(h,{cidr,rows:[{cap,parts,ticks}]})`, `barsHtml`, `workHtml`.

Test: `node systems/net-addr/_verify/engine.test.js`.
