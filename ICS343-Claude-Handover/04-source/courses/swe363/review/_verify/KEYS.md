# Review keys (run 2026-12-17, Node 24.13.0, Express 5, Mongoose 9, MongoDB 8 memory server, jwt-simple, bcryptjs, React 19 in jsdom)

| id | what ran | output |
|---|---|---|
| R-N1 | forEach total += string, then / 2 | 4542.5 |
| R-N2 | a.sort() then b.push(7) | a=[100,20,3,7] len=4 a===b true push returned 4 |
| R-N5 | find / findOne / deleteOne / updateOne on no match | find.length===0 true; find===null false; findOne===null true; deleteOne.matchedCount===0 false ({"acknowledged":true,"deletedCount":0}); updateOne.matchedCount===0 true |
| check-find | await Song.find(no match) | [] |
| R-N4 | loadSong(real / valid absent / 'abc') | Uptown Funk / Error / Error |
| R-N4b | GET valid absent id | 200 ok=true body=null |
| R-N12 | PUT twice same body; PUT popularity 50; DELETE twice | 204, 204; 204; 204, 404 body2=Not Found |
| R-N14 | GET /api/Songs/<id> | 200 null |
| R-N6 | GET notes / POST no header / GET other / POST X-Auth abc | 200 / 401 / 401 / 201 |
| R-N7 | GET /api/items/7 with ids as numbers | 404 ok=false body=Not Found typeof=string |
| R-N8 | fetch with headers {X-Auth: null} | 401 {"error":"Invalid JWT"}; server saw x-auth="null" X-Auth=undefined |
| R-N8b | localStorage.getItem missing key (Node webstorage) | null object |
| R-N9 | two hashSync, compareSync forms | h1===h2 false; compare(pw,h2) true; len 60; compare(h1,pw) false; compare(OpenSesame,h1) false |
| R-N10 | A: import greet, { name } from "./hello.mjs" | Hi Alex |
| R-N10 | B: import { greet, name } from "./hello.mjs" | SyntaxError: The requested module './hello.mjs' does not provide an export named 'greet' |
| R-N10 | C: import greet, name from "./hello.mjs" | SyntaxError: Unexpected token ',' |
| R-N10 | D: import { default as hi, name } from "./hello.mjs" | Hi Alex |
| check-ok | fetch a 404 | resolved status 404 ok=false |
| R-N6 | no header: POST notes / DELETE notes/5 / GET notes; POST with X-Auth abc; GET /api/x with abc | 401 / 401 / 401 / 201 / 404 |
| R-N7 | GET /hello?age=21 | Next year you will be 211 |
| R-N13 | GET /api/songs/ | 404 <!DOCTYPE html> <html lang="en"> <head> <meta charset="utf-8 |
| R-N13 | GET /api/song/5 | 404 <!DOCTYPE html> <html lang="en"> <head> <meta charset="utf-8 |
| R-N13 | GET /api/songs/5/x | 404 <!DOCTYPE html> <html lang="en"> <head> <meta charset="utf-8 |
| R-N13 | GET /api/Songs/5 | 200 Song 5 |
| R-N10 | E: bare specifier hello.mjs (Node; Chromium: Failed to resolve module specifier, ch6 verify) | Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'hello.mjs' imported from C:\Users\Asems\OneDrive\Desktop\University\ICS343-Claude-Handover\ICS343-Claude-Handover\04-source\courses\swe363\review\_verify\esm\E.mjs |
| R-N3 | Cart: before click / after one click / console | "0Add" / "Items: 1Add" / 0 |
| R-N11 | effect [zip]: first render / after typing 5 chars / after Submit / Submit same zip again | 1 expected; 1 / 2 / 2 |
