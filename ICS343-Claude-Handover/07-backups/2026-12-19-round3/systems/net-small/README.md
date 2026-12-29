# net-small: small paper worksheets

One file pair per topic: `cipher.js` (pure engine, `NSC`) and `cipher-fig.js` (worksheets, `NSF`, with `NSF_CSS`). Add a topic as `<topic>.js` + `<topic>-fig.js`, list them in `system.json` before `main.js`, and add a line to `NS_TOPICS` in `main.js`. Test: `node systems/net-small/_verify/cipher.test.js`.

`var N=use('net-small')`. Every op takes one object, throws a plain `Error` on bad input and returns the steps.
- `additive({text,k,dec})`, `brute({cipher})`, `frequent({cipher})`, `autokey({text,k,dec})`, `mono({text,map})`, `transpose({text,key:'3 1 4 5 2',dec})`, `inverseKey({key})`
- bits: `xor({a,b})`, `shift({w,k,dir})`, `swap({w})`, `pbox({w,table})`, `modes({mode:'ecb'|'cbc',blocks,key,iv})` (a toy 4-bit cipher: swap halves, XOR key)
- numbers: `euclid({a:phi,b:e})` rows and inverse, `dByTrial({phi,e})`, `power({a,b,m})` squares and products, `rsaKeys({p,q,e})`, `rsa({p,q,e,m})`, `dh({p,g,x,y})`, `keysNeeded({n})`
- `sha256({text})`, `base64({text|bytes})`, `unbase64({text})`, `udp({hex:'CB84 000D 001C 001C'})`, `filter({rules,packet})`

Figures: `N.figure(host,{show:NAME, ...op options, caption, max, control:false})`, also as `fig:{sys:'net-small', show:NAME, ...}` on a question. `N.html(NAME, opts)` gives the same worksheet as HTML for a worked step.
NAME: `additive {text,k,dec}` (key slider), `brute {cipher,hit}`, `autokey {text,k}` (first subkey slider), `transpose {text,key}`, `euclid {a,b}` (link a row with `eu:n`; `row:n` also matches a first cell), `power {a,b,m}`, `dh {p,g,x,y}` (slider on x), `modes {mode,blocks,key,iv}` (ECB or CBC), `base64 {text}`, `udp {hex, blank:true}` (`blank` hides the meanings, for a question).

Stuffing (`stuff.js`, `NSS`): `byteStuff({data:'D E F'})`, `byteUnstuff`, `bitStuff({data:'0111110'})`, `bitUnstuff`; `cells` mark what was added or dropped. Figures with the same names: `{show:'bitStuff', data, flip:true, back:true, frame:true, blank:true}`. Test: `node systems/net-small/_verify/stuff.test.js`.

CDMA (`cdma.js`, `NSW`): `walsh(4)`, `chipDot(a,b)`, `cdmaEncode({bits:[1,0,null,1]})` (null is silent), `cdmaDecode({channel,chip})`. Figures: `{show:'walsh',n:4}`, `{show:'chips'}`, `{show:'cdmaEncode',bits,presets:[[label,bits]]}`, `{show:'cdmaDecode',bits|channel,at}`, `{show:'cdmaWhy',bits,at}` (each station's signal times the wanted code). Test: `node systems/net-small/_verify/cdma.test.js`.
