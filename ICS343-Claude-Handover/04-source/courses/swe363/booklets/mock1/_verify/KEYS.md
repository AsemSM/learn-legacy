# Online Store (mock 1): keys checked on Node v24.13.0, Express 5.3.0, Mongoose 9.13.6, jwt-simple 0.6, bcryptjs 3, React 18.3.1 in Chromium (playwright-core 1.66)

- S1 first screen rows: ["Notebook $4.5 (12 left)","Desk lamp $180","JS Guide $32 (3 left)","Headphones $45.99 (7 left)"]
- S1 cart: "Items: 0 | Total: $0.00", network ["GET /api/products 200"], login form 1, add form 0
- S1 Desk lamp row innerText: "Desk lamp $180", Notebook row "Notebook $4.5 (12 left)"
- S2 Notebook 2: "Items: 02 | Total: $9.00"
- S2 then JS Guide 1: "Items: 021 | Total: $41.00"
- S2 then Notebook cleared: "Items: 01 | Total: $32.00"
- S2 fresh, Headphones 3: "Items: 03 | Total: $137.97"
- S2 fresh, Notebook 0: "Items: 00 | Total: $0.00"
- S2 fresh, Desk lamp 2 then Notebook 1: "Items: 012 | Total: $40.50"
- S4 Search with defaults: network: ["GET /api/products 200","GET /api/products?category=&maxPrice= 200"], route saw [{"query":"{}","reqQuery":"{\"category\":\"\",\"maxPrice\":\"\"}","maxPriceType":"string"}]
- S4 Search again: network: ["GET /api/products 200","GET /api/products?category=&maxPrice= 200"]
- S4 Electronics, 20: rows: ["Desk lamp $180"], route saw [{"query":"{\"category\":\"Electronics\",\"price\":{\"$lte\":\"20\"}}","reqQuery":"{\"category\":\"Electronics\",\"maxPrice\":\"20\"}","maxPriceType":"string"}], network ["GET /api/products 200","GET /api/products?category=&maxPrice= 200","GET /api/products?category=Electronics&maxPrice=20 200"]
- S4 then maxPrice abc: rows: ["Desk lamp $180"], error ["Error in the response."], network ["GET /api/products?category=Electronics&maxPrice=abc 400"]
- S4 then All, 20: rows: ["Notebook $4.5 (12 left)","Desk lamp $180"], error none, route saw [{"query":"{\"price\":{\"$lte\":\"20\"}}","reqQuery":"{\"category\":\"\",\"maxPrice\":\"20\"}","maxPriceType":"string"}]
- S4 fresh Books, empty max: rows: ["JS Guide $32 (3 left)"], network ["GET /api/products 200","GET /api/products?category=Books&maxPrice= 200"]
- S4 raw GET ?category=Toys: 200 []
- S4 raw GET ?maxPrice=abc: 400 {"stringValue":"\"abc\"","valueType":"string","kind":"Number","value":"abc","path":"price","reason":{},"name":"CastError","message":"Cast to Number failed for value \"abc\" (type string) at path \"pri
- S4 raw GET ?maxprice=5 (lowercase p): 200 ["Notebook","Desk lamp","JS Guide","Headphones"]
- S6 username Admin: error ["Bad username"], network ["POST /api/auth 401"]
- S6 admin / Store123: error ["Bad password"], storage {"token":null,"role":null}
- S6 admin / store123: screen: "Online Store\n\nSigned in as admin Log out\n\nAll\nBooks\nElectronics\nStationery\nSearch\nNotebook $4.5 (12 left)RestockDelete\nDesk lamp $180RestockDelete\nJS Guide $32 (3 left)RestockDelete\nHeadphones $45.99 (7 left)RestockDelete\n\nItems: 0 | Total: $0.00\n\nBooks\nElectronics\nStationery\nAdd product"
- S6 storage: {"token":"eyJ0eXAiOiJKV1QiLCJh...","role":"admin"}
- S6 token payload (base64 decoded): {"username":"admin","role":"admin"}, segments 3
- S6 raw login body keys: 200 token,role
- S6 admin buttons: Restock 4, Delete 4, Add product 1
- S7 refresh after login + quantity: "Online Store\n\nSigned in as admin Log out\n\nAll\nBooks\nElectronics\nStationery\nSearch\nNotebook $4.5 (12 left)RestockDelete\nDesk lamp $180RestockDelete\nJS Guide $32 (3 left)RestockDelete\nHeadphones $45.99 (7 left)RestockDelete\n\nItems: 0 | Total: $0.00\n\nBooks\nElectronics\nStationery\nAdd | storage {"token":"eyJ0eXAiOiJKV1QiLCJh...","role":"admin"}
- S8 restock JS Guide: network: ["PUT /api/products/6b232870b0cafb46bf669fb4 204"], row "JS Guide $32 (8 left)RestockDelete", db ["Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:8(number)","Headphones:45.99:7(number)"]
- S8 restock Desk lamp: row: "Desk lamp $18 (5 left)RestockDelete", db ["Notebook:4.5:12(number)","Desk lamp:18:5(number)","JS Guide:32:8(number)","Headphones:45.99:7(number)"]
- S35 two quick Restock clicks: network: ["PUT /api/products/6b23287fb0cafb46bf669fba 204","PUT /api/products/6b23287fb0cafb46bf669fba 204"], row "JS Guide $32 (8 left)RestockDelete", db ["Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:8(number)","Headphones:45.99:7(number)"]
- S35 after refresh: "JS Guide $32 (8 left)RestockDelete"
- S9 add Pencil 1.25 stock empty: network: ["POST /api/products 201"], body {"name":"Pencil","price":1.25,"stock":null,"category":"Stationery","_id":"6b232883b0cafb46bf669fc4","__v":0}, rows ["Notebook $4.5 (12 left)RestockDelete","Desk lamp $180RestockDelete","JS Guide $32 (3 left)RestockDelete","Headphones $45.99 (7 left)RestockDelete","Pencil $1.25RestockDelete"], form after ["Pencil","1.25",""]
- S9 db: ["Pencil:1.25:null(null)","Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:3(number)","Headphones:45.99:7(number)"]
- S9 restock Pencil: "Pencil $1.25 (5 left)RestockDelete", db ["Pencil:1.25:5(number)","Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:3(number)","Headphones:45.99:7(number)"]
- S9 after refresh rows: ["Pencil $1.25 (5 left)RestockDelete","Notebook $4.5 (12 left)RestockDelete","Desk lamp $180RestockDelete","JS Guide $32 (3 left)RestockDelete","Headphones $45.99 (7 left)RestockDelete"]
- S10 add empty name: network ["POST /api/products 400"], error ["Product validation failed: name: Path `name` is required."]
- S11 add price abc: network ["POST /api/products 400"], error ["Product validation failed: price: Cast to Number failed for value \"abc\" (type string) at path \"price\" for model \"Product\""]
- S11b add Mug after errors: network ["POST /api/products 201"], error none, last row ["Mug $6 (2 left)RestockDelete"], body {"name":"Mug","price":6,"stock":2,"category":"Books","_id":"6b232887b0cafb46bf669fcd","__v":0}
- S12 delete JS Guide: network: ["DELETE /api/products/6b232888b0cafb46bf669fd0 204"], rows ["Notebook $4.5 (12 left)RestockDelete","Desk lamp $180RestockDelete","Headphones $45.99 (7 left)RestockDelete"]
- S12 second tab deletes JS Guide again: ["DELETE 404"], rows ["Notebook $4.5 (12 left)RestockDelete","Desk lamp $180RestockDelete","JS Guide $32 (3 left)RestockDelete","Headphones $45.99 (7 left)RestockDelete"], errors shown 0
- S31 after Log out: "Online Store\nLog in\nAll\nBooks\nElectronics\nStationery\nSearch\nNotebook $4.5 (12 left)\nDesk lamp $180\nJS Guide $32 (3 left)\nHeadphones $45.99 (7 left)\n\nItems: 0 | Total: $0.00", storage {"token":null,"role":null}, login inputs ["","",""]
- S31 wrong password: ["Bad password"]
- S31 bad password, good login, Log out again: login form: ["","",""], error none
- S13 sara screen: "Online Store\n\nSigned in as customer Log out\n\nAll\nBooks\nElectronics\nStationery\nSearch\nNotebook $4.5 (12 left)\nDesk lamp $180\nJS Guide $32 (3 left)\nHeadphones $45.99 (7 left)\n\nItems: 0 | Total: $0.00", Restock buttons 0
- S13 role edited, refresh: Restock 4, add form 1, text "Online Store\n\nSigned in as admin Log out\n\nAll\nBooks\nElectron"
- S13 Restock as edited role: ["PUT /api/products/6b23288bb0cafb46bf669fd6 401"], row "JS Guide $32 (3 left)RestockDelete", error none, db ["Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:3(number)","Headphones:45.99:7(number)"]
- S13 Add as edited role: ["POST /api/products 401"], body {"error":"Admins only"}, error ["Admins only"]
- S13 Delete as edited role: ["DELETE /api/products/6b23288bb0cafb46bf669fd6 401"], rows ["Notebook $4.5 (12 left)RestockDelete","Desk lamp $180RestockDelete","JS Guide $32 (3 left)RestockDelete","Headphones $45.99 (7 left)RestockDelete"]
- S13 sara payload: {"username":"sara","role":"customer"}
- S15 tampered token (role admin, old signature): 401 {"error":"Invalid JWT"}
- S14 no token, role admin: Add: ["POST /api/products 401"], server saw X-Auth [{"xauth":"null","type":"string"}], error ["Invalid JWT"]
- S14 raw POST without the header: 401 {"error":"Missing X-Auth header"}
- S25 bcrypt: stored length 60, new hash equal to stored false, compareSync(store123) true, compareSync(Store123) false, new hash starts $2b$10$, compareSync(store123, new hash) true
- S21 after a server restart: signed-in text "Online Store\n\nSigned in as admin Log out\n\nAll\nBook", restock ["PUT /api/products/6b232892b0cafb46bf669fda 204"]
- S23 PUT stock -5: 400 {"errors":{"stock":{"name":"ValidatorError","message":"Path `stock` (-5) is less than minimum allowed value (0).","properties":{"message":"Path `stock` (-5) is , db ["Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:3(number)","Headphones:45.99:7(number)"]
- S23 PUT stock "8": 204 , db ["Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:8(number)","Headphones:45.99:7(number)"]
- S23 PUT same value 3: 204  length null
- S24 PUT unknown valid id: 404 Not Found
- S24 PUT id abc: 400 {"stringValue":"\"abc\"","valueType":"string","kind":"ObjectId","value":"abc","path":"_id","reason":{},"name":"CastError
- S24 DELETE id abc: 400 {"stringValue":"\"abc\"","valueType":"string","kind":"ObjectId","value":"abc","path":"_id","reason":{},"name":"CastError
- S24 DELETE without id: 404 <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot DELETE /a
- S23 PUT category Toys: 400 {"errors":{"category":{"name":"ValidatorError","message":"`Toys` is not a valid enum value for path `category`.","properties":{"message":"`Toys` is not a valid 
- S23 POST extra field color, no stock, no category: 201 {"name":"Cable","price":3,"stock":0,"_id":"6b232896b0cafb46bf669fe6","__v":0}
- S23 POST stock "": 201 {"name":"Ruler","price":2,"stock":null,"_id":"6b232896b0cafb46bf669fe7","__v":0}
- S22 page loads with the server down: rows [], error ["Cannot reach the store."], cart "Items: 0 | Total: $0.00", page errors []
- S22 list loaded, then server down, Search: rows ["Notebook $4.5 (12 left)","Desk lamp $180","JS Guide $32 (3 left)","Headphones $45.99 (7 left)"], error ["Cannot reach the store."]
- S22 login with the server down: error ["Cannot reach the store."], page errors ["Failed to fetch"]
- S5 no dependency array: GET requests in about 2 s: 252, first ["GET /api/products 200","GET /api/products 200","GET /api/products 200"]
- S5 [] then Books + Search: network ["GET /api/products 200"], rows ["Notebook $4.5 (12 left)","Desk lamp $180","JS Guide $32 (3 left)","Headphones $45.99 (7 left)"]
- S26 newCart = cart, type 2 in Notebook: cart "Items: 0 | Total: $0.00", box ""
- S26 then Search (re-render): cart "Items: 02 | Total: $9.00", box "2"
- S27 for...in, Notebook 2: cart "Items: 0 | Total: $0.00", page errors []
- S27b Number(quantity) on line 35: Notebook 2, JS Guide 1: cart "Items: 3 | Total: $41.00"
- S27b then Notebook cleared: cart "Items: 1 | Total: $32.00", box ""
- S3b stock > 0 &&: Desk lamp row: "Desk lamp $18"
- S28 swapped ifs: ?category=Electronics&maxPrice=20: 200 ["Desk lamp","Headphones"]
- S28 swapped ifs: ?maxPrice=20: ["Notebook","Desk lamp"]
- S28 base: ?category=Electronics&maxPrice=20: 200 ["Desk lamp"]
- S16 adminOnly before checkToken: Add as admin: ["POST /api/products 500"], body "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Error</title>\n</head>\n<body>\n<pre>TypeError: Canno", error none, page errors ["Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON"], server ["TypeError: Cannot read properties of undefined (reading 'role')"], checkToken ran 0, db ["Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:3(number)","Headphones:45.99:7(number)"]
- S17 no express.json(): login: ["POST /api/auth 500"], error none, page errors ["Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON"], server ["TypeError: Cannot read properties of undefined (reading 'username')"], storage {"token":null,"role":null}
- S17b json() after routers: login: 500 <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<, server []
- S18 no return: POST without X-Auth: 401 {"error":"Missing X-Auth header"}, server ["Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client"], db ["Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:3(number)","Headphones:45.99:7(number)"]
- S19 req.headers["X-Auth"]: admin PUT: 401 {"error":"Missing X-Auth header"}
- S20 login: "Online Store\n\nSigned in as admin Log out\n\nAll\nBook", network ["POST /api/auth 200"]
- S20 restock: ["PUT /api/products/6b2328a8b0cafb46bf66a080 401"], row "JS Guide $32 (3 left)RestockDelete"
- S20 raw PUT with that token: 401 {"error":"Invalid JWT"}
- S29 without runValidators: PUT stock -5: 204 , db ["Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:-5(number)","Headphones:45.99:7(number)"]
- S30 no return, unknown user: 401 {"error":"Bad username"}, server ["TypeError: Cannot read properties of null (reading 'password')"]
- S32 Login.jsx uses response.ok: screen "Online Store\nLog in\nAll\nBooks\nElectronics\nStationery\nSearch\n", page errors ["response is not defined"]
- S40 Restock JS Guide: PUT route saw: [{"putId":"6b2328acb0cafb46bf66a0aa","idType":"string","body":"{\"stock\":8}"}], network ["PUT /api/products/6b2328acb0cafb46bf66a0aa 204"]
- S38 Add Mug: POST route saw: [{"postBody":"{\"name\":\"Mug\",\"price\":\"6\",\"stock\":\"2\",\"category\":\"Books\"}","priceType":"string"}], response {"name":"Mug","price":6,"stock":2,"category":"Books","_id":"6b2328aeb0cafb46bf66a0ae","__v":0}
- S41 Books, empty max: route saw: []
- S36 braces in map: Restock JS Guide: network ["PUT /api/products/6b2328b0b0cafb46bf66a0b7 204"], li count 0, h1 count 0, page errors ["Cannot read properties of undefined (reading '_id')","Cannot read properties of undefined (reading '_id')"], db ["Notebook:4.5:12(number)","Desk lamp:18:0(number)","JS Guide:32:8(number)","Headphones:45.99:7(number)"]
- S37a order 7, 9, 8: login: 200
- S37b order 9, 7, 8: login: 500
- S37c order 8, 7, 9: login: 200
- S37d order 9, 8, 7: login: 500
- S39 modifiedCount on line 36: PUT stock 3 (same), then 8: 404, 204
- S39 base: PUT stock 3 (same): 204
- S32b before refresh: "Online Store\nLog in\nAll\nBooks\n", error none, storage {"token":"eyJ0eXAiOiJKV1QiLCJh...","role":"admin"}
- S32b after refresh: "Online Store\n\nSigned in as admin Log out"
- S42 no try/catch: GET ?maxPrice=abc: 500 <!DOCTYPE html> <html lang="en"> <head> <meta charset="utf-8
- S33 count = count + quantity with "2" then "1": "021" (string)
- S33 count += Number(quantity) with "2" then "1": 3 (number)
- S33 count = quantity + count with "2" then "1": "120" (string)
- S33 count += Number(count + quantity) with "2" then "1": 23 (number)
- S33 count += parseInt(quantity) with "2" then "1": 3 (number)
- S33 45.99 * "3": 137.97, toFixed(2) "137.97", typeof toFixed string
- S33 null + 5: 5, undefined + 5 null

## Items and the runs behind their keys
- B-mock1-1 (key C): S1, S3b
- B-mock1-2 (key B): S2
- B-mock1-3 (key D): S2
- B-mock1-4 (key A): S2
- B-mock1-5 (key C): S33, S27b
- B-mock1-6 (key B): S27
- B-mock1-7 (key A): S4
- B-mock1-8 (key C): S4
- B-mock1-9 (key B): S4
- B-mock1-10 (key A): S4
- B-mock1-11 (key B): S41
- B-mock1-12 (key D): S4
- B-mock1-13 (key D): S4
- B-mock1-14 (key B): S28
- B-mock1-15 (key D): S22
- B-mock1-16 (key C): S5
- B-mock1-17 (key A): S6
- B-mock1-18 (key A): S6
- B-mock1-19 (key C): S6
- B-mock1-20 (key D): S25
- B-mock1-21 (key C): S7
- B-mock1-22 (key C): S31
- B-mock1-23 (key D): S21
- B-mock1-24 (key A): S40
- B-mock1-25 (key D): S8
- B-mock1-26 (key A): S35
- B-mock1-27 (key A): S36
- B-mock1-28 (key B): S26
- B-mock1-29 (key C): S38
- B-mock1-30 (key A): S10
- B-mock1-31 (key D): S9
- B-mock1-32 (key D): S23
- B-mock1-33 (key A): S13
- B-mock1-34 (key D): S13
- B-mock1-35 (key B): S13, S15
- B-mock1-36 (key A): S14
- B-mock1-37 (key C): S12
- B-mock1-38 (key C): S24
- B-mock1-39 (key B): S24
- B-mock1-40 (key B): S4, S23
- B-mock1-41 (key B): S23, S29
- B-mock1-42 (key A): S39
- B-mock1-43 (key C): S16
- B-mock1-44 (key D): S17
- B-mock1-45 (key B): S37
- B-mock1-46 (key C): S18
- B-mock1-47 (key A): S19
- B-mock1-48 (key B): S20
- B-mock1-49 (key B): S30
- B-mock1-50 (key D): S32
