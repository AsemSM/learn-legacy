const a = require("./counter");
const b = require("./counter.js");
console.log(a.increment(), b.increment(), a === b);
console.log("bad:", require("./bad"));
const g = require("./good"); console.log("good:", typeof g, g(), g.extra);
try { require("counter"); } catch (e) { console.log("bare:", e.code); }
