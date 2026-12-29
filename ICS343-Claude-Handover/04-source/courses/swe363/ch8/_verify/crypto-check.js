// Checks the deck's own hash code (ch8_sha256, ch8_hmac, ch8_md5, ch8_sha1, ch8_b64u) against Node's crypto.
// Run: node crypto-check.js   (it reads the functions straight out of ../widgets.js)
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const src = fs.readFileSync(path.join(__dirname, "..", "widgets.js"), "utf8");
const start = src.indexOf("/* ---- hashing"), end = src.indexOf("/* ---- end hashing");
eval(src.slice(start, end));
const cases = ["", "a", "password", "Password", "opensesame", "x".repeat(200), "naïve ✓"];
let bad = 0;
for (const s of cases) {
  const want = { md5: crypto.createHash("md5").update(s).digest("hex"), sha1: crypto.createHash("sha1").update(s).digest("hex"), sha256: crypto.createHash("sha256").update(s).digest("hex") };
  const got = { md5: ch8_md5(s), sha1: ch8_sha1(s), sha256: ch8_hex(ch8_sha256(ch8_utf8(s))) };
  for (const k in want) if (want[k] !== got[k]) { bad++; console.log("MISMATCH", k, JSON.stringify(s)); }
}
const tok = ch8_jwt({ username: "bob" }, "supersecret");
console.log("bob token:", tok);
console.log("bob ok:", tok === "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6ImJvYiJ9.Mm0fNOZMBFOrFu99NlnHdz3jkp5IE_BQCNOz4sh1epQ");
const tok2 = ch8_jwt({ username: "bsmith" }, "supersecret");
console.log("bsmith ok:", tok2 === "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6ImJzbWl0aCJ9.yuHqmPCsMMWPZvVflRwxkJV3o1Gk0xsUfaCI7wmleC0");
let jwt; try { jwt = require("jwt-simple"); } catch (e) {}
if (jwt) for (const [p, k] of [[{ username: "jwhite" }, "supersecret"], [{ username: "bob" }, "other"], [{ username: "bsmith", role: "admin" }, "qs3h6z0JUN9wgTy1j2Cl54gB6yzG"]]) {
  const a = jwt.encode(p, k), b = ch8_jwt(p, k); if (a !== b) { bad++; console.log("JWT MISMATCH", a, b); }
}
console.log(bad ? bad + " mismatches" : "all hashes match Node crypto" + (jwt ? " and jwt-simple" : ""));
