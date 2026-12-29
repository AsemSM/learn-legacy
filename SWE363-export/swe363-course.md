# SWE 363 Web Engineering and Development

*Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it). 7 chapters, 294 slides, 47 quick checks, 152 book questions.*

An interactive course on Web Engineering and Development (SWE 363, KFUPM): JavaScript, React, web APIs and JSON, Node.js and Express, MongoDB with Mongoose, RESTful web APIs, token authentication and a full MERN app, with live code panels you can run, sequence diagrams, practice questions shaped like the final exam, and a built-in AI tutor.

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

**Contents**

- [Chapter 1: The web in 10 minutes](#chapter-1-the-web-in-10-minutes)
  - [1.0 Start](#10-start)
  - [1.1 The web](#11-the-web)
  - [1.2 Addresses and URLs](#12-addresses-and-urls)
  - [1.3 HTTP](#13-http)
- [Chapter 4: JavaScript](#chapter-4-javascript)
  - [4.0 Start](#40-start)
  - [4.1 Values and conversions](#41-values-and-conversions)
  - [4.2 Decisions and functions](#42-decisions-and-functions)
  - [4.3 Shared data](#43-shared-data)
  - [4.4 Built-ins and errors](#44-built-ins-and-errors)
  - [4.5 Mixed review](#45-mixed-review)
- [Chapter 5: React](#chapter-5-react)
  - [5.0 Start](#50-start)
  - [5.1 Data from another server](#51-data-from-another-server)
  - [5.2 React building blocks](#52-react-building-blocks)
  - [5.3 Events and state](#53-events-and-state)
  - [5.4 Forms](#54-forms)
  - [5.5 Fetching data](#55-fetching-data)
  - [5.6 Mixed review](#56-mixed-review)
- [Chapter 6: Node.js and Express](#chapter-6-nodejs-and-express)
  - [6.0 Start](#60-start)
  - [6.1 Full stack and Node.js](#61-full-stack-and-nodejs)
  - [6.2 npm and packages](#62-npm-and-packages)
  - [6.3 Modules](#63-modules)
  - [6.4 Express](#64-express)
  - [6.5 Request data](#65-request-data)
  - [6.6 Mixed review](#66-mixed-review)
- [Chapter 7: MongoDB and REST APIs](#chapter-7-mongodb-and-rest-apis)
  - [7.0 Start](#70-start)
  - [7.1 MongoDB](#71-mongodb)
  - [7.2 Mongoose](#72-mongoose)
  - [7.3 REST APIs](#73-rest-apis)
  - [7.4 fetch](#74-fetch)
  - [7.5 Mixed review](#75-mixed-review)
- [Chapter 8: Authentication and a full MERN app](#chapter-8-authentication-and-a-full-mern-app)
  - [8.0 Start](#80-start)
  - [8.1 A server calls an API](#81-a-server-calls-an-api)
  - [8.2 Tokens](#82-tokens)
  - [8.3 Password hashing](#83-password-hashing)
  - [8.4 Message Board: back end](#84-message-board-back-end)
  - [8.5 Message Board: front end](#85-message-board-front-end)
  - [8.6 Login for the board](#86-login-for-the-board)
  - [8.7 Mixed review](#87-mixed-review)
- [Chapter 9: Exam-eve review](#chapter-9-exam-eve-review)
  - [9.0 Overview](#90-overview)
  - [9.1 The booklet](#91-the-booklet)
  - [9.2 JavaScript](#92-javascript)
  - [9.3 React](#93-react)
  - [9.4 Node and Express](#94-node-and-express)
  - [9.5 MongoDB and REST](#95-mongodb-and-rest)
  - [9.6 Auth and MERN](#96-auth-and-mern)
  - [9.7 Textbook and code](#97-textbook-and-code)
  - [9.8 Mixed review](#98-mixed-review)
- [Practice: book questions](#practice-book-questions)
  - [Chapter 1: The web in 10 minutes, book questions](#chapter-1-the-web-in-10-minutes-book-questions)
  - [Chapter 4: JavaScript, book questions](#chapter-4-javascript-book-questions)
  - [Chapter 5: React, book questions](#chapter-5-react-book-questions)
  - [Chapter 6: Node.js and Express, book questions](#chapter-6-nodejs-and-express-book-questions)
  - [Chapter 7: MongoDB and REST APIs, book questions](#chapter-7-mongodb-and-rest-apis-book-questions)
  - [Chapter 8: Authentication and a full MERN app, book questions](#chapter-8-authentication-and-a-full-mern-app-book-questions)
  - [Chapter 9: Exam-eve review, book questions](#chapter-9-exam-eve-review-book-questions)

## Chapter 1: The web in 10 minutes

**Scope:** A fast-read chapter on how the web works: internet vs web, FTP, Tim Berners-Lee and the three parts of the web (HTML, browser, HTTP); webpage, website, web server, browser, hypertext and markup; browser wars, W3C, HTML5, WHATWG and the HTML Living Standard; HTML for structure, CSS for appearance, JavaScript for behaviour; packets, IP addresses (IPv4 32 bits, IPv6 128 bits), domain names, DNS and root servers, registrars; top-level domain categories (gTLD, sTLD, ccTLD), second- and third-level domains read right to left; URL parts (scheme, hostname, path, query string, fragment); webpage errors, 404 and linkrot; TCP/IP, HTTP versions, the request-response exchange and how many requests a page needs; the four parts of an HTTP message and common headers; request methods (GET, HEAD, POST, PATCH, PUT, DELETE); status codes 200, 301, 302, 304, 403, 404, 500 and URL shortening; browser caching with ETag and If-None-Match, If-Modified-Since, Expires and Cache-Control; HTTPS, TLS, certificates and the steps of an HTTPS connection.

*Reading: Web Engineering and Development textbook, Chapter 1, the web history, addresses and HTTP sections · 13 slides in the deck (2 quick checks), 10 book questions, sections: 0. Start, 1. The web, 2. Addresses and URLs, 3. HTTP*

**Key points of the chapter:**
- The internet (1969) is the network; the web (early 1990s, Tim Berners-Lee) is one use of it: HTML files, a browser, and the HTTP protocol.
- HTML gives structure and content, CSS layout and appearance, JavaScript behaviour. WHATWG (since 2019) publishes the HTML Living Standard; HTML5 was the W3C's last.
- IPv4: 32 bits, four numbers from 0 to 255. IPv6: 128 bits. DNS turns a domain name into an IP address before anything is sent.
- Domain levels read right to left: in `cs.stanford.edu` the TLD is edu, the second level stanford, the third level cs.
- URL parts: scheme, hostname, path, query string after `?`, fragment after `#`.
- One HTTP request per resource, one response per request. A message is a start line, headers, a blank line and an optional body.
- GET reads, HEAD is GET without the body, POST creates, PATCH modifies, PUT replaces, DELETE deletes. 200 OK, 301/302 redirect, 304 not modified, 403 forbidden, 404 not found, 500 server error.
- A cached copy is checked with `If-None-Match: <ETag>`: 304 with no body if unchanged, 200 with a new ETag if changed. HTTPS encrypts with TLS and a certificate.

### 1.0 Start

#### The web in 10 minutes: internet, addresses and HTTP

*Label: SWE 363 · Chapter 1 · Chapter 1, slide 1 of 13 · title slide · id `ch1:start`*

This chapter is a fast read: six short screens of facts that multiple-choice questions like to test, two quick checks, and a short practice set. Read each screen once, then say its **Remember** line without looking.

Start with the two words people mix up. A **computer network** lets computers communicate. The **internet** began in 1969 as four networked computers and is now the largest network on Earth. Early on it carried email, discussion boards and file transfers; **FTP** (File Transfer Protocol) let a user log in to another computer, list its files and download them.

In the early 1990s **Tim Berners-Lee** built an easier way to share documents over the internet: the **World Wide Web**. It had three parts: text files called **HTML** files that link to other files, a **browser** program to view them, and the **HTTP** protocol to move them between computers. So the web is one use of the internet, not the internet itself: email, music and video travel over the internet too.

**Remember:** Internet: the network (1969). Web: HTML files + browser + HTTP, built on it (early 1990s).

### 1.1 The web

#### Pages, browsers, and who sets the HTML standard

*Label: The web · Chapter 1, slide 2 of 13 · teaching slide · id `ch1:pages-standards`*

A **webpage** is a document viewed in a **browser**, the program that downloads HTML, shows it formatted and follows its links. Related pages form a **website**, stored on a **web server**: a computer running a program that serves pages. **HTML** (HyperText Markup Language) is the standard page language: **hypertext** is text with links, **markup** is marks that describe links, formatting and images.

Browser-only extensions once broke pages in other browsers, so standards won. The **W3C** (World Wide Web Consortium) ran HTML up to **HTML5**, its last. Since 2019 **WHATWG**, whose members include the major browser makers, publishes the **HTML Living Standard**: no version numbers, always evolving.

Modern pages keep three jobs apart, so each language has one role (table on the right).

**On the board:**

| Language | Its job | On a coffee shop order page |
|---|---|---|
| HTML | Structure and content | The heading text, the menu, the Order button |
| CSS | Layout and appearance | The heading's font and colour, the alignment |
| JavaScript | Dynamic behaviour | Tax and total that update as you pick |

| When | What happened |
|---|---|
| 1990 | The first web browser |
| 1994 | The W3C is created |
| 1995 to 2002 | First browser war: new features, incompatible pages; Internet Explorer wins |
| 2004 to 2013 | Second browser war: speed and standards; Chrome wins |
| 2014 | HTML5 published (the W3C's last HTML standard) |
| 2019 | WHATWG takes over HTML: the HTML Living Standard |

Growth: internet users passed 1 billion in 2005 and kept rising (about 5.3 billion by 2023). Websites passed 1 billion and peaked in 2016, then fell.

**Remember:** W3C: up to HTML5. WHATWG since 2019: the HTML Living Standard. HTML structure, CSS look, JavaScript behaviour.

#### Practice from the book

*Label: Practice · The web · Chapter 1, slide 3 of 13 · practice launcher · id `ch1:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W1-N1, W1-N2.

### 1.2 Addresses and URLs

#### IP addresses and DNS

*Label: Addresses and URLs · Chapter 1, slide 4 of 13 · teaching slide · id `ch1:ip-dns`*

Computers send **packets**: each holds a To and a From **IP address**, the data, and setup information. An IP address (Internet Protocol address) is a computer's unique internet address: four numbers with dots, each 8 bits, so **0 to 255**, and **32 bits** in all.

A **domain name** such as `wikipedia.org` is a name for an IP address: easier to remember, and the number may change. Capitals do not matter. Before sending, the computer asks a **DNS** server (Domain Name System) to turn the name into an IP address. Thirteen **root servers** head DNS; the operating system or the ISP keeps their addresses.

A name is registered with a **registrar**, usually for a yearly fee, and listed publicly in ICANN's Whois. The hosting company points the name at the site's IP address in DNS.

**On the board:**

|   | IPv4 | IPv6 |
|---|---|---|
| Address size | 32 bits | 128 bits |
| How many | 2^32, about 4 billion: no longer enough | 2^128, about 3.4 × 10^38 |
| Today | Still in use | Used alongside IPv4, for a long time to come |

```
     198 .       51 .      100 .        7
11000110 00110011 01100100 00000111
```

A valid IPv4 address has exactly four numbers, each from 0 to 255: `254.364.180.44` fails (364), and `25.9.202.163.105` fails (five numbers).

**Remember:** IPv4 is 32 bits in four numbers of 0 to 255; IPv6 is 128 bits, and both are in use. DNS turns a domain name into an IP address first.

#### Domain levels, and the five parts of a URL

*Label: Addresses and URLs · Chapter 1, slide 5 of 13 · teaching slide · id `ch1:domains-urls`*

Domain names are read **from right to left**. The **top-level domain** (TLD) is the last part; IANA (Internet Assigned Numbers Authority) manages TLDs. Next comes the **second-level domain**, usually the owner: `wikipedia` in `wikipedia.org`. Further left, a third level names a part of it: `cs` in `cs.stanford.edu`. `www` is a common third level for the web server, often optional. Scams abuse the order: `bankofamerica.xxyz.com` belongs to xxyz.com.

A **URL** (Uniform Resource Locator) is the location of a **web resource**: anything you can fetch, like an HTML file, an image, a video or a stylesheet. Chrome hides the scheme and the `www`, but they are still part of the URL.

**On the board:**

| TLD category | Examples |
|---|---|
| gTLD, generic | `.com` (most common), `.net`, `.org`, `.biz`, `.info`; over 1,200, new ones like `.pizza` |
| sTLD, sponsored | `.edu`, `.gov`, `.mil`, each run by a community sponsor |
| ccTLD, country code | Two letters per country: `.uk`, `.ru`, `.de` |

| URL part | Example and value |
|---|---|
| Scheme | `https` in `https://www.cdc.gov/alcohol`; others: http, mailto, file |
| Hostname | `www.cdc.gov`: the full domain name after the scheme |
| Path | `/alcohol`: right of the hostname |
| Query string | After `?`, data for the server: `watch?v=uu7XCEMdSHg` |
| Fragment | After `#`, a place in the page: `/wiki/URL#History` |

**Remember:** Read domains right to left: TLD, then second level (the owner), then third level. URL: scheme, hostname, path, ?query, #fragment.

#### Quick check: Domain levels

*Label: Check · Domain levels · Chapter 1, slide 6 of 13 · quick check · id `ch1:check-domain`*

**Question:** A message links to `bankofamerica.xxyz.com`. Which part is the second-level domain, the part that names the organization behind the site?

- **A.** `bankofamerica`
- **B.** `com`
- **C.** `bankofamerica.xxyz`
- **D.** `xxyz`  (correct)

**Answer:** D. `xxyz`

**Why:** Levels count from the right: com is the top level, xxyz the second level, and bankofamerica only a third-level name that xxyz.com chose.

**Why not the others:**
- A: bankofamerica is a third-level name inside xxyz.com.
- B: com is the top-level domain.
- C: Each dot separates a level; only xxyz is the second level.

**Hint:** Start counting at the right end.

*Source: book section text on the right-to-left order, activity 1.2.6*

#### Practice from the book

*Label: Practice · Addresses and URLs · Chapter 1, slide 7 of 13 · practice launcher · id `ch1:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W1-N4.

### 1.3 HTTP

#### One page, several requests

*Label: HTTP · Chapter 1, slide 8 of 13 · teaching slide · id `ch1:http-exchange`*

**TCP/IP** (Transmission Control Protocol/Internet Protocol) moves packets; **HTTP** (HyperText Transfer Protocol) runs on it, between browsers and servers. HTTP/1.1 served most of the web's life; HTTP/2 is faster; HTTP/3 faster again, using UDP instead of TCP.

Opening `https://www.w3.org/test.html`: **DNS lookup** (104.18.22.19), **TCP connection**, **HTTP request** for test.html, **HTTP response** with it. The HTML holds `<img src="field.jpg">`, so a second request fetches the image; then the connection closes.

**One request per resource, one response per request**: a page using four resources costs 5 requests. Each message has a **start line** (request: method, path, version; response: version, status code, phrase), zero or more **headers** (`Name: value`), a **blank line**, and an optional **body**.

**On the board:**

```
GET /wiki/World_Wide_Web HTTP/1.1
Host: en.wikipedia.org
User-Agent: Mozilla/5.0 Chrome/48.0.2564
```

```
HTTP/1.1 200 OK
Content-Length: 56579
Content-Type: text/html
Date: Fri, 12 Feb 2016 21:09:32 GMT
Last-Modified: Thu, 11 Feb 2016 18:49:40 GMT
Server: nginx/1.9.4

<!DOCTYPE html> ...
```

| Header | Means |
|---|---|
| Host, User-Agent | Request: the domain of the path; the browser asking |
| Content-Length, Content-Type | Response: bytes in the body; its media type |
| Date, Last-Modified | Response: when it was made; when the resource last changed |
| Server | Response: the web server software |

**Remember:** One request and one response per resource. Message: start line, headers, blank line, optional body.

#### Request methods and status codes

*Label: HTTP · Chapter 1, slide 9 of 13 · teaching slide · id `ch1:methods-status`*

The usual exchange is a **GET** answered with **200** and the resource. The **request method** says what to do; the **status code**, three digits, says how it went. POST often carries form data; POST, PATCH, PUT and DELETE let web services create, change and delete resources.

**URL shortening**: `http://tinyurl.com/urlwiki` answers **301** with a `Location` header holding the full Wikipedia URL.

Three different failures. Unknown domain: the browser says the site cannot be found. Domain found but the server is off or unreachable: not responding. Server reached but no such page: **404**. A once-valid link that now gives 404 is **linkrot**; the Wayback Machine keeps old copies.

**On the board:**

| Method | Meaning |
|---|---|
| GET | Get a representation of the resource |
| HEAD | Same response as GET, without the body |
| POST | Create a new resource from the body |
| PATCH | Modify an existing resource with the body |
| PUT | Replace an existing resource with the body |
| DELETE | Delete an existing resource |

| Status | Meaning |
|---|---|
| 200 OK | Success |
| 301 Moved Permanently | Always use a different URL from now on |
| 302 Found | Use a different URL for now |
| 304 Not Modified | Unchanged since you last asked |
| 403 Forbidden | No permission for this resource |
| 404 Not Found | The resource could not be found |
| 500 Internal Server Error | Something unexpected went wrong on the server |

**Remember:** HEAD is GET without the body; PATCH modifies, PUT replaces. 301 permanent and 302 temporary redirect; 404 only once the server was reached.

#### Quick check: Status codes

*Label: Check · Status codes · Chapter 1, slide 10 of 13 · quick check · id `ch1:check-redirect`*

**Question:** You click `http://tinyurl.com/urlwiki`, a short link to a Wikipedia article. What does the shortening service send back?

- **A.** 404 Not Found: no file is named urlwiki
- **B.** 200 OK with the full article in the body
- **C.** 301 with a Location header  (correct)
- **D.** 304 Not Modified with an empty body

**Answer:** C. 301 with a Location header

**Why:** A short link is a permanent redirect: status 301 Moved Permanently, with the full URL in the Location header. The browser then requests that URL.

**Why not the others:**
- A: urlwiki is a known short name, so there is nothing missing.
- B: The service redirects; the article comes from Wikipedia in a second request.
- D: 304 answers a cache check, not a first visit to a short link.

**Hint:** The service does not hold the article.

*Source: book URL shortening box and activity 1.3.4*

#### Caching with ETags, and HTTPS

*Label: HTTP · Chapter 1, slide 11 of 13 · teaching slide · id `ch1:caching-https`*

A **browser cache** keeps web content on your computer, so a page you open again need not download again unless it changed. An **ETag** (entity tag) names one version of a resource and changes with it. The browser sends its cached ETag in `If-None-Match`: unchanged gives **304** with no body; changed gives **200** with the content and a new ETag. Servers do not always make ETags.

More caching headers: `If-Modified-Since` (send only if changed after this time), `Expires` (when the copy goes stale), `Cache-Control: no-store` (never cache) or `max-age=180` (keep 180 seconds).

A **network sniffer** can read plain HTTP. **HTTPS** encrypts it with **TLS** (Transport Layer Security, asymmetric public keys), using a **digital certificate** from a trusted **certificate authority**.

**On the board:**

| Browser sends | Server answers | Browser shows |
|---|---|---|
| GET test.html | 200 OK, ETag: 123abc | "Hello, Pam!" and caches it |
| GET test.html If-None-Match: 123abc | 304 Not Modified, no body | The cached page |
| (the file changes on the server) | It now has ETag 678efg | (nothing sent yet) |
| GET test.html If-None-Match: 123abc | 200 OK, ETag: 678efg | "Goodbye, Pam!" and updates the cache |

| HTTPS step | What happens |
|---|---|
| 1 | The browser asks for an HTTPS connection |
| 2 | The server sends its digital certificate |
| 3 | Browser and server generate session keys |
| 4 | They exchange encrypted data |

**Remember:** If-None-Match carries the cached ETag: 304 and no body if unchanged, 200 and a new ETag if changed. HTTPS = HTTP encrypted by TLS, with a certificate.

#### Practice from the book

*Label: Practice · HTTP · Chapter 1, slide 12 of 13 · practice launcher · id `ch1:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W1-N6, W1-N8, W1-N9.

#### Finish

*Chapter 1, slide 13 of 13 · finish slide · id `ch1:finish`*

## Chapter 4: JavaScript

**Scope:** The slides cover JavaScript basics for web apps: let/const and types, arithmetic and precedence, the + string rule, parseInt/parseFloat/NaN/isNaN, == vs ===, string comparison, truthy and falsy, if/else-if, ternary, switch, loops, functions (arguments, defaults, return, declarations vs expressions vs arrows), arrays (index, push/pop/shift/unshift/splice, looping, passing by reference, indexOf, sort, map/filter/find/some/slice), objects (properties, methods, this, getters and setters, primitives vs references), object maps and Map, String methods and template literals, Date, Math, and exceptions with try/catch/finally and Error objects.

*Reading: Web Engineering and Development textbook, Chapter 4 (JavaScript) · 54 slides in the deck (9 quick checks), 27 book questions, sections: 0. Start, 1. Values and conversions, 2. Decisions and functions, 3. Shared data, 4. Built-ins and errors, 5. Mixed review*

**Key points of the chapter:**
- `+` joins as soon as either side is a string; `- * / %` turn strings into numbers; evaluation runs left to right.
- `==` converts before comparing, `===` needs the same type and value; `switch` uses `===`; two strings compare character by character.
- Falsy: `0`, `""`, `NaN`, `undefined`, `null`, `false`. Everything else, including `"false"`, `"0"` and `[]`, is truthy.
- A missing argument, property, array element or `return` gives `undefined`; reading a property of `undefined` throws a TypeError.
- Arrays and objects are shared by reference: changing a parameter's contents changes the caller's; pointing the parameter at a new object does not.
- `sort()` without a comparator sorts as text; `push pop shift unshift splice sort` change the array, `map filter slice` and string methods return new values.
- Object maps use `obj[key]`, `for...in`, `in`, `delete` and string keys; a `Map` uses `set get has delete`, `size` and `for...of`.
- `throw` jumps to the nearest `catch`; `finally` always runs; Date months run from 0 to 11.

### 4.0 Start

#### JavaScript: predict exactly what it prints

*Label: SWE 363 · Chapter 4 · Chapter 4, slide 1 of 54 · title slide · id `ch4:start`*

**The question this chapter answers:** when JavaScript quietly converts types, shares objects instead of copying them, and fills gaps with `undefined` instead of stopping, how do you predict exactly what a program prints?

**The problem.** Professor X's grade helper averages homework scores. For some students it prints 22714298.25, for others NaN. Nothing crashes and the code looks right.

**After this chapter you can** read a short program and say what every line prints: conversions, equality, branches, functions, arrays, objects, maps, strings, dates, Math and exceptions. Every rule is shown running in the page, and every edge case is one the exam can use.

#### What does the grade helper print for text?

*Label: The problem · Chapter 4, slide 2 of 54 · teaching slide · id `ch4:opener`*

Here is the helper. `findAverage` adds the scores with `forEach` and divides by how many there are. With the numbers 90, 85, 71 and 93 it prints 84.75, as it should.

But the scores now come from a web form, and a form hands over **text**: `"90"`, not 90. Guess what the first line prints, then watch it run.

No error appears. JavaScript converted, joined and divided without a word. By the end of Part A you will be able to explain every digit of that number, and the two NaN lines below it.

**Interactive model (described, since it runs only in the app):** Live panel (guess first): the textbook findAverage with string scores ["90","85","71","93"] prints Average = 22714298.25; [60,"cat",70] and [] print Average = NaN.

**Remember:** JavaScript rarely stops on a type mistake: it converts and carries on, so wrong input gives a wrong number, not an error.

#### Four parts, four kinds of surprise

*Label: The plan · Chapter 4, slide 3 of 54 · teaching slide · id `ch4:journey`*

The chapter follows the grade helper as it grows, and every section explains one more way it went wrong.

**Part A** explains the numbers: how `+`, `==` and `if` convert values. **Part B** adds decisions and functions, where a missing value quietly becomes `undefined`. **Part C** stores the scores in arrays, objects and maps, which are shared, not copied. **Part D** uses strings, dates and Math, and finally makes the helper throw clear errors instead of printing nonsense.

Each part ends with a short recap. Before reading it, say the part's rule in your own words.

**On the board:**

**Part A**Values+ joins when either side is text; == converts, === does not; six values count as false.In the helper: 22714298.25 and NaN

**Part B**Decisions and functionsThe first true branch wins; switch is strict; a missing argument or return is undefined.In the helper: A 95 graded D

**Part C**Shared dataArrays and objects are shared, not copied; some methods change the array itself.In the helper: The class average moved by itself

**Part D**Built-ins and errorsStrings never change; months start at 0; throw jumps to catch, finally always runs.In the helper: A crash with no message

**Remember:** Values convert, decisions pick the first true branch, data is shared, built-ins have their own rules, and exceptions stop the nonsense.

### 4.1 Values and conversions

#### Declaring values

*Label: Values and conversions · Chapter 4, slide 4 of 54 · teaching slide · id `ch4:declaring`*

`let` declares a variable; `const` declares one that can never be reassigned, so it needs a value at once. A variable holds any type and can switch: JavaScript is **dynamically typed**. There is no `int`: 650000 and 2.5 are both **number**. The other types are string, boolean, array, object, `undefined` (declared, never given a value) and `null` (deliberately empty).

Names use letters, digits, `_` and `$`, never start with a digit, and are camelCase by convention. Comments are `//` and `/* */`. A semicolon is required only between two statements on one line.

Two traps: `const` stops reassignment, not change, and a `let` variable cannot be used above its line. Older code uses `var`, which has looser rules.

**On the board:**

```
const n = 9;
n = 10;               // TypeError: Assignment to constant variable.

const a = [1];
a.push(2);            // allowed: a is now [1, 2]

console.log(x);       // ReferenceError: Cannot access 'x'
let x = 1;            //   before initialization

let 9to5;             // SyntaxError: starts with a digit
let s = 'Danny O'Sullivan';   // SyntaxError
let t = 1 let u = 2   // SyntaxError: needs a ; between them

console.log(typeof NaN, typeof null, typeof []);
```

Console

```
number object object
```

**Remember:** let can be reassigned, const cannot (but its array or object can still change); every number is one type, number.

#### Arithmetic in one look

*Label: Values and conversions · Chapter 4, slide 5 of 54 · teaching slide · id `ch4:arithmetic`*

The operators are `+ - * / % **` plus `++` and `--`. Parentheses come first, then `**`, then `* / %`, then `+ -`. There is no integer division: `5 / 2` is 2.5.

A compound assignment evaluates its whole right side first, so `points *= 3 + 1` multiplies by 4. `x++` gives the old value and then adds one; `++x` adds first.

Numbers are binary fractions, so `0.1 + 0.2` is not exactly 0.3, and dividing by zero gives `Infinity`, not an error.

**On the board:**

```
console.log(3 + 5 * 2, (3 + 4) % 5, 3 ** 2 * 5);

let points = 2;
points *= 3 + 1;
console.log(points);

let x = 5;
let y = x++;
console.log(x, y);

console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3, 1 / 0);
```

Console

```
13 2 45
8
6 5
0.30000000000000004 false Infinity
```

**Remember:** Precedence: parentheses, **, then * / %, then + -; compound assignment uses the whole right side; x++ returns the old value.

#### When does + add, and when does it join?

*Label: Values and conversions · Chapter 4, slide 6 of 54 · teaching slide · id `ch4:plus-joins`*

The first rule of the chapter. **If either side of `+` is a string, the other side becomes a string and the two are joined.** Only when both sides are numbers does `+` add. Every other arithmetic operator, `- * / %`, turns strings into numbers.

Evaluation still runs left to right after precedence, so the moment a string appears, everything after it is joining: `4 + 4 + "px"` adds first, while `"px" + 4 + 4` joins from the start.

Now the helper: `0 + "90"` is `"090"`, the sum grows into `"090857193"`, and dividing that text by 4 turns it back into a number: 22714298.25.

**Interactive model (described, since it runs only in the app):** Live editable panel (guess first): "3" + 5 * 2 is "310", 1 + 2 + "3" is "33", "1" + 2 + 3 is "123", "5" - 2 is 3, "3" - "1" + "2" is "22", 10 + "ten" is "10ten".

**Remember:** + with any string joins as text; - * / % convert strings to numbers; read left to right after precedence.

#### Turning text into numbers

*Label: Values and conversions · Chapter 4, slide 7 of 54 · teaching slide · id `ch4:parse`*

The fix for the helper is to convert on purpose. `parseInt` and `parseFloat` read the **leading** digits of a string and stop at the first character that does not fit: `parseInt("5.123")` is 5. Leading spaces are skipped. If the text does not start with a number, the result is `NaN`, "not a number", and any arithmetic with `NaN` gives `NaN`.

`isNaN(x)` converts `x` first, then asks. You need it because `NaN` is not equal to anything, not even itself.

`prompt()` also returns text, so `age + 1` with "21" gives "211" while `age - 1` gives 20.

**Interactive model (described, since it runs only in the app):** Live editable panel: parseInt("5.123") 5; parseFloat("3.2 C") + parseInt(" 1.7") 4.2; 3 + parseInt("pig") NaN; isNaN("dog") true, isNaN("123") false; NaN === NaN false; age "21": age + 1 "211", age - 1 20, parseInt(age) + 1 22.

**Worked example.**

Beyond the textbook: `isNaN("")` and `isNaN(" ")` are false, because empty text converts to 0.

**Remember:** parseInt/parseFloat read leading digits and give NaN when there are none; NaN === NaN is false, so test with isNaN.

#### Quick check: Text to numbers

*Label: Check · Text to numbers · Chapter 4, slide 8 of 54 · quick check · id `ch4:check-parse`*

**Question:** What does this print? ```
console.log(2 + isNaN("oink") + isNaN("5"));
```

- **A.** NaN
- **B.** 2
- **C.** 3  (correct)
- **D.** 2truefalse

**Answer:** C. 3

**Why:** `isNaN("oink")` is true and `isNaN("5")` is false. No string is involved, so `+` adds and turns the booleans into numbers: 2 + 1 + 0 = 3.

**Why not the others:**
- A: Neither operand is NaN: isNaN returns booleans, and true and false become 1 and 0.
- B: That would be right only if both tests were false. "oink" cannot become a number, so the first test is true.
- D: Joining happens only when a side is a string. Booleans are not strings.

**Hint:** What type does isNaN return, and what does + do with that type?

*Source: book activity 4.2.4*

#### == converts, === does not

*Label: Values and conversions · Chapter 4, slide 9 of 54 · teaching slide · id `ch4:equality`*

The second rule. `==` and `!=` convert first: comparing a number with a string turns the string into a number, so `3 == "3"` is true. `===` and `!==` never convert: different types are simply not equal, so `3 === "3"` is false.

Two special cases: `null` and `undefined` are `==` to each other and to nothing else, and two arrays or objects are equal only if they are the very same object (`[] == []` is false).

One more classic: `if (score = "50")` **assigns**, and the string "50" counts as true, so the block always runs. Prefer `===`.

**Interactive model (described, since it runs only in the app):** Operator lab: one select for the operator (==, ===, +, -, <), one for the right-hand value; each row evaluates a left value (3, "3", "three", 0, "", null, undefined, true) for real and says which conversion happened. Opens on == with "3": 3 == "3" true, "3" == "3" true, null == "3" false.

**Remember:** == converts (number vs string: the string becomes a number); === needs same type and value; null == undefined only with each other.

#### Comparing strings

*Label: Values and conversions · Chapter 4, slide 10 of 54 · teaching slide · id `ch4:string-compare`*

`< > <= >=` follow the same idea. A number against a string turns the string into a number: `2 < "12"` is true.

But **two strings** are compared character by character, by Unicode value, like a dictionary that puts digits before uppercase and uppercase before lowercase (A to Z are 65 to 90, a to z are 97 to 122). The first different character decides. So `"2" < "12"` is false: "2" is compared with "1".

This is why scores kept as text sort and compare wrongly.

**Interactive model (described, since it runs only in the app):** Live editable panel: 2 < "12" true; "2" < "12" false; "10" < "9" true; "good" > "bad" true; "charge" <= "chance" false; "abc" > "ABC" true; "Zebra" < "apple" true.

**Worked example.**

Beyond the textbook: `"dog" < 5` and `"dog" > 5` are both false ("dog" becomes NaN), and `3 > 2 > 1` is false (true > 1 becomes 1 > 1).

**Remember:** Number vs string: compare as numbers. String vs string: character by character by Unicode, so "2" > "12" and "Zebra" < "apple".

#### Quick check: Comparisons

*Label: Check · Comparisons · Chapter 4, slide 11 of 54 · quick check · id `ch4:check-compare`*

**Question:** Exactly one of these is true. Which?

- **A.** `"2" < "12"`
- **B.** `3 === "3"`
- **C.** `"charge" <= "chance"`
- **D.** `"10" < "9"`  (correct)

**Answer:** D. `"10" < "9"`

**Why:** Two strings: the first characters are "1" and "9", and "1" comes first, so "10" is less than "9".

**Why not the others:**
- A: Two strings compare "2" with "1" first; "2" is greater, so the result is false. Only a number on one side would make it numeric.
- B: === does not convert, and a number is not a string.
- C: The first difference is at the fourth letter: "r" against "n". "r" comes later, so "charge" is greater.

**Hint:** Are both sides strings? Then find the first character that differs.

*Source: book activity 4.3.5*

#### True enough: truthy and falsy

*Label: Values and conversions · Chapter 4, slide 12 of 54 · teaching slide · id `ch4:truthy`*

An `if` does not need a boolean. JavaScript turns the condition into true or false, and the third rule says how: **exactly six values are falsy** (the left bin). Every other value is truthy, including the look-alikes in the right bin. Pick a value to see why it lands where it does.

`&&` binds tighter than `||`, so parenthesize mixed conditions. Beyond the textbook, and needed later for React: `&&` and `||` return one of their operands, not true or false. `0 || "b"` is "b" and `0 && "b"` is 0.

**Interactive model (described, since it runs only in the app):** Truthy bins: falsy 0, "", NaN, undefined, null, false; truthy "false", " ", "0", [], {}, -1. One select puts a value into if (value) and says whether it runs; opens on "false" (runs).

**Remember:** Falsy: 0, "", NaN, undefined, null, false. Everything else is truthy, even "false", "0" and [].

#### Recap A: the rules that convert

*Label: Values and conversions · Chapter 4, slide 13 of 54 · teaching slide · id `ch4:recap-a`*

**Say Part A's rule in your own words first**, then explain 22714298.25 to yourself before reading on.

The chain: form scores arrive as text, so `+=` joins them into "090857193", and `/` turns that text back into a number. An empty array is 0 / 0, and "60cat70" / 3 is not a number: both NaN. The fix is to convert first: `parseInt` each score.

**On the board:**

**Part A rule**Values+ joins when either side is text; == converts, === does not; six values count as false.In the helper: 22714298.25 and NaN

**Remember:** + joins with any string; == converts, === does not; six falsy values.

#### Practice from the book

*Label: Practice · Values and conversions · Chapter 4, slide 14 of 54 · practice launcher · id `ch4:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W4-N2, W4-N3, W4-N5.

### 4.2 Decisions and functions

#### The first true branch wins

*Label: Decisions and functions · Chapter 4, slide 15 of 54 · teaching slide · id `ch4:first-branch`*

The helper also prints a letter grade. In an `if ... else if ... else` chain, the conditions are tested from the top, **the first true one runs, and the rest are skipped**. Nested `if-else` blocks give the same logic with more indenting.

So order matters: test `score >= 60` first and a 95 stops right there with a D. Switch the version on the right to see it.

Without braces, only the next single statement belongs to the `if`: in `if (fee > 100) console.log("a"); console.log("b");` the second log always runs.

**Interactive model (described, since it runs only in the app):** Live panel with two orders of the else-if grade chain: tested from >= 90 down, score 95 prints A; with >= 60 tested first it prints D.

**Remember:** An else-if chain runs only the first true branch, so put the narrowest test first.

#### Ternary and switch: which case runs?

*Label: Decisions and functions · Chapter 4, slide 16 of 54 · teaching slide · id `ch4:switch`*

The **ternary** `cond ? a : b` picks one of two values. It binds loosely: `fee = registeredEarly || age <= 18 ? 10 : 15` tests the whole `||` first, so with false and 20 the fee is 15.

A **switch** compares its value with each `case` using `===`, no conversion. It runs from the first match until a `break`, falling through into later cases even if they do not match. `default` runs when nothing matches.

Below, `size` is `"5"` with quotes on purpose: every value read from a form is a string. Guess the price.

**Interactive model (described, since it runs only in the app):** Live panel (guess first): switch on size "5" with case 5 goes to default, Price: 0; size 5 prints Price: 1.5; size 5 without the first break falls into case 10, Price: 2.5.

**Worked example.**

Fall-through on purpose: in a grocery switch with `case "milk": drinks++;` and no `break` before `case "cheese": dairy++; break;`, milk counts as a drink and as dairy.

**Remember:** switch uses ===, so "5" never matches case 5; without break, execution falls into the next case.

#### Loops in one slide

*Label: Decisions and functions · Chapter 4, slide 17 of 54 · teaching slide · id `ch4:loops`*

A `while` loop tests first, so its body may never run. A `do-while` runs the body once before testing. A `for (init; condition; update)` runs `init` once, then repeats condition, body, update.

`break` leaves the loop; `continue` skips to the next pass.

Two traps never end: a semicolon right after `while (c <= 20);` makes an empty loop body, and a `while` without braces repeats only its first statement, so a `c += 5` on the next line never runs.

**On the board:**

```
for (let c = 5; c < 10; c += 2) {
   console.log(c);
}

let n = 0;
do {
   n++;
} while (false);
console.log("do-while ran " + n + " time");

for (let c = 1; c <= 5; c++) {
   if (c == 4) continue;    // skip 4
   console.log(c);
}
```

Console

```
5
7
9
do-while ran 1 time
1
2
3
5
```

**Remember:** while may run zero times, do-while at least once; for runs init once, then condition, body, update.

#### Calling a function

*Label: Decisions and functions · Chapter 4, slide 18 of 54 · teaching slide · id `ch4:calling`*

Arguments are matched to parameters **by position**. A missing argument does not cause an error: its parameter is simply `undefined`. Extra arguments are ignored. A default value (`greeting = "Hello"`) fills in only when the argument is missing or `undefined`.

A function without `return` returns `undefined`. So logging the *result* of a function that only logs prints its line and then `undefined`.

Parameters and variables declared inside a function exist only inside it.

**Interactive model (described, since it runs only in the app):** Live editable panel: sayHello("Maria") prints undefined, Maria!; extra arguments are ignored (Hi, Maria!); greet("Sam") Hello, Sam; greet("Juan","Hola") Hola, Juan; console.log(sayHello("Sam","Hello")) prints Hello, Sam! then undefined.

**Worked example.**

Beyond the textbook: a default is used for `undefined` but not for `null`, and `return` alone on its line returns `undefined` even if a value follows on the next line.

**Remember:** Missing argument: undefined. Extra argument: ignored. No return: undefined.

#### Quick check: Functions

*Label: Check · Functions · Chapter 4, slide 19 of 54 · quick check · id `ch4:check-calling`*

**Question:** What is printed? ```
function sayHello(name, greeting) {
   console.log(greeting + ", " + name + "!");
}
sayHello("Maria");
```

- **A.** `Hello, Maria!`
- **B.** `undefined, Maria!`  (correct)
- **C.** `Maria, undefined!`
- **D.** `, Maria!`

**Answer:** B. `undefined, Maria!`

**Why:** "Maria" goes to the first parameter, `name`. `greeting` gets nothing, so it is `undefined`, and joining it with a string writes the word undefined.

**Why not the others:**
- A: There is no default value here; "Hello" would need `greeting = "Hello"`.
- C: Arguments fill parameters left to right, so "Maria" goes to name, the first parameter, and the template prints greeting first.
- D: undefined joined with a string is the text "undefined", not an empty string.

**Hint:** Match the arguments to the parameters by position.

*Source: book activity 4.6.3*

#### Three ways to write a function

*Label: Decisions and functions · Chapter 4, slide 20 of 54 · teaching slide · id `ch4:function-forms`*

A **function declaration** (`function findLargest(x, y) {...}`) can be called even above the line that declares it. A **function expression** stored in a variable (`let findLargest = function(x, y) {...};`) exists only from its line on. An **arrow function** is a short expression: `(a, b) => a + b` returns `a + b`, and one parameter needs no parentheses.

Two near-misses: an arrow with braces is a normal body and needs its own `return`, and a function name without `()` is the function itself, not its result. Switch the version and watch each line run: start with the expression called above it, then the arrow with braces.

**Interactive model (described, since it runs only in the app):** Live panel with six versions: declaration called above prints 5; let function expression called above throws ReferenceError Cannot access findLargest before initialization; called below prints 5; arrow expression 5 and square(3) 9; arrow with braces and no return undefined twice; let result = square gives typeof function and result(3) 9.

**Remember:** Only declarations work above their line; an arrow with braces needs return; square is the function, square(3) is its result.

#### Recap B: decisions and functions

*Label: Decisions and functions · Chapter 4, slide 21 of 54 · teaching slide · id `ch4:recap-b`*

**Say Part B's rule in your own words first.**

The chain: a 95 was graded D because the first test, `score >= 60`, was too wide and the first true branch wins; testing the narrowest range first fixes it. Every gap in this part, a missing argument, a forgotten `return`, a form value that never matches a `case`, shows up as `undefined` or a default, never as an error.

**On the board:**

**Part B rule**Decisions and functionsThe first true branch wins; switch is strict; a missing argument or return is undefined.In the helper: A 95 graded D

**Remember:** First true branch wins; switch is strict; missing means undefined; only declarations hoist.

#### Practice from the book

*Label: Practice · Decisions and functions · Chapter 4, slide 22 of 54 · practice launcher · id `ch4:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W4-N11.

### 4.3 Shared data

#### Arrays: index and length

*Label: Shared data · Chapter 4, slide 23 of 54 · teaching slide · id `ch4:array-index`*

An array is an ordered list in square brackets: `let examScores = [79, 85, 60, 93];`. Elements are numbered from 0, so the last one is at `length - 1`. An array may mix types.

Reading past the end is not an error: `examScores[4]` is `undefined`, and so is `examScores[-1]`. Writing past the end grows the array, leaving empty slots, and `length` jumps.

Joining an array with a string lists its elements with commas, the form printed outputs in this course use.

**Interactive model (described, since it runs only in the app):** Live editable panel on examScores [79, 85, 60, 93]: length 4; examScores[0] + examScores[3] 172; last element 93; examScores[4] and [-1] undefined; names[5] = "Ali" makes length 6 and joins as Sue,Bob,,,,Ali.

**Remember:** Indexes run from 0 to length - 1; reading outside them gives undefined, never an error.

#### Adding and removing

*Label: Shared data · Chapter 4, slide 24 of 54 · teaching slide · id `ch4:add-remove`*

Four methods change the ends of an array, and what they **return** is part of the trap: `push(v)` adds at the end and returns the new length; `pop()` removes the last element and returns it; `unshift(v)` adds at the front and returns the new length; `shift()` removes the first element and returns it.

`splice(start, deleteCount, items...)` edits the middle: it removes `deleteCount` elements from `start`, inserts the items there, and returns the removed elements. Without a count it removes everything from `start`. Step through the four splices.

**Interactive model (described, since it runs only in the app):** Live panel with steps: push(8) returns 4, pop() 8, unshift(0) 4, shift() 0; on [2,4,6,8,10]: splice(3) leaves [2,4,6], splice(0,2) [6], splice(0,0,3,5) [3,5,6], splice(2,0,7,9,11) [3,5,7,9,11,6].

**Remember:** push/unshift return the new length; pop/shift return the removed element; splice(start, count, items) edits in place.

#### Quick check: Arrays

*Label: Check · Arrays · Chapter 4, slide 25 of 54 · quick check · id `ch4:check-splice`*

**Question:** What does this print? ```
let nums = [2, 4, 6, 8, 10];
nums.splice(0, 2);
nums.splice(1, 0, 7);
console.log("" + nums);
```

- **A.** `8,7,10`
- **B.** `7,6,8,10`
- **C.** `6,7,10`
- **D.** `6,7,8,10`  (correct)

**Answer:** D. `6,7,8,10`

**Why:** `splice(0, 2)` removes 2 and 4, leaving [6, 8, 10]. `splice(1, 0, 7)` removes nothing and inserts 7 at index 1: [6, 7, 8, 10].

**Why not the others:**
- A: That reads splice(0, 2) as "up to index 2, inclusive". The second argument is a count: only 2 and 4 are removed.
- B: Index 1 is the second position, after the 6.
- C: A count of 0 removes nothing: 7 is inserted and the 8 stays.

**Hint:** Write the array down after each line.

*Source: book activity 4.8.3*

#### Looping an array

*Label: Shared data · Chapter 4, slide 26 of 54 · teaching slide · id `ch4:looping-arrays`*

Three loops cover arrays. A counting `for` gives you the index, so it can go backwards or skip. `for (let auto of autos)` gives each element. `autos.forEach(function(item, index) {...})` calls the function once per element, passing the element first and its index second.

Do not use `for...in` on an array: it gives the indexes, and as strings ("0", "1"), not numbers.

Some published examples write loops as `for (i = 0; ...)` without `let`; running that creates a global variable `i` by accident. Always write `let i`.

**Interactive model (described, since it runs only in the app):** Live editable panel on autos Chevrolet, Dodge, Ford, Ram: reverse for loop 3 Ram to 0 Chevrolet; for...of each name; forEach with index % 3 == 0 prints Chevrolet and Ram; for...in gives string indexes (typeof string four times).

**Remember:** for gives the index, for...of the element, forEach(item, index) both; for...in gives string indexes.

#### One array, two names

*Label: Shared data · Chapter 4, slide 27 of 54 · teaching slide · id `ch4:shared-array`*

The fourth rule, and the one behind "the average moved by itself". An array variable holds a **reference**, an arrow to the array, not the elements. Passing it to a function copies the arrow, so the parameter and the caller's variable point at **the same array**.

`giveBonus(examScores, 5)` adds 5 through `scores`, and the caller's `examScores` changes too: the average goes from 79.25 to 84.25, as the console shows. That result is the what; the walk-through is the why. Step through it and watch where each arrow points.

**Interactive model (described, since it runs only in the app):** Live panel with a memory-picture step-through: giveBonus(examScores, 5) changes the shared array; Average is 79.25, New average is 84.25.

**Remember:** A function that changes an array parameter changes the caller's array: there is only one array.

#### Finding and sorting: what does sort() do to numbers?

*Label: Shared data · Chapter 4, slide 28 of 54 · teaching slide · id `ch4:sorting`*

`indexOf(v)` and `lastIndexOf(v)` return the position of a value, or -1 when it is absent. A second argument says where to start looking. They compare with `===`, so `"21"` is not found among numbers.

`sort()` sorts **in place**. Called with no argument, how does it compare four scores? Guess what they turn into, then run.

With no argument, `sort()` compares the elements **as strings**, so 4 lands after 34. That is the trap.

To sort numbers, pass a comparison function. A negative result puts `a` first, a positive one puts `b` first: `(a, b) => a - b` is ascending, `(a, b) => b - a` descending.

**Interactive model (described, since it runs only in the app):** Live panel (guess first): [90, 4, 21, 34].sort() gives 21,34,4,90; with a - b 4,21,34,90; with b - a 90,34,21,4; indexOf(21) is 2 and indexOf("21") is -1 after the descending sort.

**Worked example.**

Beyond the textbook: uppercase sorts before lowercase ("Apple" before "banana"), and a comparator that returns true or false, such as `a > b`, does not sort reliably.

**Remember:** sort() with no comparator compares as text: [90, 4, 21, 34] becomes [21, 34, 4, 90]; use (a, b) => a - b for numbers.

#### Changes it or returns new

*Label: Shared data · Chapter 4, slide 29 of 54 · teaching slide · id `ch4:in-place-or-new`*

Every array method falls on one side of one line, and examiners love the line. Pick a call on the right and see what it returns and what `a` looks like afterwards. Try `map(x => { x * 2 })` first, then `sort()`.

| Changes the array | Leaves it, returns a new value |
|---|---|
| `push pop shift unshift splice sort reverse` | `map filter slice concat find some`, and every string method |

Beyond the textbook: `map`, `filter` and `find` run through every later chapter's React and Express code. `find` returns the first match or `undefined`; `forEach` always returns `undefined`.

**Interactive model (described, since it runs only in the app):** Live panel with one select of array calls on a = [3, 1, 2], showing the return value and a afterwards: push, pop, shift, unshift, splice, sort, reverse change a; map, filter, find, some, slice, concat, forEach leave it; map with braces returns undefined elements.

**Remember:** push, pop, shift, unshift, splice, sort and reverse change the array; map, filter, slice and concat return a new one.

#### Objects: a typo adds, undefined crashes

*Label: Shared data · Chapter 4, slide 30 of 54 · teaching slide · id `ch4:objects`*

An object holds **properties**, name-value pairs in braces. A dot reads a property, changes it, or quietly **adds** it if the name is new, and that is the first trap.

Names are case-sensitive: `book.Published = 2014` does not change `published`, it adds a second property. Brackets take an expression, so `book[key]` uses the *value* of `key`, while `book.key` looks for a property literally named "key".

The second trap: a missing property is just `undefined`, but reading a property *of* that undefined throws, and the program stops. Run it and watch the last line.

**Interactive model (described, since it runs only in the app):** Live editable panel on the Outliers book object: published 2011 and Published 2014 are two properties; book[key] with key "title" is Outliers, book.key undefined; book.subtitle undefined; book.editor.lastName throws TypeError Cannot read properties of undefined.

**Remember:** Dot or brackets read, change or add; names are case-sensitive; a missing property is undefined, and a property of undefined throws.

#### Methods, this, getters and setters

*Label: Shared data · Chapter 4, slide 31 of 54 · teaching slide · id `ch4:methods-getters`*

A property that holds a function is a **method**, and inside it `this` is the object: `getAuthorName()` can return `this.author.firstName + " " + this.author.lastName`. A method written as an arrow function does not get the object as `this`, so `this.title` is undefined.

A **getter** (`get winner() {...}`) runs when the property is *read*; a **setter** (`set matchDate(value) {...}`) runs when it is *assigned*. Neither is called with parentheses. Try `game.winner()` first, then the setter without `this.`

**Interactive model (described, since it runs only in the app):** Live panel on the game object with six last lines: game.winner Serena Williams; game.winner() TypeError not a function; assigning winner is ignored (still Serena Williams); game.matchDate = "June 9, 2016" sets date; game.matchDate(...) TypeError; a setter without this. leaves game.date empty.

**Worked example.**

A rectangle object can have `get area()` returning width times height (5 x 8 = 40) and `set area(value)` setting both sides to the square root: after `rectangle.area = 100` each side is 10.

**Remember:** this is the object in a normal method; read a getter as game.winner, assign a setter as game.matchDate = d.

#### Copy or share: which title does the caller keep?

*Label: Shared data · Chapter 4, slide 32 of 54 · teaching slide · id `ch4:copy-or-share`*

The sharing rule covers all objects. **Primitives** (numbers, strings, booleans, `null`, `undefined`) are copied into a parameter; **objects** are shared through a reference.

That gives two different moves inside a function: changing a property through the parameter, and assigning the parameter a new object. `changeMovie` does both, in that order. Which move reaches the caller? Guess the title, then step through.

Changing a property through the parameter changes the caller's object. Assigning the parameter a new object only repoints the parameter; the caller keeps the old one.

**Interactive model (described, since it runs only in the app):** Live panel (guess first) with a memory-picture step-through: changeMovie changes title and released through the reference, then repoints the parameter; prints The Avengers and 2012.

**Worked example.**

The same rule with three arguments: `changeThings(level, rectangle, book)` sets `x = 33`, `y.width = 20` and `z = {...}`: afterwards level is still 5, the rectangle's width is 20, and the book is still Twilight.

**Remember:** Changing a parameter's property changes the caller's object; assigning the parameter a new object does not.

#### Objects as maps

*Label: Shared data · Chapter 4, slide 33 of 54 · teaching slide · id `ch4:object-maps`*

To look students up by ID, use an object as a **map**: keys in brackets, `students[123]`. Add with `stateCapitals["TX"] = "Austin"`, test with `"TX" in stateCapitals`, remove with `delete`, count with `Object.keys(obj).length`.

`for (let id in students)` gives each **key**; the value is `students[id]`, never `id.name`.

Keys are always strings: `students[987]` and `students["987"]` are the same entry, and `delete students["Braden"]` deletes nothing because the keys are IDs, not names.

**Interactive model (described, since it runs only in the app):** Live editable panel on the students object map (123 Tiara, 444 Lee, 987 Braden): for...in prints each ID and name; delete students["Braden"] removes nothing, 3 keys; after delete students[444], 444 in students false, "123" in students true; students[987] === students["987"] true.

**Worked example.**

Many references, including the course textbook, say for-in visits keys in an arbitrary order; running it shows integer-like keys in ascending order first, then the other keys in the order they were added. On an exam, answer from the question's own code.

**Remember:** Object map: obj[key], for...in gives string keys, in checks, delete removes, Object.keys(obj).length counts.

#### Quick check: Object maps

*Label: Check · Object maps · Chapter 4, slide 34 of 54 · quick check · id `ch4:check-maps`*

**Question:** `contacts` maps names to objects such as `{ phone: "303-555-4321", email: "rosa@gmail.com" }`. Which line goes inside the loop to print every email? ```
for (let name in contacts) {
   ______
}
```

- **A.** `console.log(contacts.name.email);`
- **B.** `console.log(contacts[name].email);`  (correct)
- **C.** `console.log(name.email);`
- **D.** `console.log(contacts.get(name).email);`

**Answer:** B. `console.log(contacts[name].email);`

**Why:** `name` is a key, a string such as "Rosa". `contacts[name]` is that person's object, and `.email` reads its email.

**Why not the others:**
- A: The dot looks for a key literally called "name", which does not exist, so contacts.name is undefined and .email throws.
- C: name is a string; "Rosa".email is undefined.
- D: get belongs to Map objects. contacts is a plain object, so contacts.get is undefined and calling it throws a TypeError.

**Hint:** What does for...in put into name: the key or the value?

*Source: book activity 4.10.4*

#### The Map object: what do brackets do to it?

*Label: Shared data · Chapter 4, slide 35 of 54 · teaching slide · id `ch4:map-object`*

A `Map` is the newer, purpose-built map. `set(k, v)` adds or replaces, `get(k)` reads (undefined if absent), `has(k)` tests, `delete(k)` removes, and `size` counts. `size` is a property: no parentheses, and there is no `length`.

`for (let [key, value] of map)` loops the pairs in the order they were added. Unlike an object, a Map keeps key types: 1 and "1" are two different keys.

The trap is mixing the two styles. Guess what bracket assignment does to a Map.

**Interactive model (described, since it runs only in the app):** Live panel (guess first): a Map with AR and CO set, then stateCapitals["TX"] = "Austin": size 2, get("TX") undefined, has("TX") false, the loop lists AR and CO only; the set version gives 3, Austin, true and three lines.

**Worked example.**

Reading a value from a Map: `contacts.get("Dave").email` works, while `contacts["Dave"].email` throws a TypeError, because brackets never reach the Map's entries.

**Remember:** Map: set, get, has, delete, size (no parentheses) and for (let [k, v] of map); brackets do not touch its entries.

#### Recap C: data that is shared

*Label: Shared data · Chapter 4, slide 36 of 54 · teaching slide · id `ch4:recap-c`*

**Say Part C's rule in your own words first.** The chain: the class average moved because `giveBonus` received the caller's array, not a copy, and changed it in place. Knowing which calls change the array and which return a new one tells you which names see a change. For lookups, the two kinds of map differ like this:

| Job | Object map / Map |
|---|---|
| Add | `obj[k] = v` / `m.set(k, v)` |
| Read | `obj[k]` / `m.get(k)` |
| Check | `k in obj` / `m.has(k)` |
| Count | `Object.keys(obj).length` / `m.size` |
| Loop | `for (let k in obj)` / `for (let [k, v] of m)` |
| Keys | always strings / any type |

**On the board:**

**Part C rule**Shared dataArrays and objects are shared, not copied; some methods change the array itself.In the helper: The class average moved by itself

**Remember:** Shared, not copied; in place vs new; object maps vs Map.

#### Practice from the book

*Label: Practice · Shared data · Chapter 4, slide 37 of 54 · practice launcher · id `ch4:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W4-N14, W4-N17, W4-N19.

### 4.4 Built-ins and errors

#### Strings never change

*Label: Built-ins and errors · Chapter 4, slide 38 of 54 · teaching slide · id `ch4:strings`*

One rule covers every string method: **a string never changes**. `replace`, `toUpperCase` and the rest return a new string, so `s.replace(...)` on its own line changes nothing; you must write `s = s.replace(...)`.

`replace` with a string replaces only the **first** match, and only an exact-case match (`replaceAll` replaces all). The readers work as you expect: `length`, `charAt(i)` or `s[i]`, and `indexOf`/`lastIndexOf`, which return -1 when absent.

**Interactive model (described, since it runs only in the app):** Live editable panel on "I am Spartacus!": length 15, charAt(2) and s[2] "a"; indexOf("part") 6, indexOf("I am!") -1; lastIndexOf("a") 10; charAt(40) is "" but s[40] undefined; replace and toUpperCase without assignment leave s; replace("spart","mart") changes nothing (case); "a-b-a".replace("a","x") is x-b-a.

**Worked example.**

Out of range, `charAt` gives an empty string but brackets give `undefined`.

**Remember:** String methods return new strings and never change the original; replace swaps only the first, exact-case match.

#### Quick check: Strings

*Label: Check · Strings · Chapter 4, slide 39 of 54 · quick check · id `ch4:check-strings`*

**Question:** What does this print? ```
let s = "I am Spartacus!";
s.replace("am", "was");
console.log(s.replace("a", "@"));
```

- **A.** `I w@s Spartacus!`
- **B.** `I @m Sp@rt@cus!`
- **C.** `I @m Spartacus!`  (correct)
- **D.** `I w@s Sp@rt@cus!`

**Answer:** C. `I @m Spartacus!`

**Why:** The first `replace` returns a new string that nothing stores, so `s` is still "I am Spartacus!". The second replaces only the first "a".

**Why not the others:**
- A: That assumes the first replace changed s; its result was thrown away.
- B: A string pattern replaces only the first match; replaceAll would change every "a".
- D: Two mistakes at once: s never changed, and only the first "a" is replaced.

**Hint:** Where does the result of replace go?

*Source: book activity 4.11.4*

#### Cutting strings and templates

*Label: Built-ins and errors · Chapter 4, slide 40 of 54 · teaching slide · id `ch4:string-pieces`*

Two near-identical names: `substr(start, length)` counts characters, `substring(start, end)` stops **before** `end`. On "As you wish.", `substr(3, 3)` and `substring(3, 6)` both give "you". With one argument both run to the end. (`substr` is an older method, still supported everywhere.)

`split(" ")` cuts into an array, `trim()` drops spaces at both ends, `toLowerCase`/`toUpperCase` change case.

A **template literal** uses backticks: ``${x} * ${y} = ${x * y}`` fills in each expression and may span lines. In ordinary quotes, `${x}` is just text.

**Interactive model (described, since it runs only in the app):** Live editable panel: "As you wish." substr(3,3) you, substring(3,6) you, substring(3) you wish., split(" ") three words; " Welcome Home! " trim [Welcome Home!], substr(9,4) [Home]; template literal 2 * 3 = 6; "${x} * ${y}" in plain quotes stays literal.

**Remember:** substr(start, length) vs substring(start, end excluded); templates need backticks.

#### Dates: when is the homework due?

*Label: Built-ins and errors · Chapter 4, slide 41 of 54 · teaching slide · id `ch4:dates`*

`new Date()` is now; `new Date(ms)` counts milliseconds from January 1, 1970 (UTC); `new Date(year, month, day, hours, minutes, seconds, ms)` builds a date with **months from 0 to 11**. So `new Date(1732, 1, 22)` is February 22.

So what happens to a month past 11? Guess the due date.

Out-of-range values roll over instead of failing: month 12 is January of the next year.

The getters are a second trap: `getDate()` is the day of the month, `getDay()` the weekday from 0 (Sunday) to 6. The others: `getFullYear`, `getMonth`, `getHours` (0 to 23), `getMinutes`, `getSeconds`, `getTime`, and a `set...` for each.

**Interactive model (described, since it runs only in the app):** Live editable panel (guess first): new Date(2017, 12, 25) is Thu Jan 25 2018; new Date(2016, 0, 30) has getDate 30, getDay 6, getMonth 0; setMonth(3) makes it Sat Apr 30 2016.

**Worked example.**

The panel prints `toDateString()` because printing a whole Date depends on the time zone and the console.

**Remember:** Months run 0 to 11 and overflow rolls into the next year; getDate is the day of the month, getDay the weekday (Sunday is 0).

#### Quick check: Dates

*Label: Check · Dates · Chapter 4, slide 42 of 54 · quick check · id `ch4:check-dates`*

**Question:** January 30, 2016 was a Saturday. What does this print? ```
let d = new Date(2016, 0, 30);
console.log(d.getDay() + " " + d.getDate());
```

- **A.** `6 30`  (correct)
- **B.** `30 6`
- **C.** `7 30`
- **D.** `30 30`

**Answer:** A. `6 30`

**Why:** `getDay()` is the weekday, Sunday 0 to Saturday 6, so 6. `getDate()` is the day of the month, 30.

**Why not the others:**
- B: The two getters are swapped: getDay is the weekday.
- C: Weekdays start at 0 for Sunday, so Saturday is 6.
- D: getDay does not give the day of the month.

**Hint:** Which getter gives the weekday, and where does its count start?

*Source: book activity 4.12.3*

#### Rounding and random: where the edges go

*Label: Built-ins and errors · Chapter 4, slide 43 of 54 · teaching slide · id `ch4:math`*

Every Math trap is about an edge. `round` goes to the nearest whole number, with halves going **up** (so -2.5 becomes -2); `floor` always goes down and `ceil` always up, also for negatives. (`max`, `min`, `pow`, `sqrt` and `abs` hold no surprises.)

`Math.random()` is at least 0 and below 1. For a whole number from `min` to `max`: `Math.floor(Math.random() * (max - min + 1)) + min`. So `Math.floor(Math.random() * 10)` gives 0 to 9, never 10.

`toFixed(n)` rounds to `n` decimals and returns a **string**.

**Interactive model (described, since it runs only in the app):** Live editable panel: Math.round(12.6) + Math.floor(3.7) 16; max 14, min -26; round(2.5) 3 and round(-2.5) -2; floor(-2.1) -3, ceil(-2.9) -2; a random whole number 1 to 10; (5.44).toFixed(1) 5.4 and (123).toFixed(2) 123.00, both strings.

**Worked example.**

Many references, including the course textbook, list `Math.sin(Math.PI)` as 0; running it shows 1.2246467991473532e-16, a floating-point leftover. On an exam, answer from the question's own code.

**Remember:** round: halves up; floor down; ceil up; floor(random() * (max - min + 1)) + min; toFixed returns a string.

#### Throwing and catching

*Label: Built-ins and errors · Chapter 4, slide 44 of 54 · teaching slide · id `ch4:throwing`*

The real fix for the helper is to **stop** on bad input. `throw` raises an exception; if nothing catches it, the program halts with an "Uncaught" message. `try { ... } catch (ex) { ... }` catches it: the rest of `try` is skipped, `catch` runs, and the program continues after the statement.

You can throw anything, but an **Error object** carries a `name` and a `message`: `new Error(msg)`, `new TypeError(msg)` for a wrong type, `new RangeError(msg)` for a value out of range. The finished `findAverage` throws all three. Try `findAverage()` first and name the error before it prints, then `[5, "2", -4]`.

**Interactive model (described, since it runs only in the app):** Live panel with six calls of the finished findAverage: [50,"cow"] TypeError: Score 'cow' is not an integer.; no argument TypeError: Must supply an array.; [] Error: Must supply at least one score.; [5,2,-4] RangeError: Negative score encountered.; [5,"2",-4] the TypeError for 2 first; [90,85,71,93] Average = 84.75. Each ends with Done.

**Worked example.**

A thrown string has no `.message`. Many references, including the course textbook, also list `InternalError`; running it in Chrome or Node shows it does not exist (it is Firefox-only). On an exam, answer from the question's own code.

**Remember:** throw jumps to the nearest catch and skips the rest of try; Error objects carry name and message.

#### Quick check: Exceptions

*Label: Check · Exceptions · Chapter 4, slide 45 of 54 · quick check · id `ch4:check-errors`*

**Question:** Using the finished `findAverage`, what does this print? ```
try {
   findAverage();
}
catch (ex) {
   console.log(ex.name);
}
```

- **A.** `RangeError`
- **B.** `ReferenceError`
- **C.** `Error`
- **D.** `TypeError`  (correct)

**Answer:** D. `TypeError`

**Why:** With no argument, `scores` is undefined. The first check, `!Array.isArray(scores)`, is true, so it throws `new TypeError("Must supply an array.")`.

**Why not the others:**
- A: RangeError is thrown only for a negative score.
- B: A missing argument is never a ReferenceError: scores is simply undefined.
- C: Plain Error is thrown for an empty array, which comes after the array check.

**Hint:** Run the checks in order with scores set to undefined.

*Source: book activity 4.14.6*

#### finally always runs

*Label: Built-ins and errors · Chapter 4, slide 46 of 54 · teaching slide · id `ch4:finally`*

A `finally` block runs at the end of the try statement **whatever happened**: nothing thrown, an exception caught, no catch at all, or a catch that throws again. That makes it the place for clean-up.

The order is the content here. Step through the first version, then switch versions and predict each console before it appears. When nothing catches the exception, `finally` still prints, but the exception then leaves `test()` and the program stops.

**Interactive model (described, since it runs only in the app):** Live panel with four versions and a step-through: throw then catch prints try, catch, finally, after, done; nothing thrown try, after throw, finally, after, done; no catch try, finally, Uncaught crash!!!; catch throws again try, catch, finally, Uncaught oops!!!.

**Worked example.**

Beyond the textbook: a `return` inside `try` still runs `finally` before the function returns.

**Remember:** Thrown and caught: try, catch, finally, after. No catch: try, finally, then the program stops. Catch throws: try, catch, finally, stop.

#### What prints when try meets an error?

*Label: Built-ins and errors · Chapter 4, slide 47 of 54 · teaching slide · id `ch4:display-values`*

`displayValues` prints a tax and a total with `toFixed`, inside a try with a catch and a finally. `toFixed` belongs to numbers, so calling it on a string throws a TypeError at that exact line.

Put the try, catch and finally rules together: which lines still print? Guess first, then switch the call.

The line that throws prints nothing, every later line in `try` is skipped, `catch` prints once, and `finally` prints its stars.

**Interactive model (described, since it runs only in the app):** Live panel (guess first) with three calls: displayValues("5.44", 123) prints error, ********; (5.44, 123) prints 5.4%, $123.00, ********; (2.89, "hot dog") prints 2.9%, error, ********.

**Remember:** Lines in try before the throw run; the rest of try is skipped; catch then finally run once each.

#### Recap D: built-ins and errors

*Label: Built-ins and errors · Chapter 4, slide 48 of 54 · teaching slide · id `ch4:recap-d`*

**Say Part D's rule in your own words first.**

The chain: instead of printing nonsense, the helper now throws a named error for each bad input (no array, an empty list, a text score, a negative score); the caller catches it and prints the name and message, and `finally` confirms every student was checked. The built-ins on the way each had one trap: strings never change, months start at 0, `toFixed` returns text.

**On the board:**

**Part D rule**Built-ins and errorsStrings never change; months start at 0; throw jumps to catch, finally always runs.In the helper: A crash with no message

**Remember:** Strings never change; months from 0; finally always runs.

#### Practice from the book

*Label: Practice · Built-ins and errors · Chapter 4, slide 49 of 54 · practice launcher · id `ch4:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W4-N22, W4-N24.

### 4.5 Mixed review

#### The whole grade helper

*Label: Mixed review · Chapter 4, slide 50 of 54 · teaching slide · id `ch4:gradebook`*

Here is the finished helper on one page, read the way the exam's booklet asks you to read an app. Before running it, predict all six lines: which students get an average, which get an error, and when the "checked" lines appear.

Every part shows up: `parseInt` through `map`, an else-if grade chain, a Map looped with `for...of`, template literals and `toFixed`, thrown Error objects, and `finally`. Then change a score and run it again.

**Interactive model (described, since it runs only in the app):** Live editable panel with the finished gradebook.js: 123 Tiara: 84.8 B, checked TIARA; 444 Lee: Error: Must supply at least one score., checked LEE; 987 Braden: TypeError: Score 'cat' is not an integer., checked BRADEN.

**Remember:** Read code line by line and say what each prints; every rule of the chapter is in one small program.

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 4, slide 51 of 54 · quick check · id `ch4:check-gradebook`*

**Question:** In the finished helper, Braden's scores are `[60, "cat", 70]`. Which two lines does the loop print for him?

- **A.** `987 Braden: NaN F` then `checked BRADEN`
- **B.** `987 Braden: TypeError: Score 'cat' is not an integer.` then `checked BRADEN`  (correct)
- **C.** `987 Braden: TypeError: Score 'cat' is not an integer.` only
- **D.** `checked BRADEN` then `987 Braden: TypeError: Score 'cat' is not an integer.`

**Answer:** B. `987 Braden: TypeError: Score 'cat' is not an integer.` then `checked BRADEN`

**Why:** At "cat", `Number.isInteger` fails and a TypeError is thrown. The catch prints its name and message, then `finally` prints the checked line.

**Why not the others:**
- A: That is the old helper's behaviour. The finished one throws before any arithmetic, so it never computes NaN.
- C: finally runs even when catch has run.
- D: finally runs after catch, not before.

**Hint:** Follow the throw: which blocks run, in which order?

*Source: book activity 4.14.7 (helper assembled from the chapter)*

#### Summary on one screen

*Label: Mixed review · Chapter 4, slide 52 of 54 · teaching slide · id `ch4:summary`*

The chapter in one table. Each line is a rule that produces a family of exam traps.

**On the board:**

| + | joins if either side is a string; `- * / %` convert to numbers |
|---|---|
| parse | `parseInt("12px")` 12; non-numeric start gives NaN; `NaN !== NaN` |
| == / === | == converts, === does not; switch uses === |
| strings compared | character by character: `"2" > "12"` |
| falsy | `0 "" NaN undefined null false` |
| branches | first true wins; no break falls through |
| functions | missing argument or return: undefined; only declarations hoist |
| sharing | arrays and objects by reference; reassigning a parameter does not reach the caller |
| arrays | `push/unshift` return length; `sort()` compares text |
| maps | object: string keys, `in`, `delete`; Map: `set get has delete size` |
| strings | never change; `replace` first match only |
| Date, Math | months 0 to 11; `getDay` weekday; `round` halves up |
| exceptions | throw skips the rest of try; finally always runs |

**Remember:** Thirteen rules; each one explains a family of traps.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 4, slide 53 of 54 · teaching slide · id `ch4:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| let, const, types, typeof | Declaring values |
| Precedence, ++, %, 0.1 + 0.2 | Arithmetic in one look |
| String + number | When does + add, and when does it join? |
| parseInt, parseFloat, NaN, isNaN, prompt | Turning text into numbers |
| ==, ===, null and undefined | == converts, === does not |
| < and > on strings | Comparing strings |
| Truthy, falsy, &&, \|\| | True enough |
| if, else if, nested if | The first true branch wins |
| Ternary, switch, break, default | Ternary and switch: which case runs? |
| while, do-while, for, break, continue | Loops in one slide |
| Arguments, defaults, return | Calling a function |
| Declaration, expression, arrow | Three ways to write a function |
| Index, length, undefined past the end | Arrays: index and length |
| push, pop, shift, unshift, splice | Adding and removing |
| for, for...of, forEach | Looping an array |
| Arrays passed to functions | One array, two names |
| indexOf, lastIndexOf, sort | Finding and sorting: what does sort() do to numbers? |
| map, filter, find, some, slice | Changes it or returns new |
| Object literal, dot, brackets | Objects: a typo adds, undefined crashes |
| Methods, this, get, set | Methods, this, getters and setters |
| Primitives vs references | Copy or share: which title does the caller keep? |
| for...in, in, delete, Object.keys | Objects as maps |
| Map: set, get, has, delete, size | The Map object: what do brackets do to it? |
| charAt, indexOf, replace | Strings never change |
| substr, substring, split, trim, templates | Cutting strings and templates |
| Date constructor, getDay, getDate | Dates: when is the homework due? |
| round, floor, ceil, random, toFixed | Rounding and random: where the edges go |
| throw, try, catch, Error types | Throwing and catching |
| finally and output order | finally always runs |

#### Finish

*Chapter 4, slide 54 of 54 · finish slide · id `ch4:finish`*

## Chapter 5: React

**Scope:** The slides cover third-party web APIs and API keys, the OpenWeatherMap URL and JSON reply, JSON values, JSON.parse and JSON.stringify (reviver, replacer, spacer), CORS and JSONP, XMLHttpRequest, React setup (createRoot, render, virtual DOM, Parcel project files), JSX and Babel, function and class components, props, composition and modules, event handlers and the event parameter, useState, updater functions and objects in state, conditional rendering (if/else, ternary, &&), forms (onSubmit, preventDefault, controlled inputs, many inputs), fetch with async/await, useEffect and the dependency array, and the finished Five Day Weather Forecast app with loading and error state.

*Reading: Web Engineering and Development textbook, Chapter 5 (web APIs, JSON and React) · 54 slides in the deck (9 quick checks), 27 book questions, sections: 0. Start, 1. Data from another server, 2. React building blocks, 3. Events and state, 4. Forms, 5. Fetching data, 6. Mixed review*

**Key points of the chapter:**
- A third-party web API is a URL with parameters in the query string; the API key goes in every request, and from the browser anyone can see it.
- JSON is strict text: names in double quotes, no trailing comma. `JSON.parse` turns text into a value, `JSON.stringify` turns a value into text and drops `undefined` and functions.
- JSX is JavaScript: `{expression}`, `className`, every tag closed, one parent element (or a fragment).
- Props flow down from parent to child and are read-only; `"3"` in quotes is a string, `{3}` is a number.
- Pass a handler, do not call it: `onClick={f}` or `onClick={() => f(x)}`.
- Only a state setter re-renders. The variable keeps its old value until the next render, and an object setter replaces the whole object, so spread the old one in.
- `cond && <p>` renders nothing for `false` but prints `0` for 0. A controlled input takes `value` from state and an `onChange` that sets it.
- An effect runs after the render. No array: after every render; `[]`: once; `[zip]`: again only when zip changes.

### 5.0 Start

#### React: live data on a screen that keeps up

*Label: SWE 363 · Chapter 5 · Chapter 5, slide 1 of 54 · title slide · id `ch5:start`*

**The question this chapter answers:** how does a web page get live data from someone else's server, and keep the screen in step with that data as the user clicks and types?

**The example.** A Five Day Weather Forecast page. You do not own any weather data; a weather API does. You will call it, read its JSON reply, and build the page in React so that a new ZIP code, a slow network or a bad reply all show up correctly.

**After this chapter you can** read a small React app and predict exactly what it shows: after the first render, after a click, after typing, and after the data arrives.

#### Where did 82 come from?

*Label: The problem · Chapter 5, slide 2 of 54 · teaching slide · id `ch5:opener`*

Here is the finished app. It shows a five day forecast for ZIP 90210, and the first day's high is 82.

Two questions hide in that number. First, the page did not contain 82: it asked another server, which answered with text. How did the page ask, and how did it read the answer? Second, the screen first said "Loading..." and changed by itself once the data arrived. Who changed it?

Type another ZIP and press Submit, or submit it empty, and watch the screen change again. By the end of the chapter you will be able to read every line of this app.

**Interactive model (described, since it runs only in the app):** Live React panel (code folded): the finished Five Day Weather Forecast app with a slow stand-in API at weather.example.com. Shows "Loading..." then five days for 90210 (82/72 mostly sunny, 84/72 cloudy, 80/73 rain, 79/72 rain, 88/74 sunny); a blank ZIP shows "Invalid ZIP code." and no list; 00000 gives a 500 and "Error in the response.".

**Remember:** The page asks another server for data, gets text back, and React redraws the screen when that data lands in state.

#### The route of a number

*Label: The plan · Chapter 5, slide 3 of 54 · teaching slide · id `ch5:journey`*

The number 82 makes three stops. It starts in a weather API on someone else's server, travels to the browser as JSON text, and ends up on a React screen.

**Part A** covers the first two stops: calling a third-party API and reading JSON. **Part B** builds screens in React: JSX, components, props, events, state and forms. **Part C** joins them: fetching inside a component so the screen updates when the data arrives.

Each part ends with a short recap. Before reading it, say the part's rule in your own words.

**On the board:**

**Part A**The dataA URL with a key goes out; JSON text comes back and is parsed into an object.The trap: 82 arrives as text

**Part B**The screenComponents describe the screen from props and state; a setter re-renders.The trap: "Hi!" that never changed

**Part C**TogetherAn effect fetches after the render; the setter puts the data on screen.The trap: a page that fetched forever

**Interactive model (described, since it runs only in the app):** Static figure: Weather API (another server) to JSON text {"high":82,...} to React screen "Day 1 high is 82."; Part A covers the first two, Parts B and C the screen.

**Remember:** API to JSON to React screen: Part A is the data, Part B the screen, Part C the two together.

### 5.1 Data from another server

#### Someone else's data

*Label: Data from another server · Chapter 5, slide 4 of 54 · teaching slide · id `ch5:third-party`*

Many organizations publish their data through a **web API**: maps, photos, weather. To your app, such an API is a **third party**. Your web application is the first party, the user is the second, and the weather company is neither.

Most third-party APIs are **RESTful**: you call a URL whose parameters say what you want, and the reply is data in JSON or XML.

Either your web server or the user's browser can make that call. This chapter calls from the browser, with JavaScript. Neither path is simply "faster": it depends on where the data is needed.

**Interactive model (described, since it runs only in the app):** Static figure: the browser (second party) or the web server (first party) may call the third-party weather API; this chapter calls from the browser.

**Remember:** Third party = neither your app (first) nor the user (second). RESTful APIs: URL in, JSON or XML out.

#### The API key

*Label: Data from another server · Chapter 5, slide 5 of 54 · teaching slide · id `ch5:api-key`*

Before OpenWeatherMap answers, it wants to know who is asking. A developer registers and gets an **API key**, and the key travels in **every** request as `appid`.

The key does three jobs: it identifies the application, it lets the provider limit requests per time period or charge for extra ones, and it comes with rules the developer accepted about using the data.

One catch: when the browser sends the request, the key is right there in the URL. Anyone who opens the browser's network tools can read it, so a browser key cannot be kept secret.

**Interactive model (described, since it runs only in the app):** Static annotated URL http://api.openweathermap.org/data/2.5/weather?zip=90210&units=imperial&appid=APIKEY: endpoint, zip, units (standard, metric = Celsius, imperial = Fahrenheit), appid = API key sent with every request.

**Remember:** The key identifies the caller, enables rate limits and fees, comes with data rules, and goes in every request; from the browser it is visible.

#### One request, one JSON reply

*Label: Data from another server · Chapter 5, slide 6 of 54 · teaching slide · id `ch5:rest-call`*

Pick a request and look at the reply. With a real key, the API answers with one JSON object: the city's location, a `weather` array with the description, a `main` object with `temp` and `humidity`, a `wind` object with `speed`, and the city `name`.

With the placeholder key `APIKEY`, the reply is not a blank page: it is a JSON error message with status 401. Switching `units` to `metric` changes the numbers to Celsius; the endpoint stays the same.

Find the humidity and the wind speed in the first reply. You will read these paths from code in a moment.

**Interactive model (described, since it runs only in the app):** Server panel (code hidden) with a stand-in OpenWeatherMap: real key gives the JSON (temp 75.61, humidity 14, wind.speed 3.36, clear sky, Beverly Hills); appid=APIKEY gives 401 {"cod":401,"message":"Invalid API key..."}; units=metric gives temp 24.23; zip=test gives 404 city not found.

**Remember:** Same endpoint, different query string. A bad key gives a JSON error, not an empty page; units=metric gives Celsius.

#### Quick check: Web APIs

*Label: Check · Web APIs · Chapter 5, slide 7 of 54 · quick check · id `ch5:check-api`*

**Question:** A page calls a weather API from the browser with its key in the query string. Which statement is true?

- **A.** The key is hidden from users because it travels in an HTTP request
- **B.** The key must be sent again in every request  (correct)
- **C.** The key is needed only for the first request of a session
- **D.** Sending the request with POST instead of GET would hide the key from users

**Answer:** B. The key must be sent again in every request

**Why:** The API checks the key on every request, so every URL carries `appid`.

**Why not the others:**
- A: The URL, key included, is visible in the browser's network tools.
- C: The API does not remember callers between requests: each one carries the key.
- D: A POST body is just as visible in the network tools as a URL; the method does not hide anything.

**Hint:** Does the API remember you between two requests?

*Source: book activity 5.3.1*

#### JSON's six kinds of value

*Label: Data from another server · Chapter 5, slide 8 of 54 · teaching slide · id `ch5:json-values`*

The reply arrives as **text**. JSON (JavaScript Object Notation) is the format of that text: plain enough for a person to debug, strict enough for a computer to parse fast.

It has six value types: a **string** in double quotes, a **number**, an **object** (unordered name/value pairs in braces, every name a double-quoted string), an **array** (an ordered list in brackets), **true**/**false**, and **null**. Objects and arrays nest to any depth.

Read the paths in the model. Note the difference between `known_associates` (an empty array), `notes` (null, but present) and `age` (not there at all).

**Interactive model (described, since it runs only in the app):** JSON explorer: one select of paths over the John Doe object. data.vehicles[0].make "Ford" (opens here), data.vehicles[1].color "red", data.vehicles.length 2, data.married false, data.known_associates [] (empty array), data.notes null, data.age undefined (not in the JSON).

**Remember:** string, number, object, array, true/false, null. Object names are double-quoted; arrays keep order; an empty array and null are real values.

#### Strict on purpose

*Label: Data from another server · Chapter 5, slide 9 of 54 · teaching slide · id `ch5:json-strict`*

JSON looks like a JavaScript object literal, but it is stricter, and the parser refuses anything outside the rules.

The most common mistake when building JSON by hand is a **trailing comma**: `[0, 1, 2,]` fails. Single quotes fail. A name without quotes fails, even though JavaScript code allows it.

A JSON text does not have to be an object: `'5'` parses to the number 5 and `'null'` to null. An empty string is not JSON at all.

A good habit: in JavaScript source, wrap JSON in single quotes, `'{"name":"Bob"}'`, so the double quotes inside need no backslashes.

**Interactive model (described, since it runs only in the app):** Rows panel: JSON.parse('[0, 1, 2]') gives the array; '[0, 1, 2,]', single quotes, an unquoted name and '' throw SyntaxError; '5' gives 5; 'null' gives null.

**Remember:** Double-quoted names and strings, no trailing comma; anything else throws a SyntaxError.

#### parse in, stringify out

*Label: Data from another server · Chapter 5, slide 10 of 54 · teaching slide · id `ch5:json-parse`*

JavaScript's built-in `JSON` object has two methods, one for each direction.

`JSON.parse(text)` turns JSON text into a JavaScript value. You use it on data you **receive**. `JSON.stringify(value)` turns a value into JSON text. You use it on data you **send**.

Follow James through his birthday: the string is parsed into an object, the object's `age` goes from 35 to 36, and the object is turned back into a string. Edit the code: what does `JSON.parse('[1,7,19]')` give you?

**Interactive model (described, since it runs only in the app):** Editable js panel: prints {"name":"James","age":35}, Happy birthday, James, {"name":"James","age":36}.

**Remember:** parse: text to value (received data). stringify: value to text (data to send).

#### What stringify leaves out

*Label: Data from another server · Chapter 5, slide 11 of 54 · teaching slide · id `ch5:json-drops`*

`stringify` first looks for a `toJSON()` method; a Date has one, so a Date becomes an ISO string like `"2001-01-01T00:00:00.000Z"`. Otherwise it writes every enumerable property that is not a function.

So some values cannot make the trip. A property holding `undefined` or a function simply disappears from an object; in an array, the same values become `null` so the positions stay. `NaN` becomes `null`.

And the trip is one way for dates: parsed back, `placed` is a string, not a Date.

**Interactive model (described, since it runs only in the app):** Editable js panel: JSON.stringify(order) prints {"item":"pizza","price":null,"placed":"2001-01-01T00:00:00.000Z"}; [undefined, function, 7] prints [null,null,7]; typeof back.placed is string.

**Worked example.**

Beyond the textbook: the dropped properties and the `null` in arrays are standard JavaScript behaviour, checked by running.

**Remember:** Dates go out as ISO strings and come back as strings; undefined and functions vanish from objects and become null in arrays.

#### Reviver, replacer, spacer

*Label: Data from another server · Chapter 5, slide 12 of 54 · teaching slide · id `ch5:json-options`*

Both methods take optional extra arguments.

`JSON.parse(text, reviver)`: the **reviver** function sees every name and value and may return a different value. That is how a date string becomes a Date again.

`JSON.stringify(value, replacer, spacer)`: a **replacer** function changes values on the way out; a replacer **array** keeps only the listed names, so `["a", "c"]` gives `{"a":"one","c":"three"}`. A **spacer** such as `" "` adds newlines and indentation, with a space after each colon and no trailing comma.

**Interactive model (described, since it runs only in the app):** Editable js panel: {"date":"2010-10-10T00:00:00.000Z"}; typeof plain.date string, revived.date instanceof Date true; replacer ["a","c"] gives {"a":"one","c":"three"}; spacer " " prints the object over 6 lines with "a": { "b": 1, "c": 3 }.

**Remember:** Reviver belongs to parse; replacer and spacer belong to stringify.

#### Quick check: JSON

*Label: Check · JSON · Chapter 5, slide 13 of 54 · quick check · id `ch5:check-json`*

**Question:** What does this print? ```
console.log(JSON.stringify({a: 1, b: undefined, c: [undefined]}));
```

- **A.** `{"a":1,"b":null,"c":[null]}`
- **B.** `{"a":1,"b":undefined,"c":[undefined]}`
- **C.** `{"a":1,"c":[]}`
- **D.** `{"a":1,"c":[null]}`  (correct)

**Answer:** D. `{"a":1,"c":[null]}`

**Why:** In an object, a property holding `undefined` is skipped. In an array, `undefined` becomes `null` so the array keeps its length.

**Why not the others:**
- A: Only array slots become null; an object property with undefined is dropped.
- B: undefined is not a JSON value, so it is never written.
- C: The array keeps its slot: it becomes null, not empty.

**Hint:** Treat the object and the array separately.

*Source: book activity 5.4.4 (stringify rules, beyond book)*

#### Asking across origins

*Label: Data from another server · Chapter 5, slide 14 of 54 · teaching slide · id `ch5:cors`*

A script from `mywebsite.com` asking `api.openweathermap.org` for data makes a **cross-origin** request: the script's domain and the URL's domain differ. Browsers guard such replies.

**CORS** (Cross-Origin Resource Sharing) is the standard fix. The browser adds an `Origin` header to the request. If the API agrees, its reply carries `Access-Control-Allow-Origin` with that same origin or `*` (any origin). Without a matching header, the browser keeps the reply from the script.

CORS allows GET, POST, PUT and DELETE. The older trick, **JSONP**, injects a `<script>` element (scripts have no cross-origin limit) and can only GET.

**Interactive model (described, since it runs only in the app):** CORS model: one select of the API reply header. ACAO * or ACAO http://mywebsite.com: the script gets the JSON. ACAO http://other.com or no header: the browser blocks the reply. The request always carries Origin: http://mywebsite.com.

**Remember:** Browser sends Origin; the API answers Access-Control-Allow-Origin (the origin or *). No header: blocked. JSONP: GET only.

#### The first weather page

*Label: Data from another server · Chapter 5, slide 15 of 54 · teaching slide · id `ch5:xhr`*

OpenWeatherMap allows every origin, so a page can call it with the browser's `XMLHttpRequest` object. `getWeather` builds the URL, registers a handler for the `load` event, asks for a JSON response and sends the request.

The handler runs later, when the reply arrives. Inside it, `this` is the request: `this.status` is the HTTP status and `this.response` the parsed object.

Step through it and predict each line first. Then answer: which variable would you edit to get Celsius, and what does `getWeather("test")` show?

**Interactive model (described, since it runs only in the app):** Walk-through of getWeather/responseReceivedHandler (XMLHttpRequest). Opens complete; 8 steps: call, build URL (edit queryString for Celsius, apiKey for the key), create xhr and register load handler, responseType json (else response is a string), open/send (async), load fires with status 200, page shows temp 75.61 F, clear sky, humidity 14%; getWeather("test") gives 404 and "Weather data unavailable.".

**Remember:** Build the URL, register the load handler, send; the handler checks this.status === 200 and reads this.response.

#### Recap A: the data

*Label: Data from another server · Chapter 5, slide 16 of 54 · teaching slide · id `ch5:recap-a`*

**Before reading the list, say Part A in your own words:** how does 82 leave the weather server, and what turns it into something JavaScript can read?

**On the board:**

**Part A**The dataA URL with a key goes out; JSON text comes back and is parsed into an object.The trap: 82 arrives as text

**Part B**The screenComponents describe the screen from props and state; a setter re-renders.The trap: "Hi!" that never changed

**Part C**TogetherAn effect fetches after the render; the setter puts the data on screen.The trap: a page that fetched forever

1. A third-party API is a URL: endpoint plus query string (`zip`, `units`, `appid`). The key goes in every request.
2. The reply is JSON text: six value types, double-quoted names, no trailing comma.
3. `JSON.parse` on what you receive, `JSON.stringify` on what you send; reviver for parse, replacer and spacer for stringify.
4. Cross-origin: the browser sends `Origin`, the API must answer `Access-Control-Allow-Origin`.
5. XMLHttpRequest: send now, handle the reply in the `load` handler.

**Remember:** URL in, JSON text out, parse it, and the API must allow your origin.

#### Practice from the book

*Label: Practice · Data from another server · Chapter 5, slide 17 of 54 · practice launcher · id `ch5:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N5.

### 5.2 React building blocks

#### Describe the screen, do not edit it

*Label: React building blocks · Chapter 5, slide 18 of 54 · teaching slide · id `ch5:react-root`*

The XMLHttpRequest page found an element and rewrote its `innerHTML`. With one number that works; with a page full of changing parts, every change means finding nodes by hand.

**React** turns this around: you describe what the screen should look like for the current data, and React works out the DOM changes. `ReactDOM.createRoot(element)` takes a DOM element, usually `<div id="root">`, and `root.render(...)` takes a React element and fills the root. React first changes its **virtual DOM**, an in-memory copy, then updates the browser's DOM to match.

In a plain HTML page, the script needs `type="text/babel"` so Babel can convert it first.

**On the board:**

```
<div id="root"></div>
<script type="text/babel">
   const root = ReactDOM.createRoot(document.getElementById("root"));
   root.render(<h1>Hello React!</h1>);
</script>
```

**Interactive model (described, since it runs only in the app):** Static figure: root.render changes the virtual DOM first, then React updates the browser DOM; the user sees Hello React!.

**Remember:** createRoot takes a DOM element (not a string), render takes a React element (not a string); the virtual DOM changes first.

#### A real project

*Label: React building blocks · Chapter 5, slide 19 of 54 · teaching slide · id `ch5:react-project`*

A real React app is a project built by a tool such as Parcel: `npm start` runs `parcel src/index.html`, which bundles the files and serves the page.

Each file has one job. `src/index.html` holds the empty `<div id="root">`. `src/index.js` is the entry point: it imports React and App, creates the root and renders `<App />` inside `React.StrictMode`, which adds extra checks and warnings during development. `src/App.js` is the component. `src/App.css` holds the styles, such as the body's font.

Open each file. Change `<App />` to `<App>` and the page shows an error, not a blank page.

**Interactive model (described, since it runs only in the app):** React panel with a file tree: src/index.html (root div), src/index.js (createRoot, StrictMode, <App />), src/App.js (returns Hello React! ), src/App.css (body font). Screen shows Hello React! in Georgia.

**Remember:** index.html: the root div; index.js: createRoot and render; App.js: the component; App.css: the styles.

#### JSX is JavaScript

*Label: React building blocks · Chapter 5, slide 20 of 54 · teaching slide · id `ch5:jsx-js`*

The HTML-looking lines in React code are **JSX**, an XML-like extension of JavaScript. Browsers cannot run JSX, so a tool called **Babel** **transpiles** it into plain JavaScript first.

A transpiler turns code into another high-level language; a compiler usually produces machine code. Each tag becomes a call to `React.createElement` with the tag name, an object of attributes, and the children.

This is why JSX follows JavaScript's rules, and the next slide is full of them.

**Interactive model (described, since it runs only in the app):** Static figure: Hello JSX! becomes React.createElement('h1', null, 'Hello JSX!'); className and {name} become an attribute object and an argument.

**Remember:** Babel transpiles JSX into React.createElement calls; a transpiler targets a high-level language.

#### The rules of JSX

*Label: React building blocks · Chapter 5, slide 21 of 54 · teaching slide · id `ch5:jsx-rules`*

Every rule follows from "JSX is JavaScript". Braces hold any JavaScript expression: `<p>Hello {name}</p>`. An attribute value is in quotes or in braces: `href="http://youtube.com/"` or `href={url}`; `href="{url}"` is just the text {url}.

`class` is a JavaScript keyword, so JSX uses `className` (and `htmlFor` for `for`). Every tag closes: `<img src={srcUrl} alt={altText} />` and `<br />`.

An expression returns one element, so several elements need one parent, or a **fragment** `<>...</>`, which leaves no node in the DOM. Multi-line JSX goes in parentheses. Try the versions.

**Interactive model (described, since it runs only in the app):** React panel, 4 versions of the Maria App: fragment (two paragraphs), div (same screen, extra div), no parent (compile error: adjacent JSX elements), class instead of className (renders, console warning).

**Remember:** {expr} for values, quotes or braces for attributes, className, every tag closed, one parent or a fragment.

#### Quick check: JSX

*Label: Check · JSX · Chapter 5, slide 22 of 54 · quick check · id `ch5:check-jsx`*

**Question:** What DOM does `App` render? ```
function App() {
   const groceryList = (
      <>
         <li>Bananas</li>
         <li>Corn</li>
      </>
   );
   return <ol>{groceryList}</ol>;
}
```

- **A.** `<ol>` holding a `<div>` that holds the two `<li>`
- **B.** `<ol>` holding the two `<li>` directly  (correct)
- **C.** An error: a fragment cannot be stored in a variable
- **D.** `<ol>` holding `<>` tags around the two `<li>`

**Answer:** B. `<ol>` holding the two `<li>` directly

**Why:** A fragment groups elements for JSX but leaves nothing behind in the DOM, so the list items land straight inside the `<ol>`.

**Why not the others:**
- A: A fragment is not a div; it creates no element.
- C: A JSX expression, fragment included, is a value like any other and can be stored.
- D: Fragments are ignored when React builds DOM nodes.

**Hint:** What does a fragment turn into in the DOM?

*Source: book activity 5.6.6*

#### Components

*Label: React building blocks · Chapter 5, slide 23 of 54 · teaching slide · id `ch5:components`*

A whole page in one JSX expression would be as messy as the DOM code it replaced. So React apps are built from **components**, each responsible for one part of the screen.

A **function component** is a function that returns a React element. A **class component** extends `React.Component` and returns the element from its `render()` method. Both give the same result; the function is shorter, and this course uses functions. A file that holds only `function App()` has no class component.

Component names start with a capital letter. That is not just style: switch to the lowercase version and see what React does with `<greeting />`.

**Interactive model (described, since it runs only in the app):** React panel: Greeting as a function or a class both show Hello!; lowercase greeting/<greeting /> renders an unknown HTML tag (nothing visible) with a console warning.

**Remember:** Function component: returns an element. Class component: extends React.Component, render(). Names are capitalised.

#### Props flow down

*Label: React building blocks · Chapter 5, slide 24 of 54 · teaching slide · id `ch5:props`*

A component gets its data from its parent through **props**. The attributes on the tag become one object: `<Greeting name="Li" />` gives `props = { name: "Li" }`, and the function receives it as its parameter. A class reads `this.props`.

Quotes give a string and braces give any other value: `rating="3"` is the string "3", `rating={3}` the number 3. That difference matters the moment you compare with `===`.

A missing attribute is simply `undefined`. And props belong to the parent: a component reads them and never changes them. Try all three versions.

**Interactive model (described, since it runs only in the app):** React panel: <Greeting name="Li" /> shows Hello, Li!; <Greeting /> shows Hello, !; assigning props.name throws TypeError (props are frozen in development).

**Remember:** Attributes become one props object; "3" is a string, {3} a number; a missing prop is undefined; props are read-only.

#### Building from parts

*Label: React building blocks · Chapter 5, slide 25 of 54 · teaching slide · id `ch5:composition`*

Components nest. `App` renders a `Review`, and `Review` renders a `Rating`, passing part of its own props down: `stars={props.rating}`.

Each component lives in its own **module**, a file named after it. The file ends with `export default Rating;`, and a file that needs it writes `import Rating from "./Rating.js";` with the `./` and the quotes. Here all three files export, and only Review and App import.

To show star pictures instead of "3/4 stars", you would change only Rating; Review and App are untouched.

**Interactive model (described, since it runs only in the app):** React panel with Rating.js, Review.js, App.js: shows Review by mrodriguez, 3/4 stars, Amazing burgers!. All three export default; Review and App import.

**Worked example.**

App └ Review (username, rating, text) └ Rating (stars)

**Remember:** Parents pass props to children; one component per file, export default, import X from "./X.js".

#### Quick check: Components

*Label: Check · Components · Chapter 5, slide 26 of 54 · quick check · id `ch5:check-modules`*

**Question:** A new component `Comment` is saved as `Comment.js` in the same folder as `App.js`. Which line imports it into `App.js`?

- **A.** `import Comment from Comment.js;`
- **B.** `import "./Comment.js";`
- **C.** `import Comment from "./Comment.js";`  (correct)
- **D.** `import Comment from "Comment";`

**Answer:** C. `import Comment from "./Comment.js";`

**Why:** A default import names the value and gives the relative path, with `./`, as a quoted string.

**Why not the others:**
- A: The path must be a quoted string.
- B: This runs the file but gives App no name to use.
- D: Without `./` the bundler looks for an installed package named Comment.

**Hint:** Three parts: a name, from, and a quoted relative path.

*Source: book activity 5.7.7*

#### Practice from the book

*Label: Practice · React building blocks · Chapter 5, slide 27 of 54 · practice launcher · id `ch5:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N10, W5-N13.

### 5.3 Events and state

#### Click

*Label: Events and state · Chapter 5, slide 28 of 54 · teaching slide · id `ch5:events`*

Users click, so elements get **event handlers**. React names them in camelCase with an `on` prefix: `onClick`, `onKeyDown`, `onSubmit`.

The value in braces is the function itself: `onClick={helloClick}`. React calls it later, when the click happens. Writing `onClick={helloClick()}` calls it right now, during the render, and hands React its return value instead.

Click **Say Hello**, then switch to the other two versions and click again. One fires too early, one never fires.

**Interactive model (described, since it runs only in the app):** React panel: onClick={helloClick} alerts Hello, Jose! on click; onClick={helloClick()} alerts during render and clicking does nothing; onclick lowercase warns and does nothing.

**Worked example.**

Beyond the textbook: if the called function sets state, the early call re-renders, which calls it again; React stops with "Too many re-renders".

**Remember:** onClick={f} passes the function; onClick={f()} calls it during the render.

#### Which button?

*Label: Events and state · Chapter 5, slide 29 of 54 · teaching slide · id `ch5:event-target`*

A handler may take one parameter, the **event**. `event.target` is the element that caused it. Here both buttons share `greetClick`, and `event.target.id` decides the word: click Say Hey and the id is "heyBtn", so the ternary picks "Hey". A third button with any other id would also get "Hey", the ternary's other branch. `event.target.innerText` would be the button's label.

To pass your own argument instead, wrap the call in an arrow function: `onClick={() => greetClick("Hello")}`. If you pass both, the order must match: `(event) => greetClick(event, "Hello")` needs `function greetClick(event, greeting)`.

**Interactive model (described, since it runs only in the app):** React panel: greetClick(event) with event.target.id: Say Hello gives Hello, Jose!, Say Hey gives Hey, Jose!. Second version passes arguments with arrow functions.

**Remember:** event.target is the element that fired; an arrow wrapper passes your own arguments.

#### Quick check: Events

*Label: Check · Events · Chapter 5, slide 30 of 54 · quick check · id `ch5:check-events`*

**Question:** `greetClick(greeting)` shows an alert with its argument. Which button shows "Hola, Jose!" when it is clicked, and not before?

- **A.** `<button onClick={greetClick("Hola")}>`
- **B.** `<button onClick={() => greetClick()}>`
- **C.** `<button onclick={() => greetClick("Hola")}>`
- **D.** `<button onClick={() => greetClick("Hola")}>`  (correct)

**Answer:** D. `<button onClick={() => greetClick("Hola")}>`

**Why:** The arrow function is the handler; it calls `greetClick("Hola")` only when the button is clicked. It is also the only arrow option spelled `onClick` with a capital C and passing "Hola".

**Why not the others:**
- A: This calls greetClick during the render, so the alert appears at once and the click does nothing.
- B: The click works but passes no argument: the alert says "undefined, Jose!".
- C: Look at the C: this option writes `onclick` with a lowercase c. React wires up only camelCase `onClick`, with a capital C, so this handler is ignored (React warns in the console) and the click does nothing.

**Hint:** Which one passes a function, with the right argument and the right name, capital letters included?

*Source: book activity 5.8.5*

#### Why "Hi!" never changes

*Label: Events and state · Chapter 5, slide 31 of 54 · teaching slide · id `ch5:state`*

Here is the central problem of the chapter. Greeting keeps its text in an ordinary variable, and the buttons assign a new string. Click Say Hello: the variable changes, but the screen still says "Hi!". Nothing told React to render again, and the next render would start from "Hi!" anyway.

The fix is **state**. `const [greeting, setGreeting] = useState("Hi!");` gives a value React remembers between renders and a setter. The line uses **array destructuring**: value first, setter second. Calling the setter stores the new value and makes React render the component again.

Switch to the state version and click again. `useState` takes any type: a string, a number, an array, an object.

**Interactive model (described, since it runs only in the app):** React panel: plain variable greeting stays Hi! after clicks; the useState version shows Hello, Maria! or Hey, Maria!.

**Remember:** Only a setter re-renders; assigning a plain variable changes nothing on screen.

#### One click on Add 3: what changes?

*Label: Events and state · Chapter 5, slide 32 of 54 · teaching slide · id `ch5:setters`*

The Add 3 handler calls `setCount(count + 1)` three times and then logs `count`. Guess first. Then click Add 3 and compare the screen with the console.

A setter does not change the variable on the spot. It asks React for a new render, and in that render `useState` returns the new value. Until then, `count` in this function keeps the value it had when the render happened.

To build on the latest value, pass an **updater**: `setCount(prev => prev + 1)`. React runs the updaters in order, each with the result of the one before. Switch versions to see it.

**Interactive model (described, since it runs only in the app):** React panel (guess first): three setCount(count + 1) in one click show Count: 1 and log count is 0; the updater version shows Count: 3 (log still count is 0).

**Worked example.**

Beyond the textbook: the old value inside the handler and the updater form are standard React behaviour, checked by running.

**Remember:** The variable keeps its old value until the next render; three setCount(count + 1) add 1, three updaters add 3.

#### State as an object

*Label: Events and state · Chapter 5, slide 33 of 54 · teaching slide · id `ch5:object-state`*

Related values can share one state object: `movie` holds the title, rating and release year. Separate state variables also work, and each setter then changes only its own variable.

An object setter **replaces** the whole object. So `changeTitle` passes an updater that copies the previous object with the spread operator and then overrides one property: `{ ...prevState, title: "Titanic" }`. Click Change Title: "Titanic, PG-13, 2010".

Switch to the version that passes only a title. A new property added to the initial object is shown as `{movie.runningTime}`, not `{runningTime}`.

**Interactive model (described, since it runs only in the app):** React panel: Change Title with the spread updater shows Titanic, PG-13, 2010; setMovie({ title: "Captain Marvel" }) shows Captain Marvel, , .

**Remember:** An object setter replaces the object: spread the previous state in, then override.

#### Quick check: State

*Label: Check · State · Chapter 5, slide 34 of 54 · quick check · id `ch5:check-state`*

**Question:** `movie` starts as `{ title: "Inception", rating: "PG-13", releaseYear: 2010 }` and the screen shows `{movie.title}, {movie.rating}, {movie.releaseYear}`. A button calls `setMovie({ title: "Captain Marvel" });` What does the line show after the click?

- **A.** `Captain Marvel, ,`  (correct)
- **B.** `Captain Marvel, PG-13, 2010`
- **C.** `Inception, PG-13, 2010`
- **D.** `Captain Marvel, undefined, undefined`

**Answer:** A. `Captain Marvel, ,`

**Why:** The setter replaces the object with one that has only a title. The missing properties are undefined, and React renders undefined as nothing.

**Why not the others:**
- B: That needs the spread, `...prevState`; without it the old properties are gone.
- C: A setter call does re-render with the new object.
- D: React renders undefined as nothing, not as the word.

**Hint:** Does a state setter merge or replace?

*Source: book activity 5.9.5*

#### Show this or that

*Label: Events and state · Chapter 5, slide 35 of 54 · teaching slide · id `ch5:conditional`*

With props and state, one component must show different things at different times. Conditional rendering is ordinary JavaScript inside the component.

`Light` uses `if`/`else` to return one of two paragraphs. The same choice fits inside JSX as a **ternary**, `{ props.on ? <p>Light is on!</p> : <p>Light is off.</p> }`, because a ternary is an expression and an `if` is not.

Watch the prop's type: `on={false}` is the boolean, but `on="false"` is a non-empty string, and every non-empty string is truthy.

**Interactive model (described, since it runs only in the app):** React panel: on={true} Light is on!; on={false} Light is off.; on="false" Light is on! (non-empty string); ternary version with on={false} Light is off..

**Remember:** if/else returns different JSX; the ternary works inside braces; on="false" is truthy.

#### What shows when the balance is zero?

*Label: Events and state · Chapter 5, slide 36 of 54 · teaching slide · id `ch5:and-zero`*

To show something or nothing, put a condition left of `&&` and JSX on the right. When the left side is true, `&&` gives the JSX; when it is false, it **short-circuits** and gives the left side itself.

React renders `false`, `null` and `undefined` as nothing. Guess what this Account shows for a balance of 0.

A number is something: `0 && <p>` gives 0, and React prints it. That is why the Account component writes `{ props.balance > 0 && <p>You owe ${props.balance}.</p> }`: the left side is always a boolean. With `balance={0}`, and also with no balance at all, only the heading shows.

**Interactive model (described, since it runs only in the app):** React panel (guess first): props.balance && with balance 0 shows the heading and the digit 0; props.balance > 0 && with 0 shows only the heading; with 10.55 shows You owe $10.55.

**Worked example.**

Beyond the textbook: the printed 0 is standard React behaviour, checked by running.

**Remember:** cond && jsx renders nothing for false, but 0 && jsx renders 0: make the left side a boolean.

#### Quick check: Conditional rendering

*Label: Check · Conditional rendering · Chapter 5, slide 37 of 54 · quick check · id `ch5:check-conditional`*

**Question:** ```
function DaysRemaining(props) {
   if (props.days === 0) {
      return <p>No days remaining!</p>;
   }
   else if (props.days === 1) {
      return <p>One day remains.</p>;
   }
   else {
      return <p>{props.days} days remain.</p>;
   }
}
``` Which element renders "No days remaining!"?

- **A.** `<DaysRemaining days="0" />`
- **B.** `<DaysRemaining days={false} />`
- **C.** `<DaysRemaining days={0} />`  (correct)
- **D.** `<DaysRemaining />`

**Answer:** C. `<DaysRemaining days={0} />`

**Why:** `===` needs the number 0, and only braces pass a number.

**Why not the others:**
- A: In quotes, "0" is a string, and "0" === 0 is false. It renders "0 days remain."
- B: false === 0 is false; === never converts. It renders " days remain."
- D: A missing prop is undefined, so it renders " days remain."

**Hint:** === compares type and value. What type does each attribute give?

*Source: book activity 5.10.2*

#### Recap B: the screen

*Label: Events and state · Chapter 5, slide 38 of 54 · teaching slide · id `ch5:recap-b1`*

**Before reading the list, say it in your own words:** where does a component get its data, and what makes it render again?

**On the board:**

**Part A**The dataA URL with a key goes out; JSON text comes back and is parsed into an object.The trap: 82 arrives as text

**Part B**The screenComponents describe the screen from props and state; a setter re-renders.The trap: "Hi!" that never changed

**Part C**TogetherAn effect fetches after the render; the setter puts the data on screen.The trap: a page that fetched forever

1. JSX is JavaScript: braces, `className`, closed tags, one parent or a fragment.
2. Props come in from the parent, read-only; quotes give strings, braces give other types.
3. Handlers are passed, not called; the event's `target` is the element that fired.
4. State survives renders; only its setter re-renders, and the new value appears in the next render.
5. Conditional rendering is plain JavaScript; watch `0 &&`.

**Remember:** Props in, state inside, a setter re-renders.

#### Practice from the book

*Label: Practice · Events and state · Chapter 5, slide 39 of 54 · practice launcher · id `ch5:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N12, W5-N16, W5-N19.

### 5.4 Forms

#### Forms

*Chapter 5, slide 40 of 54 · teaching slide · id `ch5:forms`*

Users also type. A form gets `onSubmit`, and the handler runs when the user submits, here by clicking Register; typing alone does not call it.

The handler's first line, `event.preventDefault()`, stops the browser from sending the form in an HTTP request and reloading the page. Then `event.target` is the form, and `form.username` is its input, found by id.

Type fangirl202 and click Register. Then clear the box and click again: the alert says "Username: " with nothing after it, not an error. `htmlFor` ties the label to the input. This input keeps its own text, apart from React: it is **uncontrolled**.

**Interactive model (described, since it runs only in the app):** React panel: uncontrolled RegistrationForm; Register alerts Username: fangirl202 (or Username: with an empty box); preventDefault stops the HTTP submit.

**Remember:** onSubmit on the form; preventDefault stops the HTTP submit; event.target is the form.

#### Controlled inputs

*Label: Forms · Chapter 5, slide 41 of 54 · teaching slide · id `ch5:controlled`*

A **controlled input** keeps its text in React state instead. Two attributes do it: `value={username}` shows the state, and `onChange` copies every change into the state with `setUsername(e.target.value)`. The submit handler then simply reads `username`.

Since every keystroke passes through your handler, you can shape the input: the third version removes spaces as you type.

Remove `value` and the input is uncontrolled again. Keep `value` but remove `onChange`, and nothing can change the state: the box ignores typing.

**Interactive model (described, since it runs only in the app):** React panel: controlled input (value + onChange) alerts the typed name; value without onChange is read-only with a console warning; the replace(/\s/g, "") version blocks spaces ("fan girl" becomes fangirl).

**Worked example.**

Beyond the textbook: the read-only box and its console warning are standard React behaviour, checked by running.

**Remember:** Controlled = value from state + onChange that sets it. Without value: uncontrolled. Without onChange: read-only.

#### Many inputs, one state object

*Label: Forms · Chapter 5, slide 42 of 54 · teaching slide · id `ch5:many-inputs`*

A form with several inputs can keep them all in one object. Each input gets a `name`, and one `handleChange` stores `[name]: value` into a copy of the object: `setInputs(values => ({...values, [name]: value}))`.

Watch `inputs` as you type. It starts as `{}`; after typing snoopy it is `{"username":"snoopy"}`, with no email key yet, so the alert would say `Email: undefined`. `value={inputs.username || ""}` keeps the box controlled while the key is missing.

Other widgets: a select and a textarea use `value`; a checkbox uses `checked` and reports `event.target.checked`.

**Interactive model (described, since it runs only in the app):** React panel: one inputs object; starts {}; after typing snoopy {"username":"snoopy"}; alert Username: snoopy / Email: undefined. Second version: shirtSize Medium and notifications true by default, checkbox uses checked.

**Remember:** One state object, a name per input, {...values, [name]: value}; checkboxes use checked.

#### Quick check: Forms

*Label: Check · Forms · Chapter 5, slide 43 of 54 · quick check · id `ch5:check-forms`*

**Question:** In the two-input form, `inputs` starts as `{}`. The user types `snoopy` in the username box and nothing in the email box. What is `inputs`?

- **A.** `{ username: "snoopy", email: "" }`
- **B.** `{ username: "snoopy" }`  (correct)
- **C.** `{}`
- **D.** `{ username: "snoopy", email: undefined }`

**Answer:** B. `{ username: "snoopy" }`

**Why:** Each change copies the object and sets one key. Only the username input changed, so only that key exists.

**Why not the others:**
- A: The email key is added only when the email input fires onChange.
- C: Each keystroke calls setInputs, so the object does change.
- D: No email key is created at all. Reading inputs.email gives undefined, but the object has only one key.

**Hint:** Which input fired onChange?

*Source: book activity 5.12.5*

#### Practice from the book

*Label: Practice · Forms · Chapter 5, slide 44 of 54 · practice launcher · id `ch5:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N21.

### 5.5 Fetching data

#### fetch and await

*Label: Fetching data · Chapter 5, slide 45 of 54 · teaching slide · id `ch5:fetch`*

Now the two halves meet. The modern way to call an API is `fetch(url)`. It returns a **promise** of a response, so inside an `async` function you `await` it.

`response.ok` is true for a 2xx status. `response.json()` reads the body and also returns a promise, so it needs its own `await`; it gives an object, here `{ success: true, forecast: [...] }`. Then `result.forecast[0].high` is 82 and `result.forecast[4].desc` is "sunny".

Switch to the URL with a typo. The server answers 404, but `fetch` does not throw: `ok` is just false.

**Interactive model (described, since it runs only in the app):** DOM panel with a stand-in API: fetchForecast logs Day 1 high is 82; the /weather.ph typo gets 404, response.ok false, nothing logged, no error.

**Worked example.**

Beyond the textbook: only a network failure makes `fetch` reject. In these panels, a stand-in server answers for weather.example.com.

**Remember:** await fetch(url), check response.ok (2xx), then await response.json(). A 404 does not throw.

#### After the render

*Label: Fetching data · Chapter 5, slide 46 of 54 · teaching slide · id `ch5:effect`*

Where does the fetch go in a component? Not in the function body: rendering must only describe the screen. A fetch is a **side effect**, a change outside the component, like a network call or a manual DOM edit.

Side effects go in the **Effect hook**. `useEffect(fn)` runs `fn` **after** the component renders. The effect function itself is not `async`, so it defines an async function inside and calls it; `await` in a non-async function is a syntax error.

Step through it. The first render shows Day 1 high is 0.; the effect fetches; `setForecast` causes the second render. The `, []` at the end is the next slide's subject.

**Interactive model (described, since it runs only in the app):** React panel with 7 steps: first render Day 1 high is 0., effect runs after render, fetch, ok and json, setForecast, second render Day 1 high is 82.; with [] the effect runs once.

**Remember:** useEffect runs after the render; the effect's setter causes the next render.

#### How many requests does this effect send?

*Label: Fetching data · Chapter 5, slide 47 of 54 · teaching slide · id `ch5:deps`*

This version of the effect has no second argument, and the effect sets new state. Guess how many requests the page sends, then open Network and watch the count.

Left alone, an effect runs after **every** render. The new state renders, which runs the effect again.

The stand-in API allows a key 100 requests; only then does it answer with an error, `setForecast` is not called, and the cycle stops. A real page would also burn its quota.

The fix is the **dependency array**, the second argument listing the values the effect uses that may change. `[]`: run once, after the first render. `[zip]`: after the first render and again whenever `zip` changes.

**Interactive model (described, since it runs only in the app):** React panel (guess first): the effect with no dependency array fetches after every render; the stand-in API stops it after 100 requests (101 in Network). With [] there is one request.

**Worked example.**

Many references, including the course textbook, show this effect without a dependency array as finished code; running it shows the requests above. On an exam, answer from the question's own code.

**Remember:** No array: after every render. []: once. [zip]: when zip changes.

#### A new ZIP, a new fetch

*Label: Fetching data · Chapter 5, slide 48 of 54 · teaching slide · id `ch5:zip-form`*

Now the user picks the ZIP. `zip` becomes state, the form's submit handler calls `setZip(event.target.zip.value)`, the URL uses `${zip}`, and the effect lists `[zip]`.

Before the effect first runs, the screen shows the heading with 90210 and an empty list. Type 10001: no request, because typing does not change `zip`. Click Submit: `zip` changes, the page renders, and the effect fetches again. Submit 10001 a second time: same value, no render, no fetch.

The forecast list is built with `map`; each `<li>` needs a `key` unique among its siblings.

**Interactive model (described, since it runs only in the app):** React panel: [zip] effect; heading Five Day Weather Forecast For 90210 and five list items; typing alone does not fetch; Submit with a new ZIP fetches again; the same ZIP again does not.

**Remember:** With [zip], only a new zip value (set on submit) triggers another fetch.

#### Quick check: Effects

*Label: Check · Effects · Chapter 5, slide 49 of 54 · quick check · id `ch5:check-effect`*

**Question:** In the App with `useEffect(() => { ... fetchForecast(); }, [])`, the screen first shows "Day 1 high is 0." and then "Day 1 high is 82.". Which call caused the second render?

- **A.** `fetch(url)`
- **B.** `response.json()`
- **C.** `useEffect(...)`
- **D.** `setForecast(...)`  (correct)

**Answer:** D. `setForecast(...)`

**Why:** Only a state change makes React render a component again, and `setForecast` is the state change.

**Why not the others:**
- A: fetch sends a request; it does not touch state.
- B: json() reads the body into an object; nothing on screen depends on it until it is stored in state.
- C: useEffect schedules the effect after a render; it does not cause one.

**Hint:** What makes React render again?

*Source: book activity 5.17.4*

#### The finished forecast

*Label: Fetching data · Chapter 5, slide 50 of 54 · teaching slide · id `ch5:finished`*

The full app adds two pieces of state. `isLoading` is set true before the fetch and false after; the screen shows "Loading..." while it is true. `errorMessage` is cleared at the start and set from `result.error`, or to "Error in the response." when `response.ok` is false. `setForecast([])` at the start clears the old list.

Read it as the exam's booklet asks: Screen, Sequence, Files, Code. Submit an empty ZIP: the heading shows no ZIP, an error appears and the old forecast is gone. Submit 00000 to see the stand-in API fail with a 500.

**Interactive model (described, since it runs only in the app):** Booklet (Screen, Sequence, Files, Code) of the finished app with a slow stand-in API: Loading... then the five days; blank ZIP: heading without ZIP, Invalid ZIP code., no list; 00000: Error in the response..

**Remember:** isLoading true before, false after; errorMessage from result.error or a non-ok response; render with && and ?:.

#### Practice from the book

*Label: Practice · Fetching data · Chapter 5, slide 51 of 54 · practice launcher · id `ch5:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N24.

### 5.6 Mixed review

#### The chapter in twelve rules

*Label: Summary · Chapter 5, slide 52 of 54 · teaching slide · id `ch5:summary`*

One line per rule. If a line is not obvious, open its home slide from the concept index.

**On the board:**

| Topic | Rule |
|---|---|
| Web API | Endpoint plus query string; the key in every request, visible from the browser |
| JSON | Six types; double-quoted names; no trailing comma |
| parse, stringify | parse text to value, stringify value to text; undefined and functions dropped |
| CORS | Origin out, Access-Control-Allow-Origin back (the origin or *) |
| JSX | {expr}, className, closed tags, one parent or a fragment |
| Props | Parent to child, read-only; "3" string, {3} number |
| Events | onClick={f} passes, onClick={f()} calls during the render |
| State | Setter re-renders; old value until the next render; spread objects |
| Conditions | if/else, ?:, &&; 0 && x prints 0 |
| Forms | preventDefault; controlled = value + onChange; [name]: value |
| fetch | await fetch, check ok, await json(); 404 does not throw |
| useEffect | After the render; none: every render, []: once, [zip]: on change |

**Remember:** Twelve rules; each explains a family of traps.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 5, slide 53 of 54 · teaching slide · id `ch5:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| Third party, RESTful, browser or server | Someone else's data |
| API key, endpoint, query string | The API key |
| JSON reply, error JSON, units | One request, one JSON reply |
| JSON types and paths | JSON's six kinds of value |
| Trailing comma, quotes | Strict on purpose |
| JSON.parse, JSON.stringify | parse in, stringify out |
| Dates, undefined, functions | What stringify leaves out |
| Reviver, replacer, spacer | Reviver, replacer, spacer |
| CORS, Origin, JSONP | Asking across origins |
| XMLHttpRequest, this.status | The first weather page |
| createRoot, render, virtual DOM | Describe the screen, do not edit it |
| Project files, Parcel, StrictMode | A real project |
| Babel, transpiling | JSX is JavaScript |
| Braces, className, fragments | The rules of JSX |
| Function and class components | Components |
| Props | Props flow down |
| Composition, modules, import | Building from parts |
| onClick, passing a handler | Click |
| event.target, arrow arguments | Which button? |
| useState, destructuring | Why "Hi!" never changes |
| Old value, updater functions | One click on Add 3: what changes? |
| Objects in state, spread | State as an object |
| if/else, ternary | Show this or that |
| &&, short-circuit, 0 | What shows when the balance is zero? |
| onSubmit, preventDefault | Forms |
| value and onChange | Controlled inputs |
| name, [name]: value, checkbox | Many inputs, one state object |
| fetch, response.ok, json() | fetch and await |
| useEffect, side effects | After the render |
| Dependency array | How many requests does this effect send? |
| [zip], map and key | A new ZIP, a new fetch |
| isLoading, errorMessage | The finished forecast |

#### Finish

*Chapter 5, slide 54 of 54 · finish slide · id `ch5:finish`*

## Chapter 6: Node.js and Express

**Scope:** Full-stack overview (front end, back end, databases, libraries vs frameworks, dynamic pages vs web APIs), Node.js shell and the http server, npm (local and global installs, commands, package.json, semantic versioning and the caret, package-lock.json), ES modules (export, import, type=module, errors), Express (static files, routes, res.send/json/status, middleware and next, order of middleware, morgan), and request data (req.query, form POST with express.urlencoded and req.body, route parameters with req.params, app.param, JSON responses).

*Reading: Web Engineering and Development textbook, Chapter 6 (Node.js and Express) · 43 slides in the deck (7 quick checks), 25 book questions, sections: 0. Start, 1. Full stack and Node.js, 2. npm and packages, 3. Modules, 4. Express, 5. Request data, 6. Mixed review*

**Key points of the chapter:**
- Express runs the `use` and route functions in the order they were added and stops at the first one that sends; `next()` passes the request on, and without it no response ever comes.
- A route matches on method and path; with no match Express answers 404 `Cannot GET /path` (or `Cannot POST`).
- Query string data is in `req.query` (automatic), posted form data in `req.body` (needs `express.urlencoded`), path data in `req.params` (needs `:name` in the route). All values are strings.
- `res.send("text")` sends text/html, `res.json(obj)` sends application/json, `res.status(code)` sets the status before sending.
- `app.param("name", function(req, res, next, value))` runs before routes with `:name` and must call `next()`.
- ES modules: braces for named exports and imports, none for the one default; the page needs `type="module"`, `./` paths and a web server; a missing export fails before any line runs.
- npm installs locally into the project's node_modules (dependencies) or with `-g` into {prefix}/node_modules (tools); `^1.9.1` allows any 1.x.x at or above it; package-lock.json pins exact versions.
- The bare http server: `createServer`'s callback runs once per request, `listen` starts it, `writeHead` sets status and type, `end` finishes the response; nothing looks at the URL.

### 6.0 Start

#### Node.js and Express: JavaScript that answers requests

*Label: SWE 363 · Chapter 6 · Chapter 6, slide 1 of 43 · title slide · id `ch6:start`*

**The question this chapter answers:** how does JavaScript running on a server receive a browser's request, decide what to do with it, read the data the browser sent, and send back an answer?

**The plan.** One small project, `myproject`, grows from a six-line Node.js server into an Express app with routes, middleware, a form, a profile page and a weather API. Every server on these slides runs in the page: pick a request and watch the response, the status code and the terminal.

**After this chapter you can** read an Express server and say exactly what each request gets back, what the terminal prints, and where each piece of the user's data ends up.

#### Front end, back end, database

*Label: The map · Chapter 6, slide 2 of 43 · teaching slide · id `ch6:journey`*

Think of an online shop. The products sit in a **database**. The pages the customer sees are HTML, CSS and JavaScript running in the browser: the **front end**. Between them, code on a web server fetches and changes the data: the **back end**, written in PHP, Python, ASP.NET or Node.js.

The front end never reads the database itself; it asks the back end. Building both ends is **full-stack development**, which means working on both layers, not knowing every technology there is.

This chapter lives in the middle box: the server that receives a request and sends the answer.

**On the board:**

**Front end**Web browserHTML, CSS, JavaScript

HTTP request*→**←*HTTP response

**Back end**Web serverNode.js + Express: this chapter

query*→**←*data

**Database**MySQL, MongoDBstores the products

**Remember:** Browser (front end) talks to the web server (back end), and only the back end talks to the database.

### 6.1 Full stack and Node.js

#### Libraries and frameworks

*Label: Full stack and Node.js · Chapter 6, slide 3 of 43 · teaching slide · id `ch6:libraries-frameworks`*

Front-end developers rarely start from nothing. A **library** is a collection of functions for one related set of tasks. A **framework** is a suite of libraries that gives a fuller platform to build in.

Two names to get right: React is a **library**, not a framework, and Angular is the one that uses TypeScript. Accessibility matters too: a page a blind user cannot navigate with a screen reader is not **accessible**, and proper HTML structure is what helps.

The back end has frameworks as well. The one in this chapter, Express, is a framework for Node.js.

**On the board:**

| Name | Type | Good for |
|---|---|---|
| Bootstrap | CSS framework | mobile-first pages, styled forms |
| Tailwind CSS | CSS framework | consistent designs at any screen size |
| React | JavaScript library | components for complex UIs |
| Vue.js | JavaScript framework | UIs and single-page apps |
| Angular | JavaScript framework | web apps written in TypeScript |

A good-looking registration form calls for a CSS framework; React builds the UI from components.

**Remember:** Library: functions for one set of tasks. Framework: a suite of libraries. React is a library; Angular uses TypeScript.

#### Dynamic pages and web APIs

*Label: Full stack and Node.js · Chapter 6, slide 4 of 43 · teaching slide · id `ch6:pages-and-apis`*

A back end can answer in two ways. The older way builds a **dynamic webpage** on the server for each request, usually personal: when Becky opens her cart, the server builds a page listing her items.

The modern way is a **web API**: a set of functions the front end calls over HTTP with JavaScript. A shop's API might return the sale items as data, and the front end draws them.

Many platforms fill the middle box. A C# programmer would start with ASP.NET; Express goes with Node.js, which is event-driven, uses non-blocking I/O, and has the largest package repository.

**On the board:**

| Platform | Frameworks | Language |
|---|---|---|
| ASP.NET | Blazor, MVC, Razor Pages | C# |
| Java | Spring Boot, Jakarta EE | Java |
| Node.js | Express, NestJS | JavaScript |
| PHP | Laravel, Symfony, CodeIgniter | PHP |
| Python | Django, Flask, FastAPI | Python |

**Remember:** Dynamic page: built on the server per request. Web API: functions the front end calls over HTTP with JavaScript.

#### Where the data sits

*Label: Full stack and Node.js · Chapter 6, slide 5 of 43 · teaching slide · id `ch6:databases`*

Behind the back end sits the database. A **relational** database (MySQL, PostgreSQL, Oracle, SQL Server) keeps rows in tables and is queried with SQL; a fourth product is a new **row**. A **document** database such as MongoDB, a kind of NoSQL database, keeps JSON documents in a collection.

Both queries below ask for products under 900 and both find the Laptop and the Tablet. The difference shows when a product brings a field nobody planned, like `color`: the document database stores it, while an SQL `INSERT` fails because the table has no color column.

Databases get their own chapter; here they only complete the map.

**On the board:**

Relational: product table

| id | title | price |
|---|---|---|
| 123 | Laptop | 350.99 |
| 445 | Smart TV | 1199.99 |
| 876 | Tablet | 499.99 |

Marked: the rows the query returns

```
SELECT * FROM product WHERE price < 900;
```

Document: products collection

```
[
  { _id: 123, title: "Laptop", price: 350.99 },  { _id: 445, title: "Smart TV", price: 1199.99 },
  { _id: 876, title: "Tablet", price: 499.99 }]

db.products.find({ price: { $lt: 900 } })
```

**Remember:** Relational: tables, rows, SQL. Document (NoSQL): JSON documents, MongoDB.

#### Node.js: JavaScript outside the browser

*Label: Full stack and Node.js · Chapter 6, slide 6 of 43 · teaching slide · id `ch6:node-runtime`*

**Node.js** is a JavaScript runtime used mostly for server-side apps. Node programs are written in JavaScript but do not run in the browser, and Node runs on Windows, macOS and Linux. Its strengths: non-blocking I/O for heavy loads, one language on client and server, easy modules (npm has over a million), and a natural fit with JSON and MongoDB.

Typed alone, `node` opens an interactive shell that prints the value of everything you enter, so a `console.log` shows its text and then `undefined`, the value of the call itself. `.exit` leaves. `node hello.js` does not open the shell: it runs the file.

**On the board:**

```
$ node
> console.log("Hello, Node.js!")
Hello, Node.js!
undefined
> x = 2
2
> .exit

$ node hello.js
Hello, Node.js!
Hello, Node.js!
Hello, Node.js!
Hello, Node.js!
Hello, Node.js!
```

hello.js

```
for (let i = 0; i < 5; i++) {
   console.log("Hello, Node.js!");
}
```

**Remember:** node alone opens the shell (it echoes every value, even undefined); node file.js runs the file.

#### A web server in six lines

*Label: Full stack and Node.js · Chapter 6, slide 7 of 43 · teaching slide · id `ch6:http-server`*

To become a server, a program imports the built-in http module with `require("http")`. `createServer()` makes a server object and stores the callback; nothing listens yet. `listen(3000)` starts it, so `http://localhost:3000/` reaches it (port 8080 would be `http://localhost:8080/`).

Each request runs the callback once. `writeHead` sets the status code and Content-Type, `write` adds HTML, and `end` finishes the response. The server keeps running until Ctrl+C. Step through it, then send the request.

**Interactive model (described, since it runs only in the app):** Live server panel with a 9-step walk-through: the http server (require("http"), createServer, writeHead(200, text/html), write(" Hello, Node.js! "), end, listen(3000)); GET / returns 200 Hello, Node.js!

**Remember:** createServer(callback) builds the server, listen(port) starts it, and per request writeHead sets the status, write adds the body, end sends.

#### What the bare server cannot do

*Label: Full stack and Node.js · Chapter 6, slide 8 of 43 · teaching slide · id `ch6:bare-server`*

Send `/anything?x=1` or `/favicon.ico`: every path gets the same 200 page, because nothing in the callback looks at `request.url`. A real browser also asks for `/favicon.ico` on its own, so one visit can run the callback twice.

Now pick the version without `response.end()`. No error, no 404: status 200 and the heading do reach the browser, but the response is never finished, so the page keeps loading forever. And without `writeHead` the status is still 200, only no Content-Type is sent.

Routing every path by hand would be slow. That is the job Express will take over.

**Interactive model (described, since it runs only in the app):** Live http server with requests GET /, /anything?x=1, /favicon.ico (all 200, the same Hello, Node.js! page, because the callback ignores the URL) and versions: without response.end() the response never finishes (a real browser gets 200 and may show the heading, but keeps loading; the panel shows it as waiting); without writeHead the status is still 200 with no Content-Type.

**Remember:** The http callback answers every path the same way; forgetting end() leaves the response unfinished, so the page never stops loading.

#### Quick check: The http server

*Label: Check · The http server · Chapter 6, slide 9 of 43 · quick check · id `ch6:check-http`*

**Question:** In the http server, which call makes the server start accepting requests on port 3000?

- **A.** None: running `node server.js` starts it
- **B.** `createServer(callback)`
- **C.** `listen(3000)`  (correct)
- **D.** `response.writeHead(200, ...)`

**Answer:** C. `listen(3000)`

**Why:** `listen(3000)` starts listening. Until then the server object exists but no request can reach it.

**Why not the others:**
- A: Running the file only runs its lines; without a listen call the server object never opens a port and Node exits.
- B: createServer builds the server object and stores the callback; it does not listen.
- D: writeHead runs inside the callback, for a request that has already arrived, and sets the status code.

**Hint:** Which line has the port number in it?

*Source: book activity 6.2.4*

#### Practice from the book

*Label: Practice · Full stack and Node.js · Chapter 6, slide 10 of 43 · practice launcher · id `ch6:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N1.

### 6.2 npm and packages

#### Projects, packages and npm

*Label: npm and packages · Chapter 6, slide 11 of 43 · teaching slide · id `ch6:npm-local-global`*

A **project** is a folder of JavaScript files, packages and configuration. A **package** is a folder with one or more modules and a package.json file; every npm package has one.

**npm**, installed with Node, fetches packages in two modes. **Local** (`npm install underscore`) puts the package in the project's `node_modules`: right for a dependency the project needs to run. **Global** (`-g` or `--global`) puts it in `{prefix}/node_modules`, not in `{prefix}` itself: right for command-line tools. `npm config get prefix` shows the prefix.

One such tool is **nodemon**, which restarts your server whenever a project file changes.

**On the board:**

```
$ npm install nodemon -g          global: {prefix}/node_modules
$ nodemon myproject/server.js
[nodemon] starting `node myproject/server.js`

$ cd myproject
$ npm install underscore          local: myproject/node_modules
$ npm list
myproject@ some/path/myproject
└── underscore@1.13.6
```

```
myproject
├── node_modules
│   └── underscore
├── package.json
├── package-lock.json
└── server.js
```

**Remember:** Local install: the project's node_modules, for dependencies. Global (-g): {prefix}/node_modules, for tools like nodemon.

#### npm commands and require

*Label: npm and packages · Chapter 6, slide 12 of 43 · teaching slide · id `ch6:npm-commands`*

Each npm command works locally, or globally with `-g`: `npm list` shows local packages only, `npm list -g` the global ones; to change an installed package use `update`, not `install`; and a local package is removed without `-g`.

In code, `require()` imports a module. Name the variable after the module (`http` for "http"), except underscore, which is by habit `_`. In the Dice Roll server, `_.random(1, 6)` sits inside the loop, so each of the five paragraphs gets its own roll.

**On the board:**

| Command | Example |
|---|---|
| install | `npm install nodemon -g` |
| list | `npm list` / `npm list -g` |
| update | `npm update lodash` |
| uninstall | `npm uninstall lodash` |
| config | `npm config get prefix` |

```
const http = require("http");
const _ = require("underscore");

http.createServer(function(request, response) {
   response.writeHead(200, {"Content-Type": "text/html"});
   response.write("<title>Dice Roll</title>\n");
   for (let i = 0; i < 5; i++) {
      let randNum = _.random(1, 6);      response.write("<p>" + randNum + "</p>\n");
   }
   response.end();
}).listen(3000);
```

**Remember:** install, list, update, uninstall: local by default, global with -g. require("underscore") is stored in _.

#### package.json and the caret

*Label: npm and packages · Chapter 6, slide 13 of 43 · teaching slide · id `ch6:package-json`*

**package.json** describes the project: name, version, description, main, scripts, dependencies, author, license (and may list contributors, homepage and bugs). `npm init` writes one by asking questions. `npm install express` adds express to `"dependencies"`, and on a fresh copy plain `npm install` installs everything listed. The `"start"` script lets `npm start` run `node server.js`.

Versions are **major.minor.patch**. `^1.9.1` means the highest version with the same major number, at or above 1.9.1. **package-lock.json** pins the exact version installed, so if it says 1.9.1, every machine gets 1.9.1. The two files may show different versions. Type a version to test the caret.

**Interactive model (described, since it runs only in the app):** Caret tester for ^1.9.1: a typed version plus fixed rows; 1.9.1, 1.9.2 and 1.10.0 accepted, 2.0.0 and 1.8.9 not accepted (same as npm semver).

**Remember:** ^1.9.1 accepts any 1.x.x at or above 1.9.1, never 2.0.0; package-lock.json pins the exact version.

#### Quick check: npm

*Label: Check · npm · Chapter 6, slide 14 of 43 · quick check · id `ch6:check-npm`*

**Question:** Where does `npm install grunt -g` put the grunt package?

- **A.** The project's `node_modules` folder
- **B.** `{prefix}/node_modules`  (correct)
- **C.** `{prefix}`
- **D.** `node_modules` in your home folder

**Answer:** B. `{prefix}/node_modules`

**Why:** `-g` is global mode: packages go to `{prefix}/node_modules`, where `{prefix}` comes from npm's configuration.

**Why not the others:**
- A: That is local mode, used without -g.
- C: Close, but npm adds a node_modules folder under the prefix.
- D: Global does not mean your home folder: npm uses its configured prefix, and installs under {prefix}/node_modules.

**Hint:** Global mode has its own node_modules folder.

*Source: book activity 6.2.5*

#### Practice from the book

*Label: Practice · npm and packages · Chapter 6, slide 15 of 43 · practice launcher · id `ch6:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N5.

### 6.3 Modules

#### Two files, one name

*Label: Modules · Chapter 6, slide 16 of 43 · teaching slide · id `ch6:why-modules`*

A travel site splits its code into `flights.js` and `hotels.js`, and both declare `const max = 10`. Loaded with two plain script tags, both files share one global scope, so the browser reports that `max` has already been declared, and `hotels.js` does not run at all. Watch the console.

A **module** fixes this. Each module file keeps its own names and **exports** only what others need (`export { purchaseTicket };`). The two `max` constants no longer collide, not because one was deleted, but because neither is exported.

Browsers use **ES modules**; Node's `require` uses the **CommonJS** format.

**Interactive model (described, since it runs only in the app):** Live dom panel: index.html loads flights.js and hotels.js as plain scripts, both with const max = 10; hotels.js fails with SyntaxError Identifier max has already been declared, so bookRoom is not defined; purchaseTicket still works.

**Remember:** Plain scripts share one global scope; modules keep their own names and share only what they export.

#### Exporting: named and default

*Label: Modules · Chapter 6, slide 17 of 43 · teaching slide · id `ch6:exporting`*

`hello.js` exports two **named** items. List them in braces, `export { sayHello, sayHi };`, or put `export` in front of a declaration: `export const name = "Alex";`.

`goodbye.js` has one **default** export, written without braces. A file may have only one default: a second `export default` is a syntax error. A plain function added to the file is fine, it is simply not exported.

The table shows what each line does when the file is loaded.

**On the board:**

hello.js

```
function sayHello() {
   alert("Hello!");
}
function sayHi() {
   alert("Hi!");
}
export { sayHello, sayHi };
```

goodbye.js

```
function sayGoodbye() {
   alert("Goodbye!");
}
export default sayGoodbye;
```

| Line | Result |
|---|---|
| `export const name = "Alex";` | exports name |
| `const export name = "Alex";` | SyntaxError |
| `export sayHi;` | SyntaxError (a name needs braces) |
| `function sayAdios() {...}` in goodbye.js | fine, not exported |
| `export default function sayAdios() {...}` in goodbye.js | SyntaxError: Duplicate export of 'default' |

**Remember:** Named exports go in braces (or export before a declaration); one default per file, without braces.

#### Importing in the page

*Label: Modules · Chapter 6, slide 18 of 43 · teaching slide · id `ch6:importing`*

The page imports what the modules export. Named items need the same braces: `import { sayHello, sayHi } from "./hello.js";`. The default needs none, and the local name is your choice: `import sayGoodbye from "./goodbye.js";` (`import bye from ...` works too).

Three conditions make it run. The script tag needs `type="module"`. Each path starts with `./`, meaning "the same folder as this page". And the files must come from a web server: the browser downloads each module when it reaches the import, and it refuses to do that for a page opened as `file://`. Our Express server will serve them from `public`.

**On the board:**

public/index.html

```
<!DOCTYPE html>
<html lang="en">
<head><title>Module Demo</title></head>
<body>
   <h1>Module Demo</h1>
   <script type="module">      import { sayHello, sayHi } from "./hello.js";      import sayGoodbye from "./goodbye.js";      sayHello();
      sayHi();
      sayGoodbye();
   </script>
</body>
</html>
```

Served at http://localhost:3000/index.html, the page shows three alerts in order: Hello!, Hi!, Goodbye!

**Remember:** import { a, b } for named items, import x for the default; type="module", ./ paths, and a web server.

#### Which alerts survive a broken module?

*Label: Modules · Chapter 6, slide 19 of 43 · teaching slide · id `ch6:module-breaks`*

Small edits break the demo in two different ways, and the difference is the exam's favourite question.

Some errors happen **before any line runs**. The browser first loads every module and checks every import, so a missing export, a missing `type="module"` or a path without `./` stops the page with no alert at all.

Others happen **at the call**. If the page simply forgets to import `sayHi`, everything loads, `sayHello()` runs, and only the call `sayHi()` fails. An unused import is no error at all.

Guess, then try each change.

**Interactive model (described, since it runs only in the app):** Module demo model (results recorded in Chromium): as written alerts Hello!, Hi!, Goodbye!; sayHi() call removed: Hello!, Goodbye!; sayHi removed from import: Hello! then ReferenceError sayHi is not defined; sayHi removed from export, type="module" removed, "hello.js" without ./, braces on the default import, or file://: no alert at all; default imported as bye works. Guess first on the missing export.

**Remember:** A missing export, missing type="module" or missing ./ fails before any line runs; a missing import fails only at the call.

#### Quick check: Modules

*Label: Check · Modules · Chapter 6, slide 20 of 43 · quick check · id `ch6:check-modules`*

**Question:** Which line imports the default export of `goodbye.js` in the module demo page?

- **A.** `import { sayGoodbye } from "./goodbye.js";`
- **B.** `import sayGoodbye from "./goodbye.js";`  (correct)
- **C.** `import default sayGoodbye from "./goodbye.js";`
- **D.** `import sayGoodbye from "goodbye.js";`

**Answer:** B. `import sayGoodbye from "./goodbye.js";`

**Why:** A default import has no braces, and the path starts with `./`.

**Why not the others:**
- A: Braces ask for a named export called sayGoodbye, which goodbye.js does not have: SyntaxError before anything runs.
- C: default belongs in the export line, not the import.
- D: Without ./ the browser cannot resolve the path: "Failed to resolve module specifier".

**Hint:** Default: no braces. Paths: same folder.

*Source: book activity 6.3.4*

#### Practice from the book

*Label: Practice · Modules · Chapter 6, slide 21 of 43 · practice launcher · id `ch6:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N9.

### 6.4 Express

#### Express: a server from a folder

*Label: Express · Chapter 6, slide 22 of 43 · teaching slide · id `ch6:express-static`*

Express is a Node.js framework for web apps and web APIs, installed with `npm install express`. `express()` creates the app object; it does not start anything.

`app.use(express.static("public"))` serves files from the `public` folder: `/hello.html` returns `public/hello.html`, with no "public" in the URL. An image `images/dog.jpg` must sit inside `public` too. `app.listen(3000, ...)` starts the server and then logs.

Ask for `/bye.html`, which does not exist: Express answers 404 by itself.

**Interactive model (described, since it runs only in the app):** Live Express panel: express.static("public") serves public/hello.html for GET /hello.html (200 Hello, Express!); GET /bye.html and GET / give 404 Cannot GET; terminal shows Listening on port 3000...

**Remember:** express() makes the app; express.static("public") serves that folder's files; listen starts the server; a missing file gets 404.

#### Routes: a method and a path

*Label: Express · Chapter 6, slide 23 of 43 · teaching slide · id `ch6:routes`*

A folder of files cannot say hello by name. A **route** pairs an HTTP method and a path with a callback: `app.method(path, callback)`, where the callback gets `req` and `res`. `app.get("/hello", ...)` answers only GET requests for /hello, `app.post("/goodbye", ...)` only POSTs to /goodbye.

Send `POST /hello`: it matches neither, so Express sends 404 `Cannot POST /hello`. The path is only the path, never `"http://localhost:3000/hello"`. By default Express matching ignores letter case and one trailing slash, but not extra letters: try `/Hello`, `/hello/` and `/hellooo`.

**Interactive model (described, since it runs only in the app):** Live Express panel: GET /hello 200 Hello, Express!; POST /hello 404 Cannot POST /hello; POST /goodbye 200 Goodbye, Express!; GET /goodbye 404; GET /Hello and GET /hello/ match /hello; GET /hellooo 404.

**Remember:** A route matches on method AND path; no match gives 404 "Cannot METHOD /path". /Hello and /hello/ match /hello; /hellooo does not.

#### Quick check: Routes

*Label: Check · Routes · Chapter 6, slide 24 of 43 · quick check · id `ch6:check-routes`*

**Question:** The app runs on port 3000. Which URL gets the droids message? ```
app.get("/droids", function(req, res) {
   res.send("These aren't the droids you're looking for.");
});
```

- **A.** `http://localhost/droids`
- **B.** `http://localhost:3000/droidssss`
- **C.** `http://localhost:3000/Droids`  (correct)

**Answer:** C. `http://localhost:3000/Droids`

**Why:** Express matches paths without regard to letter case by default, so `/Droids` reaches `/droids`.

**Why not the others:**
- A: No port means port 80, where this server is not listening.
- B: Extra letters make a different path: 404 Cannot GET /droidssss.

**Hint:** Check the port first, then the path.

*Source: book activity 6.4.4*

#### What a route sends back

*Label: Express · Chapter 6, slide 25 of 43 · teaching slide · id `ch6:sending`*

The `res` methods decide the status and the Content-Type. `res.send("<h1>...")` sends a string as **text/html**. `res.json(object)` encodes the object as JSON and sends **application/json**. `res.status(404)` sets the status before the send, and can be chained: `res.status(404).json({...})`. Without it the status is 200.

Pick each request and read the status line and the Content-Type in the network list. Beyond the textbook: `res.send` with an object also sends JSON, and calling send twice throws "Cannot set headers after they are sent", while the browser keeps the first answer.

**Interactive model (described, since it runs only in the app):** Live Express panel: /page res.send(html) 200 text/html; /weather res.json 200 application/json {"high":95,"low":72}; /missing 404 JSON {"error":"Unknown ZIP code"}; /object res.send(object) application/json; /twice sends "first" and the terminal shows Cannot set headers after they are sent to the client.

**Remember:** res.send(string) gives text/html, res.json(obj) gives application/json, res.status(code) sets the status; the default is 200.

#### Middleware: a stop on the way in

*Label: Express · Chapter 6, slide 26 of 43 · teaching slide · id `ch6:middleware`*

Between the request arriving and a route answering, **middleware** can examine or change `req` and `res`. It is a function with three parameters, `(req, res, next)`, enabled for every request by `app.use()`.

logRequest prints the method and path, then calls `next()` so the request moves on to the /hello route. Send `GET /`: the logger still prints "Request: GET for /" even though no route matches and the browser gets a 404. `req.path` leaves out the query string, so `/hello?name=Bob` logs "for /hello".

`express.static` is middleware too.

**Interactive model (described, since it runs only in the app):** Live Express panel with logRequest via app.use before app.get("/hello"): GET /hello logs Request: GET for /hello and shows the page; GET / logs Request: GET for / then 404; GET /hello?name=Bob logs for /hello (req.path has no query).

**Remember:** Middleware is (req, res, next); app.use enables it for every request; next() passes the request on.

#### What if the logger moves below the route?

*Label: Express · Chapter 6, slide 27 of 43 · teaching slide · id `ch6:order-rule`*

One rule explains every middleware puzzle. Express keeps the `use` and route functions in a list, **in the order the code added them**. Each request walks down the list. A middleware that calls `next()` passes it on; a route whose method and path match sends the response.

Each column of the model is one request walking down the list. Guess first: what does the terminal show when the logger moves below the route? Then try the other orders.

The walk **stops** at the first function that sends, so anything below it never runs for that request. If nothing sends, Express sends its own 404.

**Interactive model (described, since it runs only in the app):** Pipeline model of the order rule with GET /hello and GET /other side by side: logger above the route logs both, /hello 200, /other 404; app.use removed logs nothing; logger below the route logs only Request: GET for /other (/hello answered first); without next() logs both and neither gets a response. Guess first on the below-the-route order (answer: only for /other).

**Remember:** Express walks use and route functions top to bottom and stops at the first one that sends; code placed after it never runs for that request.

#### Quick check: Middleware

*Label: Check · Middleware · Chapter 6, slide 28 of 43 · quick check · id `ch6:check-middleware`*

**Question:** logRequest is enabled with `app.use` above `app.get("/hello", ...)`. What does a GET request for `/` print in the terminal?

- **A.** `Request: GET for /`  (correct)
- **B.** `Request: GET for /hello`
- **C.** Nothing: no route matches /

**Answer:** A. `Request: GET for /`

**Why:** Middleware added with `app.use` runs for every request, before any route is checked. It prints the request's own path, then the request finds no route and gets 404.

**Why not the others:**
- B: req.path is the path of this request, which is /.
- C: The logger runs before Express knows whether a route matches.

**Hint:** Does app.use care about the path?

*Source: book activity 6.4.5*

#### Forgetting next(): what does the browser get?

*Label: Express · Chapter 6, slide 29 of 43 · teaching slide · id `ch6:forgetting-next`*

Here `logRequest` prints its line and then simply returns: there is no `next()`.

Guess what the browser gets, then send `GET /hello` and look at the status.

Express never moves on, the route never runs, and no one sends anything, so the browser keeps waiting.

Not calling `next()` is fine when the middleware sends the answer itself. A guard that ends with `res.status(403).send("Forbidden")` stops the request on purpose, and the route never runs. A middleware must do one of the two: call `next()` or send.

**Interactive model (described, since it runs only in the app):** Live Express panel, logRequest without next() (guess first): GET /hello and GET /other each log one line and get no response at all (pending, no 404, no error).

**Remember:** Middleware must call next() or send a response; doing neither leaves the request hanging with no error and no 404.

#### Ready-made middleware

*Label: Express · Chapter 6, slide 30 of 43 · teaching slide · id `ch6:morgan`*

Writing your own logger is rarely needed. Third parties publish middleware on npm: `npm install morgan`, then `app.use(morgan("dev"))`. Each line shows method, path, status, time and body length, so a 404 is easy to spot.

| morgan | logs HTTP requests |
|---|---|
| cookie-parser | parses the Cookie header |
| errorhandler | aids debugging in development |
| csurf | protects against CSRF attacks |
| compression | compresses response bodies |
| express-session | keeps session data on the server |

**Interactive model (described, since it runs only in the app):** Live Express panel with morgan("dev") and static: GET /hello.html 200, GET /blah 404, POST /hello 404; each morgan line shows method, path, status, time in ms and body length.

**Remember:** Third-party middleware is installed with npm and enabled with app.use: morgan logs, csurf guards against CSRF, express-session keeps sessions.

#### Practice from the book

*Label: Practice · Express · Chapter 6, slide 31 of 43 · practice launcher · id `ch6:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N12, W6-N13, W6-N14.

### 6.5 Request data

#### Data in the URL: what reaches req.query?

*Label: Request data · Chapter 6, slide 32 of 43 · teaching slide · id `ch6:query`*

Now the server needs the user's data, and it arrives in three places. The first is the **query string**, everything after `?`. Express parses it for free into `req.query`: `/hello?name=Bob&age=21` gives `req.query.name` "Bob" and `req.query.age` "21". It is `req`, never `res.query`, and the query string does not change which route matches.

Guess the page for `name=Doctor+Who`, then try a request with no name at all. Beyond the textbook: keys are case-sensitive (`Name=Bob` leaves `name` undefined) and every value is a string, so `req.query.age + 1` gives "211".

**Interactive model (described, since it runs only in the app):** Live Express panel on req.query (guess first): name=Doctor+Who gives Hello, Doctor Who!; name=Bob&age=21 gives Hello, Bob! You are 21 years old.; no name gives Hello, undefined!; name= gives Hello, !; Name=Bob gives Hello, undefined!

**Remember:** Query string values are in req.query without any setup; a missing one is undefined, + in the URL becomes a space, values are strings.

#### Quick check: Query strings

*Label: Check · Query strings · Chapter 6, slide 33 of 43 · quick check · id `ch6:check-query`*

**Question:** The URL is `/weather?city=Dallas`. How does the route callback read the city?

- **A.** `req.query.city`  (correct)
- **B.** `res.query.city`
- **C.** `req.params.city`
- **D.** `req.body.city`

**Answer:** A. `req.query.city`

**Why:** Query string values belong to the request, in `req.query`.

**Why not the others:**
- B: res is the response being built; it has no query.
- C: req.params holds values from :name parts of the route path, and this route has none.
- D: req.body holds data sent in the request body, such as a posted form, not the URL.

**Hint:** Which object is the incoming request?

*Source: book activity 6.5.3*

#### Data in a form: req.body

*Label: Request data · Chapter 6, slide 34 of 43 · teaching slide · id `ch6:form-post`*

The second place is the request **body**. The form in `hello.html` has `method="post" action="/hello"`, so Submit sends `POST /hello` with Content-Type `application/x-www-form-urlencoded` and the body `name=Tamika&age=24`; the names come from the inputs' `name` attributes.

`express.urlencoded()` is middleware that parses exactly that kind of body into `req.body`. Type Tamika and 24, then submit; an empty name gives "Hello, !". The values are strings: `req.body.age` is "24".

**Interactive model (described, since it runs only in the app):** Live Express panel with a 6-step walk-through: GET /hello.html shows the form (static); submitting sends POST /hello, Content-Type application/x-www-form-urlencoded, body name=Tamika&age=24; express.urlencoded fills req.body; the page says Hello, Tamika! You are 24 years old.

**Remember:** A posted form arrives URL-encoded in the body; express.urlencoded() parses it into req.body.

#### Two requests, and one missing line

*Label: Request data · Chapter 6, slide 35 of 43 · teaching slide · id `ch6:no-parser`*

The form takes two requests: GET /hello.html, answered by `express.static`, and then POST /hello, which passes the parser and reaches the route. The sequence diagram shows both.

Now pick the version without `express.urlencoded`. Nothing parses the body, `req.body` stays `undefined`, and reading `req.body.name` throws a TypeError, so the browser gets a 500 error page.

Beyond the textbook: a JavaScript `fetch` that sends JSON needs `app.use(express.json())` instead, which fills `req.body` with real numbers and booleans. The next chapter uses it.

**Interactive model (described, since it runs only in the app):** Sequence diagram panel: GET /hello.html then POST /hello (name=Tamika&age=24) gives Hello, Tamika!; without express.urlencoded the POST gets a 500 error page (TypeError reading name of undefined).

**Remember:** Without express.urlencoded, req.body is undefined and req.body.name throws: 500. JSON bodies need express.json().

#### Data in the path: req.params

*Label: Request data · Chapter 6, slide 36 of 43 · teaching slide · id `ch6:params`*

The third place is the path itself. A colon in the route names a **route parameter**: `/users/:username` matches `/users/jblack` and puts "jblack" in `req.params.username`.

One parameter is exactly one non-empty path segment. So `/users/` is a 404 (not "Profile for "), and so are `/users/a/b` and `/user/jblack`. The name after the colon is the key: `/city/:cityName` fills `req.params.cityName`, while `req.params.city` is `undefined`. Values arrive decoded, so `%20` becomes a space.

Many references, including the course textbook, show `/user/jblack` reaching this route; running it shows 404. On an exam, answer from the question's own code.

**Interactive model (described, since it runs only in the app):** Live Express panel on route parameters: /users/jblack Profile for jblack; /users/abc Profile for abc; /users/, /users/a/b and /user/jblack 404; /users/Doctor%20Who Profile for Doctor Who; /city/Denver shows City: undefined because the key is cityName.

**Remember:** /users/:username puts one non-empty path segment into req.params.username; the key is the name after the colon.

#### Quick check: Route parameters

*Label: Check · Route parameters · Chapter 6, slide 37 of 43 · quick check · id `ch6:check-params`*

**Question:** With `app.get("/users/:username", ...)` sending `"<h1>Profile for " + username + "</h1>"`, what does a request for `/users/` get?

- **A.** A page saying "Profile for "
- **B.** A page saying "Profile for undefined"
- **C.** 404 `Cannot GET /users/`  (correct)

**Answer:** C. 404 `Cannot GET /users/`

**Why:** A route parameter must match a non-empty segment. `/users/` has none, so the route does not match and Express sends its 404.

**Why not the others:**
- A: That would need the parameter to match an empty string; it cannot.
- B: The callback never runs, so nothing is printed from it.

**Hint:** Does /users/ match /users/:username at all?

*Source: book activity 6.5.6*

#### app.param and a JSON answer

*Label: Request data · Chapter 6, slide 38 of 43 · teaching slide · id `ch6:app-param`*

`app.param("zip", ...)` is middleware for one parameter: it runs before any route whose path has `:zip`, once per request, and its fourth argument is the value. It can look the value up and attach the result to `req`, then it must call `next()`.

For ZIP 80015 the route sends `res.json(req.forecast)`: the JSON text `{"high":95,"low":72}`, not a styled page. Any other ZIP gets `res.status(404).json(...)`. Remove `next()` and the request hangs. This is the web API from the first slide: a front end can now ask for the forecast.

**Interactive model (described, since it runs only in the app):** Live Express panel on app.param("zip"): /weather/80015 200 application/json {"high":95,"low":72}; /weather/12345 404 {"error":"Unknown ZIP code"}; without next() no response at all.

**Remember:** app.param(name, function(req, res, next, value)) runs before routes with :name and must call next(); res.json sends JSON.

#### Practice from the book

*Label: Practice · Request data · Chapter 6, slide 39 of 43 · practice launcher · id `ch6:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N16, W6-N21.

### 6.6 Mixed review

#### The whole myproject server

*Label: Mixed review · Chapter 6, slide 40 of 43 · teaching slide · id `ch6:myproject`*

Here is the finished server, the way an exam booklet shows an app: `server.js`, `package.json` and the form page in `public`. Read it top to bottom as Express does: morgan, static files, the form parser, logRequest, then the routes.

Before you send each request, say three things: which function sends the answer, what the terminal prints, and where the user's data is read from. Notice that `GET /hello.html` is answered by `express.static` and never reaches logRequest, while every request that passes static is logged twice, once by morgan and once by logRequest.

**Interactive model (described, since it runs only in the app):** Live Express panel of the whole myproject server (morgan, static, urlencoded, logRequest, GET and POST /hello, app.param username, /users/:username): GET /hello.html is served by static (morgan line only); POST /hello Tamika shows Hello, Tamika!; GET /hello?name=Bob Hello, Bob!; /users/jblack Profile for Jack Black; /users/abc Profile for Unknown; /bye.html 404.

**Remember:** Read a server top to bottom: the first function that sends decides the answer; everything below it never runs for that request.

#### Where does the data live?

*Label: Mixed review · Chapter 6, slide 41 of 43 · teaching slide · id `ch6:summary`*

The chapter's three data places side by side, and the setup each one needs. Swapping these, or writing `res.` for `req.`, is the most common slip.

Around them stand the rules from the whole chapter: the order rule and `next()`, method plus path for routes, `send` versus `json`, and the browser's module rules.

**On the board:**

| Data | Example | Read with | Setup |
|---|---|---|---|
| after `?` in the URL | `/hello?name=Bob` | `req.query.name` | none |
| posted form body | `name=Tamika&age=24` | `req.body.name` | `express.urlencoded()` |
| path segment | `/users/jblack` | `req.params.username` | `/users/:username` |

**Front end**Web browserHTML, CSS, JavaScript

GET /weather/80015*→**←*{"high":95,"low":72}

**Back end**Web serverNode.js + Express: this chapter

query*→**←*data

**Database**MySQL, MongoDBstores the products

All three are strings. JSON bodies use express.json() instead of express.urlencoded().

**Remember:** URL after ? is req.query; a posted form is req.body (needs express.urlencoded); a :name path segment is req.params.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 6, slide 42 of 43 · teaching slide · id `ch6:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| Front end, back end, full stack | Front end, back end, database |
| Library, framework, accessible UI | Libraries and frameworks |
| Dynamic webpage, web API, platforms | Dynamic pages and web APIs |
| Relational vs document database | Where the data sits |
| node shell, node file.js | Node.js: JavaScript outside the browser |
| require("http"), createServer, listen, writeHead, write, end | A web server in six lines |
| No routing, missing end() | What the bare server cannot do |
| Project, package, local and global npm, nodemon | Projects, packages and npm |
| npm list, update, uninstall, require naming | npm commands and require |
| package.json, scripts, ^ caret, package-lock.json | package.json and the caret |
| Why modules, ES modules vs CommonJS | Two files, one name |
| export { }, export default | Exporting: named and default |
| import, type="module", ./, web server | Importing in the page |
| Missing export, import, type or ./ | Which alerts survive a broken module? |
| express(), express.static, listen, 404 | Express: a server from a folder |
| app.get, app.post, Cannot POST | Routes: a method and a path |
| res.send, res.json, res.status | What a route sends back |
| Middleware, app.use, next | Middleware: a stop on the way in |
| Order of use and routes | What if the logger moves below the route? |
| Missing next(), early response | Forgetting next(): what does the browser get? |
| morgan and other middleware | Ready-made middleware |
| req.query | Data in the URL: what reaches req.query? |
| Form POST, express.urlencoded, req.body | Data in a form: req.body |
| Missing parser, express.json | Two requests, and one missing line |
| :username, req.params | Data in the path: req.params |
| app.param, res.json, status 404 | app.param and a JSON answer |

#### Finish

*Chapter 6, slide 43 of 43 · finish slide · id `ch6:finish`*

## Chapter 7: MongoDB and REST APIs

**Scope:** The slides cover MongoDB documents, collections, BSON, mongosh, _id and ObjectId, find/findOne, query operators, updateOne/updateMany and update operators, deleteOne/deleteMany; Mongoose schemas, models, connect, save/create, validation, find/findOne/findById, query chaining, updating and deleting, project files; RESTful web APIs, verbs and status codes, express.Router, express.json, REST Client, the Music API routes (GET, GET by id, POST, PUT, DELETE) and their status codes, CORS; and fetch GET, POST, response.ok and the update and delete pages.

*Reading: Web Engineering and Development textbook, Chapter 7 (MongoDB and REST APIs) · 49 slides in the deck (9 quick checks), 25 book questions, sections: 0. Start, 1. MongoDB, 2. Mongoose, 3. REST APIs, 4. fetch, 5. Mixed review*

**Key points of the chapter:**
- `find()` returns every match (an empty result when none match); `findOne()` and `findById()` return the first match or `null`; `findById` with a string that is not a valid ObjectId throws a CastError.
- `updateOne` and `deleteOne` touch only the first match, `updateMany` and `deleteMany` all matches; the reply reports `matchedCount` and `modifiedCount`, or `deletedCount`. `$set` sets, `$inc` adds, `$unset` removes, `$rename` renames, `$currentDate` stamps the time.
- A Mongoose schema gives types and rules (required, min/max, default); `mongoose.model("Student", schema)` works on the collection `students`; `save()` with a broken rule throws a ValidationError and stores nothing.
- Database calls take time: the route callback is `async` and each Mongoose call is awaited, inside try/catch in the API.
- REST maps CRUD to verbs: POST creates (201), GET reads (200), PUT updates (204), DELETE deletes (204); REST says a missing song is 404 and an error 400. The id travels in the URL path, the data in a JSON body.
- The status code is whatever the route sends: GET `/:id` answers 200 with `null` for a valid id that is not stored, while PUT and DELETE check `matchedCount` or `deletedCount` to send 404.
- `express.Router()` mounted with `app.use("/api/songs", router)` prefixes its paths; `express.json()` fills `req.body` only for `Content-Type: application/json`.
- fetch: a GET needs only the URL; POST and PUT need `method`, the JSON Content-Type header and `body: JSON.stringify(obj)`. fetch does not throw on 404 or 400, so check `response.ok` (200 to 299).

### 7.0 Start

#### MongoDB and REST APIs: data that stays

*Label: SWE 363 · Chapter 7 · Chapter 7, slide 1 of 49 · title slide · id `ch7:start`*

**The question this chapter answers:** where does a web app keep its data so it survives a restart, how does the Node server read and change that data safely, and how does the page in the browser ask the server for it?

**The plan.** First MongoDB by hand: documents, collections and the shell commands that find, change and delete them. Then Mongoose, which gives the data rules. Then the Music API, a server that only hands out data, and finally the page that calls it with `fetch`.

**After this chapter you can** look at a query, a route or a fetch call and say exactly which documents it touches, which status code comes back, and what the page shows.

#### The data that forgets

*Label: The map · Chapter 7, slide 2 of 49 · teaching slide · id `ch7:forgets`*

Chapter 6 ended with a weather route that sent JSON, but its data was an object literal inside `server.js`. Anything a user adds to such a server lives in memory, and a restart wipes it.

Real apps keep their data in a **database**, the third box of the picture. This chapter fills in the two arrows that were left blank: the server asking the database, and the page asking the server.

Node.js apps can use relational databases too; MongoDB is simply the most popular NoSQL choice with Node, and the one this chapter uses.

**On the board:**

**Browser**the pageHTML, CSS, JavaScript

HTTP request*→**←*HTTP response

**Web server**Node.js + Expresschapter 6

query*→**←*documents

**Database**MongoDBthis chapter

**Remember:** The browser asks the web server; only the web server talks to the database, which keeps the data across restarts.

### 7.1 MongoDB

#### Documents and collections

*Label: MongoDB · Chapter 7, slide 3 of 49 · teaching slide · id `ch7:documents`*

MongoDB stores each data object as a **document**: field/value pairs, written much like JSON. Sue is one document with the fields `name`, `gpa` and `interests`. A value can be a string, a number, an array, or a whole **nested document**, like Sue's `address` with city Dallas and state TX.

Related documents sit together in a **collection**: the students collection holds Sue, Larry and Anne. In the shell, field names need no quotes; string values do, numbers do not.

Inside, MongoDB stores documents as **BSON**, binary JSON with extra types (integer, double, date, boolean, null...). One document may not exceed 16 MB.

**Interactive model (described, since it runs only in the app):** Still picture of the students collection: Sue {name, gpa 3.1, interests [biking, reading], nested address {city Dallas, state TX}} lit as one document, plus Larry and Anne.

**Remember:** A document is field/value pairs (values may be arrays or nested documents); a collection groups related documents; BSON is binary JSON with more types, 16 MB per document.

#### Talking to MongoDB: mongosh

*Label: MongoDB · Chapter 7, slide 4 of 49 · teaching slide · id `ch7:mongosh`*

The `mongosh` command starts the MongoDB Shell and connects to the server on this machine, `mongodb://127.0.0.1:27017`. The prompt shows the current database.

`use mydb` switches to the mydb database, and MongoDB creates it as soon as something is stored there. It selects a *database*, never a collection. Collections appear by themselves: `db.students.insertOne(stu)` stores a document in students, and `db.students.find()` lists them.

A few helpers: `help`, `show dbs` (all databases), `show collections` (only the current database's), `db.autos.help()` for one collection's methods, and `exit`.

**On the board:**

```
$ mongosh
Connecting to: mongodb://127.0.0.1:27017/...
test> use mydb
switched to db mydb
mydb> stu = { _id: 123, name: "Sue", gpa: 3.1 }
{ _id: 123, name: 'Sue', gpa: 3.1 }
mydb> db.students.insertOne(stu)
{ acknowledged: true, insertedId: 123 }
mydb> db.students.find()
[ { _id: 123, name: 'Sue', gpa: 3.1 } ]
mydb> show collections
students
mydb> exit
```

A mongosh session: one database, one collection, one document.

**Remember:** mongosh connects to the local server; use selects (and on first write creates) a database; db.students.insertOne and db.students.find work on one collection.

#### Every document has an _id

*Label: MongoDB · Chapter 7, slide 5 of 49 · teaching slide · id `ch7:ids`*

Every document has an `_id` field, its **primary key**. Give one yourself (`_id: 123`) and MongoDB keeps it. Leave it out and MongoDB assigns an **ObjectId**: 12 bytes, printed as 24 hexadecimal digits.

Pick `insertMany`: Maria, Xiu and Braden get ObjectIds that differ only at the end, because the first 8 digits are a time stamp and they were made in the same second. The reply lists them under the keys '0', '1', '2'.

Then run the `_id: 123` insert a second time. Primary keys cannot repeat, so MongoDB refuses it with an E11000 duplicate key error and stores nothing.

**Interactive model (described, since it runs only in the app):** Database view on students (Sue only): find(); insertMany Maria, Xiu, Braden returns insertedIds 0,1,2 with ObjectIds sharing the first 8 hex digits; insertOne({_id:123, name:"Ebony", gpa:3.2}) keeps 123; the same insert again gives E11000 duplicate key error, nothing stored.

**Remember:** _id is the primary key: your own value is kept, otherwise an ObjectId (12 bytes, 24 hex digits) is assigned; a duplicate _id is refused.

#### Quick check: _id

*Label: Check · _id · Chapter 7, slide 6 of 49 · quick check · id `ch7:check-ids`*

**Question:** Which statement about `_id` is true?

- **A.** An ObjectId is 24 hexadecimal digits long.  (correct)
- **B.** `insertOne({ _id: 123, name: "Ebony" })` stores an ObjectId in `_id`.
- **C.** Two documents in one collection may share an `_id`.
- **D.** An ObjectId is 12 characters long.

**Answer:** A. An ObjectId is 24 hexadecimal digits long.

**Why:** An ObjectId is 12 bytes, which mongosh prints as 24 hexadecimal digits (two digits per byte).

**Why not the others:**
- B: A given _id is kept: this document's _id is 123.
- C: _id is the primary key; a second 123 gets an E11000 duplicate key error.
- D: 12 is the number of bytes, not characters; written out it has 24 hex digits.

**Hint:** Bytes or characters?

*Source: book activity 7.2.5*

#### find or findOne

*Label: MongoDB · Chapter 7, slide 7 of 49 · teaching slide · id `ch7:find-findone`*

Reading comes in a pair, and the difference is the first trap of the chapter. `find(query)` returns **every** document that matches; `find({})` or `find()` returns them all. `findOne(query)` returns only the **first** match.

The query `{ year: { $gte: 2013 } }` matches autos 100, 200 and 400. Switch to `findOne` with the same query: only 100 lights up. Now ask for `$gte: 2016`, which nothing matches. `findOne` answers `null`; `find` gives an **empty result**, not `null` and not an error.

Many references, including the course textbook, say both methods return null when nothing matches; running it shows only findOne does. On an exam, answer from the question's own code.

**Interactive model (described, since it runs only in the app):** Database view on the four autos (100 Ford 2014 13500, 200 Honda 2013 16900, 300 Dodge 2012 10800, 400 Toyota 2013 13400): find year>=2013 gives 100, 200, 400; findOne same gives 100; findOne year>=2016 gives null; find year>=2016 gives an empty result.

**Remember:** find returns all matches (an empty result when none); findOne returns the first match or null.

#### Asking precise questions: query operators

*Label: MongoDB · Chapter 7, slide 8 of 49 · teaching slide · id `ch7:operators`*

A query is an object. `{ make: "Honda" }` means equality; operators say more: `$eq $ne $gt $gte $lt $lte $in $nin` on one field, `$and` and `$or` over whole conditions.

Step through the list and predict each lit set. An array field matches when **any** element matches, so `options: "sunroof"` finds 200. Two fields in one object are an implicit AND. A range on one field belongs in one object, `{ $gte: 13000, $lte: 14000 }`; writing `price` twice keeps only the last key (a JavaScript rule), so 300 sneaks in. Types and case count: `"2013"` and `"ford"` match nothing.

**Interactive model (described, since it runs only in the app):** Database view, autos: options "sunroof" -> 200; year 2013 and price<15000 -> 400; price {$gte 13000, $lte 14000} -> 100, 400; price written twice -> 100, 300, 400 (last key wins); year "2013" and make "ford" -> nothing; $and price<=15000 and options in sunroof/antitheft/moon roof -> 100, 400; $or Honda or year != 2013 -> 100, 200, 300; make $nin Ford, Honda -> 300, 400.

**Remember:** Equality on an array field matches any element; fields in one object are ANDed; one field's range goes in one object; "2013" is not 2013.

#### Quick check: Queries

*Label: Check · Queries · Chapter 7, slide 9 of 49 · quick check · id `ch7:check-operators`*

**Question:** On the four autos, which query finds exactly autos 100 and 400?

- **A.** `find({ price: { $gte: 13000 }, price: { $lte: 14000 } })`
- **B.** `find({ $or: [ { make: "Honda" }, { year: { $ne: 2013 } } ] })`
- **C.** `find({ year: 2013, price: { $lt: 15000 } })`
- **D.** `find({ price: { $gte: 13000, $lte: 14000 } })`  (correct)

**Answer:** D. `find({ price: { $gte: 13000, $lte: 14000 } })`

**Why:** Both conditions sit in one object for the one field: 13500 (100) and 13400 (400) are in the range; 16900 and 10800 are not.

**Why not the others:**
- A: The second price key replaces the first, leaving price <= 14000: 100, 300 and 400.
- B: Honda is 200; year not 2013 adds 100 and 300.
- C: Year 2013 and price under 15000 is only 400.

**Hint:** What happens to a key written twice in one object literal?

*Source: book activity 7.2.6*

#### Changing documents: which autos does updateOne change?

*Label: MongoDB · Chapter 7, slide 10 of 49 · teaching slide · id `ch7:updating`*

Updates come in a pair too. Both take two arguments: a **query** that picks documents (`{}` picks all) and an **update** that says what to change, written with an operator such as `$set`.

The model opens on `find({ price: { $gt: 10000 } })`: all four autos match. The names are the clue, one or many. Guess what `updateOne` does with these four, then run it.

`updateOne` changes only the **first** match, however many match; `updateMany` changes them all. `$set` creates a field that is missing, like `sold`. The reply counts `matchedCount` and `modifiedCount`: setting Dodge to "Dodge" matches 1 and modifies 0. An update with no operator is refused in the shell.

**Interactive model (described, since it runs only in the app):** Database view, autos, guess first: updateOne price>10000 $set sold:true changes only 100 (matched 1, modified 1); updateMany changes all four; $set year 2000, options [] on 100 only; updateOne _id 300 $set make "Dodge" matched 1 modified 0; updateOne without an operator: MongoInvalidArgumentError Update document requires atomic operators.

**Remember:** updateOne changes the first match only, updateMany every match; the reply reports matchedCount and modifiedCount; $set adds a missing field.

#### Update operators

*Label: MongoDB · Chapter 7, slide 11 of 49 · teaching slide · id `ch7:update-operators`*

The update object names an operator, then the fields:

| `$set` | sets a value (adds the field if missing) |
|---|---|
| `$inc` | adds an amount; a negative amount subtracts |
| `$unset` | removes fields (the value "" is ignored) |
| `$rename` | renames a field |
| `$currentDate` | sets a field to the current date and time |

Run each on Sue. `$inc: { gpa: 0.1 }` turns 3.1 into 3.2: it adds, it never sets the field to 0.1. `$currentDate: { birthDate: true }` stores a date, not the word true. The last line shows `updateMany({}, ...)` reaching every document.

**Interactive model (described, since it runs only in the app):** Database view, students with Sue (gpa 3.1, birthDate 2006-11-02): $set gpa 4; $inc gpa 0.1 -> 3.2; $unset gpa and birthDate removes both; $rename name -> firstName; $currentDate birthDate -> current date; $set sold true adds the field; updateMany({}, $inc gpa -0.5) changes all four.

**Remember:** $set sets, $inc adds (negative subtracts), $unset removes, $rename renames, $currentDate stores the current date.

#### Quick check: Updates

*Label: Check · Updates · Chapter 7, slide 12 of 49 · quick check · id `ch7:check-update`*

**Question:** Auto 100 has `price: 13500` and `year: 2014`. What does it hold after this command? ```
db.autos.updateOne({ _id: 100 },
   { $inc: { price: -500, year: 2 } })
```

- **A.** price -500, year 2
- **B.** price 13000, year 2016  (correct)
- **C.** price 14000, year 2012
- **D.** price 13500, year 2014: $inc needs updateMany

**Answer:** B. price 13000, year 2016

**Why:** $inc adds each amount to the current value: 13500 + (-500) = 13000 and 2014 + 2 = 2016.

**Why not the others:**
- A: That would be $set. $inc adds to the stored value.
- C: The signs are swapped: -500 lowers the price, 2 raises the year.
- D: updateOne changes the first match, and only auto 100 matches _id 100.

**Hint:** Add, do not replace.

*Source: book activity 7.2.7*

#### Deleting documents

*Label: MongoDB · Chapter 7, slide 13 of 49 · teaching slide · id `ch7:deleting`*

The last pair: `deleteOne(query)` removes the first match, `deleteMany(query)` removes every match. Both need the query argument, and `{}` matches every document, so `deleteMany({})` empties the collection while `deleteOne({})` removes just one.

The reply is `{ acknowledged: true, deletedCount: n }`. Two students have a gpa under 3.5, Sue and Braden, yet `deleteOne` removes Sue alone and reports `deletedCount: 1`: it stops at the first match. A query that matches nothing is not an error, just `deletedCount: 0`.

**Interactive model (described, since it runs only in the app):** Database view, students Sue 3.1, Maria 4, Xiu 3.8, Braden 2.5: deleteOne gpa<3.5 removes Sue only (deletedCount 1); deleteMany gpa>3.5 removes Maria and Xiu (2); deleteOne({}) removes Sue; deleteMany({}) removes all 4; deleteOne name Nobody gives deletedCount 0.

**Remember:** deleteOne removes the first match, deleteMany all matches; {} matches everything; the reply reports deletedCount.

#### Practice from the book

*Label: Practice · MongoDB · Chapter 7, slide 14 of 49 · practice launcher · id `ch7:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W7-N2, W7-N4.

### 7.2 Mongoose

#### The shell accepts anything

*Label: Mongoose · Chapter 7, slide 15 of 49 · teaching slide · id `ch7:anything-goes`*

The shell stores whatever it is given. A GPA of 7, a student with no name, a misspelt field `nmae` and a GPA of "high": try each, and every one goes in without a word. MongoDB itself does not force a shape on a collection.

From Node, the `mongodb` package works just like the shell. **Mongoose** (`npm install mongoose`) adds two things on top. **Object data mapping**: documents become JavaScript objects with methods. And **schemas**: the shape and rules each document must follow before Mongoose saves it.

Mongoose is optional, and its rules guard only what is saved through Mongoose.

**Interactive model (described, since it runs only in the app):** Database view: the shell inserts gpa 7, a document with no name, and a misspelt field nmae with gpa "high" without any error.

**Remember:** MongoDB stores any document; Mongoose (an optional ODM) adds schemas that check documents saved through it.

#### Schema and model

*Label: Mongoose · Chapter 7, slide 16 of 49 · teaching slide · id `ch7:schema-model`*

`new mongoose.Schema({...})` lists the fields and their types: String, Number, Date, Buffer, Boolean, Mixed, ObjectId and Array (`[ String ]`). Options add rules: `required: true`, `min` and `max`, `default: Date.now`, `enum` for a fixed list of values.

`mongoose.model("Student", studentSchema)` compiles the schema into a **model**, a constructor, so its name is capitalised. The model works on a collection named by the lower-case plural: Student uses **students**, Dog uses dogs, Person uses people. The second argument may also be a plain object of fields, which Mongoose turns into a schema.

`mongoose.connect("mongodb://localhost/mydb")` opens the connection: `mongodb://`, never `http://`.

**On the board:**

```
const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost/mydb");

const studentSchema = new mongoose.Schema({
   name:      { type: String, required: true },
   gpa:       { type: Number, min: 0, max: 4 },
   birthDate: { type: Date, default: Date.now },
   interests: [ String ]
});

const Student = mongoose.model("Student", studentSchema);
```

| Model name | Collection |
|---|---|
| Student | students |
| Dog | dogs |
| Song | songs |
| Person | people |
| SuperHero | superheros |

**Remember:** A schema lists fields, types and rules; mongoose.model("Student", schema) makes the Student constructor for the students collection.

#### Saving Sue Black

*Label: Mongoose · Chapter 7, slide 17 of 49 · teaching slide · id `ch7:saving`*

Here is a whole server that stores one student. Visiting `/create` builds `new Student({...})`, an object in memory, then `await stu.save()` stores it and waits for MongoDB, and only then sends "Saved Sue Black.".

Because of `await`, the callback must be `async`; without it the file does not even start. The logged document shows what Mongoose did: the birth date string became a Date, and the stored copy carries `__v: 0`, the version key. Mongoose gives the object its `_id` when it is made; `save()` stores it.

`Student.create(obj)` does both steps at once, for one document or an array.

**Interactive model (described, since it runs only in the app):** Live server (Mongoose shim) with a 7-step walk-through of the /create route: connect, schema, model, async route, new Student, await save (stored with __v 0), res.send "Saved Sue Black."

**Remember:** new Model({...}) builds a document in memory; await doc.save() stores it (inside an async function); Model.create() does both.

#### When the schema says no

*Label: Mongoose · Chapter 7, slide 18 of 49 · teaching slide · id `ch7:validation`*

Now the rules earn their keep. This copy of the route wraps `save()` in try/catch and sends the error message, and `GET /students` shows what is stored.

Pick each version of the new Student, send `/create`, then `/students`. Without a name, or with `name: ""`, `save()` throws a ValidationError and nothing is stored. A gpa of 5 breaks `max: 4`; "abc" cannot become a Number. Jack White without a birth date is saved with the current date, thanks to the default. A field the schema does not know, `color`, is quietly dropped.

**Interactive model (described, since it runs only in the app):** Live server with GET /create (save in try/catch, 400 + message) and GET /students, a database view, and versions: as written saved; no name or name "" -> Student validation failed: name: Path `name` is required.; gpa 5 -> more than maximum allowed value (4); gpa "abc" -> Cast to Number failed; Jack White without birthDate -> saved with the current date; extra field color -> saved without color.

**Remember:** save() checks the schema first: a missing required field, a value out of range or an uncastable value throws a ValidationError and nothing is stored; a missing field with a default gets the default.

#### Quick check: Validation

*Label: Check · Validation · Chapter 7, slide 19 of 49 · quick check · id `ch7:check-validation`*

**Question:** With the student schema (name required), the route runs `await new Student({ gpa: 2.5, interests: ["chess"] }).save()` inside try/catch. What happens?

- **A.** The student is stored with the name `undefined`.
- **B.** The student is stored without a name field, as in the shell.
- **C.** save() throws a ValidationError and nothing is stored.  (correct)
- **D.** The student is stored and gets an empty name.

**Answer:** C. save() throws a ValidationError and nothing is stored.

**Why:** name is required, so validation fails before anything reaches MongoDB: "Path `name` is required."

**Why not the others:**
- A: Mongoose never invents a value for a required field.
- B: That is what the shell would do; Mongoose checks the schema first.
- D: An empty string would not satisfy required either, and none is invented.

**Hint:** Validation runs before the document is stored.

*Source: book activity 7.1.3*

#### Finding with Mongoose

*Label: Mongoose · Chapter 7, slide 20 of 49 · teaching slide · id `ch7:finding`*

Mongoose has the same pair plus one: `Student.find(cond)` resolves to an **array**, `[]` when nothing matches; `findOne(cond)` to one document or `null`; `findById(id)` to the document with that `_id`, or `null`. So the null check `if (stu === null)` belongs to findOne and findById, never to find.

Send the requests in order. The last one passes `abc`, which is not a valid ObjectId at all: `findById` does not return null but **throws** a CastError, so the catch block answers 400.

Every call is awaited. Forget `await` and you hold a Query object, not documents: its `.length` is undefined.

**Interactive model (described, since it runs only in the app):** Live server, seeded Dana, Sue, Greg, Li, Mara: /find?name=Sue -> array with Sue; /find?name=Nobody -> []; /findOne?name=Nobody -> "No student named Nobody"; /students/<Sue id> -> Sue; /students/66901e8c09a55e28d1acc296 -> null (200); /students/abc -> 400 Cast to ObjectId failed.

**Remember:** find resolves to an array ([] if none); findOne and findById to a document or null; findById with an invalid id throws a CastError.

#### Chaining a query: which two students are kept?

*Label: Mongoose · Chapter 7, slide 21 of 49 · teaching slide · id `ch7:chaining`*

The find methods return a **Query**, and Query methods return the Query again, so they chain into one readable sentence: `where("interests").in([...])` filters, `sort({ birthDate: "desc" })` orders, `limit(2)` keeps the first two, and `exec()` runs it all and resolves to the documents.

Five students: Dana, Sue, Greg, Li and Mara. Guess what the loop prints, then step through. Watch the order of the work: which list does the limit take its two from?

The limit is taken from the **sorted** list, which is why the oldest match, Greg, is the one cut. With `"asc"` the same chain would print Greg, then Sue.

**Interactive model (described, since it runs only in the app):** Step player of find({gpa >= 3}).where("interests").in(["fishing","biking"]).sort({birthDate:"desc"}).limit(2).exec() on Dana 2008, Sue 2006, Greg 1998, Li 2001, Mara 2002: Mara out (gpa), Li out (interests), sorted Dana, Sue, Greg, limit drops Greg; prints Dana, Sue. Guess first. With "asc" it would print Greg, Sue.

**Remember:** Query methods chain: filter (where/in), then sort, then limit, then exec() runs it; limit keeps the first n of the sorted result.

#### Updating and deleting with Mongoose

*Label: Mongoose · Chapter 7, slide 22 of 49 · teaching slide · id `ch7:mongoose-update`*

Two ways to update. Load, change, save: findOne, `stu.gpa += 0.1`, `await stu.save()`. Or one call, `Student.updateOne(cond, update)` (and updateMany), resolving to `matchedCount` and `modifiedCount`. A plain object such as `{ gpa: 9 }` is wrapped in `$set`, so the other fields stay.

Send the requests. Dana now has a gpa of 9, above `max: 4`: schema validators run on `save()`, not on `updateOne` by default. `deleteOne` removes only the first student with a gpa of 3 or more and reports `deletedCount: 1`. Its argument must be an object: `deleteOne({ _id: 111 })`, never `deleteOne(111)`.

**Interactive model (described, since it runs only in the app):** Live server with database view: /raise (Mara 2.6 -> 2.7 via load, change, save), /update (updateOne Dana {gpa: 9} -> matchedCount 1, stored 9 because validators do not run on updates), /delete (deleteOne gpa>=3 -> deletedCount 1, the first match), /students lists names and gpas.

**Remember:** Update by load, change, save, or with updateOne/updateMany (plain objects become $set; validators skipped by default); deleteOne/deleteMany take a filter object.

#### Splitting the project

*Label: Mongoose · Chapter 7, slide 23 of 49 · teaching slide · id `ch7:project`*

Real projects split this code into modules. `db.js` exports a function that connects (not shown in the panel: it only calls `mongoose.connect`). `models/student.js` defines the schema and exports the model; it does not import `db.js`. `server.js` requires both, calls `connectDb()`, adds the middleware and the routes. A new model, say Faculty, gets its own file in `models`.

Try the app: type a name, a gpa, submit, then follow the link. The form sends `POST /create`, the route saves, and `GET /students` builds the list from the collection.

**Interactive model (described, since it runs only in the app):** Live split project (db.js, models/student.js, server.js, public/index.html form POST /create, GET /students list) in the screen.

**Remember:** db.js connects, models/student.js defines and exports one model, server.js requires both and holds the middleware and routes.

#### Quick check: Mongoose

*Label: Check · Mongoose · Chapter 7, slide 24 of 49 · quick check · id `ch7:check-mongoose`*

**Question:** No student is named Nobody. What does `await Student.find({ name: "Nobody" })` resolve to?

- **A.** `null`
- **B.** `[]`  (correct)
- **C.** `undefined`
- **D.** It throws an error.

**Answer:** B. `[]`

**Why:** find always resolves to an array; with no match the array is empty.

**Why not the others:**
- A: null is what findOne and findById give when nothing matches.
- C: The promise resolves to a value; it is never undefined.
- D: A query that matches nothing is not an error.

**Hint:** Which method returns many?

*Source: book activity 7.1.5*

#### Practice from the book

*Label: Practice · Mongoose · Chapter 7, slide 25 of 49 · practice launcher · id `ch7:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W7-N9, W7-N13.

### 7.3 REST APIs

#### Pages or data? RESTful web APIs

*Label: REST APIs · Chapter 7, slide 26 of 49 · teaching slide · id `ch7:web-api`*

The students server still builds HTML pages. The design promised in chapter 6 is a **web API**: the server only hands out data, and any **client** (a page's JavaScript, a phone app) decides how to show it.

**REST** is an architectural style for such APIs. A RESTful API treats each kind of data as a **resource** reachable at a URL, such as songs at `/api/songs` and one song at `/api/songs/56f0...`. Each URL of the API is an **endpoint**. The data itself lives in the database, not in the server or the browser.

Send both requests and follow them in the diagram: one song, then all songs, each crossing the API to MongoDB and back.

**Interactive model (described, since it runs only in the app):** Sequence form of the Music API: GET /api/songs/<Uptown Funk id> and GET /api/songs cross browser, Music API and MongoDB.

**Remember:** A web API sends data, not pages; REST treats data as resources at URLs (endpoints) and works on them with HTTP verbs.

#### Verbs, CRUD and status codes

*Label: REST APIs · Chapter 7, slide 27 of 49 · teaching slide · id `ch7:verbs`*

A RESTful API maps the four **CRUD** operations onto HTTP verbs, and answers each with a status code. This is the Music API's table; keep it in mind for every slide that follows.

Only POST answers **201 Created**. PUT and DELETE answer **204 No Content**: success, with nothing in the body. GET sends no JSON body. REST says a GET for a song that is not there should get 404, and errors get 400 Bad Request; the note under the table shows where this API's code differs. `/api/songs?genre=pop` filters the list.

Beyond the textbook: GET, PUT and DELETE are **idempotent**, so repeating them leaves the data the same; POST is not, since posting the same song twice makes two songs. Strictly, PUT replaces a whole resource and PATCH changes part of it; this API uses PUT for partial updates and has no PATCH.

**On the board:**

| Resource | Verb | CRUD | Success |
|---|---|---|---|
| `/api/songs` | GET | read all | 200 OK |
| `/api/songs/:id` | GET | read one | 200 OK |
| A song that is not stored. What REST says: 404. What this course's route actually sends is a surprise: you will test it on the GET by id slide, a few slides on. |   |   |   |
| `/api/songs` | POST | create | 201 Created |
| `/api/songs/:id` | PUT | update | 204 No Content |
| `/api/songs/:id` | DELETE | delete | 204 No Content |

The song data travels in a JSON request body (POST, PUT); the id travels in the URL path.

**Remember:** POST create 201, GET read 200, PUT update 204, DELETE delete 204; REST says 404 when the resource is missing (the routes here send it only where they check), 400 on errors.

#### Quick check: Verbs

*Label: Check · Verbs · Chapter 7, slide 28 of 49 · quick check · id `ch7:check-verbs`*

**Question:** In the Music API, which request gets **201 Created** when it succeeds?

- **A.** POST `/api/songs`  (correct)
- **B.** DELETE `/api/songs/:id`
- **C.** PUT `/api/songs/:id`
- **D.** GET `/api/songs`

**Answer:** A. POST `/api/songs`

**Why:** 201 means a new resource was created, which is POST's job.

**Why not the others:**
- B: A successful delete answers 204 No Content.
- C: A successful update answers 204 No Content.
- D: Reading answers 200 OK with the data.

**Hint:** Which verb creates?

*Source: book activity 7.3.3*

#### A router for the API

*Label: REST APIs · Chapter 7, slide 29 of 49 · teaching slide · id `ch7:router`*

An API usually lives under one prefix. `express.Router()` makes a mini app with its own routes, and `app.use("/api", router)` mounts it: every router path now starts with /api. So `router.get("/songs")` answers `GET /api/songs`, and `GET /songs` is a 404.

`res.json(song)` sends the object as JSON. Switch to the second version: `app.get("/api/songs", ...)` works exactly the same, the prefix now written in the path itself.

Look at the releaseDate: `new Date(2014, 10, 10)` is 10 November (months count from 0) at local midnight, and JSON writes it in UTC. In Saudi Arabia that prints the 9th at 21:00.

**Interactive model (described, since it runs only in the app):** Router stage: router.get("/songs") under app.use("/api"): GET /api/songs -> 200 JSON Uptown Funk; GET /songs -> 404 Cannot GET /songs; app.get("/api/songs") version behaves the same.

**Remember:** express.Router() holds routes; app.use("/api", router) prefixes them; res.json sends JSON.

#### Receiving JSON

*Label: REST APIs · Chapter 7, slide 30 of 49 · teaching slide · id `ch7:receiving-json`*

A POST brings the new song as JSON in the request body. `app.use(express.json())` is the middleware that parses it into `req.body`, but only when the request says `Content-Type: application/json`.

Send the first POST: the terminal logs the song object, and `res.sendStatus(201)` answers 201 with the text "Created". Now send the same body labelled text/plain: express.json skips it and `req.body` is undefined, yet the route still says 201. Then pick the version without `express.json()`: no request is parsed.

Express 5 leaves req.body undefined there; Express 4 gave {}.

**Interactive model (described, since it runs only in the app):** express.json stage: POST JSON -> terminal logs the song, 201 "Created"; same body as text/plain -> req.body undefined, still 201; without express.json req.body undefined.

**Remember:** express.json() fills req.body only for Content-Type: application/json; res.sendStatus(201) sends 201 "Created".

#### Testing an API with REST Client

*Label: REST APIs · Chapter 7, slide 31 of 49 · teaching slide · id `ch7:rest-client`*

A browser's address bar can only send GET requests, so POST, PUT and DELETE need a tool. The VS Code extension **REST Client** reads a text file ending in `.http` (or `.rest`) and puts a "Send Request" link above each request.

Each request is a request line (verb and URL), optional header lines, a blank line, then the body. A line starting with `###` separates requests. The POST needs `Content-Type: application/json`, or the server will not read the JSON body, exactly as on the previous slide.

**On the board:**

requests.http

```
GET http://localhost:8080/api/songs

###

POST http://localhost:8080/api/songs
Content-Type: application/json
{
  "title": "Hello",
  "artist": "Adele",
  "popularity": 9,
  "releaseDate": "2015-10-23",
  "genre": ["soul", "pop"]
}
```

REST Client shows "Send Request" above each request; ### separates them.

**Remember:** A .http file lists requests (request line, headers, blank line, body) separated by ###; the POST needs the JSON Content-Type header.

#### The Music API meets MongoDB

*Label: REST APIs · Chapter 7, slide 32 of 49 · teaching slide · id `ch7:music-files`*

Now the Music API keeps its songs in MongoDB, split into four files. `db.js` connects to the musicdb database. `models/song.js` holds the schema: title required, popularity 1 to 10. `routes/songs.js` holds every route. `server.js` creates the app, adds `express.json()` and mounts the router with `app.use("/api/songs", router)`, so the router's own paths are just `/` and `/:id`.

The database starts empty. Send GET (an empty array), POST the Hello song (201 with the stored song, now with `_id` and `__v`), then GET again, and watch the songs collection.

**Interactive model (described, since it runs only in the app):** Music API with four files and a database view, empty database: GET -> 200 []; POST Hello -> 201 with _id and __v; GET -> [Hello].

**Remember:** db.js connects, models/song.js holds the rules, routes/songs.js the routes, server.js mounts them at /api/songs.

#### Searching: all songs or one genre

*Label: REST APIs · Chapter 7, slide 33 of 49 · teaching slide · id `ch7:searching`*

The GET route starts with an empty query and fills it only when the query string has a genre: `{ genre: "funk" }` then matches every song whose genre array contains funk.

Send the requests. `?genre=funk` gives three songs. `?genre=rap` gives `[]` with status 200: an empty list is a perfectly good answer. `?Genre=funk` gives **all** songs, because query keys are case-sensitive, `req.query.genre` is undefined, and the filter is skipped.

**Interactive model (described, since it runs only in the app):** Seeded songs: ?genre=funk -> Uptown Funk, Brick House, Super Freak; ?genre=rap -> 200 []; ?Genre=funk -> all five; GET by Uptown Funk id -> the song.

**Remember:** ?genre=funk filters by array element; no match gives 200 []; a misspelt key skips the filter and returns everything.

#### GET by id: what comes back for a missing song?

*Label: REST APIs · Chapter 7, slide 34 of 49 · teaching slide · id `ch7:three-answers`*

The GET `/:id` route does two things: it awaits `findById` and sends whatever comes back. Guess first: a valid ObjectId that no song has.

Read the two lines and predict before you run.

One rule decides it: the status code is whatever the route's code sends, not what REST says it should be. findById gives `null` for a valid id that is not stored, and nothing here turns that into a 404, so the answer is **200 with the body null**. What REST says: 404. What this code does: 200 with null, because the route never checks. A real id gives 200 with the song. `someid` is not an ObjectId at all, so findById throws and the catch sends 400 with the cast error.

**Interactive model (described, since it runs only in the app):** GET /:id, guess first: valid id not stored -> 200 body null; real id -> 200 song; someid -> 400 Cast to ObjectId failed.

**Remember:** GET /:id answers 200 + the song, 200 + null for a valid id that is not stored, and 400 for an invalid id: the route decides the code.

#### Quick check: GET by id

*Label: Check · GET by id · Chapter 7, slide 35 of 49 · quick check · id `ch7:check-three`*

**Question:** Using the GET `/:id` route on this slide, what does `GET /api/songs/someid` get?

- **A.** 200 with the body `null`
- **B.** 404 Not Found
- **C.** 400 with the cast error message  (correct)
- **D.** 500 Internal Server Error from Express

**Answer:** C. 400 with the cast error message

**Why:** "someid" cannot be cast to an ObjectId, so findById throws; the catch block sends 400 and the message.

**Why not the others:**
- A: null comes back only for a valid id that is not stored.
- B: The route never sends 404.
- D: The error is caught by the route's try/catch, so Express never sends its 500 page.

**Hint:** Does findById return or throw here?

*Source: book activity 7.4.2*

#### Updating a song with PUT

*Label: REST APIs · Chapter 7, slide 36 of 49 · teaching slide · id `ch7:put`*

The PUT route takes the id from the URL and the changes from the JSON body, then `updateOne({ _id: ... }, song)`. It sends 404 when `matchedCount` is 0, 204 otherwise, and 400 from the catch.

Send the first PUT, then GET: Hello is now "Hello There!" with popularity 8. Send the same PUT again: still 204, because the song is matched even though nothing changes. An id that is not stored gets 404; `someid` gets 400. And popularity 50? **204, and it is stored**: validators do not run on updateOne. "abc" still fails to cast, 400. A PATCH finds no route: 404.

**Interactive model (described, since it runs only in the app):** PUT /:id with database view: title Hello There!, popularity 8 -> 204, GET shows it; same body again -> 204; id not stored -> 404 Not Found; someid -> 400; popularity 50 -> 204 and stored; popularity "abc" -> 400 Cast to Number; PATCH -> 404 Cannot PATCH.

**Remember:** PUT /:id: 204 when matched (even with no change), 404 when matchedCount is 0, 400 on a cast error; validators do not run on updateOne.

#### Deleting a song

*Label: REST APIs · Chapter 7, slide 37 of 49 · teaching slide · id `ch7:delete-song`*

DELETE works the same way with `deleteOne` and `deletedCount`. The request has no body, and the 204 response has none either.

Delete Hello: 204. Send the same request again: **404**, since there is nothing left to delete, although the data ends up the same after both. `someid` gives 400, and `DELETE /api/songs` without an id matches no route at all: Express answers 404 "Cannot DELETE /api/songs".

One more line for APIs called from other sites: the browser blocks those unless the server allows it with CORS, `npm install cors` and `app.use(cors())`. Our pages come from the same server, so they need none.

**Interactive model (described, since it runs only in the app):** DELETE /:id with database view: Hello -> 204 no body; again -> 404 Not Found; someid -> 400; DELETE /api/songs -> 404 Cannot DELETE /api/songs; GET shows four songs.

**Remember:** DELETE /:id: 204 with no body when deleted, 404 when deletedCount is 0 (so a second DELETE gets 404), 400 for an invalid id.

#### Quick check: PUT

*Label: Check · PUT · Chapter 7, slide 38 of 49 · quick check · id `ch7:check-put`*

**Question:** Using the PUT route on the slide above, which request gets **204**?

- **A.** A PUT that sends the song's current title again  (correct)
- **B.** A PUT with an id that is valid but not in the database
- **C.** A PUT to `/api/songs/someid`
- **D.** A PATCH with a new popularity

**Answer:** A. A PUT that sends the song's current title again

**Why:** The song is matched (matchedCount 1), so the route sends 204, even though modifiedCount is 0.

**Why not the others:**
- B: matchedCount is 0, so the route sends 404.
- C: someid cannot be cast to an ObjectId: 400.
- D: No route handles PATCH: Express answers 404.

**Hint:** The route looks at matchedCount, not modifiedCount.

*Source: book activity 7.4.3*

#### Practice from the book

*Label: Practice · REST APIs · Chapter 7, slide 39 of 49 · practice launcher · id `ch7:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W7-N22, W7-N16, W7-N19.

### 7.4 fetch

#### The page asks: fetch GET

*Label: fetch · Chapter 7, slide 40 of 49 · teaching slide · id `ch7:fetch-get`*

Now the browser side. `songs.html` loads with an empty list. When the page has loaded, `await fetch("/api/songs")` sends a GET and resolves to a response; `await response.json()` parses its body into an array; the loop turns each song into an `<li>`.

Step through it. Because `songs` is an array, the first artist is `songs[0].artist`; `songs.artist` is undefined. For `/api/songs/123` the result is one object, so it is `song.popularity`. Forget the second `await` and `songs` is a Promise.

**Interactive model (described, since it runs only in the app):** songs.html page served by the Music API: fetch GET /api/songs, response.json, list of five "title - artist" items; 5 steps.

**Remember:** await fetch(url) resolves to a response; await response.json() parses the body: an array for /api/songs, one object for /api/songs/:id.

#### Sending a song: fetch POST

*Label: fetch · Chapter 7, slide 41 of 49 · teaching slide · id `ch7:fetch-post`*

A POST needs a second argument: `method: "POST"`, the header `"Content-Type": "application/json"`, and `body: JSON.stringify(song)`, which turns the object into a JSON string. A PUT differs only in the method (and the URL with the id).

Type a title, an artist, and click Add: 201 and an alert with the new `_id`. Then try each broken version and click Add again. The form's button is `type="button"`, so nothing reloads, and the inputs have ids because JavaScript reads them.

**Interactive model (described, since it runs only in the app):** add_song.html: typing and Add -> POST 201, alert "Added song with ID ..."; without the Content-Type header or with body: song -> 400 and "Cannot add song.".

**Remember:** fetch POST: method "POST", headers { "Content-Type": "application/json" }, body JSON.stringify(obj); without the header or stringify the API never sees the song.

#### Quick check: fetch POST

*Label: Check · fetch POST · Chapter 7, slide 42 of 49 · quick check · id `ch7:check-fetch-post`*

**Question:** The Music API uses `express.json()`. Which call makes it create the song?

- **A.** `fetch("/api/songs", { method: "POST", headers: { "Content-Type": "text/javascript" }, body: JSON.stringify(song) })`
- **B.** `fetch("/api/songs", { method: "POST", headers: { "Content-Type": "application/json" }, body: song.toString() })`
- **C.** `fetch("/api/songs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(song) })`  (correct)
- **D.** `fetch("/api/songs", { headers: { "Content-Type": "application/json" }, body: JSON.stringify(song) })`

**Answer:** C. `fetch("/api/songs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(song) })`

**Why:** The API needs a POST, the JSON content type, and a JSON string as the body.

**Why not the others:**
- A: express.json parses only application/json; with text/javascript req.body stays undefined and the title is missing: 400.
- B: toString() gives "[object Object]" (the same text an object body becomes), which is not JSON: 400.
- D: With no method, fetch uses GET, and a GET may not carry a body.

**Hint:** Three things: method, header, string.

*Source: book activity 7.5.4*

#### fetch and a 404: what does try/catch catch?

*Label: fetch · Chapter 7, slide 43 of 49 · teaching slide · id `ch7:fetch-ok`*

Guess first: this page deletes a song that is not there, inside try/catch.

The question is what counts as failure for fetch: an error status, or no answer at all?

Nothing is caught. **fetch resolves for every HTTP answer**, 404 and 400 included; it rejects only when no answer arrives at all, such as a server that is down ("Failed to fetch"). So a try/catch alone misses a 404. The check is `response.ok`, true only for status 200 to 299 (201 and 204 too; 304, 404 and 500 are false).

The GET route behaves differently: a missing song is 200 with `null` (ok is true, and `song.title` would then throw), while `someid` is 400. One more trap: `response.json()` on a 204 throws, because there is no body to parse.

**Interactive model (described, since it runs only in the app):** Page with try/catch around fetch DELETE of a missing song, guess first: console "ok: false status: 404", nothing caught; GET missing -> ok true status 200; GET someid -> ok false status 400.

**Remember:** fetch rejects only when no answer comes; a 404 or 400 resolves with response.ok false, so check response.ok (200 to 299) before response.json().

#### PUT and DELETE from the page

*Label: fetch · Chapter 7, slide 44 of 49 · teaching slide · id `ch7:pages`*

The delete page fills a `<select>` with one `<option value="${song._id}">` per song. Click Delete: it reads `#songDropDown option:checked`, sends `fetch("/api/songs/" + songId, { method: "DELETE" })` with no body, and when `response.ok` calls `getAllSongs()` again, so the list matches the database.

The update page works the same way: on load it GETs one song into the form (`releaseDate.substring(0, 10)` fits the date input), and Update sends the edited object with `method: "PUT"` to `"/api/songs/" + song._id`; on failure it shows "Cannot update song.".

Many references, including the course textbook, send the PUT to /api/songs with the id only in the body; against this router that gets 404. On an exam, answer from the question's own code.

**Interactive model (described, since it runs only in the app):** delete_song.html: select filled with the songs; Delete sends DELETE /api/songs/<id> (no body), 204, list reloads without the song.

**Remember:** DELETE from the page: id in the URL, no body, refresh the list on response.ok; PUT sends the JSON song to /api/songs/ plus the id.

#### Practice from the book

*Label: Practice · fetch · Chapter 7, slide 45 of 49 · practice launcher · id `ch7:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W7-N21.

### 7.5 Mixed review

#### The whole loop, and every status code

*Label: Mixed review · Chapter 7, slide 46 of 49 · teaching slide · id `ch7:whole-loop`*

The two blank arrows are filled. songs.html calls `fetch`, the router picks a route, Mongoose asks MongoDB, and the answer comes back as JSON with a status code.

That status code is the most-tested detail of the chapter, and it is never magic: it is whatever the route sends after looking at what Mongoose returned. Cover the right column and say each code.

**On the board:**

**Browser**songs.htmlfetch("/api/songs")

GET /api/songs*→**←*200, JSON array

**Web server**Node.js + Expressrouter, Mongoose

Song.find(query)*→**←*documents

**Database**MongoDBmusicdb: songs

| Request | Mongoose gives | Route sends |
|---|---|---|
| GET /api/songs | array (maybe `[]`) | 200 + JSON array |
| GET /api/songs/*real id* | the document | 200 + the song |
| GET /api/songs/*valid id, not stored* | `null` | 200 + `null` (what REST says: 404; this route sends 200 with null, because it never checks) |
| GET /api/songs/someid | throws CastError | 400 + message |
| POST /api/songs | new document | 201 + the song |
| POST without a title | throws ValidationError | 400 + message |
| PUT /api/songs/*id* | matchedCount 1 | 204, no body |
| PUT, id not stored | matchedCount 0 | 404 Not Found |
| DELETE /api/songs/*id* | deletedCount 1 | 204, no body |
| DELETE, id not stored | deletedCount 0 | 404 Not Found |

**Remember:** Read the route: what Mongoose returns (array, document, null, a count, or a throw) decides the status code the route sends.

#### Who returns null, who returns [], who throws

*Label: Mixed review · Chapter 7, slide 47 of 49 · teaching slide · id `ch7:who-returns`*

The chapter's near-miss outcomes side by side. Most exam traps are one row confused with its neighbour.

**On the board:**

| Call | Nothing matches | Bad input |
|---|---|---|
| `db.c.find(q)` (shell) | empty result |   |
| `db.c.findOne(q)` (shell) | `null` |   |
| `Model.find(q)` | `[]` |   |
| `Model.findOne(q)` | `null` |   |
| `Model.findById(id)` | `null` | throws CastError |
| `updateOne` / `deleteOne` | matchedCount / deletedCount 0 | throws CastError |
| `doc.save()` |   | throws ValidationError |
| `fetch(url)` | resolves, `ok` false on 404 | rejects only with no answer |
| `response.json()` |   | throws on an empty (204) or non-JSON body |

**Remember:** find gives [] (shell: empty), findOne/findById give null, findById with a bad id throws, save throws ValidationError, fetch resolves even on 404.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 7, slide 48 of 49 · teaching slide · id `ch7:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| Document, collection, nested document, BSON, 16 MB | Documents and collections |
| mongosh, use, show dbs, show collections | Talking to MongoDB: mongosh |
| _id, ObjectId, insertOne, insertMany, duplicate key | Every document has an _id |
| find vs findOne, empty result vs null | find or findOne |
| $gt, $gte, $in, $nin, $and, $or, array fields | Asking precise questions: query operators |
| updateOne vs updateMany, matchedCount, modifiedCount | Changing documents: which autos does updateOne change? |
| $set, $inc, $unset, $rename, $currentDate | Update operators |
| deleteOne, deleteMany, deletedCount | Deleting documents |
| Mongoose, ODM, why schemas | The shell accepts anything |
| Schema types and options, model, collection name, connect | Schema and model |
| new Model, save, async/await, __v, create | Saving Sue Black |
| required, min/max, default, ValidationError | When the schema says no |
| find, findOne, findById, CastError, === null | Finding with Mongoose |
| where, in, sort, limit, exec | Chaining a query: which two students are kept? |
| save after change, updateOne, deleteOne | Updating and deleting with Mongoose |
| db.js, models, server.js | Splitting the project |
| Web API, client, REST, resource, endpoint | Pages or data? RESTful web APIs |
| Verbs, CRUD, 200, 201, 204, 404, 400, idempotent | Verbs, CRUD and status codes |
| express.Router, app.use("/api", router), res.json | A router for the API |
| express.json, req.body, res.sendStatus | Receiving JSON |
| REST Client, .http file, ### | Testing an API with REST Client |
| Music API files, mount path /api/songs | The Music API meets MongoDB |
| ?genre= filter, empty list | Searching: all songs or one genre |
| GET /:id: 200, 200 null, 400 | GET by id: what comes back for a missing song? |
| PUT, matchedCount, 204, 404, PATCH | Updating a song with PUT |
| DELETE, deletedCount, CORS | Deleting a song |
| fetch GET, response.json, songs[0] | The page asks: fetch GET |
| fetch POST, headers, JSON.stringify | Sending a song: fetch POST |
| response.ok, what makes fetch reject | fetch and a 404: what does try/catch catch? |
| Update and delete pages, option:checked | PUT and DELETE from the page |

#### Finish

*Chapter 7, slide 49 of 49 · finish slide · id `ch7:finish`*

## Chapter 8: Authentication and a full MERN app

**Scope:** Third-party web APIs and API keys, the OpenWeatherMap request from an Express route (URLSearchParams, fetch, then, response.json, res.render with Pug, failure cases); token-based authentication, JWT structure and signing, jwt-simple encode/decode, /api/auth and /api/status with X-Auth, localStorage, jsonwebtoken and Bearer as a mapping; password hashing (MD5, SHA-1, hash vs encrypt, dictionary attacks, salt, LinkedIn 2012, strong passwords, bcryptjs hashSync/compareSync and cost); the MERN Message Board back end (server.js, db.js, Message model, five routes, status codes, the deleteOne 204 bug, cors and preflight, callbacks vs await) and front end (index.html, index.js, App.js routes, MessageApi, MessageList, Message, AddMessage, EditMessage, failure cases); and the board with login (checkToken, header near misses, Login component, body format).

*Reading: Web Engineering and Development textbook, Chapter 8 (third-party web APIs, authentication, password hashing, the MERN Message Board) · 53 slides in the deck (8 quick checks), 25 book questions, sections: 0. Start, 1. A server calls an API, 2. Tokens, 3. Password hashing, 4. Message Board: back end, 5. Message Board: front end, 6. Login for the board, 7. Mixed review*

**Key points of the chapter:**
- Token flow: log in once with username and password, the server checks them and returns a signed token, the browser stores it (localStorage), every protected request carries it (X-Auth here, often `Authorization: Bearer`), and the server checks the signature; missing or invalid means 401.
- A JWT is header.payload.signature in base64url: anyone can read the payload, but any change breaks the signature, and only the holder of the secret can make valid tokens. jwt-simple `decode` throws on a bad token.
- Store a slow, salted hash, never the password and never an encryption of it: `hashSync(pw, 10)` gives a different 60-character string each call, `compareSync(attempt, hash)` gives true or false, and a lost password can only be reset.
- The Message Board API: GET /api/messages 200 newest first; GET /:id 200, 404 absent, 400 malformed; POST 201 with the document or 400; PUT /:id 204, 404 or 400; DELETE /:id 204 (even for an absent id, a bug in the printed code) or 400.
- MessageApi never throws on an error status: it logs the response and returns null. The components do not check, so Add and Save go home and the X removes the card whatever the server answered.
- MessageList starts with `messages = []` and `isLoading = true` (spinner); the `[]` effect loads once and sets both; deleteFromList removes the card without waiting for the server.
- EditMessage gets `messageId` from `useParams`, loads the message in an effect on `[messageId]`, and fills the form only when the GET answers; Save always sends a PUT.
- Where things live: port and middleware in server.js, the database name in db.js, the schema in models/message.js, the routes in api/messages.js, every fetch in MessageApi.js, paths to components in App.js, state in the components.

### 8.0 Start

#### Authentication and a full MERN app

*Label: SWE 363 · Chapter 8 · Chapter 8, slide 1 of 53 · title slide · id `ch8:start`*

**The question this chapter answers:** when a React page, an Express server and a MongoDB database run as one app, what exactly happens, file by file and request by request, when a user loads the page, posts, edits, deletes, logs in, or shows up with a bad token?

**The plan.** First the server learns to call someone else's API. Then two security ideas: how a server knows who is asking (signed tokens), and how it stores passwords so a stolen database does not give them away (salted hashes). Then one complete app, the **Message Board**, runs on these slides: its screen, its files, its code, its requests and its database, all live.

**After this chapter you can** read an app the way an exam booklet prints it and say what each click sends, which line answers, and what the screen shows next, including when something fails.

#### One app, four layers

*Label: The map · Chapter 8, slide 2 of 53 · teaching slide · id `ch8:mern`*

The Message Board lets anyone read, post, edit and delete short messages. It is built on the **MERN** stack, one layer per letter. **MongoDB** stores the messages as documents. **Express** receives the web API requests and answers them. **React** runs in the browser, draws the screen and calls the web API. **Node** hosts the web server that runs Express.

The roles are easy to swap under pressure. Showing a form for a new message is React; receiving the new message from the browser is Express; running the web server is Node; adding the message to the database is MongoDB.

Front end and back end are two separate projects: `mern-client` and `mern-server`. The rest of the chapter fills in each arrow.

**On the board:**

**React**in the browsershows the UI, calls the web API

Message Board *Add Message*

Anyone need a ride?*bookkid223 · 5 minutes ago*

Looking for a roommate.*jojo · 6 hours ago*

GET /api/messages*→**←*JSON array

**Express**on **Node**Express answers the API requests; Node hosts the server

find()*→**←*documents

**MongoDB**message_dbstores the messages as documents

To show the list, React asks the server for the messages, the server asks MongoDB, and the documents travel back the same way.

**Remember:** MERN: MongoDB stores, Express answers API requests, React draws the UI in the browser and calls the API, Node hosts the server.

### 8.1 A server calls an API

#### A server can be a client too

*Label: A server calls an API · Chapter 8, slide 3 of 53 · teaching slide · id `ch8:third-party-api`*

A **third-party web API** is hosted by someone else and open to any web client: weather, maps, images, trivia. Many are free; others sell a subscription. Most ask for an **API key**, a string that identifies the developer or app making the call, so the provider can track usage and cap the number of requests per time period. The key identifies the app, not the person using it.

The OpenWeatherMap Weather API answers a GET to `/data/2.5/weather` with JSON. Three query parameters do the work: `zip`, `units` (standard, metric for Celsius, or imperial for Fahrenheit) and `appid`, the key. Other parameters, such as a city name, are in its documentation.

**On the board:**

http://api.openweathermap.org/data/2.5/weather?zip=90210&units=imperial&appid=APIKEY

endpointZIP codeunitsAPI key

| Key? | Example APIs |
|---|---|
| Yes (6) | Bing Web Search, Facebook Graph, Google Maps Platform, Last.fm Music Discovery (albums, songs, artists), NASA Image and Video Library (tax funded), OpenWeatherMap |
| No (2) | Pokémon, Trivia |

**Remember:** A third-party web API is someone else's API open to any client; an API key identifies the calling app and lets the provider track and limit its requests.

#### The weather route, step by step

*Label: A server calls an API · Chapter 8, slide 4 of 53 · teaching slide · id `ch8:weather-route`*

An Express route can call the Weather API itself, with `fetch` (built into Node 18 and later; older code used the node-fetch module). `URLSearchParams` turns an object into `zip=90210&units=imperial&appid=APIKEY`; numbers become strings and the order is kept.

`fetch` returns a promise. The first `then` runs once the API's response has arrived and returns `response.json()`, another promise. The second `then` runs when that one resolves, with the weather object, and `res.render` fills weather.pug. Wind speed would be `data.wind.speed`.

Why ask from the server? The key stays in server code and is never sent to visitors' browsers.

**Step through** (6 steps):
1. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather ```
app.get("/weather", function(req, res) {   const zip = 90210;
   const params = new URLSearchParams({
      zip: zip,
      units: "imperial",
      appid: "APIKEY"});    fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())
      .then(data => {
         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` The browser requests `/weather` from the Express server, and the GET route runs.
2. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams ```
app.get("/weather", function(req, res) {
   const zip = 90210;
   const params = new URLSearchParams({      zip: zip,      units: "imperial",      appid: "APIKEY"});
   fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())
      .then(data => {
         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` `URLSearchParams` builds the query string `zip=90210&units=imperial&appid=APIKEY`.
3. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams GET ...weather?zip=90210&units=imperial&appid=APIKEY ```
app.get("/weather", function(req, res) {
   const zip = 90210;
   const params = new URLSearchParams({
      zip: zip,
      units: "imperial",
      appid: "APIKEY"});    fetch("http://api.openweathermap.org/data/2.5/weather?" + params)      .then(response => response.json())
      .then(data => {
         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` `fetch` sends a GET to the Weather API with that query string. The route function returns; the promise waits.
4. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams GET ...weather?zip=90210&units=imperial&appid=APIKEY 200 { json } ```
app.get("/weather", function(req, res) {
   const zip = 90210;
   const params = new URLSearchParams({
      zip: zip,
      units: "imperial",
      appid: "APIKEY"});    fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())      .then(data => {
         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` OpenWeatherMap answers with JSON. Now the first `then` runs.
5. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams GET ...weather?zip=90210&units=imperial&appid=APIKEY 200 { json } response.json() ```
app.get("/weather", function(req, res) {
   const zip = 90210;
   const params = new URLSearchParams({
      zip: zip,
      units: "imperial",
      appid: "APIKEY"});    fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())      .then(data => {         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` `response.json()` turns the JSON into an object; when it resolves, the second `then` receives it as `data`.
6. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams GET ...weather?zip=90210&units=imperial&appid=APIKEY 200 { json } response.json() 200 HTML from weather.pug views/weather.pug ```
title Weather
body
   h2 Weather for #{zip}
   p Current temp:
      | #{data.main.temp} °F
   p Description:
      | #{data.weather[0].description}
   p Humidity:
      | #{data.main.humidity}%
``` The browser localhost:8080/weather **Weather for 90210** Current temp: 53.2 °F Description: clear sky Humidity: 71% `res.render("weather", locals)` fills weather.pug with `data` and `zip`, and the page goes to the browser.

**Interactive model (described, since it runs only in the app):** Six-step player of the weather route: GET /weather, URLSearchParams builds zip=90210&units=imperial&appid=APIKEY, fetch calls api.openweathermap.org/data/2.5/weather, the first then returns response.json(), the second renders weather.pug: Weather for 90210, Current temp: 53.2 °F, clear sky, Humidity 71%.

**Remember:** fetch returns a promise; the first then runs when the response arrives and returns response.json(); the second gets the parsed object; res.render sends the page.

#### When the weather API misbehaves

*Label: A server calls an API · Chapter 8, slide 5 of 53 · teaching slide · id `ch8:weather-fails`*

The route has one `.catch`. Does it protect the browser? A call to someone else's API can fail in two ways: the provider rejects the key, or the network is down. Guess first, then switch between the cases.

For each case, follow the chain: does `fetch` get a response? Which `then` runs, or does `.catch` run? And which line, if any, ever calls `res`? The note under each case gives the rule.

**Interactive model (described, since it runs only in the app):** Weather failure model (guess first, one select): normal gives the weather page; a wrong API key gives a 401 JSON that fetch does not reject, Pug throws reading temp of undefined, the browser gets a 500 page; no network makes fetch reject, .catch only logs TypeError: fetch failed, and the browser never gets a response.

**Remember:** fetch does not reject on 401: the bad key reaches Pug, which throws (500 page). A network failure lands in .catch, which only logs, so the browser gets no response.

#### Quick check: The weather route

*Label: Check · The weather route · Chapter 8, slide 6 of 53 · quick check · id `ch8:check-weather`*

**Question:** The weather page should show Celsius instead of Fahrenheit. Which change to the route does that?

- **A.** `units: "standard"`
- **B.** `units: "celsius"`
- **C.** `units: "metric"`  (correct)
- **D.** `temp: "C"`

**Answer:** C. `units: "metric"`

**Why:** The Weather API's `units` parameter takes standard, metric or imperial; metric gives Celsius.

**Why not the others:**
- A: standard is the API's default unit set (temperatures in kelvin), not Celsius.
- B: "celsius" is not one of the three values the API accepts.
- D: The query uses `units`; there is no `temp` parameter in the request.

**Hint:** The parameter takes one of three unit systems.

*Source: book activity 8.1.3*

#### Practice from the book

*Label: Practice · A server calls an API · Chapter 8, slide 7 of 53 · practice launcher · id `ch8:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N1, W8-N2.

### 8.2 Tokens

#### Who is asking?

*Label: Tokens · Chapter 8, slide 8 of 53 · teaching slide · id `ch8:token-flow`*

A web API that lets anyone add or delete data is a toy. **Authentication** means checking that a user is who they claim to be, and most sites do it with a username and password plus a **token**.

In **token-based authentication** the password travels once. The server checks it and hands back a **signed token**: a string made with a secret key only the server knows. The browser stores it and sends it with every later request. The server never remembers who logged in; it only checks the signature.

Two related protocols: **OpenID** lets you log in with an account you already have at Google or Facebook (authentication); **OAuth** lets an app use a provider's services for you, as a game reads your Facebook friends (authorization).

**Step through** (5 steps):
1. Shows: **BrowserWeb server** POST bsmith / password **Browser storage:** empty User bsmith types a username and password; the browser POSTs them to the server.
2. Shows: **BrowserWeb server** POST bsmith / password user is valid: make token **Browser storage:** empty The server checks that the username and password are valid and creates a token.
3. Shows: **BrowserWeb server** POST bsmith / password user is valid: make token token (browser stores it) **Browser storage:** `token` = `eyJ0eXAi...` The token comes back, and the browser stores it for later requests.
4. Shows: **BrowserWeb server** POST bsmith / password user is valid: make token token (browser stores it) GET api/calendar + token **Browser storage:** `token` = `eyJ0eXAi...` The app wants bsmith's calendar, so the request `GET api/calendar` carries the token.
5. Shows: **BrowserWeb server** POST bsmith / password user is valid: make token token (browser stores it) GET api/calendar + token token is valid: calendar data **Browser storage:** `token` = `eyJ0eXAi...` The server validates the token and sends back bsmith's calendar data.

**Interactive model (described, since it runs only in the app):** Five-step token flow: bsmith POSTs username/password, the server validates and makes a token, the browser stores it, GET api/calendar carries the token, the server validates it and returns the calendar.

**Remember:** Log in once, get a signed token, store it, send it with every request; the server checks the signature instead of remembering sessions.

#### Inside a JSON Web Token

*Label: Tokens · Chapter 8, slide 9 of 53 · teaching slide · id `ch8:jwt-inside`*

A **JSON Web Token** (JWT, said "jot") is three parts joined by periods: `Header.Payload.Signature`. The header is JSON naming the token type and the signing algorithm, `{"typ":"JWT","alg":"HS256"}`; it is almost always the same. The payload is JSON with whatever the server wants to remember, here `{"username":"bob"}`, and differs per user.

Both are **base64 encoded**: rewritten in 64 printable characters, not hidden. The signature is HMAC SHA256 over the encoded header, a period and the encoded payload, using the server's secret.

Change the payload or the secret and watch which parts change. The last row decodes the middle part without the secret.

**Interactive model (described, since it runs only in the app):** JWT model: payload {"username":"bob"} and secret supersecret give eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6ImJvYiJ9.Mm0fNOZMBFOrFu99NlnHdz3jkp5IE_BQCNOz4sh1epQ; editing payload or secret recomputes the parts; the payload row is decoded without the secret.

**Remember:** A JWT is three base64url parts, header.payload.signature; the signature is HMAC SHA256 of the first two parts with the secret.

#### Signed, not secret

*Label: Tokens · Chapter 8, slide 10 of 53 · teaching slide · id `ch8:jwt-signed`*

When a token comes back, the server recomputes the signature from the header and payload it received and its own secret. Equal signatures: nothing was changed. Pick what the client sends back.

Swap the payload for jwhite and the old signature no longer fits; change one character of the signature and it no longer fits either. Only someone who knows the secret can make a matching signature, and that is the danger: whoever learns the secret can mint tokens for any user. Keep it long, random and in a configuration file, not in the source code.

Signed is not encrypted. The payload is readable by anyone, so it never holds a password.

**Interactive model (described, since it runs only in the app):** JWT verify model on bsmith's token (secret supersecret): unchanged matches; payload swapped to jwhite, one signature character changed, or signed with another secret fail (jwt.decode throws Signature verification failed); a jwhite token signed with supersecret by someone who learned it passes.

**Remember:** Any change to a JWT breaks its signature; only the holder of the secret can make valid tokens; the payload is readable, never secret.

#### Quick check: JWT

*Label: Check · JWT · Chapter 8, slide 11 of 53 · quick check · id `ch8:check-jwt`*

**Question:** An attacker copies bsmith's JWT from a request but does not know the server's secret. What can the attacker do with the token alone?

- **A.** Recover the secret from the signature
- **B.** Nothing: the payload is encrypted
- **C.** Change the username to jwhite and use it
- **D.** Read the payload, `{"username":"bsmith"}`  (correct)

**Answer:** D. Read the payload, `{"username":"bsmith"}`

**Why:** The payload is only base64 encoded, so anyone can decode it. Changing it breaks the signature, and the secret cannot be worked back out of an HMAC.

**Why not the others:**
- A: HMAC SHA256 is one-way; the signature does not give the secret away.
- B: Base64 is an encoding, not encryption; no key is needed to read it.
- C: A changed payload no longer matches the signature, so the server rejects it.

**Hint:** Base64 is an encoding.

*Source: book activity 8.2.4*

#### jwt-simple: encode, and a decode that throws

*Label: Tokens · Chapter 8, slide 12 of 53 · teaching slide · id `ch8:jwt-simple`*

In Node, the `jwt-simple` module (`npm install jwt-simple`) does the work. `jwt.encode(payload, secret)` returns the token string. `jwt.decode(token, secret)` checks the signature and returns the payload object.

The part to remember is what decode does with a bad token: it does not return `null` or `false`, it **throws**. A changed token gives "Signature verification failed"; a string that is not three parts, such as `"jwhite"`, gives "Not enough or too many segments"; `undefined` gives "No token supplied". That is why every server below wraps `decode` in try and catch.

The same payload and secret give the same token every time.

**Interactive model (described, since it runs only in the app):** Live Node rows with jwt-simple: token for bsmith; decode returns { username: "bsmith" }; same payload and secret give the same token (true); changed last character throws Signature verification failed; "jwhite" throws Not enough or too many segments; undefined throws No token supplied; wrong secret throws Signature verification failed.

**Remember:** jwt.encode(payload, secret) returns the token; jwt.decode(token, secret) returns the payload or throws, never returns null.

#### A server that hands out tokens

*Label: Tokens · Chapter 8, slide 13 of 53 · teaching slide · id `ch8:jwt-server`*

Two routes under `/api`. `POST /api/auth` reads a form-encoded username and password; for bsmith and pass it answers 200 with `{"token": ...}`, for anything else 401 `{"error":"Bad username/password"}`.

`GET /api/status` expects the token in an **X-Auth** header. No header: 401 "Missing X-Auth header". A header that fails decode: 401 "Invalid JWT", even a plain username like `X-Auth: jwhite`. A good token: 200 and bsmith's status.

Can "Working hard!" ever be sent? Only for a valid token with another username, and `/auth` only ever signs bsmith.

**Interactive model (described, since it runs only in the app):** Live Express panel (book Figure 8.2.2): POST /api/auth bsmith/pass 200 {"token":"eyJ...yuHqmPCs..."}; bmsith/opensesame 401 {"error":"Bad username/password"}; GET /api/status without X-Auth 401 Missing X-Auth header; X-Auth: jwhite 401 Invalid JWT; bsmith token 200 {"status":"Enjoying a beautiful day!"}.

**Remember:** Bad login: 401, not 404. Missing X-Auth: 401 Missing X-Auth header. Anything decode rejects: 401 Invalid JWT. Good token: 200.

#### Quick check: Tokens in a server

*Label: Check · Tokens in a server · Chapter 8, slide 14 of 53 · quick check · id `ch8:check-jwt-server`*

**Question:** The server above receives `POST /api/auth` with `username=bmsith&password=opensesame`. What status code comes back?

- **A.** 401  (correct)
- **B.** 200
- **C.** 404
- **D.** 400

**Answer:** A. 401

**Why:** Anything other than bsmith with pass takes the else branch: 401 with "Bad username/password".

**Why not the others:**
- B: 200 needs exactly bsmith and pass; here both are wrong.
- C: The route exists and runs; a failed login is unauthorized, not "not found".
- D: The body is well formed; the route itself chooses 401.

**Hint:** Which branch does the if take?

*Source: book activity 8.2.5*

#### Keeping the token in localStorage

*Label: Tokens · Chapter 8, slide 15 of 53 · teaching slide · id `ch8:token-storage`*

The browser needs somewhere to keep the token between requests. `window.localStorage` stores strings per site and keeps them across reloads and tabs.

This page talks to a different server from the one above: the **users API**, whose api/users.js keeps users in MongoDB. Its `GET /api/status` sends an **array** with every user's username and status, which is why the page loops over `users`, one `<li>` each. The token server above sends one object, `{status: ...}`, for the caller alone.

`login()` POSTs the username and password to `/api/auth`; only if the response is ok does `setItem("token", ...)` store the token. A failed login stores nothing. `displayStatus()` reads it back with `getItem("token")` and sends it in the X-Auth header.

Log in, get the status, then log out (`removeItem`) and ask again. One surprise: with no token stored, `getItem` returns `null`, and the header carries the four letters `null`, so the answer is "Invalid JWT", not "Missing X-Auth header".

**Interactive model (described, since it runs only in the app):** Live page + users API server (its /api/status sends an array of every user) with a Storage line: login() POSTs bsmith/pass form-encoded to /api/auth and setItem stores the token; displayStatus() getItem, GET /api/status with X-Auth, lists bsmith, jwhite, ablack with statuses; after Logout (removeItem) the header sends the text null and the server answers 401 Invalid JWT, so the list does not change.

**Remember:** setItem stores the token only after an ok login; getItem returns it (or null); removeItem logs the user out as far as the API is concerned.

#### Practice from the book

*Label: Practice · Tokens · Chapter 8, slide 16 of 53 · practice launcher · id `ch8:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N3, W8-N5.

### 8.3 Password hashing

#### Never store the password

*Label: Password hashing · Chapter 8, slide 17 of 53 · teaching slide · id `ch8:never-store`*

Now the server checks passwords against a database. If it stores them as typed and the database leaks, every account is gone, and since people reuse passwords, their accounts elsewhere too. Encrypting them does not help: encryption is reversible by design, and the key has to sit on the same server, so a breach that gets the data usually gets the key.

Store a **cryptographic hash** instead: a function that turns text of any length into a fixed-length **digest**, and cannot be run backwards. Type below. The MD5 digest is always 32 hex characters, SHA-1 always 40, and changing one letter changes everything. Different inputs with the same digest can exist (a collision), and attackers can still guess.

**Interactive model (described, since it runs only in the app):** Hash model: typed password gives its MD5 (32 hex) and SHA-1 (40 hex); password MD5 5f4dcc3b5aa765d61d8327deb882cf99, Password MD5 dc647eb65e6711e155375218212b3964.

**Remember:** Store a hash, never the password or an encryption of it: any length in, fixed length out, one-way, and one changed character changes the whole digest.

#### Checking a login without the password

*Label: Password hashing · Chapter 8, slide 18 of 53 · teaching slide · id `ch8:hash-login`*

If the database holds only hashes, how does login work? The server hashes the password the user just typed and compares that hash with the stored one. Equal hashes mean the right password; the real password is never stored and never needed.

Step through pgreen's account. The hashes here are short made-up stand-ins, so the idea stays visible. Note the second attempt: `OpenSesame` differs from `opensesame` only in case, and its hash is completely different.

**Step through** (3 steps):
1. Shows: Database | username | passhash |
|---|---|
| bsmith | `F993GH93F1` |
| jwhite | `83B8F2EE48` |
| ablack | `49A8EF48D3` |
| pgreen | `BC029G8A38` | New user pgreen: `opensesame` → hash → `BC029G8A38` → stored A new user pgreen signs up with `opensesame`. Only its hash goes into the database.
2. Shows: Database | username | passhash |
|---|---|
| bsmith | `F993GH93F1` |
| jwhite | `83B8F2EE48` |
| ablack | `49A8EF48D3` |
| pgreen | `BC029G8A38` | Login pgreen: `OpenSesame` → hash → `75EE39FA90` ≠ `BC029G8A38` **denied** pgreen logs in with `OpenSesame`. Its hash does not match the stored one, so the login is denied.
3. Shows: Database | username | passhash |
|---|---|
| bsmith | `F993GH93F1` |
| jwhite | `83B8F2EE48` |
| ablack | `49A8EF48D3` |
| pgreen | `BC029G8A38` | Login pgreen: `opensesame` → hash → `BC029G8A38` = `BC029G8A38` **allowed** pgreen logs in with `opensesame`. The hashes match, so the user typed the correct password.

**Interactive model (described, since it runs only in the app):** Three-step player of login by hash compare (illustrative hashes): pgreen stored as BC029G8A38; OpenSesame hashes to 75EE39FA90, not equal, denied; opensesame hashes to BC029G8A38, equal, allowed.

**Remember:** At login the server hashes the attempt and compares hashes; equal hashes mean the correct password.

#### Dictionary attacks and salt

*Label: Password hashing · Chapter 8, slide 19 of 53 · teaching slide · id `ch8:salt`*

A stolen table of hashes cannot be reversed, but it can be guessed. A **dictionary attack** hashes likely passwords (words, names, leaked lists) and looks for matching hashes. Attackers **precompute** those tables once and reuse them on every leak.

A **salt** is a random string added to each password before hashing, so two users with the same password get different hashes. A precomputed table is useless; the attacker needs a new table per salt. The salt is not a secret: it is stored with the hash in the database.

LinkedIn, 2012: 6.5 million unsalted SHA-1 hashes leaked and over 60% of the unique passwords were cracked. Because only hashes are stored, a site cannot tell you a lost password; it can only reset it.

**Interactive model (described, since it runs only in the app):** Salt figure: jwhite and pgreen both use opensesame; unsalted SHA-1 hashes are identical and a precomputed table cracks both; with salts Xp7q2W and mR4tLc the SHA-1 of salt + password differ.

**Remember:** A dictionary attack hashes likely passwords and matches them; a random salt per password, stored with the hash, defeats precomputed tables.

#### Strong passwords

*Label: Password hashing · Chapter 8, slide 20 of 53 · teaching slide · id `ch8:strong-passwords`*

Salt slows an attacker down; it does not stop a dictionary from containing your password. A **strong password** is one that is unlikely to be in the attacker's dictionary at all.

It has no dictionary or web words, mixes upper and lower case letters and digits (punctuation helps), is at least 10 characters long, has never been used before on any site, and avoids the popular patterns: a capital first letter, 2 to 4 digits at the end, or a `!` at the end.

**On the board:**

| Password | Verdict | Why |
|---|---|---|
| `fiBPs03!5a` | strong | 10 characters, mixed case, digits, punctuation, no words |
| `PurpleRain` | weak | two dictionary words, capital first letters |
| `qwertyuiop` | weak | a keyboard row: in every dictionary |
| `qwerty123!` | weak | common word, digits and ! at the end |

Among weak passwords, some are less weak

| `abcdef` | letters only |
|---|---|
| `abc123` | a very common pattern |
| `abc%@#` | the strongest of the three: punctuation is rarely guessed |

**Remember:** Strong: no dictionary words, mixed case and digits (plus punctuation), at least 10 characters, never reused, no common pattern.

#### Quick check: Salt

*Label: Check · Salt · Chapter 8, slide 21 of 53 · quick check · id `ch8:check-salt`*

**Question:** A site stores a salted hash for every password. Where is each user's salt kept?

- **A.** Only in the user's browser
- **B.** In the database, next to the hash  (correct)
- **C.** Nowhere: it is thrown away after hashing
- **D.** In a secret file the database cannot see

**Answer:** B. In the database, next to the hash

**Why:** The server needs the same salt again at every login to hash the attempt, so it is stored with the hash. Its job is to make equal passwords hash differently, not to be secret.

**Why not the others:**
- A: The salt is created and used on the server; the browser never sees it.
- C: Without the salt the server could not reproduce the hash at login.
- D: Hiding it is not needed; a salt defeats precomputed tables even when it is known.

**Hint:** What does the server need at the next login?

*Source: book activity 8.3.3*

#### bcrypt: slow on purpose

*Label: Password hashing · Chapter 8, slide 22 of 53 · teaching slide · id `ch8:bcrypt`*

MD5 and SHA-1 are fast and have known weaknesses. Password storage wants functions that are **slow on purpose**, such as bcrypt, scrypt or PBKDF2, so every guess costs the attacker time. In Node: `npm install bcryptjs`.

`bcrypt.hashSync(password, 10)` returns 60 characters that already hold everything: the algorithm, the **cost factor** 10, a 22-character salt and a 31-character digest. A new random salt each call means the same password hashes differently every time, which is why `bcrypt.compareSync(password, hash)`, which returns true or false, needs nothing else. Never compare two hashSync results with `===`.

Each +1 in cost doubles the time. bcryptjs now writes `$2b$`; older hashes show `$2a$`; both verify.

**On the board:**

$2a$10$33M.4Zn7R7k3jHOISHxCe.yUqI4vl9mv4/oeiLuhHDQZcfySVg6wC

algorithmcostsalt (22)digest (31)

Time per hash with bcryptjs 3.0.3 on one laptop: cost 4, 3 ms; 8, 35 ms; 10, 142 ms; 12, 557 ms.

**Interactive model (described, since it runs only in the app):** Live Node rows with bcryptjs 3: hashSync("opensesame", 10) is a 60-character $2b$10$ string, different on every call; compareSync("opensesame", hash) true; compareSync("OpenSesame", hash) false; the book's $2a$10$33M... hash still verifies opensesame (true); hash === a second hashSync result is false.

**Remember:** hashSync(pw, cost) gives a different 60-character $2a$/$2b$ string each call; compareSync(pw, hash) gives true or false; a higher cost takes more time.

#### Hashing inside the users API

*Label: Password hashing · Chapter 8, slide 23 of 53 · teaching slide · id `ch8:hash-api`*

The users API puts it together, with users in MongoDB. `POST /api/user` adds a user and stores `bcrypt.hashSync(req.body.password, 10)`, never the password. Missing username or password: 418.

`POST /api/auth` finds the user by name. Not found: 401 "Bad username". Found, and `compareSync` true: a JWT. Found but false: 401 "Bad password". So adding a user calls hashSync and logging in calls compareSync.

Send the requests in order. Watch the password field in the database: pgreen's holds a `$2b$10$` hash.

**Interactive model (described, since it runs only in the app):** Live users API with bcrypt (urlencoded): POST /api/user pgreen/opensesame/Hiking 201 and the database stores a $2b$10$ hash; username only 418 Missing username and/or password; /api/auth pgreen/OpenSesame 401 Bad password; pgreen/opensesame 200 token; pgren 401 Bad username; GET /api/status with pgreen's token 200 list of usernames and statuses.

**Remember:** POST /api/user stores hashSync(password, 10); POST /api/auth answers 401 Bad username, 401 Bad password, or 200 with a token after compareSync.

#### Practice from the book

*Label: Practice · Password hashing · Chapter 8, slide 24 of 53 · practice launcher · id `ch8:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N9.

### 8.4 Message Board: back end

#### The back end: server.js, db.js, the model

*Label: Message Board: back end · Chapter 8, slide 25 of 53 · teaching slide · id `ch8:server-project`*

The back end is a Node project made with `npm init -y` and `npm install express morgan cors mongoose`. Three middleware lines run in order: `express.json()` fills `req.body` from JSON, `morgan("dev")` logs each request, `cors()` lets a page from another origin read the answers. Then one router takes everything under `/api/messages`, on port 8000.

db.js connects to the database `message_db`; models/message.js says a message needs `username` and `text`, and `posted` defaults to now.

Send the requests: a field not in the schema is dropped silently; a missing text is a 400; and a form-encoded body is never parsed, because only `express.json` is installed.

**Interactive model (described, since it runs only in the app):** Live Message Board server (express.json, morgan dev, cors, router at /api/messages, Database view): POST JSON sam/Free couch! 201 with _id, posted, __v; extra likes field dropped; missing text 400 ValidationError Path `text` is required; form-encoded POST 400 both fields required (req.body undefined); GET /api/messages 200 newest first.

**Remember:** server.js: express.json, morgan, cors, then the router at /api/messages on port 8000; db.js connects to message_db; the schema requires username and text.

#### Why the server needs cors()

*Label: Message Board: back end · Chapter 8, slide 26 of 53 · teaching slide · id `ch8:why-cors`*

The React page and the API live on different **origins**: the page on the client's dev server (Parcel uses port 1234), the API on port 8000. A browser lets a page read an answer from another origin only if the answer says so, with an `Access-Control-Allow-Origin` header. `cors()` adds `Access-Control-Allow-Origin: *` to every reply.

Beyond the textbook, checked in Chromium without `cors()`: a GET still reaches the server and runs, but the browser hides the answer and `fetch` fails with "Failed to fetch". A JSON POST, a PUT or a DELETE is worse: the browser first sends an `OPTIONS` request (a **preflight**) to ask permission, it fails, and the real request is never sent.

**On the board:**

| From the page at :1234 | with cors() | without cors() |
|---|---|---|
| `GET /api/messages` | 200, page reads the array | server runs it; browser blocks the answer |
| `POST` with JSON | OPTIONS 204, then POST 201 | OPTIONS fails; POST never sent |
| `DELETE /api/messages/:id` | OPTIONS 204, then DELETE 204 | OPTIONS fails; DELETE never sent |

The panels on these slides do not enforce CORS; this table is what a real browser does.

**Remember:** cors() lets the React page on another origin read the API; without it the browser hides GET answers and blocks JSON POST, PUT and DELETE at the preflight.

#### The five routes

*Label: Message Board: back end · Chapter 8, slide 27 of 53 · teaching slide · id `ch8:five-routes`*

api/messages.js holds the whole API. The router is mounted at `/api/messages`, so its `"/"` is `/api/messages` and its `"/:id"` is `/api/messages/:id`. The id goes in the path: `/api/messages/627d...`, not `?id=`.

Send each request and read the status. An **absent** id that is well formed (24 hex characters) gets 404 "Not Found"; a **malformed** id like `abc` cannot even be cast to an ObjectId, so the catch sends 400. A good POST answers 201 with the saved document, a good PUT or DELETE 204 with an empty body.

Read the last request too: with `?id=` no route matches, and Express answers 404 "Cannot DELETE /api/messages".

**Interactive model (described, since it runs only in the app):** Sequence panel of the five routes: GET list 200; GET existing id 200; GET absent well-formed id 404 Not Found; GET /abc 400 CastError; POST 201; PUT existing 204; PUT absent 404; PUT text "" 400; DELETE existing 204; DELETE ?id= 404 Cannot DELETE /api/messages.

**Remember:** GET list 200; GET one 200, 404 absent, 400 malformed; POST 201 or 400; PUT 204, 404 or 400; DELETE 204 or 400. The id is part of the path.

#### Deleting what is not there

*Label: Message Board: back end · Chapter 8, slide 28 of 53 · teaching slide · id `ch8:delete-bug`*

The GET route answers 404 for an id no message has. Does the DELETE route? Guess, then send the other requests too, including deleting the same message twice.

**Interactive model (described, since it runs only in the app):** Express panel (guess first) on the printed DELETE route: DELETE of absent id 627d2e50fc4ebd4933877aae answers 204 because deleteOne returns deletedCount, not matchedCount; GET of that id answers 404; deleting an existing message twice gives 204 both times.

**Remember:** deleteOne reports deletedCount, not matchedCount, so the printed DELETE route answers 204 even for a missing id.

#### Callbacks then, await now

*Label: Message Board: back end · Chapter 8, slide 29 of 53 · teaching slide · id `ch8:callbacks-await`*

The routes as printed pass **callbacks** to Mongoose; the panels run the same routes with `async` and `await`. An exam booklet may print either, so read both fluently. Hover each piece to see its twin.

The query is the same: `Message.find().sort("-posted")`. The callback's first argument, `err`, and its `if (err)` branch become the `catch` block. Its second argument, `messages`, is the value `await` returns. The else branch is simply the next line after the await. And the callback's plain function becomes an `async` one.

The printed callbacks run on Mongoose 6; Mongoose 7 and later reject them, which is why the panels use await. The answers are identical.

**On the board:**

As printed (callback)

As run here (await)

**Interactive model (described, since it runs only in the app):** Two code views: the printed callback GET route and its async/await twin; hovering linked phrases lights err/if(err) with catch, messages with the awaited value, function with async function.

**Remember:** Callback (err, result) maps to try/await/catch: err is the catch, result is what await returns; Mongoose 7 and later reject callbacks.

#### Quick check: The web API

*Label: Check · The web API · Chapter 8, slide 30 of 53 · quick check · id `ch8:check-routes`*

**Question:** Which request deletes the message with id `627d2e50fc4ebd4933877aae`?

- **A.** `POST /api/messages/627d2e50fc4ebd4933877aae`
- **B.** `DELETE /api/messages?id=627d2e50fc4ebd4933877aae`
- **C.** `DELETE /api/messages/:id/627d2e50fc4ebd4933877aae`
- **D.** `DELETE /api/messages/627d2e50fc4ebd4933877aae`  (correct)

**Answer:** D. `DELETE /api/messages/627d2e50fc4ebd4933877aae`

**Why:** The route is `router.delete("/:id")` under `/api/messages`, so the id replaces `:id` in the path.

**Why not the others:**
- A: POST to an id matches no route; deleting needs the DELETE method.
- B: A query string is not part of the path; no DELETE route matches `/api/messages`, so Express answers 404.
- C: `:id` is a placeholder in the route, never typed in the URL; this path has one segment too many.

**Hint:** Where does :id sit in the route?

*Source: book activity 8.4.4*

#### Practice from the book

*Label: Practice · Message Board: back end · Chapter 8, slide 31 of 53 · practice launcher · id `ch8:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N13, W8-N14.

### 8.5 Message Board: front end

#### The front end: three entry files

*Label: Message Board: front end · Chapter 8, slide 32 of 53 · teaching slide · id `ch8:client-project`*

The client is its own project, `mern-client`, bundled by Parcel. Three files start it. `public/index.html` links the Bootstrap CSS and has the empty `<div id="root">`. `src/index.js` sets TimeAgo's English locale and renders `<App/>` inside `StrictMode` and `BrowserRouter`. `src/App.js` draws the Header on every screen and maps three paths to three components.

So which file does what is a fair question: the CSS link is in index.html, BrowserRouter and TimeAgo in index.js, the Routes in App.js. Router and Bootstrap are tools here: read them, no need to memorise their options. An unknown path such as `/foo` shows the Header and nothing below it.

**On the board:**

```
mern-client/
├── package.json        parcel, react-bootstrap, react-router-dom@6, ...
├── public/
│   └── index.html      Bootstrap CSS link, <div id="root">
└── src/
    ├── index.js        TimeAgo locale, StrictMode, BrowserRouter
    ├── App.js          Header + three Routes    ├── MessageApi.js   every fetch to the server
    └── components/
        ├── Header.js       title, Add Message button
        ├── MessageList.js  messages, isLoading; loads; deletes
        ├── Message.js      one card: X, ✎, text, user, time
        ├── AddMessage.js   empty form; Add posts
        └── EditMessage.js  filled form; Save puts
```

src/App.js (the component)

```
function App() {
   return (
      <Container className="mt-3">
         <Header />
         <Routes>
            <Route path="/" element={<MessageList />} />            <Route path="/add" element={<AddMessage />} />            <Route path="/edit/:messageId" element={<EditMessage />} />         </Routes>
      </Container>
   );
}
```

**Remember:** index.html: Bootstrap CSS and #root; index.js: TimeAgo, StrictMode, BrowserRouter; App.js: Header and Routes / MessageList, /add AddMessage, /edit/:messageId EditMessage.

#### MessageApi: the only door to the server

*Label: Message Board: front end · Chapter 8, slide 33 of 53 · teaching slide · id `ch8:message-api`*

No component calls `fetch` itself. Every request goes through `MessageApi.js`, five async functions around one `apiEndpoint`. Three of them take an id: `getMessage`, `editMessage`, `deleteMessage`. `getMessage("abc")` fetches `http://localhost:8000/api/messages/abc`.

Read the pattern once and you know all five: if `response.ok`, return the data; else `console.log(response)` and return `null`. A 400 or 404 never throws, so the caller cannot tell unless it checks for null, and no caller does. Only a request that gets no answer at all throws ("Failed to fetch").

One oddity: the write functions return `response.body`, a stream, not the saved message. Nothing uses it.

**On the board:**

| Function | Request | Returns when ok |
|---|---|---|
| `getMessages()` | GET apiEndpoint | the array |
| `getMessage(messageId)` | GET apiEndpoint/id | the message object |
| `addMessage(message)` | POST, JSON body | `response.body` |
| `editMessage(messageId, messagePart)` | PUT apiEndpoint/id, JSON | `response.body` |
| `deleteMessage(messageId)` | DELETE apiEndpoint/id | `response.body` |
| Any non-2xx status: `console.log(response)`, return `null`. No throw. |   |   |

```
async function getMessage(messageId) {
   const response = await fetch(`${apiEndpoint}/${messageId}`);
   if (response.ok) {
      return response.json();   }
   else {
      console.log(response);
      return null;   }}
```

**Remember:** MessageApi wraps every fetch; ok returns the data, anything else logs and returns null without throwing; getMessage, editMessage and deleteMessage take the id.

#### Quick check: MessageApi

*Label: Check · MessageApi · Chapter 8, slide 34 of 53 · quick check · id `ch8:check-message-api`*

**Question:** Which MessageApi function is called without a message id?

- **A.** `getMessage`
- **B.** `deleteMessage`
- **C.** `addMessage`  (correct)
- **D.** `editMessage`

**Answer:** C. `addMessage`

**Why:** A new message has no id yet: MongoDB creates `_id` when it is saved. addMessage POSTs to the bare endpoint.

**Why not the others:**
- A: getMessage(messageId) loads one message for the edit form.
- B: deleteMessage(messageId) puts the id in the DELETE path.
- D: editMessage(messageId, messagePart) puts the id in the PUT path.

**Hint:** Which message has no _id yet?

*Source: book activity 8.5.4*

#### Loading the list

*Label: Message Board: front end · Chapter 8, slide 35 of 53 · teaching slide · id `ch8:load-list`*

Open `/`. MessageList starts with `messages = []` and `isLoading = true`, so the first render shows only the spinner. After that render the effect with `[]` calls `getMessages()`, which sends `GET /api/messages`.

When the array arrives, `setMessages` and `setIsLoading(false)` cause a new render, and one Message card per document replaces the spinner, newest first.

Look at the log: in development, StrictMode runs every effect twice, so each visit sends two GETs. A production build sends one.

**Interactive model (described, since it runs only in the app):** Message Board booklet on MessageList: first render shows the spinner (messages [], isLoading true), the [] effect sends GET /api/messages (twice in development StrictMode), then cards appear newest first: Anyone need a ride? (bookkid223, 5 minutes ago), Looking for a roommate. (jojo, 6 hours ago).

**Remember:** MessageList renders the spinner first (isLoading true), the [] effect loads the array, and setIsLoading(false) swaps in the cards, newest first.

#### One card

*Label: Message Board: front end · Chapter 8, slide 36 of 53 · teaching slide · id `ch8:one-card`*

Each card is a **Message** component with two props: `value`, the message object, and `delete`, a function from MessageList. It shows the text, a ✎ link to `/edit/` plus the id, an X button, and a footer with the username and the time, which `ReactTimeAgo` turns into "5 minutes ago".

The X does not hide anything itself. Its `onClick` calls `deleteMessage(message._id)`, and `deleteMessage` here is only the local name for `props.delete`, which is MessageList's `deleteFromList`. Two different functions share the name: this one, and MessageApi's. Clicking ✎ changes the path to `/edit/627d...`.

**On the board:**

```
function Message(props) {
   const message = props.value;
   const deleteMessage = props.delete;   const editRoute = `/edit/${message._id}`;   return (
      <Card className="mb-3">
         <Card.Body>
            <CloseButton className="float-end"
               onClick={() => deleteMessage(message._id)} />            <Link to={editRoute} className="float-end">&#x270E;</Link>            {message.text}
         </Card.Body>
         <Card.Footer className="text-muted">
            {message.username}
            <ReactTimeAgo className="float-end"
               date={new Date(message.posted)} locale="en-US" />
         </Card.Footer>
      </Card>
   );
}
```

**Remember:** Message gets value (the message) and delete (MessageList's deleteFromList); X calls it with message._id; ✎ links to /edit/.

#### Deleting a message

*Label: Message Board: front end · Chapter 8, slide 37 of 53 · teaching slide · id `ch8:deleting`*

Click the X on the first card. Message calls `props.delete`, which is `deleteFromList`. It calls `deleteMessage(messageId)` without `await`, and in the same moment filters the card out of state.

So the screen does not wait for the server. The card is gone in the next render, while the DELETE is still on its way. If the server refuses, nothing tells the user; the card simply comes back the next time the list loads.

**Interactive model (described, since it runs only in the app):** Booklet: clicking X on a card calls deleteFromList, which sends DELETE /api/messages/<id> without await and removes the card from state at once; the server answers 204.

**Remember:** deleteFromList sends the DELETE without await and removes the card from state at once; a failed DELETE shows nothing until the list reloads.

#### Adding a message

*Label: Message Board: front end · Chapter 8, slide 38 of 53 · teaching slide · id `ch8:adding`*

Click Add Message: the path becomes `/add` and AddMessage shows an empty form; no request yet. Each keystroke runs `handleChange`, which copies `inputs` with the spread and sets one field: a **controlled** form.

Type a username and a message, then click Add. `handleSubmit` stops the browser's own submit, renames `messageText` to `text` for the API, awaits `addMessage` (POST, 201) and then navigates to `/`. MessageList mounts again, loads again, and the new card is first.

**Interactive model (described, since it runs only in the app):** Booklet: Add Message goes to /add (no request); typing updates inputs; Add sends POST /api/messages with {"username","text"} (201), then navigate("/") reloads the list with the new card first.

**Remember:** AddMessage keeps inputs {username, messageText}; submit builds {username, text}, awaits addMessage (POST 201), then navigate("/") reloads the list.

#### Clicking Add with nothing typed

*Label: Message Board: front end · Chapter 8, slide 39 of 53 · teaching slide · id `ch8:add-empty`*

The form has no checks of its own. What happens when both boxes are empty and the user clicks Add? Guess, then click it and watch the Network row and the sequence.

Follow the chain the same way as before: what `handleSubmit` builds, what the server says to it, what `addMessage` returns, and what runs after the `await`.

**Interactive model (described, since it runs only in the app):** Booklet on /add (guess first): Add with both boxes empty sends POST {"username":"","text":""}, the server answers 400 ValidationError, addMessage logs and returns null, and the app still navigates to / with no new card and no error shown.

**Remember:** Add with empty fields still POSTs, gets 400, and navigates home with no message shown; guarding needs if (inputs.username && inputs.messageText).

#### Editing a message

*Label: Message Board: front end · Chapter 8, slide 40 of 53 · teaching slide · id `ch8:editing`*

Click ✎ on a card. The path becomes `/edit/` plus its id, and `useParams()` reads `messageId` from the `/edit/:messageId` route in App.js.

The form first renders empty. Then the effect on `[messageId]` sends `GET /api/messages/` plus the id, and only when the message arrives does `setInputs` fill the boxes. That is the moment EditMessage calls setInputs.

The buttons differ from AddMessage only in the label: **Save**. Save sends a PUT even when nothing changed (204), then goes home. Cancel sends nothing.

**Interactive model (described, since it runs only in the app):** Booklet: clicking the pencil opens /edit/<id>; the form renders empty, the [messageId] effect sends GET /api/messages/<id> and setInputs fills it; Save sends PUT (204) even with no changes, then navigates home; Cancel sends nothing.

**Remember:** EditMessage reads messageId with useParams, its [messageId] effect GETs the message and fills the form; Save always PUTs (204), then navigates home.

#### Quick check: Editing

*Label: Check · Editing · Chapter 8, slide 41 of 53 · quick check · id `ch8:check-edit`*

**Question:** When does EditMessage call `setInputs({ username: ..., messageText: ... })` with the message's values?

- **A.** Before the first render runs
- **B.** After the user clicks Save
- **C.** After the GET for the message returns  (correct)
- **D.** After the PUT returns 204

**Answer:** C. After the GET for the message returns

**Why:** The effect runs after the first render, awaits getMessage(messageId), and then calls setInputs with the loaded values.

**Why not the others:**
- A: The first render shows the empty initial state; effects run after rendering.
- B: Save calls editMessage and then goBack; it does not refill the form.
- D: After the PUT the component navigates home; it never sets inputs again.

**Hint:** What does the effect await?

*Source: book activity 8.6.3*

#### When the app breaks

*Label: Message Board: front end · Chapter 8, slide 42 of 53 · teaching slide · id `ch8:app-breaks`*

Three failures, three different screens. Pick each and watch.

**An absent id in the edit path.** The GET gets 404, `getMessage` returns `null`, and `message.username` throws a TypeError *inside the effect's async function*. That error does not reach React: the form just stays empty.

**The list request fails** (here the server answers 500). `setMessages(null)`, then the render calls `null.map`. An error *during rendering* unmounts the whole app: a blank page, Header included.

**The server is down.** `fetch` throws "Failed to fetch", `getAllMessages` stops before `setIsLoading(false)`, and the spinner turns forever.

**Interactive model (described, since it runs only in the app):** Booklet with three variants: /edit/<absent id> gets 404, getMessage returns null, message.username throws inside the async effect, form stays empty, page survives; list GET answering 500 makes setMessages(null) and null.map throws during render, blank page; server down makes fetch throw and the spinner stays forever.

**Remember:** Absent edit id: empty form, page survives (error in an async effect). Failed list GET: null.map during render blanks the page. Server down: spinner forever.

#### Practice from the book

*Label: Practice · Message Board: front end · Chapter 8, slide 43 of 53 · practice launcher · id `ch8:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N17, W8-N19, W8-N21.

### 8.6 Login for the board

#### Locking the writes

*Label: Login for the board · Chapter 8, slide 44 of 53 · teaching slide · id `ch8:lock-writes`*

Beyond the textbook, built only from its parts: put the chapter's login in front of the Message Board. Reading stays public; posting, editing and deleting need a token.

On the server, a User model and `api/users.js` (hashSync to register, compareSync and `jwt.encode` to log in) are mounted at `/api`, and a `checkToken` function runs **before** the POST, PUT and DELETE handlers: `router.post("/", checkToken, ...)`. It is middleware for one route: no header, 401 "Missing X-Auth header"; decode throws, 401 "Invalid JWT"; otherwise `next()`.

On the client, MessageApi gains `login()`, `logout()` and an X-Auth header on the three write calls; App gains `/login`.

**On the board:**

```
// Lets the request through only with a valid JWT in X-Auth
function checkToken(req, res, next) {
   const token = req.headers["x-auth"];
   if (!token) {      return res.status(401).json({ error: "Missing X-Auth header" });   }
   try {
      req.username = jwt.decode(token, secret).username;      next();   }
   catch (ex) {
      res.status(401).json({ error: "Invalid JWT" });   }
}
```

```
router.get("/", async function(req, res) { ...             // public
router.post("/", checkToken, async function(req, res) { ...router.put("/:id", checkToken, async function(req, res) { ...router.delete("/:id", checkToken, async function(req, res) { ...
```

**Remember:** checkToken runs before POST, PUT and DELETE only: no X-Auth gives 401 Missing X-Auth header, a token decode rejects gives 401 Invalid JWT, else next().

#### One header, five spellings

*Label: Login for the board · Chapter 8, slide 45 of 53 · teaching slide · id `ch8:token-line`*

Every write request now depends on one header line, and near misses are easy. Pick each request the client might send and read checkToken's answer.

Header names are case-insensitive, and Node lowercases them, so `X-Auth` and `x-auth` both arrive as `req.headers["x-auth"]`. A token in `Authorization` instead is simply missing. `Bearer` in front of it, or the text `null`, fails decode. A good token with an empty text passes the check and then fails the schema: 400, not 401.

Beyond the textbook, many apps spell the same idea with the jsonwebtoken module (`jwt.sign` makes, `jwt.verify` checks or throws) and the header `Authorization: Bearer <token>`. Read whichever spelling the booklet's own code uses.

On the server side the near miss is `req.headers["X-Auth"]` with capitals: always `undefined`, so every request would be "Missing".

**Interactive model (described, since it runs only in the app):** Express panel with checkToken on POST: X-Auth or x-auth with the good token 201; Authorization header 401 Missing X-Auth header; X-Auth: Bearer <token> 401 Invalid JWT; X-Auth: null 401 Invalid JWT; no header 401 Missing X-Auth header; good token with empty text passes checkToken then 400 ValidationError.

**Remember:** X-Auth and x-auth both work; Authorization is missing; "Bearer " or "null" is Invalid JWT; req.headers["X-Auth"] is always undefined.

#### Logging in, and a bad token

*Label: Login for the board · Chapter 8, slide 46 of 53 · teaching slide · id `ch8:login-board`*

Beyond the textbook: the board with login. Not logged in, click Add Message, fill both boxes and click Add. What does the server answer? Guess first, then open the Network row.

Then click Login and try sam with a wrong password, then with `opensesame`, and add again. Watch the Storage line and the `X-Auth` header on each write request; the database view shows sam's password as a bcrypt hash.

**Interactive model (described, since it runs only in the app):** Booklet of the board with login (guess first): not logged in, Add sends X-Auth: null and gets 401 Invalid JWT, back on the list with no new card; Login sam with a wrong password 401 Bad password and the Alert Bad username or password; sam/opensesame stores the token and Add then gets 201.

**Remember:** Not logged in, X-Auth carries the text null: 401 Invalid JWT and the client goes home quietly. A wrong password shows the Alert and stores nothing.

#### The login that sends the wrong body

*Label: Login for the board · Chapter 8, slide 47 of 53 · teaching slide · id `ch8:body-format`*

Why does the board's `login()` send JSON, when the earlier status page sent `new URLSearchParams(...)`? Because the Message Board server installs only `express.json()`.

Send the earlier, form-encoded login to this server. Nothing parses the body, so in Express 5 `req.body` stays `undefined`, `req.body.username` throws a TypeError, and the answer is a 500 error page, not a 401. The rule from Express still holds, now with consequences: the body format the client sends must match a parser the server installed.

In Express 4, `express.json()` leaves `req.body` as `{}` instead, so the same request finds no user and the route answers 401 "Bad username" (run with Express 4.22). On an exam, check which Express version the booklet's package.json lists, if it shows one.

**Interactive model (described, since it runs only in the app):** Express panel on the board server with only express.json: a form-encoded POST /api/auth leaves req.body undefined, req.body.username throws, 500 error page (in Express 4 req.body is {} and it answers 401 Bad username); the JSON login for sam/opensesame answers 200 with a token.

**Remember:** A form-encoded login sent to a server with only express.json(): in Express 5 req.body is undefined, req.body.username throws, 500; in Express 4 req.body is {} and the answer is 401 Bad username.

#### Quick check: The locked board

*Label: Check · The locked board · Chapter 8, slide 48 of 53 · quick check · id `ch8:check-login`*

**Question:** The token stored in the browser has one character changed. The user opens a message, edits it and clicks Save. Which requests reach MongoDB?

- **A.** The GET and the PUT
- **B.** Only the GET that fills the form  (correct)
- **C.** Only the PUT
- **D.** Neither: checkToken blocks both

**Answer:** B. Only the GET that fills the form

**Why:** GET routes have no checkToken, so the form loads. The PUT carries the changed token, decode throws, and checkToken answers 401 before the route runs.

**Why not the others:**
- A: The PUT stops at checkToken with 401 "Invalid JWT"; its handler never calls updateOne.
- C: The PUT is exactly the request that is blocked; the GET is public.
- D: checkToken sits only on POST, PUT and DELETE; reading stays public.

**Hint:** Which routes have checkToken in front of them?

*Source: login extension built from book parts (8.2 checkToken, 8.4 routes)*

#### Practice from the book

*Label: Practice · Login for the board · Chapter 8, slide 49 of 53 · practice launcher · id `ch8:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N23.

### 8.7 Mixed review

#### One click, nine hops

*Label: Mixed review · Chapter 8, slide 50 of 53 · teaching slide · id `ch8:one-click`*

A booklet question can start anywhere in this chain and ask for the next hop, or the one before. Read it top to bottom (screen to database) and bottom to top (which click made this request?).

Then change one fact and follow it through. Empty boxes: the chain stops at the schema with 400, and the last two hops still happen. Not logged in, on the locked board: it stops at checkToken with 401, and again the user lands on the list.

**On the board:**

1. **Screen**The user clicks **Add** on the /add form.
2. **AddMessage.js**The form's `onSubmit` runs `handleSubmit`: `preventDefault()`, then it builds `{username, text}` from `inputs`.
3. **MessageApi.js**`addMessage(message)` calls `fetch` with POST and a JSON body.
4. **Network**`POST /api/messages`, Content-Type application/json.
5. **server.js**`express.json()` fills `req.body`; morgan logs; cors adds its header; the router at `/api/messages` takes it.
6. **api/messages.js**`router.post("/")` runs `new Message(req.body)` and saves it.
7. **models/message.js + MongoDB**The schema checks username and text, adds `posted`; MongoDB stores the document; the route answers 201.
8. **AddMessage.js**`await addMessage` returns; `goBack()` calls `navigate("/")`.
9. **MessageList.js**The list mounts again, its effect sends `GET /api/messages`, and the new card appears first.

**Remember:** Click, handleSubmit, addMessage, POST, express.json, router.post, save, 201, navigate("/"), GET, new card: and the failures branch off without the client noticing.

#### The whole app on one page

*Label: Mixed review · Chapter 8, slide 51 of 53 · teaching slide · id `ch8:whole-app`*

Everything an exam booklet would print about this app, in one place. Before an exam, cover the right column and answer: which file holds the port? The database name? The required fields? The PUT route? Every fetch? The `/edit/:messageId` path? The `messages` state?

Answers: server.js, db.js, models/message.js, api/messages.js, MessageApi.js, App.js, MessageList.js.

**On the board:**

```
mern-server/
├── package.json
├── server.js
├── db.js
├── models/
│
└── api/
```

```
mern-client/
├── package.json
├── public/
│
└── src/
```

| Request | Success | Failure |
|---|---|---|
| `GET /api/messages` | 200, array, newest first | 400 database error |
| `GET /api/messages/:id` | 200, one message | 404 `Not Found` absent id; 400 malformed id |
| `POST /api/messages` | 201, the saved message | 400 ValidationError |
| `PUT /api/messages/:id` | 204, empty body | 404 absent id; 400 invalid |
| `DELETE /api/messages/:id` | 204, empty body | 400 malformed id; an absent id also gets 204 |

State: MessageList `messages`, `isLoading`; AddMessage and EditMessage `inputs`; Login `inputs`, `error`. Everything else is props, the URL or localStorage.

**Remember:** Port and middleware: server.js; database: db.js; schema: models/message.js; routes: api/messages.js; fetches: MessageApi.js; paths: App.js; state: the components.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 8, slide 52 of 53 · teaching slide · id `ch8:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| MERN layers and their jobs | One app, four layers |
| Third-party web API, API key, Weather API parameters | A server can be a client too |
| URLSearchParams, fetch, then, response.json, res.render | The weather route, step by step |
| fetch on 401, .catch that never answers | When the weather API misbehaves |
| Authentication, token flow, OpenID, OAuth | Who is asking? |
| JWT header, payload, signature, base64 | Inside a JSON Web Token |
| Tampering, secret key storage | Signed, not secret |
| jwt.encode, jwt.decode and its errors | jwt-simple: encode, and a decode that throws |
| /api/auth, /api/status, X-Auth, 401 | A server that hands out tokens |
| localStorage setItem, getItem, removeItem | Keeping the token in localStorage |
| Cryptographic hash, MD5, SHA-1, hash vs encrypt | Never store the password |
| Login by comparing hashes | Checking a login without the password |
| Dictionary attack, salt, LinkedIn 2012 | Dictionary attacks and salt |
| Strong passwords | Strong passwords |
| bcryptjs hashSync, compareSync, cost factor | bcrypt: slow on purpose |
| /api/user, /api/auth with hashes | Hashing inside the users API |
| server.js, db.js, Message model, express.json | The back end: server.js, db.js, the model |
| cors(), origins, preflight | Why the server needs cors() |
| The five routes and status codes | The five routes |
| deleteOne and the 204 bug | Deleting what is not there |
| Mongoose callbacks vs await | Callbacks then, await now |
| index.html, index.js, App.js, Routes | The front end: three entry files |
| MessageApi functions, null on error | MessageApi: the only door to the server |
| MessageList state, effect, spinner, StrictMode | Loading the list |
| Message props, ReactTimeAgo, edit link | One card |
| deleteFromList without await | Deleting a message |
| AddMessage, controlled form, navigate | Adding a message |
| Empty Add, the && guard | Clicking Add with nothing typed |
| EditMessage, useParams, [messageId] effect | Editing a message |
| Render error vs effect error, spinner forever | When the app breaks |
| checkToken on write routes | Locking the writes |
| Header name near misses, jsonwebtoken, Authorization: Bearer | One header, five spellings |
| Login component, bad token on the board | Logging in, and a bad token |
| Body format vs parser | The login that sends the wrong body |
| One action as a chain | One click, nine hops |

#### Finish

*Chapter 8, slide 53 of 53 · finish slide · id `ch8:finish`*

## Chapter 9: Exam-eve review

**Scope:** Exam-eve review of the SWE 363 final (chapters 4 to 8): how to read the exam booklet (screen, file structure, sequence diagram, code); JavaScript conversions, equality, truthy values, array and object methods, functions, strings, dates and exceptions; JSON and fetch (response.ok, what resolves and what rejects); React JSX, props, events, state, effects and forms; Node http, npm, semantic versioning and ES modules; Express routes, request data (query, body, params) and middleware order; MongoDB shell queries and updates; Mongoose return values, validation and updates; REST verbs and status codes; JWT tokens, headers and localStorage; password hashing with bcrypt; the MERN Message Board failure paths; and where the course textbook and running code disagree.

*Reading: Chapters 4 to 8 of this deck · 28 slides in the deck (3 quick checks), 13 book questions, sections: 0. Overview, 1. The booklet, 2. JavaScript, 3. React, 4. Node and Express, 5. MongoDB and REST, 6. Auth and MERN, 7. Textbook and code, 8. Mixed review*

**Key points of the chapter:**
- Read the booklet in the order the questions use it: screen, files, sequence diagram, then the code route by route, writing the status code next to every arrow.
- Everything from the URL or a form arrives as a string: `req.params.id === 7` is false for `/items/7`.
- fetch rejects only when no answer comes; a 404 or 400 resolves with `ok` false, and a 200 with `null` resolves too.
- `find()` gives an array (`[]` when nothing matches); `findOne()` and `findById()` give `null`; a malformed id throws a CastError.
- Express runs middleware and routes in the order they were added and stops at the first one that sends; without `next()` and without a reply the request hangs.
- A state setter asks for a new render; the variable keeps its old value until then. `[]` runs an effect once, `[x]` again when x changes.
- jwt-simple `decode` verifies and throws on a bad token; the payload is readable by anyone; bcrypt hashes differ every time and only `compareSync` checks them.

### 9.0 Overview

#### Chapters 4 to 8 on one screen per topic

*Label: SWE 363 · Exam-eve review · Chapter 9, slide 1 of 28 · title slide · id `review:start`*

This is the page for the last hour. Nothing here is new. Each screen squeezes one exam topic down to the rules that decide answers, the exact values worth memorising, and the places where careful students still lose the mark.

The final gives you one app you have never seen and asks 50 questions about it, so the first screen is about reading that booklet. Then come JavaScript, React, Node and Express, MongoDB and REST, and authentication with the full MERN app. A short screen lists where the course textbook and running code disagree, and three mixed questions close the review.

Read a screen, cover it, and say its rules out loud. If one will not come back, follow its "Go back to" links to the slide that teaches it in full. Three screens have a live panel: run it once, it takes seconds.

### 9.1 The booklet

#### Fifteen minutes with an app you have never seen

*Label: The booklet · Chapter 9, slide 2 of 28 · teaching slide · id `review:booklet`*

Every question points back to the booklet, and you keep it for the whole exam. So the 15 minutes are not for memorising: they are for building a map you can look things up in fast.

Read in the order the questions travel. The **screen** tells you what a user can do. The **file structure** tells you where each job lives. The **sequence diagram** tells you which request each action sends. Only then read the **code**, one route and one component at a time, and write in the margin what each one sends back when things go right and when they do not.

Most wrong answers on this exam come from the failure paths: the id that is not stored, the missing header, the empty form. Those are what the margin notes are for.

Go back to the whole Message Board, one click, every layer, the Music API loop

**On the board:**

| Read | Mark in the margin |
|---|---|
| **1 Screen** | Each button and form: which request it will send. What shows while loading, when the list is empty, after an error. |
| **2 Files** | Client or server. In `server.js`: the parsers (`express.json`, `urlencoded`), `cors()`, each mount path. The model: required fields, defaults. |
| **3 Sequence** | Next to every arrow: method, full path, the route line it hits, the status it returns. An arrow no route can match is a question. |
| **4 Code** | Per route: what is awaited, what is sent for `null` or an empty array, which branch sends which status. Per component: initial state, effect dependencies, what renders for `null`. |
| **Always** | Strings from `req.params`, `req.query` and forms; a missing `await`; header names (`X-Auth` or `Authorization: Bearer`); which routes sit behind the auth check. |

**Remember:** Screen, files, sequence, code. Write the status code beside every arrow and the null case beside every route.

### 9.2 JavaScript

#### Conversions, equality and truthy values

*Label: JavaScript · Chapter 9, slide 3 of 28 · teaching slide · id `review:js-convert`*

**`+`** joins as text the moment either side is a string, left to right; `-`, `*`, `/` and `%` turn strings into numbers. **`==`** converts before comparing, `===` never does, and `switch` uses `===`. Two strings compare letter by letter. **Falsy**: `0`, `""`, `NaN`, `undefined`, `null`, `false`; everything else is truthy, including `"0"`, `"false"` and `[]`. `&&` and `||` return one of their operands.

**Where marks go.** form values summed with `+=` (`["90","85"]` gives 4542.5 after `/ 2`); `if (x = "50")` assigns and is always true; the first true `else if` wins, so order decides; a `case` without `break` runs into the next one; `NaN === NaN` is false.

Go back to when + joins, == and ===, truthy and falsy, switch

**Interactive model (described, since it runs only in the app):** Rows panel: ten one-line JavaScript expressions on conversions, equality and truthy values, each with its result ("3" + 5 * 2 is "310", 1 + 2 + "3" is "33", "5" - 2 is 3, 3 == "3" true, 3 === "3" false, "2" < "12" false, null == 0 false, 0 || "none" is "none", 0 && "none" is 0, "false" is truthy). No controls besides Run.

**Remember:** One string turns + into joining; == converts, === does not; only six values are falsy.

#### Arrays and objects: changed in place, or new

*Label: JavaScript · Chapter 9, slide 4 of 28 · teaching slide · id `review:js-arrays`*

`push`, `pop`, `shift`, `unshift`, `splice` and `sort` **change the array**; `map`, `filter`, `slice` and `concat` **return a new one**. `push` returns the new length, `pop` the removed item, `splice` an array of removed items. `find` gives the first match or `undefined`. Arrays and objects are **shared**: a function that changes a property changes the caller's object; pointing the parameter at a new object does not. A `Map` uses `get`, `set`, `has` and `size` (no parentheses).

**Where marks go.** `sort()` with no function sorts as text; `map(x => { x * 2 })` has braces and no `return`, so every item is `undefined`; reading past the end gives `undefined`, not an error; `map["TX"] = ...` on a Map adds no entry.

Go back to add and remove, sorting, in place or new, copy or share, the Map object

**Interactive model (described, since it runs only in the app):** Rows panel: array methods and what they return (sort as text gives [21, 34, 4, 90]; with (a, b) => a - b numeric; push returns the new length 4; pop returns 6; splice(0, 2) returns [2, 4]; map with braces and no return gives [undefined, undefined]; find with no match is undefined; filter returns a new array [12, 8]).

**Remember:** Mutators change the array and return a length or the removed items; map and filter return a new array.

#### Functions, strings, dates and errors

*Label: JavaScript · Chapter 9, slide 5 of 28 · teaching slide · id `review:js-functions`*

Arguments go in by position: a missing one is `undefined`, an extra one is ignored, and a function without `return` returns `undefined`. A declaration can be called above its line; a function stored in a `let` cannot. An arrow with braces needs `return`. Strings never change in place: `replace` returns a new string and changes only the first match. In `try`, the lines after a throw are skipped, `catch` runs, then `finally` runs whatever happened.

**Where marks go.** months count from 0 (`new Date(2017, 12, 25)` is January 25, 2018); `getDay` is the weekday, `getDate` the day of the month; `substring(3, 6)` stops before index 6 while `substr(3, 6)` takes six letters; with no `catch`, `finally` runs and then the program stops.

Go back to calling a function, three function forms, strings, dates, finally and order

**On the board:**

| Code | Result |
|---|---|
| `function f(a, b) { return a + b; } f(2)` | `NaN` (2 + undefined) |
| `const sq = (x) => { x * x }; sq(3)` | `undefined` |
| `"I am Spartacus!".replace("spart", "mart")` | unchanged: case differs |
| `"As you wish.".substring(3, 6)` | `"you"` |
| `new Date(2016, 0, 30).getDay()` | `6` (Saturday) |
| `Math.floor(Math.random() * 10)` | 0 to 9, never 10 |
| `try { throw x } catch { A } finally { B } C` | A, B, C |
| `try { throw x } finally { B } C` | B, then the program stops |

**Remember:** Missing argument or missing return gives undefined; strings return new values; finally always runs.

#### Practice from the book

*Label: Practice · JavaScript · Chapter 9, slide 6 of 28 · practice launcher · id `review:practice-s2`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N1, R-N2.

### 9.3 React

#### JSON and fetch: what counts as failure

*Label: React · Chapter 9, slide 7 of 28 · teaching slide · id `review:json-fetch`*

JSON names are double-quoted; no trailing commas, no single quotes. `fetch` returns a promise of a Response and **rejects only when no answer comes** (server down). `response.ok` is true for 200 to 299. `response.json()` is a promise too, so it needs `await`. A POST or PUT needs `method`, the header `Content-Type: application/json` and `body: JSON.stringify(obj)`.

**Where marks go.** a try/catch alone misses a 404; 200 with `null` resolves, and `song.title` then throws in the client; `response.json()` on a 204 throws; without the header `req.body` is `undefined`; `JSON.stringify` drops `undefined` and functions.

Go back to strict JSON, what stringify drops, fetch POST, response.ok

**On the board:**

| Server answers | fetch | `ok` | `await response.json()` |
|---|---|---|---|
| 200 + JSON array | resolves | true | the array |
| 200 + `null` | resolves | true | `null` |
| 201 + the new item | resolves | true | the item, with `_id` |
| 204, no body | resolves | true | throws |
| 404 `Not Found` (text) | resolves | false | throws (not JSON) |
| 400 + JSON error | resolves | false | the error object |
| 401 + JSON error | resolves | false | the error object |
| no answer at all | **rejects** | none | never reached |

**Remember:** fetch resolves for every HTTP status; check response.ok, then parse only a body that exists.

#### JSX, props and events

*Label: React · Chapter 9, slide 8 of 28 · teaching slide · id `review:react-jsx`*

Values go in `{ }`; use `className` and `htmlFor`; every tag closes (`<br />`); one parent element or a fragment. Component names start with a capital. Attributes become one **props** object: `rating="3"` is a string, `rating={3}` a number, and a missing prop is `undefined`. An event prop takes a **function**: `onClick={add}`, or `onClick={() => add(5)}` to pass an argument. `cond && <p>` renders the paragraph or nothing.

**Where marks go.** `onClick={add()}` calls `add` during render (with a setter inside, "Too many re-renders"); `{count && ...}` with count 0 prints `0`; `href="{url}"` is the literal text; `on="false"` is a truthy string; `true`, `false`, `null` and `undefined` render nothing.

Go back to the rules of JSX, props, events, the && that prints 0, conditional rendering

**On the board:**

| JSX | On the screen |
|---|---|
| `<Greeting /> with {props.name}` | nothing for the name: `undefined` |
| `{props.days} days remain.` without `days` | `" days remain."` |
| `{0 && <p>Late</p>}` | `0` |
| `{"" && <p>Late</p>}` | nothing |
| `<a href="{url}">` | the link goes to `{url}` |
| `<button onClick={hello}>` | runs hello on each click |
| `<button onClick={hello()}>` | runs hello once, while rendering |
| `<greeting />` | an unknown HTML tag, not your component |

**Remember:** Props are one read-only object; strings in quotes, everything else in braces; pass the handler, do not call it.

#### State and effects

*Label: React · Chapter 9, slide 9 of 28 · teaching slide · id `review:react-state`*

`const [count, setCount] = useState(0)`: value first, setter second. Calling the setter **asks for a new render**; the variable keeps its old value until that render. Changing a plain variable redraws nothing. An object setter **replaces** the whole object, so spread the old one: `setMovie(m => ({...m, title}))`. An effect runs **after** the render. The effect function itself is not `async`: define an async function inside it and call it.

**Where marks go.** two `setCount(count + 1)` in one click add 1, not 2 (`c => c + 1` twice adds 2); `console.log(count)` after the setter prints the old value; setting the same value again does not render; in development `StrictMode` runs a `[]` effect twice, so the server log shows two GETs.

Go back to a setter asks, objects in state, useEffect, the dependency array, MessageList

**On the board:**

| Dependency array | The effect runs |
|---|---|
| none | after **every** render; with a fetch and a setter inside, forever |
| `[]` | once, after the first render |
| `[zip]` | after the first render and whenever `zip` changes |
| `[messageId]` | when the route's id changes (the edit form) |

| After | Screen and console |
|---|---|
| first render, `isLoading` true | the spinner, before any data |
| typing in an input that only sets `input` | no new fetch: `zip` is unchanged |
| `setMessages(null)` then `messages.map` | TypeError in render: blank page |

**Remember:** The setter re-renders later; the variable is old until then. No array: every render; []: once; [x]: when x changes.

#### Forms and controlled inputs

*Label: React · Chapter 9, slide 10 of 28 · teaching slide · id `review:react-forms`*

The form gets `onSubmit`, and the handler starts with `event.preventDefault()`, or the browser reloads the page. A **controlled** input has `value={state}` and an `onChange` that sets that state from `e.target.value`. Many inputs can share one state object: each input has a `name`, and one handler writes `[name]: value` into a copy. A checkbox uses `checked` and `e.target.checked`.

**Where marks go.** `value` without `onChange` makes a field you cannot type in; before an input is touched its key is missing, so it reads `undefined`; a submit with empty fields still sends the request unless the handler checks first; the state key (`messageText`) and the API key (`text`) may differ, and the submit handler maps one to the other.

Go back to form submission, controlled inputs, many inputs, one object, AddMessage, adding an empty message

**On the board:**

```
const [inputs, setInputs] = useState({});

function handleChange(event) {
   const name = event.target.name;
   const value = event.target.value;
   setInputs(values => ({...values, [name]: value}));
}

function handleSubmit(event) {
   event.preventDefault();
   alert("Email: " + inputs.email);
}

<input name="email" value={inputs.email || ""}
       onChange={handleChange} />
```

Type only a username and submit: `inputs` is `{ username: "snoopy" }` and the alert says `Email: undefined`.

**Remember:** preventDefault, then value plus onChange; one state object needs name on every input and a spread copy.

#### Practice from the book

*Label: Practice · React · Chapter 9, slide 11 of 28 · practice launcher · id `review:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N3.

### 9.4 Node and Express

#### Node, npm and modules

*Label: Node and Express · Chapter 9, slide 12 of 28 · teaching slide · id `review:modules-npm`*

`createServer(cb)` makes the server, `listen(3000)` starts it, `end()` sends the reply. `npm install x` puts x in `node_modules` and adds `"x": "^1.9.1"` to `dependencies`; `-g` is for command-line tools. The caret allows anything below the next major. Named exports need braces on both sides; one default export per file, imported without braces under any name.

**Where marks go.** a browser module needs `type="module"`, a `./` path and a web server; importing a name the file does not export fails before any line runs; a server without `end()` never answers.

Go back to the http server, npm commands, package.json, exporting, importing, when modules break

**On the board:**

| hello.js exports | main.js imports | Result |
|---|---|---|
| `export default greet` | `import greet from "./hello.js"` | works |
| `export default greet` | `import hi from "./hello.js"` | works: any name |
| `export default greet` | `import { greet } from "./hello.js"` | error: no export named greet |
| `export { sayHi }` | `import sayHi from "./hello.js"` | error: no default export |
| `export { sayHi }` | `import { sayHi } from "hello.js"` | error: no `./` |
| `export sayHi;` | any | SyntaxError in hello.js |
| two `export default` | any | SyntaxError: duplicate |

| `^1.9.1` accepts | rejects |
|---|---|
| 1.9.2, 1.10.0 | 2.0.0, 1.9.0 |

**Remember:** Braces for named, none for default; type="module" and ./ in the browser; the caret stays below the next major.

#### Routes and where request data lives

*Label: Node and Express · Chapter 9, slide 13 of 28 · teaching slide · id `review:express-routes`*

A route matches a **method and a path**: `app.get("/hello", ...)`. No match gives 404 `Cannot GET /x`. Matching ignores letter case, one trailing slash and the query string, but not extra letters. `app.use("/api/songs", router)` puts its prefix in front of every router path. Data arrives in three places, **always as strings** unless it came as JSON: after `?` in `req.query` (no setup), a form body in `req.body` (needs `express.urlencoded`; JSON needs `express.json`), a `:name` segment in `req.params`.

**Where marks go.** `/user/jblack` does not match `/users/:username`; a parameter is one segment, so `/users/a/b` is 404; `req.query` keys are case-sensitive; `res.send("hi")` is HTML, an object becomes JSON; `sendStatus(404)` sends the text `Not Found`; sending twice throws "Cannot set headers after they are sent".

Go back to routes, sending, req.query, req.body, req.params, express.Router

**Interactive model (described, since it runs only in the app):** Server panel: an Express app with GET /hello (reads req.query.name) and GET /items/:id (compares the number 7 with the string req.params.id using ===, so it sends 404). Request picker: GET /hello?name=Bob, GET /Hello?Name=Bob (path matches, query key does not: Hello, undefined!), POST /hello (404 Cannot POST), GET /hello/?name=Li (trailing slash matches), GET /items/7 (404 Not Found), GET /item/7 (404 Cannot GET).

**Remember:** Method and path, case-insensitive; query, body and params are strings; the mount path is part of the URL.

#### Middleware order and next()

*Label: Node and Express · Chapter 9, slide 14 of 28 · teaching slide · id `review:express-middleware`*

Middleware is `function (req, res, next)`. Express runs every `app.use` and every route **in the order they were added** and stops at the first one that sends a response; `next()` passes the request on. A middleware placed before the routes runs for every request, even ones that end in 404. Placed between two routes, it runs only for requests the first route did not answer. Route-level middleware, `router.post("/", checkToken, handler)`, guards that one route.

**Where marks go.** no `next()` and no reply means no response at all, not a 404 and not a 500; a middleware that sends 401 without `next()` stops the route from running; in Express 5, the version this course runs, a route with no body parser sees `req.body` as `undefined`, `req.body.name` throws, and the client gets 500, in an async route too. Express 4 answers an error thrown in an async route with nothing at all.

Go back to middleware, the order rule, forgetting next(), no parser, checkToken on writes

**On the board:**

```
app.use(express.json());
app.get("/api/notes", (req, res) => res.json(notes));
app.use(function (req, res, next) {
   if (!req.headers["x-auth"])
      return res.status(401).json({ error: "Missing token" });
   next();
});
app.post("/api/notes", (req, res) => {
   notes.push(req.body);
   res.sendStatus(201);
});
```

| Request | Answer |
|---|---|
| GET /api/notes, no header | 200: the route is above the check |
| POST /api/notes, no header | 401 `Missing token` |
| GET /api/other, no header | 401, not 404: the check runs first |
| POST with `X-Auth: abc` | 201: this check only tests presence |

**Remember:** Top to bottom, first reply wins; next() passes on; no next and no reply hangs.

#### Practice from the book

*Label: Practice · Node and Express · Chapter 9, slide 15 of 28 · practice launcher · id `review:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N6.

### 9.5 MongoDB and REST

#### MongoDB: queries, updates and what they report

*Label: MongoDB and REST · Chapter 9, slide 16 of 28 · teaching slide · id `review:mongo-shell`*

`find(q)` returns every match, `findOne(q)` only the first. Two conditions in one object are an AND. An array field matches when **any** element matches. A range on one field goes in one object: `{ price: { $gte: 13000, $lte: 14000 } }`. `updateOne` and `deleteOne` touch the first match only; the `Many` forms touch all. `$set` sets (and adds a missing field), `$inc` adds, `$unset` removes.

**Where marks go.** `{ year: "2013" }` and `{ make: "ford" }` match nothing (type and case count); setting a field to the value it already has reports matched 1, modified 0; `$inc: { stamina: 1 }` adds 1, it does not set 1; an ObjectId is 12 bytes, written as 24 hex characters.

Go back to find and findOne, query operators, updating, update operators, deleting, _id

**On the board:**

| Command | Reports |
|---|---|
| `find(q)`, no match | an empty result, not `null` |
| `findOne(q)`, no match | `null` |
| `insertOne(doc)` | `{ acknowledged, insertedId }` |
| `updateOne(q, u)` | `{ matchedCount, modifiedCount, ... }` |
| `updateOne`, 3 matches | changes 1 |
| `deleteOne(q)` | `{ acknowledged, deletedCount }` |
| `deleteOne({})` | removes the first document |
| `deleteMany({})` | empties the collection |

**Remember:** find: all or empty; findOne: first or null; the One forms touch only the first match.

#### Mongoose: what each call gives back

*Label: MongoDB and REST · Chapter 9, slide 17 of 28 · teaching slide · id `review:mongoose`*

A schema gives types and rules (`required`, `min`, `max`, `default`); `mongoose.model("Song", schema)` works on the collection `songs` (Person on `people`). `save()` or `create()` with a broken rule throws a ValidationError and stores nothing. Every call takes time, so the route is `async` and each call is **awaited** inside try/catch. Chains read left to right: `.where().in().sort({ birthDate: "desc" }).limit(2).exec()`.

**Where marks go.** a field not in the schema is dropped silently; `name: ""` fails `required`; validators do **not** run on `updateOne` unless `runValidators` is set, so popularity 50 is stored; a plain object in `updateOne` is treated as `$set`; forgetting `await` gives a Query object, not documents.

Go back to schema and model, validation, finding, chaining, updating with Mongoose

**On the board:**

| Call | Match | No match | Id like `"abc"` |
|---|---|---|---|
| `find(q)` | array | `[]` | throws CastError |
| `findOne(q)` | document | `null` | throws CastError |
| `findById(id)` | document | `null` | throws CastError |
| `updateOne(q, u)` | `matchedCount` 1 | `matchedCount` 0 | throws CastError |
| `deleteOne(q)` | `deletedCount` 1 | `deletedCount` 0 | throws CastError |
| `new Song({})` then `save()` | saved, with `_id` and `__v: 0` |   | ValidationError if a rule breaks |

**Remember:** find gives an array, findOne and findById give null, a malformed id throws; deleteOne reports deletedCount, never matchedCount.

#### REST verbs and the status codes this course uses

*Label: MongoDB and REST · Chapter 9, slide 18 of 28 · teaching slide · id `review:rest-status`*

A RESTful API does CRUD on resources over HTTP. The id travels in the URL path, the data in a JSON body. REST says what a reply **should** be; the code decides what it **is**. A route that sends whatever `findById` returned answers **200 with `null`** for an id that is not stored; only a route that checks (`if (!song)`, `matchedCount === 0`, `deletedCount === 0`) sends 404. GET, PUT and DELETE are idempotent; POST is not: posting twice makes two items.

**Where marks go.** 204 means success with no body; DELETE twice gives 204, then 404; PUT with an unchanged body still gives 204; a PATCH with no PATCH route is 404 `Cannot PATCH`; a bad login and a bad token are 401, not 404; a malformed id lands in `catch`, usually 400.

Go back to verbs and codes, three answers from one route, PUT, DELETE, the five routes

**On the board:**

| Request | Success | Failure in the book's code |
|---|---|---|
| POST /api/songs | **201** + the new item | 400 ValidationError |
| GET /api/songs | **200** + array (maybe `[]`) | 400 |
| GET /api/songs/:id | **200** + the item | 200 `null` (unchecked) or 404; 400 bad id |
| PUT /api/songs/:id | **204**, no body | 404 if `matchedCount` 0; 400 |
| DELETE /api/songs/:id | **204**, no body | 404 if `deletedCount` 0; 400 |
| POST /api/auth | **200** + `{ token }` | 401 bad username or password |
| protected route | **200** | 401 missing or invalid token |
| POST /api/user | **201** | 418 if username or password is missing |

**Remember:** 201 create, 200 read, 204 update and delete, 400 bad input, 401 auth, 404 only where the code checks.

#### Practice from the book

*Label: Practice · MongoDB and REST · Chapter 9, slide 19 of 28 · practice launcher · id `review:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N5, R-N4.

### 9.6 Auth and MERN

#### Tokens: JWT, headers and localStorage

*Label: Auth and MERN · Chapter 9, slide 20 of 28 · teaching slide · id `review:auth-jwt`*

The client POSTs username and password, gets a signed token, stores it, and sends it with every later request; the server **checks the signature**. A JWT is `header.payload.signature` in base64url: anyone can read the payload, only the secret can sign it. jwt-simple `decode(token, secret)` returns the payload **or throws**; jsonwebtoken's `verify` throws, while its `decode` checks nothing.

**Where marks go.** Node lowercases header names, so `req.headers["X-Auth"]` is `undefined`; with nothing stored, `getItem("token")` is `null` and the header carries the text `"null"`: "Invalid JWT", not "Missing"; a Bearer header is read with `split(" ")[1]`.

Go back to the token flow, inside a JWT, jwt-simple, the auth server, storing the token, the token line

**On the board:**

| Client sends | Server answers |
|---|---|
| no `X-Auth` header | 401 `{"error":"Missing X-Auth header"}` |
| `X-Auth: null` (nothing stored) | 401 `{"error":"Invalid JWT"}` |
| token with one character changed | 401 Invalid JWT (decode throws) |
| a good token in `Authorization` | 401 Missing X-Auth header |
| a good token in `X-Auth` | passes; the route runs |
| form-encoded login to a JSON-only server | 500: `req.body` is undefined |

| localStorage | Behaviour |
|---|---|
| `setItem("token", t)`, reload | still there (same origin) |
| `getItem("missing")` | `null` |
| `removeItem("token")` | the next write gets 401 |

**Remember:** Signed, not encrypted; decode throws on any change; a missing token is sent as the string "null".

#### Passwords: hashes, salt and bcrypt

*Label: Auth and MERN · Chapter 9, slide 21 of 28 · teaching slide · id `review:auth-hash`*

A hash turns any input into a fixed-length digest and cannot be run backwards; one changed letter changes the whole digest. The server stores only the hash and, at login, hashes what was typed and compares. A random **salt** per password, stored with the hash, defeats precomputed tables. bcrypt is slow on purpose. `bcrypt.hashSync(password, 10)` returns 60 characters (`$2a$` or `$2b$`, cost, salt, digest) and is **different every time**; `bcrypt.compareSync(password, hash)` returns true or false.

**Where marks go.** two `hashSync` results are never `===`; arguments swapped quietly return false; case matters (`OpenSesame` fails); encrypting passwords is the wrong answer, because encryption is reversible; a site that stores hashes cannot email you your password; each step up in the cost factor (the 10) doubles the time.

Go back to login by hash, salt, strong passwords, bcrypt, hashing in the API

**On the board:**

| Code | Result |
|---|---|
| `h1 = bcrypt.hashSync("opensesame", 10)` | 60 characters |
| `h1 === bcrypt.hashSync("opensesame", 10)` | `false` |
| `bcrypt.compareSync("opensesame", h1)` | `true` |
| `bcrypt.compareSync("OpenSesame", h1)` | `false` |
| `bcrypt.compareSync(h1, "opensesame")` | `false`, no error |
| add a user | calls `hashSync` |
| log in | finds the user, calls `compareSync` |

**Remember:** Hash, never encrypt; a new salt every time; compareSync(typed, stored) is the only check.

#### The MERN app when something fails

*Label: Auth and MERN · Chapter 9, slide 22 of 28 · teaching slide · id `review:mern-fails`*

**M**ongoDB stores, **E**xpress answers API requests, **R**eact draws the screen and calls the API, **N**ode hosts the server. The React page comes from another port, so the server needs `cors()`. The client's API module returns parsed data when `response.ok` and `null` otherwise; a non-2xx never throws, a stopped server does. So trace every failure one layer further: what the function returned, and what the component does with it.

**Where marks go.** the X on a card removes it from state at once, even if the DELETE fails, and it comes back on the next load; Add with empty fields still sends the POST, gets 400, and still navigates home; the client body format must match a parser the server installed.

Go back to one app, four layers, why cors(), MessageApi, MessageList, when the app breaks, body format

**On the board:**

| What happens | What the screen shows |
|---|---|
| GET list answers 500 | `setMessages(null)`, `null.map`: blank page, header too |
| server is down | fetch rejects before `setIsLoading(false)`: spinner forever |
| no `cors()` | the GET runs on the server, but the page gets "Failed to fetch" |
| edit page for an absent id | GET 404, `null.username` in the effect: form stays empty, no crash |
| X while logged out | card disappears, DELETE gets 401, card returns on reload |
| Save with empty text | PUT 400, back on the list, old text kept |
| first visit in development | two GETs in the server log (StrictMode) |

**Remember:** Non-2xx returns null, it does not throw; null in render blanks the page, null in an async effect does not.

#### Practice from the book

*Label: Practice · Auth and MERN · Chapter 9, slide 23 of 28 · practice launcher · id `review:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N8, R-N9.

### 9.7 Textbook and code

#### Where the textbook and running code disagree

*Label: Textbook and code · Chapter 9, slide 24 of 28 · teaching slide · id `review:book-vs-code`*

Each line in the table was run with today's versions of the libraries. The chapters teach what really happens and flag the textbook's claim once; here are all of them in one place, so neither version surprises you.

Many references, including the course textbook, say what the middle column says; running the code shows the right column. On an exam, answer from the question's own code: if the code checks `result.matchedCount` after a `deleteOne`, trace that line exactly as written, even though it never sends 404.

The practice keys and mock finals assume Express 5, the version this course runs, and the mock booklets say so. The last two rows show where Express 4, which older references use, answers differently.

Go back to find and findOne, the DELETE route, callbacks and await, the dependency array

**On the board:**

| Topic | The textbook says | Running it shows |
|---|---|---|
| `find` with no match | returns `null`, like `findOne` | an empty result (`[]`); only `findOne` gives `null` |
| DELETE route | `matchedCount === 0` sends 404 | `deleteOne` reports `deletedCount`, so an absent id gets 204 |
| Mongoose callbacks | `exec(function (err, docs) ...)` | removed in Mongoose 7; today the first GET crashes. `await` works |
| first weather effect | `useEffect` with no array works | it fetches without end; it needs `[]` |
| route parameters | `/user/jblack` matches `/users/:username` | 404 `Cannot GET /user/jblack` |
| update page | PUT to `/api/songs`, id in the body | 404 against `router.put("/:id")` |
| semantic versioning | minor = bug fixes | minor adds features; patch fixes bugs |
| bcryptjs hashes | start with `$2a$` | `$2b$` today; both verify |
| `req.body` when the parser skips the request | Express 4: `{}`, so `req.body.name` is `undefined` | Express 5: `undefined`, so `req.body.name` throws |
| an error thrown in an async route | Express 4: never answered; the request hangs and Node reports an unhandled rejection | Express 5: caught, and the client gets 500 |

**Remember:** Trace the code that is printed; know the textbook's version so it does not throw you.

### 9.8 Mixed review

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 9, slide 25 of 28 · quick check · id `review:check-fetch`*

**Question:** ```
try {
   const response = await fetch("/api/songs/" + id);
   console.log("ok:", response.ok);
} catch (err) {
   console.log("caught");
}
``` The server answers 404. What is printed?

- **A.** `caught`
- **B.** `ok: false`  (correct)
- **C.** `ok: true`
- **D.** Nothing: fetch waits for a 2xx

**Answer:** B. `ok: false`

**Why:** fetch resolves for every HTTP answer. A 404 is an answer, so the line after `await` runs and `response.ok` is false (it is true only for 200 to 299). fetch rejects only when no answer comes at all.

**Why not the others:**
- A: catch runs only when fetch rejects, which needs a network failure such as a stopped server, not an error status.
- C: ok is true only for 200 to 299; 404 is outside that range.
- D: fetch does not retry or wait for success; the 404 settles the promise.

**Hint:** Does a 404 mean no answer arrived?

*Source: Generated, key checked by running the code*

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 9, slide 26 of 28 · quick check · id `review:check-find`*

**Question:** ```
const list = await Student.find({ name: "Zoe" });
``` No student is named Zoe. What is `list`?

- **A.** `null`
- **B.** `undefined`
- **C.** `[]`  (correct)
- **D.** A thrown error

**Answer:** C. `[]`

**Why:** `find` always resolves to an array, and with no match it is empty. Only `findOne` and `findById` resolve to `null`; an error comes only from a bad id or a broken query.

**Why not the others:**
- A: null is what findOne and findById give for no match; it is also what the textbook claims for find, but running it gives an empty array.
- B: undefined is what a forgotten return or a missing property gives; Mongoose always resolves find with a value.
- D: Matching nothing is a normal result, not an error.

**Hint:** Which method answers with a list?

*Source: Generated, key checked by running the code*

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 9, slide 27 of 28 · quick check · id `review:check-header`*

**Question:** The client sends the header `X-Auth: eyJ0eXAi...` with a good token. On the server, what is `req.headers["X-Auth"]`?

- **A.** `undefined`  (correct)
- **B.** the token string
- **C.** `"X-Auth"`
- **D.** the decoded payload

**Answer:** A. `undefined`

**Why:** Node stores every incoming header name in lowercase. `req.headers["x-auth"]` holds the token; the capitalised key is never set, so it reads `undefined`.

**Why not the others:**
- B: That is what req.headers["x-auth"] gives; the key with capitals does not exist.
- C: req.headers maps names to values; it never returns the name itself.
- D: Nothing decodes a header automatically; the route calls jwt.decode itself.

**Hint:** How does Node store header names?

*Source: Generated, key checked by running the code*

#### Finish

*Chapter 9, slide 28 of 28 · finish slide · id `review:finish`*

## Practice: book questions

The textbook practice questions as the app asks them (often converted to a choice, fill-in or ordering form), with the answer and explanation. The book wording is given when the question was converted.

### Chapter 1: The web in 10 minutes, book questions

#### 1.1 The web (book questions)

##### W1-N1

*mcq · Generated: definitions*

**Question:** Which statement about the internet and the web is correct?

- **A.** The web came first; the internet was built later to carry webpages
- **B.** The internet is the network; the web is one service that runs on it  (correct)
- **C.** They are two names for the same worldwide computer network
- **D.** The web carries email and video; the internet carries only webpages

**Answer:** B. The internet is the network; the web is one service that runs on it

**Explanation:** The internet (1969) is the network of computers. The web (early 1990s) is one use of it: HTML files, browsers and HTTP. Email and video also travel over the internet.

**Why not the others:**
- A: The internet is about two decades older than the web.
- C: The web is one use of the internet, not the whole network.
- D: The internet carries email, music and video as well as webpages.

*Source: book activity 1.1.2 and the web vs internet text*

##### W1-N2

*tf · Generated: true or false*

**Question:** A coffee shop's order page has a heading "Coffee 'N More", a drink menu, size buttons and an Order button. The tax and total update as the customer picks. True or false?

**True or false:**
1. CSS provides the heading text "Coffee 'N More". **False.** The text is content, so it comes from HTML; CSS only sets its font and colour.
2. JavaScript could show an error message when Order is clicked with no size chosen. **True.** Reacting to a click and checking the form is dynamic behaviour, JavaScript's job.
3. With only the HTML loaded, the page still shows its content, in plain black and white. **True.** HTML holds the content and structure; CSS adds the colours and layout.
4. HTML5 is the current HTML standard, published by WHATWG. **False.** HTML5 was the final W3C standard. Since 2019 WHATWG publishes the HTML Living Standard, which has no version number.

*Source: book activities 1.1.6 and 1.1.8*

#### 1.2 Addresses and URLs (book questions)

##### W1-N3

*multi · Generated: select all (zero, one or more)*

**Question:** Which of these are valid IPv4 addresses? Select all that apply.

- **A.** `10.0.0.255`  (correct)
- **B.** `192.168.1.256`
- **C.** `198.51.100.0`  (correct)
- **D.** `172.16.5`
- **E.** `8.8.8.8.8`

**Answer:** A. `10.0.0.255`, C. `198.51.100.0`

**Explanation:** An IPv4 address is exactly four numbers, each 8 bits, so each from 0 to 255. 10.0.0.255 and 198.51.100.0 fit; 256 is too big, and three or five numbers is the wrong count.

*Source: book challenge activity 1.2.1 and activity 1.2.1*

##### W1-N4

*fill · key question (URL parts are the chapter's most testable vocabulary.) · Generated: name the part*

**Question:** Name each part of this URL.

```
https://www.weather.com/summer/temperatures.html?unit=c#today
```

**Parts and answers:**
- The hostname: **www.weather.com  (choices: weather.com, www.weather.com, https://www.weather.com)**
- The file it fetches: **temperatures.html  (choices: temperatures.html, summer, today)**
- The query string: **unit=c  (choices: today, /summer/temperatures.html, unit=c)**
- The fragment: **#today  (choices: #today, ?unit=c, https)**

**Explanation:** Scheme https; hostname www.weather.com (the full domain name); path /summer/temperatures.html, so the file is temperatures.html; query string after ?; fragment #today, a place in the page.

*Source: book activity 1.2.8*

##### W1-N5

*tf · Generated: true or false*

**Question:** True or false?

**True or false:**
1. A 404 page means DNS did not recognise the domain name. **False.** An unknown domain gives a "cannot be found" message from the browser. A 404 needs a server that answered.
2. A web server that is powered off cannot send a "try again later" page. **True.** A server that is off sends nothing; the browser shows its own "not responding" message.
3. A website has either an IP address or a domain name, but not both. **False.** The domain name maps to the IP address through DNS; the site has both.
4. A 304 Not Modified response normally has no message body. **True.** 304 means "your copy is still good", so nothing needs to be sent.

*Source: book activities 1.2.4, 1.2.9 and 1.3.6*

#### 1.3 HTTP (book questions)

##### W1-N6

*mcq · key question (One request per resource, plus the page itself.) · Generated: counting requests*

**Question:** `test.html` uses one image, two CSS stylesheets and one JavaScript file. Nothing is cached and no request is ignored. How many HTTP requests does the browser send, and how many responses come back?

- **A.** 4 requests and 4 responses
- **B.** 1 request and 5 responses
- **C.** 5 requests and 5 responses  (correct)
- **D.** 2 requests and 2 responses

**Answer:** C. 5 requests and 5 responses

**Explanation:** One request for test.html, then one for each of the four resources it uses: 5 requests, and the server answers each with one response.

**Why not the others:**
- A: The page itself is a fifth request.
- B: Requests and responses come in pairs.
- D: Each of the four resources has its own request.

*Source: book activity 1.3.2 and challenge activity 1.3.1*

##### W1-N7

*multi · Generated: select all (zero, one or more)*

**Question:** Which header fields does the **browser** put in an HTTP request? Select all that apply.

- **A.** `Host`  (correct)
- **B.** `Server`
- **C.** `If-None-Match`  (correct)
- **D.** `User-Agent`  (correct)
- **E.** `Last-Modified`
- **F.** `Location`

**Answer:** A. `Host`, C. `If-None-Match`, D. `User-Agent`

**Explanation:** The browser sends Host (the domain), User-Agent (itself) and, for a cached copy, If-None-Match (the ETag). Server, Last-Modified and Location come back in responses.

*Source: book activities 1.3.3 and 1.3.6*

##### W1-N8

*fill · key question (The method and status tables are exact facts to memorise.) · Generated: match the meaning*

**Question:** Pick the request method or status code for each meaning.

**Parts and answers:**
- Get the headers a GET would give, without the body: **HEAD  (choices: GET, HEAD, PATCH)**
- Replace an existing resource with the body: **PUT  (choices: PUT, PATCH, POST)**
- The browser has no permission for the resource: **403  (choices: 404, 500, 403)**
- Request the resource at a different URL for now: **302  (choices: 301, 302, 304)**

**Explanation:** HEAD is GET without the body; PUT replaces (PATCH modifies, POST creates); 403 Forbidden is no permission; 302 Found is a temporary redirect (301 is permanent).

*Source: book tables 1.3.1 and 1.3.2, activity 1.3.4*

##### W1-N9

*mcq · key question (The ETag exchange decides 304 or 200.) · Generated: what comes back*

**Question:** The browser cached `test.html` with ETag `123abc`. Since then the file changed on the server and now has ETag `678efg`. The browser sends `GET test.html` with `If-None-Match: 123abc`. What comes back?

- **A.** 200 OK with the new file and ETag 678efg  (correct)
- **B.** 304 Not Modified, so the cached page is shown
- **C.** 304 Not Modified with the new ETag 678efg
- **D.** 200 OK with the new file and ETag 123abc

**Answer:** A. 200 OK with the new file and ETag 678efg

**Explanation:** The tags differ, so the file changed: the server sends 200 OK with the new content and the new ETag, and the browser updates its cache.

**Why not the others:**
- B: 304 would mean the tags matched; they do not.
- C: 304 is sent only when nothing changed.
- D: The new version has the new ETag 678efg.

*Source: book activities 1.3.5 and 1.3.6*

##### W1-N10

*order · Generated: ordering*

**Question:** Put the steps of an HTTPS connection in order.

**Correct order:**
1. The browser asks for an HTTPS connection to a page
2. The web server sends its digital certificate
3. Browser and server generate session keys
4. Browser and server exchange encrypted data

**Explanation:** The browser asks, the server proves who it is with its certificate, both sides make session keys, and only then does encrypted data flow.

*Source: book activity 1.3.7*

### Chapter 4: JavaScript, book questions

#### 4.1 Values and conversions (book questions)

##### W4-N1

*fill · Generated: output prediction*

**Question:** What does each line print?

```
console.log("3" + 5 * 2);
console.log(1 + 2 + "3");
```

**Parts and answers:**
- Line 1: **310  (choices: 13, 310, 70, "310")**
- Line 2: **33  (choices: 6, 123, 33, NaN)**

**Explanation:** Line 1: `*` goes first, 5 * 2 is 10, then "3" + 10 joins to "310". Line 2: left to right, 1 + 2 adds to 3 (both numbers), then 3 + "3" joins to "33". Wrong picks: 13 and 6 add every +; 70 runs line 1 left to right ("35" * 2); 123 joins every + once a string appears; quotes are never printed by console.log; NaN would need a failed number conversion, and + never converts a string to a number.

*Source: book activity 4.2.4*

##### W4-N2

*mcq · key question (The chapter's first rule: + joins as soon as a string appears.) · Generated: output prediction*

**Question:** The scores arrive from a form as strings. What is printed?

```
function findAverage(scores) {
   let sum = 0;
   scores.forEach(function(score) {
      sum += score;
   });
   return sum / scores.length;
}
console.log("Average = " + findAverage(["90", "85", "71", "93"]));
```

- **A.** `Average = 84.75`
- **B.** `Average = 090857193`
- **C.** `Average = 22714298.25`  (correct)
- **D.** `Average = NaN`

**Answer:** C. `Average = 22714298.25`

**Explanation:** 0 + "90" joins to "090", and every later score is joined on: "090857193". Dividing that string by 4 converts it to a number: 22714298.25.

**Why not the others:**
- A: That needs numbers; with strings, += joins instead of adding.
- B: That is the sum, but the function then divides it by 4, and / turns it back into a number.
- D: "090857193" is all digits, so / converts it to a real number, not NaN.

*Source: book challenge activity 4.14.1 (findAverage)*

##### W4-N3

*multi · key question (== converts, === does not; two strings compare character by character.) · Generated: select all (zero, one or more)*

**Question:** Which of these expressions are **true**? Select all that apply.

- **A.** `3 === "3"`
- **B.** `3 == "3"`  (correct)
- **C.** `"2" < "12"`
- **D.** `NaN === NaN`
- **E.** `null == undefined`  (correct)

**Answer:** B. `3 == "3"`, E. `null == undefined`

**Explanation:** `==` turns "3" into 3, so the first is true. `===` never converts, so a number is not a string. `null` and `undefined` are `==` to each other. Two strings compare "2" with "1" first, so "2" is greater. NaN is equal to nothing, not even itself.

*Source: book activity 4.3.5*

##### W4-N4

*mcq · Generated: output prediction*

**Question:** What is printed?

```
console.log(parseFloat("3.2 C") + parseInt("   1.7"));
```

- **A.** `4.9`
- **B.** `4.2`  (correct)
- **C.** `NaN`
- **D.** `3.21`

**Answer:** B. `4.2`

**Explanation:** `parseFloat("3.2 C")` reads 3.2 and stops at the space. `parseInt(" 1.7")` skips the leading spaces and reads the whole number 1, stopping at the dot. Both are numbers, so 3.2 + 1 = 4.2.

**Why not the others:**
- A: parseInt reads only whole numbers: it stops at the decimal point, so it gives 1, not 1.7.
- C: Both strings start with digits (after spaces), so neither gives NaN.
- D: Both results are numbers, so + adds.

*Source: book activity 4.2.4*

##### W4-N5

*multi · key question (The six falsy values; every look-alike is truthy.) · Generated: select all (zero, one or more)*

**Question:** For which values of `v` does `if (v) { ... }` run its block? Select all that apply.

- **A.** `"false"`  (correct)
- **B.** `0`
- **C.** `" "`  (correct)
- **D.** `[]`  (correct)
- **E.** `NaN`
- **F.** `null`
- **G.** `"0"`  (correct)

**Answer:** A. `"false"`, C. `" "`, D. `[]`, G. `"0"`

**Explanation:** Only six values are falsy: 0, "", NaN, undefined, null and false. "false", " " and "0" are non-empty strings, and an empty array is an object, so all four are truthy.

*Source: book activity 4.4.1*

##### W4-N6

*mcq · Generated: near-miss syntax*

**Question:** What is printed?

```
let score = 2;
if (score = "50") {
   score = 100;
}
console.log(score);
```

- **A.** `50`
- **B.** `2`
- **C.** A SyntaxError
- **D.** `100`  (correct)

**Answer:** D. `100`

**Explanation:** `score = "50"` is an assignment, not a comparison. Its value is "50", a non-empty string, so the condition is truthy and the block sets score to 100.

**Why not the others:**
- A: The block runs after the assignment and overwrites "50" with 100.
- B: The assignment in the condition already changed score.
- C: Unlike Java, JavaScript allows an assignment inside a condition; it is legal, just almost always a bug.

*Source: book section on comparison operators (4.3), the = vs == mistake*

#### 4.2 Decisions and functions (book questions)

##### W4-N7

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let score = 95;
let grade;
if (score >= 60) {
   grade = "D";
}
else if (score >= 70) {
   grade = "C";
}
else if (score >= 90) {
   grade = "A";
}
else {
   grade = "F";
}
console.log(grade);
```

- **A.** `D`  (correct)
- **B.** `A`
- **C.** `C`
- **D.** `undefined`

**Answer:** A. `D`

**Explanation:** 95 >= 60 is true, so the first branch runs and every later branch is skipped.

**Why not the others:**
- B: A is the best match, but the chain does not look for the best match: it stops at the first true condition.
- C: Same reason: the chain has already stopped.
- D: The first branch runs, so grade is assigned.

*Source: book figure 4.3.1 (else-if grades), reordered*

##### W4-N8

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let code = "5";
switch (code) {
   case 5:
      console.log("five");
      break;
   default:
      console.log("other");
}
```

- **A.** `five`
- **B.** `five` then `other`
- **C.** `other`  (correct)
- **D.** Nothing

**Answer:** C. `other`

**Explanation:** switch compares with `===`. The string "5" is not the number 5, so no case matches and default runs.

**Why not the others:**
- A: That would need ==, which converts. switch never converts.
- B: Fall-through starts only from a matching case, and none matches.
- D: default runs whenever no case matches; it needs no break.

*Source: book activity 4.4.4*

##### W4-N9

*multi · Generated: select all (zero, one or more)*

**Question:** `item` is `"milk"`. Which counters go up by one? Select all that apply.

```
switch (item) {
   case "apple":
   case "orange":
      fruits++;
      break;
   case "milk":
      drinks++;
   case "cheese":
      dairy++;
      break;
   case "beef":
      meat++;
      break;
   default:
      other++;
}
```

- **A.** `fruits`
- **B.** `drinks`  (correct)
- **C.** `dairy`  (correct)
- **D.** `meat`
- **E.** `other`

**Answer:** B. `drinks`, C. `dairy`

**Explanation:** "milk" matches and drinks goes up. There is no break, so execution falls into the cheese case's statements and dairy goes up too; the break there stops it.

*Source: book activity 4.4.5*

##### W4-N10

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let registeredEarly = true;
let age = 20;
let fee = registeredEarly || age <= 18 ? 10 : 15;
console.log(fee);
```

- **A.** `15`
- **B.** `10`  (correct)
- **C.** `true`

**Answer:** B. `10`

**Explanation:** The ternary binds more loosely than `||`, so the whole `registeredEarly || age <= 18` is the condition. It is true, so fee is 10.

**Why not the others:**
- A: 15 is chosen only when the whole condition is false; true || anything is true.
- C: That reading treats it as registeredEarly || (age <= 18 ? 10 : 15); the ternary is lower than ||, so the parentheses go the other way.

*Source: book activity 4.4.2 (the fee ternary, new values)*

##### W4-N11

*mcq · key question (A missing argument, property, element or return value is undefined, not an error.) · Generated: output prediction*

**Question:** What is printed?

```
console.log(sayHello("Sam"));
function sayHello(name) {
   console.log("Hello, " + name + "!");
}
```

- **A.** `Hello, Sam!` only
- **B.** `undefined` then `Hello, Sam!`
- **C.** ReferenceError: sayHello is not defined
- **D.** `Hello, Sam!` then `undefined`  (correct)

**Answer:** D. `Hello, Sam!` then `undefined`

**Explanation:** The declaration can be called above its line. The call logs "Hello, Sam!", then returns nothing, so the outer console.log prints undefined.

**Why not the others:**
- A: The outer console.log still prints the return value, which is undefined.
- B: The inner log runs during the call, before the outer log gets its value.
- C: Function declarations can be called before their line.

*Source: book activity 4.6.4*

##### W4-N12

*mcq · Generated: near-miss syntax*

**Question:** Which of these programs print 5?

A

```
console.log(big(5, 3));
function big(x, y) { return x > y ? x : y; }
```

B

```
console.log(big(5, 3));
let big = function(x, y) { return x > y ? x : y; };
```

C

```
console.log(big(5, 3));
const big = (x, y) => x > y ? x : y;
```

D

```
let big = function(x, y) { return x > y ? x : y; };
console.log(big(5, 3));
```

- **A.** A only
- **B.** A, C and D
- **C.** A and D  (correct)
- **D.** A, B, C and D

**Answer:** C. A and D

**Explanation:** A is a declaration, usable above its line. B and C store a function in a `let`/`const` variable, which cannot be used before its line: ReferenceError "Cannot access 'big' before initialization". D calls the expression after it is assigned.

**Why not the others:**
- A: D works too: the expression is assigned before the call.
- B: An arrow in const is still a variable: C throws the same ReferenceError as B.
- D: B and C throw a ReferenceError.

*Source: book activity 4.6.6*

#### 4.3 Shared data (book questions)

##### W4-N13

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let n = [2, 4, 6];
let a = n.push(8);
let b = n.pop();
console.log(a + " " + b + " " + n);
```

- **A.** `4 8 2,4,6`  (correct)
- **B.** `4 8 2,4,6,8`
- **C.** `4 6 2,4`
- **D.** `8 8 2,4,6`

**Answer:** A. `4 8 2,4,6`

**Explanation:** push returns the new length (4); pop removes and returns the last element (8), leaving [2, 4, 6], which joins as "2,4,6".

**Why not the others:**
- B: pop really removes the element it returns, so n is back to three elements.
- C: pop removes the 8 just pushed, not the 6.
- D: push returns the new length, not the element.

*Source: book activity 4.8.3*

##### W4-N14

*fill · key question (sort() with no comparator compares text; in place vs new array.) · Generated: output prediction*

**Question:** What does each line print?

```
let scores = [90, 4, 21, 34];
scores.sort();
console.log("" + scores);        // line 3
scores.sort((a, b) => b - a);
console.log("" + scores);        // line 5
```

**Parts and answers:**
- Line 3: **21,34,4,90  (choices: 4,21,34,90, 21,34,4,90, 90,34,21,4, 90,4,21,34)**
- Line 5: **90,34,21,4  (choices: 4,21,34,90, 21,34,4,90, 90,34,21,4, 34,21,4,90)**

**Explanation:** Without a comparator, sort compares the elements as strings: "21" < "34" < "4" < "90". With `b - a`, a positive result puts b first, which sorts numbers in descending order.

*Source: book activity 4.8.10*

##### W4-N15

*multi · Generated: select all (zero, one or more)*

**Question:** `let a = [3, 1, 2];` Which calls leave `a` exactly as it was? Select all that apply.

- **A.** `a.sort()`
- **B.** `a.map(x => x * 2)`  (correct)
- **C.** `a.splice(0, 1)`
- **D.** `a.filter(x => x > 1)`  (correct)
- **E.** `a.forEach(x => x * 2)`  (correct)
- **F.** `a.slice(1)`  (correct)

**Answer:** B. `a.map(x => x * 2)`, D. `a.filter(x => x > 1)`, E. `a.forEach(x => x * 2)`, F. `a.slice(1)`

**Explanation:** map, filter and slice build and return a new array; forEach only calls the function and returns undefined. sort reorders a in place, and splice removes from a in place.

*Source: beyond the book: array methods used in later chapters*

##### W4-N16

*mcq · Generated: output prediction*

**Question:** What is the last line printed?

```
function findAverage(numbers) {
   let sum = 0;
   for (let i = 0; i < numbers.length; i++) {
      sum += numbers[i];
   }
   return sum / numbers.length;
}
function giveBonus(scores, bonus) {
   for (let i = 0; i < scores.length; i++) {
      scores[i] += bonus;
   }
}
let examScores = [79, 85, 60, 93];
console.log("Average is " + findAverage(examScores));
giveBonus(examScores, 5);
console.log("New average is " + findAverage(examScores));
```

- **A.** `New average is 79.25`
- **B.** `New average is 84.25`  (correct)
- **C.** `New average is 89.25`

**Answer:** B. `New average is 84.25`

**Explanation:** scores and examScores refer to the same array, so the bonus changes the caller's scores: (84 + 90 + 65 + 98) / 4 = 84.25.

**Why not the others:**
- A: That would be right only if the function had a copy; an array parameter shares the caller's array.
- C: Each score gets 5 once, so the average rises by 5, not 10.

*Source: book activity 4.8.6*

##### W4-N17

*mcq · key question (Objects are shared; reassigning a parameter does not reach the caller.) · Generated: output prediction*

**Question:** What is printed?

```
function changeMovie(movie) {
   movie.title = "The Avengers";
   movie.released = 2012;
   movie = {
      title: "Avengers: Endgame",
      released: 2019
   };
}
let avengersMovie = {
   title: "Avengers: Infinity War",
   released: 2018
};
changeMovie(avengersMovie);
console.log(avengersMovie.title);
```

- **A.** `Avengers: Infinity War`
- **B.** `Avengers: Endgame`
- **C.** `The Avengers`  (correct)

**Answer:** C. `The Avengers`

**Explanation:** The first two lines change the shared object through movie. Then movie is pointed at a new object, which the caller never sees.

**Why not the others:**
- A: The property change went through a reference to the same object, so the caller sees it.
- B: Assigning movie a new object repoints only the parameter.

*Source: book activity 4.9.8*

##### W4-N18

*tf · Generated: true or false*

**Question:** `game` has a getter `get winner() {...}` that returns "Serena Williams", and a setter `set matchDate(value) { this.date = value; }`. True or false?

**True or false:**
1. `console.log(game.winner());` prints Serena Williams. **False.** A getter is read like a property; game.winner is already the string, and calling a string is a TypeError: game.winner is not a function.
2. `console.log(game.winner);` prints Serena Williams. **True.** Reading the property runs the getter.
3. `game.matchDate(champDate);` sets the match date. **False.** A setter runs on assignment. Reading game.matchDate gives undefined, which cannot be called: TypeError.
4. `game.matchDate = champDate;` sets the match date. **True.** Assignment runs the setter, which stores the value in this.date.

*Source: book activity 4.9.5*

##### W4-N19

*multi · key question (A Map is read with get; bracket access never reaches its entries.) · Generated: select all (zero, one or more)*

**Question:** Which expressions give Dave's email? Select all that apply.

```
let contacts = new Map([
   ["Rosa", { phone: "303-555-4321", email: "rosa@gmail.com" }],
   ["Dave", { phone: "501-533-9988", email: "dave@yahoo.com" }]
])
```

- **A.** `contacts.get("Dave").email`  (correct)
- **B.** `contacts["Dave"].email`
- **C.** `contacts.Dave.email`
- **D.** `contacts.get("Dave")["email"]`  (correct)

**Answer:** A. `contacts.get("Dave").email`, D. `contacts.get("Dave")["email"]`

**Explanation:** Only get reaches a Map's entries; after that, .email and ["email"] read the same property of the stored object. contacts["Dave"] and contacts.Dave look for a property on the Map object itself, find undefined, and reading .email of undefined throws a TypeError.

*Source: book activity 4.10.8*

##### W4-N20

*mcq · Generated: output prediction*

**Question:** What is printed?

```
let students = {
   123: { name: "Tiara",  gpa: 3.3 },
   444: { name: "Lee",    gpa: 2.0 },
   987: { name: "Braden", gpa: 3.1 }
};
delete students["Braden"];
console.log(Object.keys(students).length);
```

- **A.** `2`
- **B.** A TypeError
- **C.** `3`  (correct)

**Answer:** C. `3`

**Explanation:** The keys are "123", "444" and "987". There is no key "Braden", so delete removes nothing (and does not complain): three keys remain.

**Why not the others:**
- A: Braden is a value inside an entry, not a key, so nothing is deleted.
- B: Deleting a missing key is allowed; it just returns true and changes nothing.

*Source: book activity 4.10.6*

##### W4-W1

*fixit · Generated: find and fix*

**Question:** This loop should print `Average = 84.75`, but it prints a huge number, and it also creates a global variable by accident. Find the two lines and fix them.

```
1  let scores = ["90", "85", "71", "93"];
2  let sum = 0;
3  for (i = 0; i < scores.length; i++) {
4     sum += scores[i];
5  }
6  console.log("Average = " + sum / scores.length);
```

**Explanation:** Line 4: 0 + "90" joins to "090", and the text "090857193" / 4 is 22714298.25; parseInt makes each score a number, giving 84.75. Line 3: without let, i becomes a global variable that outlives the loop.

*Source: book figure 4.8 looping (no let) and challenge activity 4.14.1 (string scores)*

#### 4.4 Built-ins and errors (book questions)

##### W4-N21

*fill · Generated: near-miss methods*

**Question:** `let s = "As you wish.";` What does each call return?

**Parts and answers:**
- s.substr(3, 3): **you  (choices: yo, you wish., you, s y)**
- s.substring(3, 6): **you  (choices: you wi, you, yo, you w)**
- s.substring(3): **you wish.  (choices: you, s you wish., you wish., you wish.)**

**Explanation:** substr takes a start and a length: 3 characters from index 3 is "you". substring takes a start and an end that is not included: indexes 3, 4, 5 are "you". With one argument it runs to the end: "you wish.".

*Source: book activity 4.11.4*

##### W4-N22

*fill · key question (Date months start at 0 and overflow rolls over; getDay is the weekday.) · Generated: output prediction*

**Question:** What does each line print? (January 30, 2016 was a Saturday.)

```
console.log(new Date(2017, 12, 25).toDateString());
let d = new Date(2016, 0, 30);
console.log(d.getDay());
console.log(d.getDate());
```

**Parts and answers:**
- Line 1: **Thu Jan 25 2018  (choices: Mon Dec 25 2017, Wed Jan 25 2017, Invalid Date, Thu Jan 25 2018)**
- Line 3: **6  (choices: 0, 5, 6, 30)**
- Line 4: **30  (choices: 6, 29, 30, 31)**

**Explanation:** Months run 0 to 11, so month 12 rolls over into January of the next year: Thu Jan 25 2018. getDay is the weekday (Saturday is 6); getDate is the day of the month (30).

*Source: book activities 4.12.2 and 4.12.3*

##### W4-N23

*mcq · Generated: output prediction*

**Question:** Which values can `n` take?

```
let n = Math.floor(Math.random() * 10) + 2;
```

- **A.** Every whole number from 2 to 11  (correct)
- **B.** Every whole number from 2 to 12
- **C.** Every whole number from 0 to 9
- **D.** Every whole number from 3 to 12

**Answer:** A. Every whole number from 2 to 11

**Explanation:** Math.random() is at least 0 and below 1, so times 10 is below 10, and floor gives 0 to 9. Adding 2 gives 2 to 11.

**Why not the others:**
- B: random() never reaches 1, so floor never gives 10.
- C: That is before the + 2.
- D: floor can give 0, so the smallest value is 2.

*Source: book activity 4.13.4*

##### W4-N24

*order · key question (throw skips the rest of try; finally always runs, even when catch throws.) · Generated: ordering*

**Question:** Put the console output in order. The last item is how the program ends.

```
function test() {
   try {
      console.log("try");
      throw "crash!!!";
   }
   catch (exception) {
      console.log("catch");
      throw "oops!!!";
   }
   finally {
      console.log("finally");
   }
   console.log("after");
}
test();
console.log("done");
```

**Correct order:**
1. try
2. catch
3. finally
4. Uncaught oops!!! (the program stops: after and done never print)

**Explanation:** try prints, then throws; catch prints and throws again; finally runs anyway; the new exception is not caught, so the program stops before "after" and "done".

*Source: book figure 4.14.3*

##### W4-N25

*mcq · Generated: output prediction*

**Question:** What is printed?

```
function displayValues(tax, total) {
   try {
      console.log(tax.toFixed(1) + "%");
      console.log("$" + total.toFixed(2));
   }
   catch (ex) {
      console.log("error");
   }
   finally {
      console.log("********");
   }
}
displayValues(2.89, "hot dog");
```

- **A.** `2.9%`, `error`, ``  (correct)
- **B.** `error`, ``
- **C.** `2.9%`, `$hot dog`, ``
- **D.** `2.89%`, `error`, ``

**Answer:** A. `2.9%`, `error`, ``

**Explanation:** 2.89 is a number, so the first line prints 2.9%. "hot dog" is a string with no toFixed, so the second line throws; catch prints error and finally prints the stars.

**Why not the others:**
- B: The first line runs before anything is thrown.
- C: Strings have no toFixed method; the call throws a TypeError.
- D: toFixed(1) rounds to one decimal: 2.9.

*Source: book activity 4.14.5*

##### W4-W2

*written · Generated: code writing*

**Question:** `findAverage(scores)` is the finished helper: it throws a TypeError, RangeError or Error for bad input. Write the code that calls it on `scores` so that

- `[90, 85, 71, 93]` prints `Average = 84.75` then `done`;
- `[60, "cat", 70]` prints `TypeError: Score 'cat' is not an integer.` then `done`.

**Model answer points:**
- The findAverage call and the "Average = " line are both inside try, so the average line is skipped when it throws
- catch (ex) prints ex.name + ": " + ex.message
- "done" is printed in finally (or after the whole try statement), so it appears in both cases, after the other line

**Model answer:** ```
try {
   console.log("Average = " + findAverage(scores));
}
catch (ex) {
   console.log(ex.name + ": " + ex.message);
}
finally {
   console.log("done");
}
```

**Explanation:** A throw skips the rest of try and runs catch; finally runs in both cases, after try or catch. Printing done in finally keeps it last whatever happens.

*Source: book challenge activity 4.14.1 (wrap findAverage in try-catch)*

### Chapter 5: React, book questions

#### 5.1 Data from another server (book questions)

##### W5-N1

*mcq · Generated: which line*

**Question:** The page below shows the temperature in Fahrenheit. Which variable must change so the API returns Celsius?

```
function getWeather(zip) {
   let endpoint = "https://api.openweathermap.org/data/2.5/weather";
   let apiKey = "APIKEY";
   let queryString = "zip=" + zip + "&units=imperial&appid=" + apiKey;
   let url = endpoint + "?" + queryString;
```

- **A.** `endpoint`
- **B.** `apiKey`
- **C.** `queryString`  (correct)
- **D.** `url` only, after it is built

**Answer:** C. `queryString`

**Explanation:** The unit is the query string parameter `units`: `units=imperial` becomes `units=metric`.

**Why not the others:**
- A: The endpoint names the data (current weather); it stays the same for every unit.
- B: The key identifies the caller; it has nothing to do with units.
- D: `url` is built from `queryString`; the parameter lives in queryString, so that is the line to change.

*Source: book activity 5.3.5*

##### W5-N2

*multi · Generated: select all (zero, one or more)*

**Question:** Which statements about third-party web API keys are true? Select all that apply.

- **A.** The key identifies which application is calling the API.  (correct)
- **B.** The key lets the provider limit requests or charge for extra ones.  (correct)
- **C.** The key must be sent with every request.  (correct)
- **D.** When the browser calls the API, the key is hidden from the user.
- **E.** The key can be left out once the API has seen it from this browser.

**Answer:** A. The key identifies which application is calling the API., B. The key lets the provider limit requests or charge for extra ones., C. The key must be sent with every request.

**Explanation:** A key identifies the caller, enables rate limits and fees, and travels in every request. From the browser it is visible in the URL, and the API remembers no caller between requests, so the key is never optional.

*Source: book activity 5.3.1*

##### W5-N3

*mcq · Generated: which message*

**Question:** A script on `http://mywebsite.com` requests data from an API on another domain. The API does **not** support CORS. What does the API's response contain?

- **A.** `Access-Control-Allow-Origin: *`
- **B.** No `Access-Control-Allow-Origin` header  (correct)
- **C.** `Access-Control-Allow-Origin: http://mywebsite.com`
- **D.** `Origin: http://mywebsite.com`

**Answer:** B. No `Access-Control-Allow-Origin` header

**Explanation:** An API that supports CORS answers with Access-Control-Allow-Origin. One that does not sends no such header, and the browser then keeps the reply from the script.

**Why not the others:**
- A: * means the API allows every origin: that is CORS support.
- C: Repeating the origin also means the API allows it.
- D: Origin is the header the browser sends in the request, not one the API answers with.

*Source: book activity 5.3.3*

##### W5-N4

*mcq · Generated: output prediction*

**Question:** The weather API answers 404 for an unknown ZIP. What does the `weather` element show after `getWeather("test");`?

```
function responseReceivedHandler() {
   let weatherInfo = document.getElementById("weather");
   if (this.status === 200) {
      weatherInfo.innerHTML = "<p>Current temp: " + this.response.main.temp + "</p>";
   } else {
      weatherInfo.innerHTML = "Weather data unavailable.";
   }
}
```

- **A.** Weather data unavailable.  (correct)
- **B.** Current temp: undefined
- **C.** Nothing: an exception is thrown
- **D.** Current temp: test

**Answer:** A. Weather data unavailable.

**Explanation:** The handler runs when the reply arrives with status 404. `404 === 200` is false, so the `else` branch writes the message.

**Why not the others:**
- B: The first branch never runs, so this.response.main is never read.
- C: A 404 is a normal reply for XMLHttpRequest: the load event fires and no exception is thrown.
- D: The ZIP is never written into the page; only the reply's data would be.

*Source: book activity 5.3.5*

##### W5-N5

*multi · key question (JSON is strict text: double-quoted names and strings, no trailing comma.) · Generated: select all (zero, one or more)*

**Question:** For which of these calls does `JSON.parse` succeed? Select all that apply.

- **A.** `JSON.parse('[0, 1, 2,]')`
- **B.** `JSON.parse('{"name": "Joe"}')`  (correct)
- **C.** `JSON.parse("{'name': 'Joe'}")`
- **D.** `JSON.parse('5')`  (correct)
- **E.** `JSON.parse('{name: "Joe"}')`
- **F.** `JSON.parse('"hi"')`  (correct)

**Answer:** B. `JSON.parse('{"name": "Joe"}')`, D. `JSON.parse('5')`, F. `JSON.parse('"hi"')`

**Explanation:** A JSON text can be any JSON value: an object with double-quoted names, the number 5, or a string in double quotes. A trailing comma, single quotes and unquoted names all throw SyntaxError.

*Source: book activity 5.4.1*

##### W5-N6

*fill · Generated: JSON paths*

**Question:** `data = JSON.parse(text)`, where `text` is:

```
[
  { "name": "oreo", "type": "cookie", "flavors": ["chocolate", "vanilla"],
    "favorite": false, "created": 1912 },
  { "name": "snickers", "type": "candy bar",
    "flavors": ["chocolate", "peanuts", "caramel", "nougat"],
    "favorite": true, "created": 1930 },
  { "name": "malt", "type": "frozen dairy",
    "flavors": ["vanilla", "chocolate", "strawberry"],
    "favorite": false, "created": 1922 }
]
```

**Parts and answers:**
- `typeof data[0].created`: **"number"  (choices: "string", "number", "object", "undefined")**
- `data[1].flavors[2]`: **"caramel"  (choices: "peanuts", "caramel", "nougat", undefined)**
- `data.length`: **3  (choices: 1, 3, 4, undefined)**
- `data[2].favorite`: **false  (choices: false, "false", undefined, null)**

**Explanation:** The text is one array of three objects. `created` is a number, arrays count from 0 so `flavors[2]` is the third flavor, and `favorite` is the boolean false.

*Source: book activity 5.4.2*

##### W5-N7

*mcq · Generated: output prediction*

**Question:** What does this print?

```
const order = { id: 7, note: undefined, save: function() {}, on: new Date("2001-01-01") };
console.log(JSON.stringify(order));
```

- **A.** `{"id":7,"note":null,"on":"2001-01-01T00:00:00.000Z"}`
- **B.** `{"id":7,"on":{}}`
- **C.** `{"id":7,"note":undefined,"on":"2001-01-01"}`
- **D.** `{"id":7,"on":"2001-01-01T00:00:00.000Z"}`  (correct)

**Answer:** D. `{"id":7,"on":"2001-01-01T00:00:00.000Z"}`

**Explanation:** In an object, properties holding undefined or a function are left out. A Date has `toJSON()`, which gives its ISO string.

**Why not the others:**
- A: undefined becomes null only inside an array; an object property is dropped.
- B: stringify calls the Date's toJSON method, so it is not an empty object.
- C: undefined is never written, and a Date's string is the full ISO form.

*Source: book activity 5.4.4*

##### W5-N8

*mcq · Generated: near-miss output*

**Question:** Which string does `JSON.stringify({a:{b:1,c:3}}, null, " ")` return?

- **A.** {"a":{"b":1,"c":3}}
- **B.** { "a": { "b": 1, "c": 3, } }
- **C.** { "a": { "b": 1, "c": 3 } }  (correct)
- **D.** { "a":{ "b":1, "c":3 } }

**Answer:** C. { "a": { "b": 1, "c": 3 } }

**Explanation:** A spacer adds newlines and two spaces per level, puts a space after each colon, and never adds a trailing comma.

**Why not the others:**
- A: That is the output without a spacer.
- B: stringify never writes a trailing comma.
- D: With a spacer, each colon is followed by one space.

*Source: book activity 5.4.6*

#### 5.2 React building blocks (book questions)

##### W5-N9

*mcq · Generated: which file*

**Question:** A Parcel React project has `src/index.html`, `src/index.js`, `src/App.js` and `src/App.css`. `index.js` calls `document.getElementById('root')`. Which file defines the element with `id="root"`?

- **A.** `src/index.js`
- **B.** `src/index.html`  (correct)
- **C.** `src/App.js`
- **D.** `src/App.css`

**Answer:** B. `src/index.html`

**Explanation:** index.html is the page; it holds the empty root div that React fills.

**Why not the others:**
- A: index.js looks the element up; it does not create it.
- C: App.js returns the component's JSX, which goes inside the root.
- D: App.css holds styles, not elements.

*Source: book activity 5.5.4*

##### W5-N10

*mcq · key question (JSX is JavaScript: one parent element (or a fragment) per expression.) · Generated: near-miss syntax*

**Question:** Which statement assigns `names` a valid JSX expression?

- **A.** `const names = <p>Marcus</p><p>Lee</p>;`
- **B.** `const names = (<p>Marcus</p> <p>Lee</p>);`
- **C.** `const names = <><p>Marcus</p><p>Lee</p>;`
- **D.** `const names = (<div><p>Marcus</p><p>Lee</p></div>);`  (correct)

**Answer:** D. `const names = (<div><p>Marcus</p><p>Lee</p></div>);`

**Explanation:** Two elements need one parent: here a div. Parentheses are allowed but do not create a parent.

**Why not the others:**
- A: Two sibling elements are not one expression.
- B: Parentheses only group; the two paragraphs are still siblings.
- C: The fragment is opened but never closed with </>.

*Source: book activity 5.6.6*

##### W5-N11

*mcq · Generated: output prediction*

**Question:** What is the `href` of the rendered link?

```
function App() {
   const url = "http://youtube.com/";
   return <a href="{url}">Videos</a>;
}
```

- **A.** `{url}`  (correct)
- **B.** `http://youtube.com/`
- **C.** `url`
- **D.** The file does not compile

**Answer:** A. `{url}`

**Explanation:** In quotes, an attribute value is a plain string, braces included. Only `href={url}` inserts the variable.

**Why not the others:**
- B: That needs braces without quotes: href={url}.
- C: The braces are part of the string too: the text is {url}.
- D: A quoted string with braces inside is valid JSX.

*Source: book activity 5.6.4*

##### W5-N13

*mcq · key question (Props: "1" in quotes is a string, {1} is a number; === does not convert.) · Generated: edge case*

**Question:** What does `<DaysRemaining days="1" />` render?

```
function DaysRemaining(props) {
   if (props.days === 0) {
      return <p>No days remaining!</p>;
   }
   else if (props.days === 1) {
      return <p>One day remains.</p>;
   }
   else {
      return <p>{props.days} days remain.</p>;
   }
}
```

- **A.** One day remains.
- **B.** 1 days remain.  (correct)
- **C.** No days remaining!
- **D.** days remain.

**Answer:** B. 1 days remain.

**Explanation:** In quotes, `days` is the string "1", and `"1" === 1` is false. The else branch prints the string: "1 days remain."

**Why not the others:**
- A: That needs the number: days={1}.
- C: "1" is neither 0 nor equal to 0.
- D: The prop is not missing: it holds "1", which renders.

*Source: book activity 5.10.2*

##### W5-N14

*fill · Generated: which file*

**Question:** App renders a Review, and Review renders a Rating with `stars={props.rating}`. Each component is in its own module: `Rating.js`, `Review.js`, `App.js`.

**Parts and answers:**
- Show star images instead of "3/4 stars": edit: **Rating  (choices: Rating, Review, App)**
- Modules with an export statement: **All three  (choices: Rating.js only, Rating.js and Review.js only, All three)**
- Modules with an import statement: **App.js and Review.js only  (choices: Rating.js only, App.js and Review.js only, All three)**

**Explanation:** Rating draws the stars. Every module exports its component; Rating uses no other component, so only Review (imports Rating) and App (imports Review) import.

*Source: book activities 5.7.6 and 5.7.7*

#### 5.3 Events and state (book questions)

##### W5-N12

*multi · key question (Pass the handler, do not call it: onClick={f} or onClick={() => f(x)}.) · Generated: select all (zero, one or more)*

**Question:** `helloClick()` takes no parameters and shows an alert. Which buttons show the alert **only when clicked**? Select all that apply.

- **A.** `<button onClick={helloClick}>`  (correct)
- **B.** `<button onClick={helloClick()}>`
- **C.** `<button onClick={() => helloClick()}>`  (correct)
- **D.** `<button onclick={helloClick}>`
- **E.** `<button onClick="helloClick()">`

**Answer:** A. `<button onClick={helloClick}>`, C. `<button onClick={() => helloClick()}>`

**Explanation:** React needs a function in camelCase `onClick`: the function itself, or an arrow that calls it. `helloClick()` runs during the render; lowercase `onclick` is ignored with a warning; a string is not a function, and React reports an error.

*Source: book activity 5.8.5*

##### W5-N15

*mcq · Generated: output prediction*

**Question:** Greeting is rendered as `<Greeting name="Maria" />`. The user clicks Say Hey twice. What does the paragraph show?

```
function Greeting(props) {
   let greeting = "Hi!";
   return (
      <div>
         <p>{greeting}</p>
         <button onClick={() => greeting = `Hey, ${props.name}!`}>
            Say Hey
         </button>
      </div>
   );
}
```

- **A.** Hey, Maria!
- **B.** Hey, Maria! after the second click only
- **C.** Hi!  (correct)
- **D.** Nothing: the paragraph empties

**Answer:** C. Hi!

**Explanation:** The click assigns a plain variable. Nothing asks React to render again, so the paragraph keeps showing "Hi!".

**Why not the others:**
- A: That needs a state setter: setGreeting(...).
- B: Clicking again only reassigns the same variable; still no render.
- D: The DOM is not touched at all.

*Source: book activity 5.9.2*

##### W5-N16

*fill · key question (A setter schedules a render; the variable keeps its old value until then, and updaters chain.) · Generated: state trace*

**Question:** `count` starts at 0. The user clicks the button once.

```
const [count, setCount] = useState(0);
function addThree() {
   setCount(count + 1);
   setCount(count + 1);
   setCount(count + 1);
   console.log(count);
}
// <p>{count}</p>  <button onClick={addThree}>
```

**Parts and answers:**
- Logged value: **0  (choices: 0, 1, 3, undefined)**
- Screen after the click: **1  (choices: 0, 1, 3, 2)**
- Screen if each call were `setCount(prev => prev + 1)`: **3  (choices: 1, 3, 0, 2)**

**Explanation:** All three calls use the same `count`, 0, so each asks for 1: the screen shows 1. The log runs before the re-render and prints 0. Updaters receive the latest value: 0 to 1 to 2 to 3.

*Source: book activity 5.9.3 (beyond book: stale value)*

##### W5-N17

*mcq · Generated: near-miss syntax*

**Question:** `movie` is `{ title: "Inception", rating: "PG-13", releaseYear: 2010 }`. Which call changes the rating to "PG" and the year to 1982 but keeps the title?

- **A.** `setMovie({ rating: "PG", releaseYear: 1982 })`
- **B.** `setMovie(prev => ({ rating: "PG", releaseYear: 1982, ...prev }))`
- **C.** `setMovie(prev => ({ ...prev, title: "Tron" }))`
- **D.** `setMovie(prev => ({ ...prev, rating: "PG", releaseYear: 1982 }))`  (correct)

**Answer:** D. `setMovie(prev => ({ ...prev, rating: "PG", releaseYear: 1982 }))`

**Explanation:** Spread the old object first, then override: later properties win.

**Why not the others:**
- A: The setter replaces the object, so the title is lost.
- B: The spread comes last, so the old rating and year overwrite the new ones: nothing changes.
- C: This changes the title and keeps the rest, the opposite of what is asked.

*Source: book activity 5.9.5*

##### W5-N18

*multi · Generated: select all (zero, one or more)*

**Question:** Which elements render **only** the "Account Information" heading? Select all that apply.

```
function Account(props) {
   return (
      <>
         <h1>Account Information</h1>
         { props.balance > 0 &&
            <p>You owe ${props.balance}.</p>
         }
      </>
   );
}
```

- **A.** `<Account balance={0} />`  (correct)
- **B.** `<Account />`  (correct)
- **C.** `<Account balance={10.55} />`
- **D.** `<Account balance="0" />`  (correct)
- **E.** `<Account balance={-5} />`  (correct)

**Answer:** A. `<Account balance={0} />`, B. `<Account />`, D. `<Account balance="0" />`, E. `<Account balance={-5} />`

**Explanation:** The paragraph renders only when `balance > 0` is true. 0, undefined (missing), "0" (converted to 0) and -5 all give false, and false renders nothing. Only 10.55 shows "You owe $10.55."

*Source: book activity 5.10.5*

##### W5-N19

*mcq · key question (cond && jsx renders nothing for false but renders 0 for 0.) · Generated: output prediction*

**Question:** What does `<Cart count={0} />` render inside the div?

```
function Cart(props) {
   return <div>{props.count && <p>You have items.</p>}</div>;
}
```

- **A.** The digit 0  (correct)
- **B.** Nothing
- **C.** You have items.
- **D.** false

**Answer:** A. The digit 0

**Explanation:** `0 && x` evaluates to 0. React renders false, null and undefined as nothing, but a number is shown.

**Why not the others:**
- B: That is what happens for false; 0 is a number, and numbers render.
- C: 0 is falsy, so the paragraph is skipped.
- D: The expression is 0, not false, and React never prints the word false.

*Source: book activity 5.10.5 (beyond book: 0 && renders 0)*

##### W5-W1

*written · Generated: code repair*

**Question:** Clicking Change Title shows "Titanic, , " instead of "Titanic, PG-13, 2010". Fix `changeTitle`.

```
const [movie, setMovie] = useState({
   title: "Inception", rating: "PG-13", releaseYear: 2010
});
function changeTitle() {
   setMovie({ title: "Titanic" });
}
```

**Model answer points:**
- The new object copies the old properties with the spread operator (...prevState or ...movie)
- title: "Titanic" comes after the spread, so it overrides the old title
- The object is passed to setMovie (directly or returned from an updater, with parentheses around the object literal)

**Model answer:** ```
function changeTitle() {
   setMovie(prevState => ({
      ...prevState, title: "Titanic"
   }));
}
```

**Explanation:** A state setter replaces the whole object, so the old rating and year must be copied into the new one.

*Source: book activity 5.9.5*

#### 5.4 Forms (book questions)

##### W5-N20

*fill · Generated: state trace*

**Question:** The form keeps all inputs in one object with `setInputs(values => ({...values, [name]: value}))` and `useState({})`. Its alert is ``Username: ${inputs.username}\nEmail: ${inputs.email}``.

**Parts and answers:**
- `inputs` when the form first loads: **{}  (choices: null, {}, { username: "", email: "" })**
- After typing `snoopy` as the username only: **{ username: "snoopy" }  (choices: { username: "snoopy" }, { username: "snoopy", email: "" }, {})**
- The alert's second line then: **Email: undefined  (choices: Email:, Email: undefined, Email: null)**

**Explanation:** Each change adds or replaces one key, so only username exists. A missing key reads as undefined, and a template literal writes it as the word undefined.

*Source: book activity 5.12.5 and figure 5.12.2*

##### W5-N21

*mcq · key question (Controlled input = value from state + onChange that sets it.) · Generated: near-miss*

**Question:** A controlled input has `value={username}` and `onChange={(e) => setUsername(e.target.value)}`. A developer deletes the `onChange` attribute and keeps `value`. What happens when the user types?

- **A.** The text appears, but the state stays ""
- **B.** The input becomes uncontrolled and works as before
- **C.** Nothing appears: the box ignores typing  (correct)
- **D.** React throws an error and the form stops rendering

**Answer:** C. Nothing appears: the box ignores typing

**Explanation:** The box always shows `username`, and nothing changes `username` any more: the field is read-only. React warns about a value without onChange.

**Why not the others:**
- A: A controlled input shows only the state, so the typed text cannot appear.
- B: Removing value, not onChange, makes it uncontrolled.
- D: React only logs a warning in the console; the form keeps rendering and the box is read-only.

*Source: book activity 5.12.4*

#### 5.5 Fetching data (book questions)

##### W5-N22

*order · Generated: ordering*

**Question:** App calls `useState([{ high: 0 }])` and has `useEffect(() => { ... fetchForecast(); }, [])`. Put what happens in order.

**Correct order:**
1. App renders "Day 1 high is 0."
2. The effect function runs and calls fetchForecast()
3. fetch sends the request and fetchForecast waits
4. response.json() turns the body into an object
5. setForecast(result.forecast) stores the five days
6. App renders "Day 1 high is 82."

**Explanation:** An effect runs after the render. The fetch and json() are awaited in order, and only the setter causes the second render.

*Source: book activity 5.17.4*

##### W5-N23

*mcq · Generated: edge case*

**Question:** The URL has a typo and the server answers 404. What happens?

```
async function fetchForecast() {
   const response = await fetch(url);
   if (response.ok) {
      const result = await response.json();
      console.log("Day 1 high is " + result.forecast[0].high);
   }
}
fetchForecast();
```

- **A.** fetch throws, and an uncaught error appears
- **B.** Nothing is logged and no error appears  (correct)
- **C.** "Day 1 high is undefined" is logged
- **D.** response.json() throws a SyntaxError

**Answer:** B. Nothing is logged and no error appears

**Explanation:** fetch resolves for any HTTP reply, 404 included; only a network failure rejects. `response.ok` is false, so the if block is skipped.

**Why not the others:**
- A: A 404 is a reply, so the promise resolves.
- C: The if block never runs, so nothing is logged.
- D: json() is inside the skipped if block, so it is never called.

*Source: book activity 5.17.2 (beyond book: 404 does not throw)*

##### W5-N24

*multi · key question (Effects run after the render; the dependency array decides when they run again.) · Generated: select all (zero, one or more)*

**Question:** App has `const [zip, setZip] = useState("90210")`, a form whose submit handler calls `setZip(event.target.zip.value)`, and `useEffect(() => { ... }, [zip])`. The forecast for 90210 is showing. Which actions make the effect run again? Select all that apply.

- **A.** Typing 10001 without clicking Submit
- **B.** Typing 10001 and clicking Submit  (correct)
- **C.** Clicking Submit with 90210 typed in the box
- **D.** Clicking Submit with the box empty  (correct)
- **E.** Clicking a forecast list item

**Answer:** B. Typing 10001 and clicking Submit, D. Clicking Submit with the box empty

**Explanation:** The effect runs again only when `zip` gets a different value. Typing changes no state; submitting 90210 sets the same value (no render); submitting an empty box sets zip to "", a change.

*Source: book activity 5.17.5*

##### W5-N25

*mcq · Generated: booklet screen*

**Question:** In the finished forecast app, the forecast for 90210 is showing. The user clears the ZIP box and clicks Submit. The API answers `{ "success": false, "error": "Invalid ZIP code." }`. What does the app show when it is done?

- **A.** The heading for 90210, the error, and the old forecast
- **B.** The heading for 90210 and the old forecast only
- **C.** The heading with no ZIP, "Loading..." and no forecast
- **D.** The heading with no ZIP, the error, and no forecast  (correct)

**Answer:** D. The heading with no ZIP, the error, and no forecast

**Explanation:** `zip` becomes "", so the heading shows no ZIP. The effect clears the list with `setForecast([])`, sets the error from `result.error`, and sets isLoading back to false.

**Why not the others:**
- A: The heading shows the zip state, which is now empty, and the old list was cleared.
- B: The submit did change zip, so the effect ran and cleared the list.
- C: "Loading..." shows only while isLoading is true; the effect sets it false at the end.

*Source: book activity 5.17.6*

##### W5-W2

*written · Generated: code repair*

**Question:** This App keeps sending requests to the weather API. Change it so it fetches only once, after the first render.

```
useEffect(() => {
   async function fetchForecast() {
      const response = await fetch(url);
      if (response.ok) {
         const result = await response.json();
         setForecast(result.forecast);
      }
   }
   fetchForecast();
});
```

**Model answer points:**
- Add an empty dependency array [] as useEffect's second argument
- Explain: without it the effect runs after every render, and setForecast causes a new render each time

**Model answer:** ```
useEffect(() => {
   async function fetchForecast() { ... }
   fetchForecast();
}, []);
```

**Explanation:** With no dependency array, every render runs the effect, whose setter renders again. `[]` means: run once, after the first render.

*Source: book activity 5.17.4*

### Chapter 6: Node.js and Express, book questions

#### 6.1 Full stack and Node.js (book questions)

##### W6-N23

*multi · Generated: select all (zero, one or more)*

**Question:** Which statements are true? Select all that apply.

- **A.** A web app's front end reads data directly from the database.
- **B.** React is a JavaScript library.  (correct)
- **C.** Express is a framework used with Node.js.  (correct)
- **D.** Angular uses TypeScript.  (correct)
- **E.** Vue.js is a JavaScript library, like React.

**Answer:** B. React is a JavaScript library., C. Express is a framework used with Node.js., D. Angular uses TypeScript.

**Explanation:** The front end asks the back end, which talks to the database. React is a library (not a framework), Express is the Node.js framework, and Angular is built with TypeScript. Vue.js, unlike React, is a framework.

*Source: book activities 6.1.2, 6.1.3, 6.1.4*

##### W6-N1

*mcq · key question (The bare http server has no routing: one callback answers every request the same way.) · Generated: output prediction*

**Question:** This server is running. The browser requests `http://localhost:3000/about`. What does it get?

```
const http = require("http");

http.createServer(function(request, response) {
   response.writeHead(200, {"Content-Type": "text/html"});
   response.write("<h1>Hello, Node.js!</h1>");
   response.end();
}).listen(3000);
```

- **A.** 404, because no code handles /about
- **B.** The Hello, Node.js! page, status 200  (correct)
- **C.** An empty page, status 200
- **D.** No response: the browser keeps waiting

**Answer:** B. The Hello, Node.js! page, status 200

**Explanation:** The callback runs for every request and never looks at `request.url`, so /about gets the same 200 page as /.

**Why not the others:**
- A: Only a framework like Express sends 404 for unknown paths. Here the callback answers everything.
- C: write() added the heading and end() sent it, so the body is not empty.
- D: end() is called, so the response is finished and sent.

*Source: book activity 6.2.4*

##### W6-N2

*fill · Generated: near-miss method names*

**Question:** Name the call that does each job in the http server above.

**Parts and answers:**
- Starts listening for requests: **listen()  (choices: require(), createServer(), listen(), end())**
- Sets the status code: **writeHead()  (choices: write(), writeHead(), end(), listen())**
- Finishes the response: **end()  (choices: write(), writeHead(), listen(), end())**

**Explanation:** `createServer` only builds the server; `listen` starts it. Inside the callback, `writeHead` sets status and type, `write` adds body text, and `end` finishes the response.

*Source: book activity 6.2.4*

##### W6-N3

*multi · Generated: select all (zero, one or more)*

**Question:** The line `response.end();` is deleted from the http server. A browser requests `/`. Which statements are true? Select all that apply.

- **A.** The browser receives status 200.  (correct)
- **B.** Node ends the response itself when the callback returns.
- **C.** The page never finishes loading.  (correct)
- **D.** The callback still runs for the request.  (correct)
- **E.** Node prints an error saying end() was never called.

**Answer:** A. The browser receives status 200., C. The page never finishes loading., D. The callback still runs for the request.

**Explanation:** The callback runs; `writeHead` and `write` send the status line and the heading, but without `end()` the response is never finished, so the page keeps loading. Node never closes it for you and prints no error.

*Source: book activity 6.2.4 (end step)*

#### 6.2 npm and packages (book questions)

##### W6-N4

*fill · Generated: which block, which command*

**Question:** A project should start its server with a short npm command.

```
{
  "name": "my-web-server",
  "main": "server.js",
  "____": {
    "start": "node server.js"
  }
}
```

**Parts and answers:**
- Block that holds "start": **scripts  (choices: main, bin, scripts, config)**
- Command that runs it: **npm start  (choices: node start, npx start, npm start, npm exec start)**

**Explanation:** Commands live in `"scripts"`; `npm start` runs the `"start"` script, here `node server.js`.

*Source: book activity 6.2.6*

##### W6-N5

*multi · key question (The caret rule decides which versions npm may install.) · Generated: select all (zero, one or more)*

**Question:** package.json lists `"underscore": "^1.9.1"` and there is no package-lock.json. Which versions may npm install? Select all that apply.

- **A.** 1.9.2  (correct)
- **B.** 1.10.0  (correct)
- **C.** 2.0.0
- **D.** 1.8.9
- **E.** 1.9.1  (correct)

**Answer:** A. 1.9.2, B. 1.10.0, E. 1.9.1

**Explanation:** The caret keeps the major number (1) and allows anything at or above 1.9.1. 2.0.0 changes the major number; 1.8.9 is older than 1.9.1.

*Source: book section on package-lock.json (caret example)*

##### W6-N6

*tf · Generated: true or false*

**Question:** True or false?

**True or false:**
1. A project's package.json and package-lock.json may list different versions of the same dependency. **True.** package.json holds a range such as ^1.9.1; the lock file holds the exact version installed, such as 1.10.0.
2. `npm list` shows the global packages as well as the local ones. **False.** It shows local packages only; `npm list -g` shows the global ones.
3. `npm install grunt -g` installs grunt into the project's node_modules folder. **False.** -g installs into {prefix}/node_modules.
4. `npm install mkdirp` adds mkdirp to the "dependencies" block of package.json. **True.** npm records every local install in dependencies (with a caret range).
5. `node test.js` opens the interactive Node.js shell. **False.** It runs test.js; plain `node` opens the shell.

*Source: book activities 6.2.2, 6.2.5, 6.2.6*

#### 6.3 Modules (book questions)

##### W6-N25

*multi · Generated: near-miss syntax, select all*

**Question:** Each line is added to a module file on its own. Which ones load without a SyntaxError? Select all that apply.

- **A.** `export const name = "Alex";`  (correct)
- **B.** `const export name = "Alex";`
- **C.** `export sayHi;`
- **D.** `export function item1() {}`  (correct)
- **E.** `export { sayHello, sayHi };`  (correct)

**Answer:** A. `export const name = "Alex";`, D. `export function item1() {}`, E. `export { sayHello, sayHi };`

**Explanation:** `export` goes in front of a declaration, or before a braced list of names. A bare name after export needs braces, and export cannot sit after const.

*Source: book activity 6.3.3*

##### W6-N8

*mcq · Generated: near-miss syntax*

**Question:** goodbye.js ends with `export default sayGoodbye;`. Which import line in the module demo page works?

- **A.** `import { sayGoodbye } from "./goodbye.js";`
- **B.** `import sayGoodbye from "goodbye.js";`
- **C.** `import default from "./goodbye.js";`
- **D.** `import bye from "./goodbye.js";`  (correct)

**Answer:** D. `import bye from "./goodbye.js";`

**Explanation:** A default import has no braces, and its local name is your choice: `bye` works, called as `bye()`.

**Why not the others:**
- A: Braces ask for a named export called sayGoodbye, which goodbye.js does not have: SyntaxError before anything runs.
- B: Without ./ the browser cannot resolve the module: "Failed to resolve module specifier".
- C: default is a keyword, not a name you can import into.

*Source: book activity 6.3.4*

##### W6-N9

*mcq · key question (Missing export fails at import time, before any line runs; missing import fails at the call.) · Generated: output prediction*

**Question:** In the module demo, hello.js changes its last line to `export { sayHello };`. The page is unchanged:

```
import { sayHello, sayHi } from "./hello.js";
import sayGoodbye from "./goodbye.js";
sayHello();
sayHi();
sayGoodbye();
```

Which alerts appear?

- **A.** Hello!, then an error at `sayHi()`
- **B.** Hello! and Goodbye!
- **C.** None: the page stops first  (correct)
- **D.** Hello!, Hi! and Goodbye!

**Answer:** C. None: the page stops first

**Explanation:** The browser links every import before running any line. hello.js does not provide sayHi, so a SyntaxError stops the page before `sayHello()`.

**Why not the others:**
- A: That happens when the page forgets to import sayHi. A missing export fails earlier, at the import.
- B: Nothing runs after a failed import, not even the later calls.
- D: sayHi is no longer exported, so the import cannot succeed.

*Source: book activity 6.3.5 question 3*

##### W6-N10

*mcq · Generated: output prediction*

**Question:** The module demo page drops sayHi from its import. hello.js still exports both functions.

```
import { sayHello } from "./hello.js";
import sayGoodbye from "./goodbye.js";
sayHello();
sayHi();
sayGoodbye();
```

Which alerts appear?

- **A.** Hello!, then a ReferenceError at `sayHi()`  (correct)
- **B.** No alert: a SyntaxError at the import line
- **C.** Hello! and Goodbye!: `sayHi()` is skipped
- **D.** Hello!, Hi! and Goodbye!: hello.js exports sayHi

**Answer:** A. Hello!, then a ReferenceError at `sayHi()`

**Explanation:** Every import succeeds, so `sayHello()` runs. The page never imported sayHi, so the call throws a ReferenceError and Goodbye! never appears.

**Why not the others:**
- B: Both imports name things the modules really export, so linking succeeds.
- C: A call to an undefined name is not skipped: it throws and stops the script before sayGoodbye().
- D: Exporting is not enough: this page did not import sayHi.

*Source: book activity 6.3.5 question 2*

##### W6-N11

*multi · Generated: select all (zero, one or more)*

**Question:** Starting from the working module demo, which single changes stop the page **before any alert**? Select all that apply.

- **A.** Removing `type="module"` from the script tag  (correct)
- **B.** Writing `"hello.js"` instead of `"./hello.js"`  (correct)
- **C.** Opening index.html from disk as `file://`  (correct)
- **D.** Removing the `sayHi()` call
- **E.** Importing the default as `import bye`

**Answer:** A. Removing `type="module"` from the script tag, B. Writing `"hello.js"` instead of `"./hello.js"`, C. Opening index.html from disk as `file://`

**Explanation:** Without type="module" the import line is a SyntaxError; a path without ./ cannot be resolved; a file:// page may not download modules. Removing a call or renaming the default import still runs fine.

*Source: book activity 6.3.5 questions 1, 4, 5*

#### 6.4 Express (book questions)

##### W6-N7

*tf · Generated: true or false*

**Question:** The server is `const app = express(); app.use(express.static("public")); app.listen(3000);`. True or false?

**True or false:**
1. `express()` starts the server. **False.** It only creates the app; listen() starts it.
2. To be served, `images/dog.jpg` must sit inside the public folder. **True.** express.static serves only files under the folder it was given.
3. A request for `/bye.html`, with no such file, gets 404. **True.** Static finds nothing, no route answers, and Express sends 404 Cannot GET /bye.html.
4. `express.static` is middleware. **True.** It is enabled with app.use and runs for each request like any middleware.

*Source: book activities 6.4.2, 6.5.4*

##### W6-N12

*multi · key question (A route matches on method and path; Express matching ignores case and a trailing slash.) · Generated: which request matches, select all*

**Question:** The server has only these two routes.

```
app.get("/hello", function(req, res) {
   res.send("<h1>Hello, Express!</h1>");
});
app.post("/goodbye", function(req, res) {
   res.send("<h1>Goodbye, Express!</h1>");
});
```

Which requests get the Hello, Express! page? Select all that apply.

- **A.** `POST /hello`
- **B.** `GET /Hello`  (correct)
- **C.** `GET /hello/`  (correct)
- **D.** `GET /hellooo`
- **E.** `GET /hello?x=1`  (correct)

**Answer:** B. `GET /Hello`, C. `GET /hello/`, E. `GET /hello?x=1`

**Explanation:** Matching ignores letter case and one trailing slash, and the query string is not part of the path. POST /hello has the wrong method (404 Cannot POST /hello); /hellooo is a different path.

*Source: book activities 6.4.3, 6.4.4*

##### W6-N13

*mcq · key question (The order rule: Express stops at the first function that sends.) · Generated: output prediction (terminal)*

**Question:** logRequest is now enabled **after** the route:

```
const logRequest = function(req, res, next) {
   console.log(`Request: ${req.method} for ${req.path}`);
   next();
};
app.get("/hello", function(req, res) {
   res.send("<h1>Hello, Express!</h1>");
});
app.use(logRequest);
```

The browser requests GET /hello, then GET /other. What does the terminal show?

- **A.** `Request: GET for /hello` only
- **B.** `Request: GET for /hello`, then `Request: GET for /other`
- **C.** Nothing at all
- **D.** `Request: GET for /other` only  (correct)

**Answer:** D. `Request: GET for /other` only

**Explanation:** For /hello the route sends first, so the walk stops before the logger. /other passes the route (no match), reaches logRequest, and is logged before the 404.

**Why not the others:**
- A: The /hello route answers before logRequest is reached.
- B: That is the order with app.use above the route.
- C: /other does reach the logger, because no earlier function sent anything.

*Source: book activity 6.4.5 question 4*

##### W6-N14

*mcq · key question (Middleware must call next() or send; otherwise the request hangs.) · Generated: output prediction (browser)*

**Question:** logRequest has lost its `next()` call and is enabled above the /hello route:

```
const logRequest = function(req, res, next) {
   console.log(`Request: ${req.method} for ${req.path}`);
};
app.use(logRequest);
app.get("/hello", function(req, res) {
   res.send("<h1>Hello, Express!</h1>");
});
```

What does the browser get for GET /hello?

- **A.** The Hello, Express! page, after the log line
- **B.** No response: it keeps waiting  (correct)
- **C.** 404 `Cannot GET /hello`
- **D.** A 500 error page

**Answer:** B. No response: it keeps waiting

**Explanation:** The logger prints its line and returns. Nobody calls next() and nobody sends, so the request just hangs.

**Why not the others:**
- A: The route never runs, because only next() would pass the request on.
- C: Express sends its 404 only when the list runs out; here the walk is stuck in the logger.
- D: Nothing throws, so there is no error to report.

*Source: book activity 6.4.5 question 3*

##### W6-N24

*written · Generated: fix the code*

**Question:** This server should log every request and answer GET /hello with Hello, Express!, but the browser never gets an answer. Rewrite `logRequest` so it works.

```
const logRequest = function(req, res) {
   console.log(`Request: ${req.method} for ${req.path}`);
};
app.use(logRequest);
app.get("/hello", function(req, res) {
   res.send("<h1>Hello, Express!</h1>");
});
```

**Model answer points:**
- Add next as the third parameter
- Call next() after logging, so the request moves on to the /hello route

**Model answer:** ```
const logRequest = function(req, res, next) {
   console.log(`Request: ${req.method} for ${req.path}`);
   next();
};
```

**Explanation:** Middleware must either send a response or call `next()`. Running the fixed version logs `Request: GET for /hello` and the page shows.

*Source: book activity 6.4.5*

##### W6-N22

*mcq · Generated: which middleware*

**Question:** Which third-party middleware keeps a user's temporary session data on the server?

- **A.** express-session  (correct)
- **B.** cookie-parser
- **C.** compression
- **D.** csurf

**Answer:** A. express-session

**Explanation:** express-session manages session data on the server.

**Why not the others:**
- B: cookie-parser only parses the Cookie header of a request.
- C: compression compresses response bodies.
- D: csurf protects against cross-site request forgery.

*Source: book activity 6.4.6*

#### 6.5 Request data (book questions)

##### W6-N19

*fill · Generated: output prediction*

**Question:** What heading does each request show?

```
app.get("/hello", function(req, res) {
   res.send(`<h1>Hello, ${req.query.name}!</h1>`);
});
```

**Parts and answers:**
- /hello?name=Doctor+Who: **Hello, Doctor Who!  (choices: Hello, Doctor+Who!, Hello, Doctor Who!, Hello, Doctor!, Hello, undefined!)**
- /hello: **Hello, undefined!  (choices: Hello, !, 404 Cannot GET /hello, Hello, undefined!, Hello, null!)**

**Explanation:** In a query string `+` stands for a space. With no query at all, `req.query.name` is undefined, and the template prints the word undefined.

*Source: book activity 6.5.3*

##### W6-N15

*order · Generated: ordering*

**Question:** Put the steps of the form example in the order they happen. The server uses `express.static`, `express.urlencoded` and `app.post("/hello", ...)`.

**Correct order:**
1. The browser requests /hello.html and express.static sends it
2. The user types a name and age and presses Submit
3. The browser sends POST /hello with a URL-encoded body
4. express.urlencoded() parses the body into req.body
5. The POST /hello route sends the greeting

**Explanation:** Two requests: a GET for the form page, answered by static, then the POST, which passes the parser before it reaches the route.

*Source: book activity 6.5.4 (animation steps)*

##### W6-N16

*mcq · key question (Query, body and params: three places, three objects.) · Generated: near-miss syntax*

**Question:** A form posts `name=Tamika&age=24` to `app.post("/hello", ...)`, and `express.urlencoded` is enabled. Which expression is the age inside the route?

- **A.** `req.query.age`
- **B.** `res.body.age`
- **C.** `req.params.age`
- **D.** `req.body.age`  (correct)

**Answer:** D. `req.body.age`

**Explanation:** Posted form data travels in the request body, and the parser puts it in `req.body`. Its value is the string "24".

**Why not the others:**
- A: req.query holds data after ? in the URL; the form put nothing there.
- B: res is the response being built; the data came with the request.
- C: req.params holds :name parts of the route path, and /hello has none.

*Source: book activity 6.5.4*

##### W6-N17

*mcq · Generated: output prediction*

**Question:** The line `app.use(express.urlencoded({extended: false}));` is deleted. The user submits Tamika and 24 to this route:

```
app.post("/hello", function(req, res) {
   const html = `<h1>Hello, ${req.body.name}!</h1>
      <p>You are ${req.body.age} years old.</p>`;
   res.send(html);
});
```

What does the browser get?

- **A.** Hello, undefined! You are undefined years old.
- **B.** 404 `Cannot POST /hello`
- **C.** A 500 error page  (correct)
- **D.** Hello, Tamika! You are 24 years old.

**Answer:** C. A 500 error page

**Explanation:** Nothing parses the body, so `req.body` is undefined. Reading `.name` of undefined throws a TypeError, and Express answers 500.

**Why not the others:**
- A: That would need req.body to be an empty object. Without any parser it is undefined itself.
- B: The POST /hello route exists and matches; it fails while running.
- D: Express does not parse request bodies by itself.

*Source: book section on express.urlencoded*

##### W6-N18

*mcq · Generated: which header*

**Question:** The hello.html form (`method="post" action="/hello"`) is submitted. What Content-Type does the request carry?

- **A.** text/html; charset=utf-8
- **B.** application/json; charset=utf-8
- **C.** multipart/form-data
- **D.** application/x-www-form-urlencoded  (correct)

**Answer:** D. application/x-www-form-urlencoded

**Explanation:** A plain HTML form sends its fields URL-encoded, `name=Tamika&age=24`, with that Content-Type. It is exactly what express.urlencoded parses.

**Why not the others:**
- A: text/html is what the server sends back, not what the form sends.
- B: JSON bodies come from JavaScript fetch calls, not from a plain form.
- C: multipart/form-data is used only when the form sets enctype for file uploads.

*Source: book activity 6.5.4 question 1*

##### W6-N20

*multi · Generated: which request matches, select all*

**Question:** Which requests show a profile page from this route? Select all that apply.

```
app.get("/users/:username", function(req, res) {
   res.send("<h1>Profile for " + req.params.username + "</h1>");
});
```

- **A.** `/users/abc`  (correct)
- **B.** `/users/jblack?x=1`  (correct)
- **C.** `/users/`
- **D.** `/user/jblack`
- **E.** `/users/a/b`

**Answer:** A. `/users/abc`, B. `/users/jblack?x=1`

**Explanation:** A parameter matches exactly one non-empty path segment, and the query string is ignored. /users/ has an empty segment, /user/ is a different path, and a/b is two segments: all 404.

*Source: book activity 6.5.6*

##### W6-N21

*fill · key question (app.param must call next(); res.json and res.status decide what the client receives.) · Generated: output prediction (network)*

**Question:** What does each request get?

```
app.param("zip", function(req, res, next, zip) {
   if (zip === "80015") {
      req.forecast = { high: 95, low: 72 };
   }
   next();
});
app.get("/weather/:zip", function(req, res) {
   if (req.forecast) {
      res.json(req.forecast);
   }
   else {
      res.status(404).json({ error: "Unknown ZIP code" });
   }
});
```

**Parts and answers:**
- /weather/12345: **404 with {"error":"Unknown ZIP code"}  (choices: 200 with {"error":"Unknown ZIP code"}, 404 with {"error":"Unknown ZIP code"}, 404 Cannot GET /weather/12345, 200 with {})**
- /weather/80015, with next() removed: **No response at all  (choices: 200 with {"high":95,"low":72}, 404 with the error JSON, No response at all, 500 error page)**

**Explanation:** 12345 sets no forecast, so the route sends status 404 with the JSON error body. Without next() the parameter middleware never hands the request to the route, so nothing is sent.

*Source: book activity 6.5.7*

### Chapter 7: MongoDB and REST APIs, book questions

#### 7.1 MongoDB (book questions)

##### W7-N1

*fill · Generated: output prediction*

**Question:** The autos collection: 100 Ford Fusion, year 2014, price 13500, options engine start and moon roof; 200 Honda Accord, 2013, 16900, spoiler, alloy wheels, sunroof; 300 Dodge Avenger, 2012, 10800, leather seats; 400 Toyota Corolla, 2013, 13400, antitheft.

Which autos does each command return?

**Parts and answers:**
- `db.autos.find({ year: { $gte: 2013 } })`: **100, 200 and 400  (choices: 100 only, 100, 200 and 400, 200 and 400, 100, 200, 300 and 400)**
- `db.autos.findOne({ year: { $gte: 2013 } })`: **100 only  (choices: 100, 200 and 400, 400 only, 100 only, null)**

**Explanation:** Three autos have a year of 2013 or later. `find` returns all of them; `findOne` returns only the first match in the collection, auto 100.

*Source: book activity 7.2.6*

##### W7-N2

*multi · key question (Which calls give null, which give an empty result: the chapter's most reused trap.) · Generated: select all (zero, one or more)*

**Question:** No document matches the query. Which calls give `null`? Select all that apply.

- **A.** `db.autos.find({ year: { $gte: 2016 } })` in mongosh
- **B.** `db.autos.findOne({ year: { $gte: 2016 } })` in mongosh  (correct)
- **C.** `await Student.find({ name: "Nobody" })`
- **D.** `await Student.findOne({ name: "Nobody" })`  (correct)
- **E.** `await Student.findById("66901e8c09a55e28d1acc296")`, an id no student has  (correct)

**Answer:** B. `db.autos.findOne({ year: { $gte: 2016 } })` in mongosh, D. `await Student.findOne({ name: "Nobody" })`, E. `await Student.findById("66901e8c09a55e28d1acc296")`, an id no student has

**Explanation:** findOne and findById give `null` when nothing matches. find gives an empty result: in mongosh nothing is printed, and in Mongoose it resolves to `[]`.

*Source: book activities 7.2.6 and 7.1.5*

##### W7-N3

*multi · Generated: select all (zero, one or more)*

**Question:** The autos collection: 100 Ford Fusion, year 2014, price 13500, options engine start and moon roof; 200 Honda Accord, 2013, 16900, spoiler, alloy wheels, sunroof; 300 Dodge Avenger, 2012, 10800, leather seats; 400 Toyota Corolla, 2013, 13400, antitheft.

Which queries return exactly autos 100 and 400? Select all that apply.

- **A.** `find({ $and: [ { price: { $lte: 15000 } }, { options: { $in: ["sunroof", "antitheft", "moon roof"] } } ] })`  (correct)
- **B.** `find({ price: { $gte: 13000, $lte: 14000 } })`  (correct)
- **C.** `find({ price: { $gte: 13000 }, price: { $lte: 14000 } })`
- **D.** `find({ $or: [ { make: "Honda" }, { year: { $ne: 2013 } } ] })`
- **E.** `find({ year: 2013, price: { $lt: 15000 } })`

**Answer:** A. `find({ $and: [ { price: { $lte: 15000 } }, { options: { $in: ["sunroof", "antitheft", "moon roof"] } } ] })`, B. `find({ price: { $gte: 13000, $lte: 14000 } })`

**Explanation:** The $and query keeps the autos under 15000 that have one of the options (100 has moon roof, 400 antitheft). The one-object range keeps 13500 and 13400. Writing price twice keeps only the last key, so 300 (10800) also matches. The $or query gives 100, 200, 300; year 2013 under 15000 gives only 400.

*Source: book activity 7.2.6*

##### W7-N4

*mcq · key question (updateOne stops at the first match however many match.) · Generated: output prediction*

**Question:** The autos collection: 100 Ford Fusion, year 2014, price 13500, options engine start and moon roof; 200 Honda Accord, 2013, 16900, spoiler, alloy wheels, sunroof; 300 Dodge Avenger, 2012, 10800, leather seats; 400 Toyota Corolla, 2013, 13400, antitheft.

After this command, which autos have a `sold` field?

```
db.autos.updateOne({ price: { $gt: 10000 } },
   { $set: { sold: true } })
```

- **A.** None: the autos have no `sold` field to set
- **B.** Only auto 100  (correct)
- **C.** All four autos
- **D.** Only auto 200, the most expensive

**Answer:** B. Only auto 100

**Explanation:** All four prices are above 10000, but `updateOne` changes only the first match, auto 100. `$set` creates the missing field. The reply is matchedCount 1, modifiedCount 1.

**Why not the others:**
- A: $set adds a field that does not exist yet.
- C: That is updateMany.
- D: The first match is the first in the collection, not the largest value.

*Source: book activity 7.2.7*

##### W7-N5

*mcq · Generated: output prediction*

**Question:** The superheroes collection: `{ _id: 111, name: "Wonder Woman", stamina: 9, origin: { year: 1941 } }` and `{ _id: 222, name: "Green Lantern", stamina: 5, origin: { year: 1940 } }`.

What does this command change?

```
await SuperHero.updateOne({ "origin.year": { $gt: 1900 } },
   { $set: { "origin.year": 1900 } });
```

- **A.** Wonder Woman's origin year becomes 1900  (correct)
- **B.** Both heroes' origin year becomes 1900
- **C.** No hero changes: origin.year is not a top-level field
- **D.** Green Lantern's origin year becomes 1900

**Answer:** A. Wonder Woman's origin year becomes 1900

**Explanation:** Both origin years are after 1900, and updateOne changes only the first match, Wonder Woman. A dotted path reaches into the nested document.

**Why not the others:**
- B: Only updateMany would change both.
- C: "origin.year" is a valid path into the nested origin document.
- D: Green Lantern matches too, but comes second.

*Source: book activity 7.1.6*

##### W7-N6

*mcq · Generated: near-miss syntax*

**Question:** The superheroes collection: `{ _id: 111, name: "Wonder Woman", stamina: 9, origin: { year: 1941 } }` and `{ _id: 222, name: "Green Lantern", stamina: 5, origin: { year: 1940 } }`.

Which line deletes Wonder Woman?

- **A.** `await SuperHero.deleteOne(111);`
- **B.** `await SuperHero.deleteOne({ id: 111 });`
- **C.** `SuperHero.deleteOne({ _id: 111 });` (no await)
- **D.** `await SuperHero.deleteOne({ _id: 111 });`  (correct)

**Answer:** D. `await SuperHero.deleteOne({ _id: 111 });`

**Explanation:** deleteOne takes a filter object, and the key is `_id`.

**Why not the others:**
- A: A bare number is refused: "Parameter filter to deleteOne() must be an object".
- B: There is no id field in the documents, so nothing is deleted (deletedCount 0).
- C: Without await (or exec) a Mongoose Query is never sent, so nothing is deleted.

*Source: book activity 7.1.6*

##### W7-N26

*mcq · Generated: output prediction*

**Question:** Three students have the birth date 2000-10-05. What does this print?

```
const result = await Student.deleteOne({ birthDate: "2000-10-05" });
console.log(result.deletedCount);
```

- **A.** 3
- **B.** 0
- **C.** 1  (correct)
- **D.** undefined

**Answer:** C. 1

**Explanation:** deleteOne removes only the first match, so one student is gone and deletedCount is 1.

**Why not the others:**
- A: That is deleteMany.
- B: The string is cast to a Date and does match the three students.
- D: The result object always has deletedCount.

*Source: book activity 7.1 (deleteOne, three equal birth dates)*

#### 7.2 Mongoose (book questions)

##### W7-N8

*mcq · Generated: near-miss names*

**Question:** Which collection does this model store its documents in?

```
const Dog = mongoose.model("Dog", dogSchema);
```

- **A.** Dog
- **B.** dogSchema
- **C.** dog
- **D.** dogs  (correct)

**Answer:** D. dogs

**Explanation:** Mongoose uses the lower-case plural of the model name: Dog becomes dogs (Student becomes students, Person becomes people).

**Why not the others:**
- A: The model name is singular and capitalised; the collection is not.
- B: The schema variable name plays no part.
- C: The name is lower-cased and also made plural.

*Source: book activity 7.1.2*

##### W7-N9

*multi · key question (save() checks the schema: which values break it and which pass.) · Generated: select all (zero, one or more)*

**Question:** The schema is `name: { type: String, required: true }`, `gpa: { type: Number, min: 0, max: 4 }`, `birthDate: { type: Date, default: Date.now }`. Which of these `await new Student({...}).save()` calls throw a ValidationError? Select all that apply.

- **A.** `{ name: "Ali", gpa: 5 }`  (correct)
- **B.** `{ name: "", gpa: 3 }`  (correct)
- **C.** `{ name: "Ali", gpa: "3.5" }`
- **D.** `{ name: "Ali", gpa: 3, color: "red" }`
- **E.** `{ name: "Ali", gpa: 3 }` with no birthDate

**Answer:** A. `{ name: "Ali", gpa: 5 }`, B. `{ name: "", gpa: 3 }`

**Explanation:** 5 is above max 4, and an empty string does not satisfy required. "3.5" is cast to the number 3.5 and saved; an unknown field like color is silently dropped; a missing birthDate gets the default.

*Source: book activities 7.1.2 and 7.1.3*

##### W7-N10

*mcq · Generated: output prediction*

**Question:** With the same schema, Jack White is saved with no birth date. What is stored in `birthDate`?

```
const jack = new Student({ name: "Jack White", gpa: 2.5 });
await jack.save();
```

- **A.** Nothing: the field is left out
- **B.** `null`
- **C.** The date and time of the save  (correct)
- **D.** The text "Date.now"

**Answer:** C. The date and time of the save

**Explanation:** `default: Date.now` passes the function, so Mongoose calls it and stores the current date and time.

**Why not the others:**
- A: A default fills a missing field.
- B: null is stored only when null is given explicitly.
- D: Date.now is a function reference, not a string.

*Source: book activity 7.1.2*

##### W7-N11

*mcq · Generated: output prediction*

**Question:** Students: Dana (gpa 3.3, born 2008, gardening and biking), Sue (3.1, 2006, biking and reading), Greg (3.2, 1998, fishing and tennis), Li (4.0, 2001, rock climbing), Mara (2.6, 2002, dancing and coding). What does the loop print?

```
const students = await Student.find({ gpa: { $gte: 3 } })
   .where("interests").in(["fishing", "biking"])
   .sort({ "birthDate": "asc" })
   .limit(2)
   .exec();
students.forEach(stu => console.log(stu.name));
```

- **A.** Dana, Sue
- **B.** Greg, Sue  (correct)
- **C.** Greg, Li
- **D.** Greg, Sue, Dana

**Answer:** B. Greg, Sue

**Explanation:** The filters keep Dana, Sue and Greg. Ascending birth date puts the oldest first: Greg (1998), Sue (2006), Dana (2008). The limit keeps the first two.

**Why not the others:**
- A: That is the order for "desc".
- C: Li has neither fishing nor biking, so where().in() drops Li.
- D: That forgets limit(2): only the first two of the sorted list are kept.

*Source: book activity 7.1.4*

##### W7-N12

*mcq · Generated: output prediction*

**Question:** What happens here?

```
try {
   const stu = await Student.findById("abc");
   console.log(stu);
}
catch (err) {
   console.log(err.name);
}
```

- **A.** It prints `CastError`  (correct)
- **B.** It prints `null`
- **C.** It prints `[]`
- **D.** It prints `ValidationError`

**Answer:** A. It prints `CastError`

**Explanation:** "abc" is not a valid ObjectId, so findById cannot even build the query: it throws a CastError, which the catch prints.

**Why not the others:**
- B: null comes back for a VALID id that no student has.
- C: findById never returns an array.
- D: ValidationError comes from save() checking a schema rule.

*Source: book section on finding (findById)*

##### W7-N13

*fill · key question (A database call is awaited inside an async callback.) · Generated: near-miss syntax*

**Question:** Complete the route so it stores the student before answering.

```
app.get("/create", ____ function(req, res) {
   const stu = new Student({ name: "Sue Black", gpa: 3.1 });
   ____ stu.save();
   res.send(`Saved ${stu.name}.`);
});
```

**Parts and answers:**
- Before function: **async  (choices: await, async, return, new)**
- Before stu.save(): **await  (choices: async, return, await, new)**

**Explanation:** `await` waits for MongoDB to store the document, and it is only allowed inside an `async` function. Without async the file does not even load: "await is only valid in async functions".

*Source: book activity 7.1.3*

##### W7-N25

*written · Generated: write the code*

**Question:** The superheroes collection: `{ _id: 111, name: "Wonder Woman", stamina: 9, origin: { year: 1941 } }` and `{ _id: 222, name: "Green Lantern", stamina: 5, origin: { year: 1940 } }`.

Write one awaited Mongoose call that adds 1 to the stamina of every hero.

**Model answer points:**
- updateMany with the empty filter {} reaches every hero (updateOne would change only Wonder Woman)
- $inc adds 1; $set: { stamina: 1 } would set both to 1

**Model answer:** ```
await SuperHero.updateMany({}, { $inc: { stamina: 1 } });
```

**Explanation:** Running it gives matchedCount 2 and modifiedCount 2: Wonder Woman 10, Green Lantern 6.

*Source: book activity 7.1.6*

#### 7.3 REST APIs (book questions)

##### W7-N14

*fill · Generated: which file*

**Question:** The Music API has `db.js`, `server.js`, `models/song.js` and `routes/songs.js`. Which file do you change for each task?

**Parts and answers:**
- Make artist required as well as title: **models/song.js  (choices: routes/songs.js, models/song.js, server.js, db.js)**
- Change the path /api/songs to /api/music: **server.js  (choices: server.js, routes/songs.js, models/song.js, db.js)**
- Add a handler for PATCH: **routes/songs.js  (choices: server.js, models/song.js, db.js, routes/songs.js)**

**Explanation:** The schema with its rules lives in models/song.js. server.js mounts the router with `app.use("/api/songs", router)`, so the prefix changes there. Every route handler lives in routes/songs.js.

*Source: book activity 7.4.1*

##### W7-N22

*multi · key question (The router mount path prefixes every route; express.json needs the JSON header.) · Generated: select all (zero, one or more)*

**Question:** The server runs `app.use(express.json())`, defines `router.get("/songs", ...)` sending an array of two songs and `router.post("/songs", ...)` that logs `req.body` and calls `res.sendStatus(201)`, then `app.use("/api", router)`. Which statements are true? Select all that apply.

- **A.** `GET /songs` gets 404.  (correct)
- **B.** `GET /api/songs` gets an array of two songs.  (correct)
- **C.** `router.get("/songs", ...)` could be replaced by `app.get("/api/songs", ...)` with the same results.  (correct)
- **D.** A POST with `Content-Type: text/plain` logs the song object.
- **E.** `res.sendStatus(201)` sends the new song as JSON.

**Answer:** A. `GET /songs` gets 404., B. `GET /api/songs` gets an array of two songs., C. `router.get("/songs", ...)` could be replaced by `app.get("/api/songs", ...)` with the same results.

**Explanation:** The mount adds /api to every router path, so /songs alone matches nothing, and writing the full path on app gives the same route. express.json ignores a text/plain body (req.body stays undefined), and sendStatus(201) sends only the text "Created".

*Source: book activity 7.3.5*

##### W7-N16

*mcq · key question (The status code is whatever the route sends; null is not a 404.) · Generated: output prediction*

**Question:** `66901e8c09a55e28d1acc296` is a valid ObjectId, but no song has it. What does `GET /api/songs/66901e8c09a55e28d1acc296` get from this route?

```
router.get("/:id", async function(req, res) {
   try {
      const song = await Song.findById(req.params.id);
      res.json(song);
   }
   catch (ex) {
      res.status(400).send(ex.message);
   }
});
```

- **A.** 404 Not Found
- **B.** 400 with a cast error
- **C.** 200 with the body `null`  (correct)
- **D.** 200 with the body `[]`

**Answer:** C. 200 with the body `null`

**Explanation:** findById resolves to null, and the route sends whatever it got with the default status 200. Nothing in this code ever sends 404.

**Why not the others:**
- A: Only code that checks for null and calls res.sendStatus(404) would do that.
- B: The id is a valid ObjectId, so nothing throws.
- D: findById returns one document or null, never an array.

*Source: book activity 7.4.2*

##### W7-N17

*fill · Generated: output prediction*

**Question:** The GET route builds `{ genre: req.query.genre }` only `if (req.query.genre)`, then sends `await Song.find(query)`; the GET `/:id` route is the one above. The database holds five songs, three of them funk, none rap. What does each request get?

**Parts and answers:**
- `GET /api/songs?genre=rap`: **200 with `[]`  (choices: 404 Not Found, 200 with `[]`, 200 with `null`, 200 with all five songs)**
- `GET /api/songs?Genre=funk`: **200 with all five songs  (choices: 200 with the three funk songs, 200 with `[]`, 200 with all five songs, 400 Bad Request)**
- `GET /api/songs/someid`: **400 with a cast error  (choices: 400 with a cast error, 200 with `null`, 404 Not Found, 500 Internal Server Error)**

**Explanation:** No rap song: find gives an empty array, still 200. Query keys are case-sensitive, so `req.query.genre` is undefined, the filter is skipped and every song comes back. "someid" cannot be cast to an ObjectId, findById throws, and the catch sends 400.

*Source: book activity 7.4.2*

##### W7-N18

*multi · Generated: select all (zero, one or more)*

**Question:** Using this PUT route and the Song schema (popularity: min 1, max 10), which requests get 204? The song Hello exists. Select all that apply.

```
router.put("/:id", async function(req, res) {
   const song = req.body;
   try {
      const result = await Song.updateOne({ _id: req.params.id }, song);
      if (result.matchedCount === 0) {
         res.sendStatus(404);
      }
      else {
         res.sendStatus(204);
      }
   }
   catch (ex) {
      res.status(400).send(ex.message);
   }
});
```

- **A.** PUT to Hello's id with `{ "title": "Hello" }`, its current title  (correct)
- **B.** PUT to a valid id that no song has
- **C.** PUT to `/api/songs/someid`
- **D.** PUT to Hello's id with `{ "title": "Hello There!" }`  (correct)
- **E.** PUT to Hello's id with `{ "popularity": 50 }`  (correct)

**Answer:** A. PUT to Hello's id with `{ "title": "Hello" }`, its current title, D. PUT to Hello's id with `{ "title": "Hello There!" }`, E. PUT to Hello's id with `{ "popularity": 50 }`

**Explanation:** The route only checks matchedCount. Hello is matched whether or not anything changes, so the same title still gets 204. updateOne does not run schema validators by default, so popularity 50 is stored and answered with 204. A missing id gives matchedCount 0 (404); "someid" throws a CastError (400).

*Source: book activity 7.4.3*

##### W7-N19

*mcq · key question (204 for success, 404 when deletedCount is 0.) · Generated: output prediction*

**Question:** The DELETE route sends 404 when `deletedCount === 0`, 204 otherwise, and 400 from its catch. The same request for an existing song is sent twice. What are the two status codes?

- **A.** 204, then 204
- **B.** 204, then 404  (correct)
- **C.** 200, then 404
- **D.** 204, then 400

**Answer:** B. 204, then 404

**Explanation:** The first DELETE removes the song: deletedCount 1, so 204 with no body. The second finds nothing to delete: deletedCount 0, so 404.

**Why not the others:**
- A: The data ends the same after both, but the route looks at deletedCount, which is 0 the second time.
- C: The route sends 204 No Content, not 200.
- D: The id is still a valid ObjectId; nothing throws.

*Source: book activity 7.4.4*

#### 7.4 fetch (book questions)

##### W7-N15

*order · Generated: ordering*

**Question:** Put the steps of loading songs.html in the order they happen.

**Correct order:**
1. The browser renders songs.html with an empty list
2. fetch() sends GET /api/songs
3. The router's GET route calls Song.find(query)
4. res.json() sends the songs as a JSON array
5. response.json() parses the body into an array
6. The for-of loop fills the list with <li> items

**Explanation:** The page comes first, then its script fetches the data; the server reads MongoDB and answers with JSON, which the page parses and turns into list items.

*Source: book activity 7.5.3 (animation steps)*

##### W7-N23

*fill · Generated: near-miss access*

**Question:** Fill in each blank.

```
const r1 = await fetch("/api/songs");
const songs = await r1.json();
console.log(____);   // the first song's artist

const r2 = await fetch("/api/songs/" + id);
const song = await r2.json();
console.log(____);   // this song's popularity
```

**Parts and answers:**
- First blank: **songs[0].artist  (choices: songs.artist, songs[0].artist, songs.artist[0], songs[0]["Artist"])**
- Second blank: **song.popularity  (choices: song[0].popularity, popularity.song, song.popularity, songs.popularity)**

**Explanation:** /api/songs sends an array, so the first song is `songs[0]`. /api/songs/:id sends one object, so its field is read directly.

*Source: book activity 7.5.3*

##### W7-N20

*mcq · Generated: near-miss syntax*

**Question:** The page sends a song to the Music API (which uses `express.json()`) without a Content-Type header. What does the API answer?

```
const response = await fetch("/api/songs", {
   method: "POST",
   body: JSON.stringify({ title: "Hello", artist: "Adele" })
});
```

- **A.** 400 with a validation error: title is required  (correct)
- **B.** 201 with the new song
- **C.** 404 Not Found
- **D.** 201, but the song is stored with no fields

**Answer:** A. 400 with a validation error: title is required

**Explanation:** Without the header the string is sent as text/plain. express.json skips it, so req.body is undefined, Song.create gets no title, and the route's catch sends 400.

**Why not the others:**
- B: The JSON text never reaches req.body.
- C: POST /api/songs has a route; only the body is wrong.
- D: title is required, so nothing is stored at all.

*Source: book activity 7.5.4*

##### W7-N21

*mcq · key question (fetch resolves on 404; response.ok is the check.) · Generated: output prediction*

**Question:** No song has this id, so the Music API answers 404. What is true right after the `await`?

```
const response = await fetch("/api/songs/66901e8c09a55e28d1acc296", {
   method: "DELETE"
});
```

- **A.** fetch has thrown, so the next line never runs
- **B.** `response` is `null`
- **C.** `response.ok` is `false`  (correct)
- **D.** `response.ok` is `true`, since an answer arrived

**Answer:** C. `response.ok` is `false`

**Explanation:** fetch resolves for every HTTP answer. `response.ok` is true only for status 200 to 299, so a 404 gives false.

**Why not the others:**
- A: fetch rejects only when no answer arrives at all, such as a server that is down.
- B: fetch always resolves to a Response object.
- D: ok tells whether the status is in 200 to 299, not whether an answer came.

*Source: book activity 7.5.3*

##### W7-N24

*written · Generated: fix the code*

**Question:** This function should add the song through the Music API, but the API answers 400 every time. Rewrite the fetch call so the song is created.

```
async function addSong(song) {
   const response = await fetch("/api/songs", {
      method: "POST",
      body: song
   });
}
```

**Model answer points:**
- Add the header "Content-Type": "application/json" so express.json parses the body
- Send JSON.stringify(song), not the object itself (an object is sent as the text [object Object])

**Model answer:** ```
const response = await fetch("/api/songs", {
   method: "POST",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify(song)
});
```

**Explanation:** Running the fixed call against the Music API answers 201 with the new song and its _id.

*Source: book activity 7.5.4*

### Chapter 8: Authentication and a full MERN app, book questions

#### 8.1 A server calls an API (book questions)

##### W8-N1

*mcq · Generated: concept*

**Question:** The weather page could call OpenWeatherMap straight from the browser. Why does the example call it from the Express route instead?

- **A.** Browsers cannot send a GET request to another domain
- **B.** `fetch` is only available in Node 18 and later
- **C.** The API key stays in server code, never sent to visitors  (correct)
- **D.** OpenWeatherMap answers only requests from port 8080

**Answer:** C. The API key stays in server code, never sent to visitors

**Explanation:** Code that runs in the browser is downloaded by every visitor, so a key in it is public. In the route, the key never leaves the server.

**Why not the others:**
- A: Browsers can send cross-origin GET requests; whether the page may read the answer depends on CORS headers, not on the domain alone.
- B: Browsers have had fetch for years; Node 18 is when Node got it.
- D: The API does not care which port the caller uses; it checks the appid key.

*Source: book section text 8.1 (calling the API from the web server)*

##### W8-N2

*mcq · Generated: output prediction*

**Question:** The key is wrong, so OpenWeatherMap answers `401` with `{"cod":401,"message":"Invalid API key..."}`. weather.pug reads `data.main.temp`. What does the browser get for `GET /weather`?

```
app.get("/weather", function(req, res) {
   const params = new URLSearchParams({
      zip: 90210, units: "imperial", appid: "WRONGKEY"});
   fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())
      .then(data => {
         res.render("weather", { data: data, zip: 90210 });
      })
      .catch(error => console.log(error))
});
```

- **A.** The API's 401 JSON, passed through
- **B.** A 500 error page from Express  (correct)
- **C.** The weather page with blank values
- **D.** No response: .catch logs, nothing is sent

**Answer:** B. A 500 error page from Express

**Explanation:** fetch rejects only when no response arrives; a 401 is a response, so both then callbacks run. `data.main` is undefined, Pug throws while rendering, and Express sends its 500 page.

**Why not the others:**
- A: The route never forwards the API's answer; it only calls res.render.
- C: Pug does not print blanks for a missing object: reading `temp` of undefined throws.
- D: .catch would run only if fetch or a then callback rejected; the render error is caught by Express and becomes a 500 page.

*Source: book activity 8.1.4*

#### 8.2 Tokens (book questions)

##### W8-N3

*multi · key question (The JWT idea in one item: readable payload, signature check, secret.) · Generated: select all (zero, one or more)*

**Question:** The server signs `{"username":"bsmith"}` with jwt-simple and the secret `supersecret`. Which statements are true? Select all that apply.

- **A.** Anyone holding the token can read `bsmith` from its middle part.  (correct)
- **B.** Changing one character of the token makes `jwt.decode` throw.  (correct)
- **C.** The header part is encrypted with the secret.
- **D.** Whoever knows the secret can make tokens the server accepts.  (correct)
- **E.** For a changed token, `jwt.decode` returns `null`.

**Answer:** A. Anyone holding the token can read `bsmith` from its middle part., B. Changing one character of the token makes `jwt.decode` throw., D. Whoever knows the secret can make tokens the server accepts.

**Explanation:** Header and payload are only base64url encoded. The signature covers both, so any change fails the check, and decode throws rather than returning null. The secret is the only thing that makes a signature valid.

*Source: book activities 8.2.3, 8.2.4*

##### W8-N4

*mcq · Generated: near-miss behaviour*

**Question:** A client changes the payload of its token from bsmith to jwhite and sends it back. What does `jwt.decode(token, secret)` do on the server?

- **A.** Throws an error  (correct)
- **B.** Returns `null`
- **C.** Returns `{ username: "jwhite" }`
- **D.** Returns `false`

**Answer:** A. Throws an error

**Explanation:** The recomputed signature no longer matches, and jwt-simple throws `Error: Signature verification failed`. That is why the route wraps decode in try and catch.

**Why not the others:**
- B: jwt-simple never returns null for a bad token; it throws.
- C: That would mean the change went unnoticed; the signature check prevents exactly this.
- D: decode returns the payload object or throws; it has no false result.

*Source: book Figure 8.2.1 (jwt-simple)*

##### W8-N5

*fill · key question (Status codes and messages of a token-protected route, read from code.) · Generated: request and response*

**Question:** The route below is mounted at `/api`. Pick the response to each `GET /api/status`.

```
router.get("/status", function(req, res) {
   if (!req.headers["x-auth"]) {
      return res.status(401).json({error: "Missing X-Auth header"});
   }
   const token = req.headers["x-auth"];
   try {
      const decoded = jwt.decode(token, secret);
      res.json({status: "Enjoying a beautiful day!"});
   }
   catch (ex) {
      res.status(401).json({ error: "Invalid JWT" });
   }
});
```

**Parts and answers:**
- No X-Auth header: **401 Missing X-Auth header  (choices: 401 Missing X-Auth header, 401 Invalid JWT, 404 Not Found, 200 with the status)**
- `X-Auth: jwhite`: **401 Invalid JWT  (choices: 200 with the status, 401 Missing X-Auth header, 401 Invalid JWT, 404 Not Found)**
- `X-Auth:` bsmith's token from /api/auth: **200 with the status  (choices: 401 Invalid JWT, 200 with the status, 401 Missing X-Auth header, 201 Created)**

**Explanation:** An absent header fails the first check. A username is not a token: decode throws "Not enough or too many segments", and the catch sends 401 Invalid JWT. A real token decodes, and the route answers 200.

*Source: book activity 8.2.5*

##### W8-N6

*mcq · Generated: output prediction*

**Question:** Nobody has logged in, so localStorage has no `token` key. `displayStatus()` runs and sends `headers: { "X-Auth": localStorage.getItem("token") }` to the route above. What does the server answer?

- **A.** 401 Missing X-Auth header
- **B.** 401 Invalid JWT  (correct)
- **C.** 200 with the status
- **D.** The request is not sent

**Answer:** B. 401 Invalid JWT

**Explanation:** getItem returns null, and a header value is always text, so the request carries `X-Auth: null`. The header exists, decode throws on "null", and the catch answers 401 Invalid JWT.

**Why not the others:**
- A: The header is present: fetch turns null into the four letters "null".
- C: "null" is not a valid token.
- D: fetch sends the request; nothing checks the value first.

*Source: book activity 8.2.8*

##### W8-N7

*mcq · Generated: near-miss syntax*

**Question:** Which line sends the stored token the way the `/api/status` route expects?

- **A.** `fetch("/api/status", { body: { "X-Auth": localStorage.getItem("token") } })`
- **B.** `fetch("/api/status", { headers: { "X-Auth": localStorage.token() } })`
- **C.** `fetch("/api/status", { headers: { "X-Auth": localStorage.getItem("token") } })`  (correct)
- **D.** `fetch("/api/status", { headers: { "Authorization": localStorage.getItem("token") } })`

**Answer:** C. `fetch("/api/status", { headers: { "X-Auth": localStorage.getItem("token") } })`

**Explanation:** The route reads the header `x-auth` (names are case-insensitive), and the token is stored under the key "token".

**Why not the others:**
- A: A GET request cannot have a body: fetch throws a TypeError before sending.
- B: `localStorage.token` is a string, not a function; calling it throws "is not a function".
- D: The route never reads Authorization, so it answers 401 Missing X-Auth header.

*Source: book activity 8.2.8*

##### W8-N8

*tf · Generated: true or false*

**Question:** About `login()` and `displayStatus()`, starting with empty localStorage. True or false?

**True or false:**
1. Nothing is stored in localStorage until a login succeeds. **True.** setItem runs only inside `if (response.ok)`.
2. A login with the wrong password stores the server's error message as the token. **False.** A 401 makes response.ok false, so setItem never runs.
3. After `localStorage.removeItem("token")`, displayStatus can no longer get the statuses. **True.** getItem now returns null, the header carries "null", and the server answers 401.
4. The token survives a page reload. **True.** localStorage keeps its values per site until they are removed.

**Explanation:** localStorage holds the token only after an ok login, keeps it across reloads, and removeItem is a logout as far as the API is concerned.

*Source: book activity 8.2.8*

#### 8.3 Password hashing (book questions)

##### W8-N9

*multi · key question (What bcrypt hashSync returns and why compareSync is needed.) · Generated: select all (zero, one or more)*

**Question:** About `const hash = bcrypt.hashSync("opensesame", 10);` with bcryptjs. Select all that apply.

- **A.** Running the line twice gives two different strings.  (correct)
- **B.** `hash` is 60 characters long.  (correct)
- **C.** The `10` is the cost factor.  (correct)
- **D.** With the salt, the hash can be decrypted back to the password.
- **E.** `compareSync` needs the salt passed in separately.

**Answer:** A. Running the line twice gives two different strings., B. `hash` is 60 characters long., C. The `10` is the cost factor.

**Explanation:** Each call makes a new random salt, which is stored inside the 60-character string together with the cost. That is why compareSync needs only the password and the hash. A hash is one-way: nothing decrypts it.

*Source: book activity 8.3.5*

##### W8-N10

*mcq · Generated: output prediction*

**Question:** What does this print?

```
const hash = bcrypt.hashSync("qwerty", 10);
if (bcrypt.compareSync("Qwerty", hash)) {
   console.log("Same!");
}
else {
   console.log("Not the same");
}
```

- **A.** Same!
- **B.** Not the same  (correct)
- **C.** It throws: the salts differ
- **D.** It prints the hash

**Answer:** B. Not the same

**Explanation:** Q and q are different characters, so the hashes differ and compareSync returns false.

**Why not the others:**
- A: Hashing is case-sensitive; "Qwerty" is a different password.
- C: compareSync reads the salt from the stored hash; there is no second salt to clash.
- D: Only one of the two console.log calls runs, and neither prints the hash.

*Source: book activity 8.3.5*

##### W8-N11

*mcq · Generated: concept*

**Question:** A team suggests encrypting passwords with AES before saving them, instead of hashing. What is the main problem?

- **A.** AES output is too long for a MongoDB string field
- **B.** The key must sit on the same server, so a breach can decrypt them  (correct)
- **C.** Encrypted passwords cannot be compared at login
- **D.** AES cannot encrypt passwords shorter than 16 characters

**Answer:** B. The key must sit on the same server, so a breach can decrypt them

**Explanation:** Encryption is built to be reversed. The app needs the key to check logins, so it lives where the data lives, and one breach gives both. A hash has no key to steal.

**Why not the others:**
- A: MongoDB strings hold far more than any ciphertext of a password.
- C: They can: decrypt and compare, or encrypt the attempt. Comparing is not the problem; reversibility is.
- D: AES pads short input; length is not a limit.

*Source: book section text 8.3 (password hashing)*

##### W8-N12

*fill · Generated: code reading*

**Question:** The users API stores `bcrypt.hashSync(req.body.password, 10)` in `POST /api/user`, and `POST /api/auth` answers 401 `{"error":"Bad username"}` when no user is found, 401 `{"error":"Bad password"}` when `compareSync` is false, else a JWT.

**Parts and answers:**
- Logging in with the right password calls: **bcrypt.compareSync()  (choices: bcrypt.hashSync(), bcrypt.compareSync(), jwt.decode(), bcrypt.decrypt())**
- Status when the password is wrong: **401  (choices: 200, 404, 401, 403)**
- Body when the username is not in the database: **{"error":"Bad username"}  (choices: {"error":"Bad password"}, {"error":"Missing username and/or password"}, {"error":"Bad username"}, {"error":"Invalid JWT"})**

**Explanation:** Login compares, registration hashes. Both failures answer 401; only the message tells "no such user" from "wrong password".

*Source: book activity 8.3.6*

#### 8.4 Message Board: back end (book questions)

##### W8-N13

*fill · key question (Which file holds what: the commonest booklet question.) · Generated: which file (booklet)*

**Question:** In `mern-server`, which file holds each line?

**Parts and answers:**
- `const port = 8000;`: **server.js  (choices: server.js, db.js, models/message.js, api/messages.js)**
- `mongoose.connect("mongodb://localhost/message_db")`: **db.js  (choices: server.js, models/message.js, db.js, api/messages.js)**
- `text: { type: String, required: true }`: **models/message.js  (choices: api/messages.js, models/message.js, db.js, server.js)**
- `router.put("/:id", ...)`: **api/messages.js  (choices: models/message.js, server.js, db.js, api/messages.js)**

**Explanation:** server.js sets up Express and the port, db.js connects, the model file holds the schema, and api/messages.js holds the routes.

*Source: book activity 8.4.3*

##### W8-N14

*fill · key question (The Message Board API contract.) · Generated: status codes (booklet)*

**Question:** Pick the status code the Message Board server answers.

**Parts and answers:**
- `POST /api/messages` with a valid username and text: **201  (choices: 200, 201, 204, 400)**
- `PUT /api/messages/:id` that updates an existing message: **204  (choices: 200, 201, 204, 404)**
- `GET /api/messages/627d2e50fc4ebd4933877aae`, no such message: **404  (choices: 400, 404, 204, 500)**
- `GET /api/messages/abc`: **400  (choices: 404, 500, 400, 200)**

**Explanation:** POST answers 201 with the saved document; PUT and DELETE answer 204 with no body; a well-formed absent id is 404; "abc" is not an ObjectId, so findById fails with a CastError and the route sends 400.

*Source: book activity 8.4.4*

##### W8-N15

*mcq · Generated: output prediction (callback code)*

**Question:** The route as printed, on Mongoose 6. A client sends `DELETE /api/messages/:id` for the same existing message twice. What does the **second** request get?

```
router.delete("/:id", function(req, res) {
   Message.deleteOne({ _id: req.params.id }, function(err, result) {
      if (err) {
         res.status(400).send(err);
      }
      else if (result.matchedCount === 0) {
         res.sendStatus(404);
      }
      else {
         res.sendStatus(204);
      }
   });
});
```

- **A.** 404 Not Found
- **B.** 400 with a CastError
- **C.** 204 No Content  (correct)
- **D.** 500 Internal Server Error

**Answer:** C. 204 No Content

**Explanation:** deleteOne reports `{ acknowledged: true, deletedCount: 0 }`. It has no matchedCount, so `undefined === 0` is false and the else branch sends 204 again.

**Why not the others:**
- A: 404 would need matchedCount to be 0; that field does not exist on a delete result.
- B: The id is well formed; only a malformed id gives err.
- D: Nothing throws; the route answers normally.

*Source: book Figure 8.4.3 (api/messages.js), run on Mongoose 6*

##### W8-N16

*mcq · Generated: output prediction (callback code)*

**Question:** The route as printed, on Mongoose 6. What does `GET /api/messages/abc` answer?

```
router.get("/:id", function(req, res) {
   Message.findById(req.params.id, function(err, message) {
      if (err) {
         res.status(400).send(err);
      }
      else if (message === null) {
         res.sendStatus(404);
      }
      else {
         res.json(message);
      }
   });
});
```

- **A.** 400 with the CastError as JSON  (correct)
- **B.** 404 Not Found
- **C.** 200 with `null`
- **D.** 500 Internal Server Error

**Answer:** A. 400 with the CastError as JSON

**Explanation:** "abc" cannot be cast to an ObjectId, so Mongoose calls the callback with `err` set; the first branch sends 400 and the error object.

**Why not the others:**
- B: 404 is for a well-formed id with no document; here the query fails before searching.
- C: The callback gets an error, not a null message, and nothing sends 200 with null.
- D: The error reaches the callback and is answered there.

*Source: book Figure 8.4.3 (api/messages.js), run on Mongoose 6*

##### W8-W2

*written · Generated: code repair*

**Question:** This route answers 204 even for an id that no message has. Fix it so a missing message gets 404, and say why the original never does.

```
router.delete("/:id", function(req, res) {
   Message.deleteOne({ _id: req.params.id }, function(err, result) {
      if (err) {
         res.status(400).send(err);
      }
      else if (result.matchedCount === 0) {
         res.sendStatus(404);
      }
      else {
         res.sendStatus(204);
      }
   });
});
```

**Model answer points:**
- Use result.deletedCount === 0 (deletedCount is the field a delete result has)
- Explain that matchedCount is undefined on a delete result, so the old test is never true

**Model answer:** ```
else if (result.deletedCount === 0) {
   res.sendStatus(404);
}
``` deleteOne reports `deletedCount`, not `matchedCount`, so `result.matchedCount` is undefined and `undefined === 0` is always false.

**Explanation:** matchedCount belongs to update results; a delete result has acknowledged and deletedCount only.

*Source: book Figure 8.4.3 (api/messages.js)*

#### 8.5 Message Board: front end (book questions)

##### W8-N17

*fill · key question (MessageList state and effect: spinner first, then cards.) · Generated: which line (booklet)*

**Question:** In MessageList (below), answer for the visit to `/`.

```
function MessageList() {
   const [messages, setMessages] = useState([]);
   const [isLoading, setIsLoading] = useState(true);
   function deleteFromList(messageId) {
      // Delete message from database
      deleteMessage(messageId);
      // Delete message from message list
      setMessages(prevMessages => prevMessages.filter(
         message => message._id !== messageId));
   }
   useEffect(() => {
      async function getAllMessages() {
         const messages = await getMessages();
         setMessages(messages);
         setIsLoading(false);
      }
      getAllMessages();
   }, []);
```

**Parts and answers:**
- `messages` on the first render: **[]  (choices: null, [], undefined, the server's array)**
- The line that makes the spinner disappear: **setIsLoading(false);  (choices: setMessages(messages);, getAllMessages();, setIsLoading(false);, const messages = await getMessages();)**
- When the effect function runs: **after the first render  (choices: before the first render, after the first render, on every render, only when messages changes)**

**Explanation:** useState([]) and useState(true) give the first render a spinner. The effect with `[]` runs after that render, loads the array, and setIsLoading(false) swaps the spinner for the cards.

*Source: book activity 8.6.1*

##### W8-N18

*order · Generated: ordering (booklet)*

**Question:** The user fills in the AddMessage form and clicks Add. Put the hops in order.

**Correct order:**
1. handleSubmit calls event.preventDefault()
2. addMessage(message) calls fetch
3. POST /api/messages reaches the server
4. express.json() fills req.body
5. router.post("/") saves new Message(req.body)
6. The server answers 201
7. navigate("/") shows MessageList
8. GET /api/messages loads the list with the new card

**Explanation:** The click submits the form, the component calls MessageApi, the request passes the parser to the route, the model saves it, and only after the awaited 201 does the app go home and reload the list.

*Source: book activities 8.4.1, 8.6.2*

##### W8-N19

*mcq · key question (MessageApi returns null on errors and nobody checks: the screen does not report failures.) · Generated: what the screen shows (booklet)*

**Question:** On `/add`, both boxes are empty and the user clicks Add. What happens?

- **A.** No request is sent; the button does nothing
- **B.** A POST is sent; the form shows an error message
- **C.** No request is sent; the app goes back to the list
- **D.** A POST is sent; the list shows with no new card  (correct)

**Answer:** D. A POST is sent; the list shows with no new card

**Explanation:** handleSubmit has no check, so `{"username":"","text":""}` is POSTed and the server answers 400. addMessage logs it and returns null, nobody checks, and goBack() runs.

**Why not the others:**
- A: The submit button always runs handleSubmit; nothing disables it.
- B: Nothing in AddMessage shows errors; the 400 only reaches the console.
- C: The request is sent first; only then does the app navigate.

*Source: book activity 8.6.2*

##### W8-N20

*multi · Generated: select all (booklet)*

**Question:** The user clicks X on a card, and the server answers the DELETE with 500. Select all that apply.

- **A.** The card disappears right away.  (correct)
- **B.** An error message appears on the screen.
- **C.** A DELETE request was sent.  (correct)
- **D.** After navigating back to the list, the card is shown again.  (correct)
- **E.** The card is still in MessageList's `messages` state.

**Answer:** A. The card disappears right away., C. A DELETE request was sent., D. After navigating back to the list, the card is shown again.

**Explanation:** deleteFromList calls deleteMessage without await and filters the card out of state at once. The 500 is only logged. The document was never deleted, so the next GET brings it back.

*Source: book activity 8.6.1*

##### W8-N21

*mcq · key question (EditMessage loads in an effect; an error there leaves the form empty.) · Generated: what the screen shows (booklet)*

**Question:** The user opens `/edit/627d2e50fc4ebd4933877aae`, and no message has that id. What does the screen show?

- **A.** The form with empty boxes; the page still works  (correct)
- **B.** A blank page: the whole app unmounts
- **C.** The form with the text "Not Found"
- **D.** The list: the app goes back to `/`

**Answer:** A. The form with empty boxes; the page still works

**Explanation:** The GET gets 404, getMessage returns null, and `message.username` throws inside the async effect. That error is not part of rendering, so React keeps the page and the boxes stay empty.

**Why not the others:**
- B: Only an error during rendering unmounts the app; this one happens in an async function.
- C: Nothing copies the response text into the form.
- D: No code navigates when loading fails.

*Source: book activity 8.6.3*

##### W8-N22

*mcq · Generated: what the screen shows (booklet)*

**Question:** The list request gets 500, so `getMessages()` returns `null`. What does the user see?

- **A.** The spinner, turning forever
- **B.** The Header and an empty list
- **C.** A blank page, Header included  (correct)
- **D.** The Header and an error message

**Answer:** C. A blank page, Header included

**Explanation:** setMessages(null) and setIsLoading(false) render again, and `messages.map` throws on null during rendering. React unmounts the whole tree.

**Why not the others:**
- A: setIsLoading(false) does run; the spinner would stay only if fetch itself threw.
- B: map on null throws; it does not give an empty list.
- D: No component shows errors; the render error removes everything.

*Source: book Figure 8.6.2 (MessageList.js)*

##### W8-W1

*written · Generated: code repair*

**Question:** Clicking Add with empty boxes still sends a POST. Change `handleSubmit` so `addMessage` is called only when both a username and a message text were entered.

```
   async function handleSubmit(event) {
      event.preventDefault();
      const message = {
         username: inputs.username,
         text: inputs.messageText
      };
      await addMessage(message);
      goBack();
   }
```

**Model answer points:**
- An if around the request checks both inputs.username and inputs.messageText (empty strings are falsy)
- addMessage (and goBack) run only inside the if
- preventDefault still runs first, outside the if

**Model answer:** ```
async function handleSubmit(event) {
   event.preventDefault();
   if (inputs.username && inputs.messageText) {
      const message = {
         username: inputs.username,
         text: inputs.messageText
      };
      await addMessage(message);
      goBack();
   }
}
```

**Explanation:** Empty strings are falsy, so `inputs.username && inputs.messageText` is true only when both boxes have text.

*Source: book activity 8.6.2*

#### 8.6 Login for the board (book questions)

##### W8-N23

*multi · Generated: select all (booklet)*

**Question:** The server puts this check in front of POST, PUT and DELETE only; GET routes are public. The browser's stored token has one character changed. The user opens a message with ✎, edits it and clicks Save. Which requests reach MongoDB? Select all that apply.

```
function checkToken(req, res, next) {
   const token = req.headers["x-auth"];
   if (!token) {
      return res.status(401).json({ error: "Missing X-Auth header" });
   }
   try {
      req.username = jwt.decode(token, secret).username;
      next();
   }
   catch (ex) {
      res.status(401).json({ error: "Invalid JWT" });
   }
}
```

- **A.** GET /api/messages/:id that fills the form  (correct)
- **B.** PUT /api/messages/:id sent by Save
- **C.** GET /api/messages that reloads the list afterwards  (correct)
- **D.** None of them: the bad token blocks every request

**Answer:** A. GET /api/messages/:id that fills the form, C. GET /api/messages that reloads the list afterwards

**Explanation:** GET routes have no checkToken, so both GETs reach the database. The PUT carries the changed token, decode throws, and checkToken answers 401 before the handler runs.

*Source: login extension built from book parts (checkToken shown in the question)*

### Chapter 9: Exam-eve review, book questions

#### 9.2 JavaScript (book questions)

##### R-N1

*mcq · Generated: output prediction*

**Question:** The scores come from a form. What is printed?

```
const scores = ["90", "85"];
let total = 0;
scores.forEach(s => total += s);
console.log(total / 2);
```

- **A.** `87.5`
- **B.** `"09085"`
- **C.** `4542.5`  (correct)
- **D.** `NaN`

**Answer:** C. `4542.5`

**Explanation:** `0 + "90"` joins to `"090"`, then `"09085"`. Division turns that numeric text back into the number 9085, and half of it is 4542.5.

**Why not the others:**
- A: That would need the strings converted first, with parseInt or Number; += joins them as text.
- B: That is total itself; dividing by 2 converts it back to a number.
- D: NaN needs text that is not a number; "09085" is numeric text, so / converts it cleanly.

*Source: ch4 plus-joins; book 4.2 activities*

##### R-N2

*multi · Generated: select all (zero, one or more)*

**Question:** Which statements are true after this code runs? Select all that apply.

```
const a = [3, 20, 100];
const b = a.sort();
const n = b.push(7);
```

- **A.** `a.length` is 4  (correct)
- **B.** `a[0]` is 100  (correct)
- **C.** `a[0]` is 3
- **D.** `b` is a sorted copy and `a` is unchanged
- **E.** `n` is `[100, 20, 3, 7]`

**Answer:** A. `a.length` is 4, B. `a[0]` is 100

**Explanation:** `sort()` with no function compares as text, so "100" < "20" < "3", and it sorts `a` itself and returns that same array. `b.push(7)` therefore adds to `a` too, and returns the new length, 4.

**Why not the others:**
- C: 3 comes first only in a numeric sort, which needs (a, b) => a - b.
- D: sort changes the array in place and returns the same array, not a copy.
- E: push returns the new length (4), not the array.

*Source: ch4 sorting, add-remove*

#### 9.3 React (book questions)

##### R-N3

*fill · key question (Setter timing and the && that prints 0, together in one component.) · Generated: state and rendering*

**Question:** Pick what happens.

```
function Cart() {
   const [count, setCount] = useState(0);
   function add() {
      setCount(count + 1);
      setCount(count + 1);
      console.log(count);
   }
   return (
      <div>
         {count && <p>Items: {count}</p>}
         <button onClick={add}>Add</button>
      </div>
   );
}
```

**Parts and answers:**
- Before any click, the page shows: **`0` and the button  (choices: only the button, `0` and the button, `Items: 0` and the button, `false` and the button)**
- After one click, the console shows: **`0`  (choices: `1`, `2`, `0`, `undefined`)**
- After that click, the page shows: **`Items: 1`  (choices: `Items: 2`, `Items: 1`, `0`, `Items: 0`)**

**Explanation:** `0 && ...` gives 0, and React prints the number 0. Both setter calls ask for `0 + 1`, because `count` keeps the value of this render, so the next render shows Items: 1, and the log right after the setters still prints 0.

*Source: ch5 setters, and-zero*

##### R-N11

*mcq · Generated: effect dependencies*

**Question:** The page loads. The user types `72201` (five keystrokes), clicks Submit, then clicks Submit again. How many times does `fetchForecast` run in total?

```
const [zip, setZip] = useState("90210");
const [input, setInput] = useState("");

useEffect(() => {
   fetchForecast(zip);
}, [zip]);

<input value={input} onChange={e => setInput(e.target.value)} />
<button onClick={() => setZip(input)}>Submit</button>
```

- **A.** 1
- **B.** 2  (correct)
- **C.** 3
- **D.** 8

**Answer:** B. 2

**Explanation:** The effect runs after the first render (90210), then only when `zip` changes. Typing changes `input`, not `zip`. The first Submit changes zip to 72201: a second run. The second Submit sets the same value, so React skips the render and the effect.

**Why not the others:**
- A: That is what an empty array [] would do; [zip] also runs whenever zip changes.
- C: Setting zip to the value it already has does not render again, so the effect does not run.
- D: That counts every render; the dependency array skips the renders where zip is unchanged.

*Source: ch5 deps, zip-form*

#### 9.4 Node and Express (book questions)

##### R-N7

*mcq · Generated: data type*

**Question:** What does the browser show for `GET /hello?age=21`?

```
app.get("/hello", function(req, res) {
   res.send("Next year you will be " + (req.query.age + 1));
});
```

- **A.** `Next year you will be 22`
- **B.** `Next year you will be NaN`
- **C.** `Next year you will be undefined1`
- **D.** `Next year you will be 211`  (correct)

**Answer:** D. `Next year you will be 211`

**Explanation:** Values in `req.query` are strings. `"21" + 1` joins to `"211"`, and then that joins onto the sentence.

**Why not the others:**
- A: 22 needs a number; the query string gives "21", so + joins.
- B: Nothing here turns text into a number that fails; + simply joins.
- C: Express fills req.query by itself, with no middleware, so age is defined.

*Source: ch6 query*

##### R-N6

*multi · key question (Middleware order decides which requests the auth check sees.) · Generated: select all (zero, one or more)*

**Question:** Which requests get 401? Select all that apply.

```
function checkToken(req, res, next) {
   if (!req.headers["x-auth"])
      return res.status(401).json({ error: "Missing token" });
   next();
}

app.use(express.json());
app.post("/api/notes", checkToken, function(req, res) {
   notes.push(req.body);
   res.sendStatus(201);
});
app.use(checkToken);
app.delete("/api/notes/:id", function(req, res) {
   res.sendStatus(204);
});
app.use(function(req, res) {
   res.status(404).json({ error: "No such route" });
});
```

- **A.** `POST /api/notes` with no header  (correct)
- **B.** `DELETE /api/notes/5` with no header  (correct)
- **C.** `GET /api/notes` with no header  (correct)
- **D.** `POST /api/notes` with `X-Auth: abc`

**Answer:** A. `POST /api/notes` with no header, B. `DELETE /api/notes/5` with no header, C. `GET /api/notes` with no header

**Explanation:** The POST route has checkToken in front of it. `app.use(checkToken)` then runs for every request that reaches it, so the DELETE and even the GET (which has no route) are stopped with 401 before the 404 handler. With any X-Auth value present, this check passes and the POST answers 201.

**Why not the others:**
- D: This check only tests that the header exists; "abc" is present, so next() runs and the route sends 201.

*Source: ch6 order-rule; ch8 lock-writes*

##### R-N13

*mcq · Generated: which request matches*

**Question:** Which request runs the route's callback?

```
const router = express.Router();
router.get("/:id", (req, res) => res.send("Song " + req.params.id));
app.use("/api/songs", router);
```

- **A.** `GET /api/songs/`
- **B.** `GET /api/song/5`
- **C.** `GET /api/songs/5/x`
- **D.** `GET /api/Songs/5`  (correct)

**Answer:** D. `GET /api/Songs/5`

**Explanation:** The mount path is put in front of `/:id`, giving `/api/songs/:id`, and matching ignores letter case. `/api/Songs/5` answers `Song 5`; the other three get 404.

**Why not the others:**
- A: A parameter cannot be empty, and the router has no "/" route.
- B: song is not songs; one missing letter is a different path.
- C: A parameter is one path segment; 5/x is two.

*Source: ch7 router; ch6 routes*

##### R-N10

*mcq · Generated: near-miss syntax*

**Question:** hello.js is below. Which line in main.js (loaded with `type="module"`) imports both values without an error?

```
export default function greet() { return "Hi"; }
export const name = "Alex";
```

- **A.** `import { greet, name } from "./hello.js";`
- **B.** `import greet, name from "./hello.js";`
- **C.** `import greet, { name } from "./hello.js";`  (correct)
- **D.** `import greet, { name } from "hello.js";`

**Answer:** C. `import greet, { name } from "./hello.js";`

**Explanation:** The default export is imported without braces and the named export with braces, in one line: default first, then the braces.

**Why not the others:**
- A: greet is the default export; inside braces it is looked up as a named export, and hello.js has none called greet.
- B: A named export needs braces; without them this is a SyntaxError.
- D: A browser module path must start with ./ (or / or a full URL); "hello.js" alone cannot be resolved.

*Source: ch6 importing, module-breaks*

#### 9.5 MongoDB and REST (book questions)

##### R-N5

*multi · key question (What each Mongoose call gives back when nothing matches.) · Generated: select all (zero, one or more)*

**Question:** No song has the genre `"jazz"`. Which expressions are `true`? Select all that apply.

- **A.** `(await Song.find({ genre: "jazz" })).length === 0`  (correct)
- **B.** `(await Song.find({ genre: "jazz" })) === null`
- **C.** `(await Song.findOne({ genre: "jazz" })) === null`  (correct)
- **D.** `(await Song.deleteOne({ genre: "jazz" })).matchedCount === 0`
- **E.** `(await Song.updateOne({ genre: "jazz" }, { title: "x" })).matchedCount === 0`  (correct)

**Answer:** A. `(await Song.find({ genre: "jazz" })).length === 0`, C. `(await Song.findOne({ genre: "jazz" })) === null`, E. `(await Song.updateOne({ genre: "jazz" }, { title: "x" })).matchedCount === 0`

**Explanation:** `find` gives an empty array, `findOne` gives `null`, and `updateOne` reports `matchedCount: 0`. `deleteOne` reports only `deletedCount`, so its `matchedCount` is `undefined`, and `undefined === 0` is false.

**Why not the others:**
- B: find resolves to an array, never null; an empty array is not null.
- D: deleteOne gives { acknowledged, deletedCount }; there is no matchedCount, so the comparison is false.

*Source: ch7 finding; ch8 delete-bug*

##### R-N4

*mcq · key question (200 with null is not an error until the client reads a property of it.) · Generated: failure traced through the layers*

**Question:** `id` is a valid ObjectId that is not in the database. What does `loadSong(id)` return?

```
// server: routes/songs.js
router.get("/:id", async function(req, res) {
   try {
      const song = await Song.findById(req.params.id);
      res.json(song);
   } catch (ex) {
      res.status(400).send(ex.message);
   }
});

// client
async function loadSong(id) {
   try {
      const response = await fetch("/api/songs/" + id);
      const song = await response.json();
      return song.title;
   } catch (err) {
      return "Error";
   }
}
```

- **A.** `"Error"`  (correct)
- **B.** `null`
- **C.** `undefined`
- **D.** `"Not Found"`

**Answer:** A. `"Error"`

**Explanation:** findById gives `null`, the route sends it with status 200, fetch resolves and `response.json()` gives `null`. Then `null.title` throws a TypeError inside the try, and catch returns "Error".

**Why not the others:**
- B: null is what response.json() gives; the next line reads .title of it, which throws.
- C: undefined would come from a missing property of an object; null has no properties at all.
- D: The route never checks for null, so it never sends 404 or the text Not Found.

*Source: ch7 three-answers, fetch-ok*

##### R-N12

*fill · Generated: request and response*

**Question:** The Song schema has `popularity: { type: Number, min: 1, max: 10 }`. Pick the status of each reply.

```
router.get("/:id", async function(req, res) {
   try { res.json(await Song.findById(req.params.id)); }
   catch (ex) { res.status(400).send(ex.message); }
});
router.put("/:id", async function(req, res) {
   try {
      const result = await Song.updateOne({ _id: req.params.id }, req.body);
      if (result.matchedCount === 0) res.sendStatus(404);
      else res.sendStatus(204);
   } catch (ex) { res.status(400).send(ex.message); }
});
router.delete("/:id", async function(req, res) {
   try {
      const result = await Song.deleteOne({ _id: req.params.id });
      if (result.deletedCount === 0) res.sendStatus(404);
      else res.sendStatus(204);
   } catch (ex) { res.status(400).send(ex.message); }
});
```

**Parts and answers:**
- PUT a stored song with `{"popularity": 9}`, the second time in a row: **204  (choices: 204, 200, 404, 201)**
- PUT a stored song with `{"popularity": 50}`: **204  (choices: 400, 204, 500, 404)**
- DELETE a stored song, the second time in a row: **404  (choices: 204, 404, 400, 200)**
- GET a valid id that is not stored: **200  (choices: 404, 400, 200, 204)**

**Explanation:** An unchanged PUT still matches one document, so 204. Validators do not run on updateOne, so 50 is stored with 204. The second DELETE finds nothing: deletedCount 0, so 404. The GET never checks for null, so it sends 200 with null.

*Source: ch7 put, delete-song, three-answers*

#### 9.6 Auth and MERN (book questions)

##### R-N8

*mcq · Generated: cross-file reasoning*

**Question:** Nobody has logged in on this browser, so nothing is stored. What does the server answer?

```
// client
const response = await fetch("/api/status", {
   headers: { "X-Auth": localStorage.getItem("token") }
});

// server
router.get("/status", function(req, res) {
   if (!req.headers["x-auth"]) {
      return res.status(401).json({ error: "Missing X-Auth header" });
   }
   try {
      const decoded = jwt.decode(req.headers["x-auth"], secret);
      res.json({ status: "Enjoying a beautiful day!" });
   } catch (ex) {
      res.status(401).json({ error: "Invalid JWT" });
   }
});
```

- **A.** 401 `{"error":"Missing X-Auth header"}`
- **B.** 401 `{"error":"Invalid JWT"}`  (correct)
- **C.** 200 `{"status":"Enjoying a beautiful day!"}`
- **D.** No request: fetch throws first

**Answer:** B. 401 `{"error":"Invalid JWT"}`

**Explanation:** `getItem` returns `null`, and a header value is text, so the header arrives as the four letters `null`. That string is truthy, so the first check passes; `jwt.decode` throws on it, and catch sends Invalid JWT.

**Why not the others:**
- A: The header is present: it holds the text "null", which is truthy.
- C: decode cannot verify "null" as a token; it throws instead of returning.
- D: fetch accepts null as a header value and sends it as text.

*Source: ch8 token-storage, jwt-server*

##### R-N9

*multi · Generated: select all (zero, one or more)*

**Question:** Which expressions are `true`? Select all that apply.

```
const h1 = bcrypt.hashSync("opensesame", 10);
const h2 = bcrypt.hashSync("opensesame", 10);
```

- **A.** `h1 === h2`
- **B.** `bcrypt.compareSync("opensesame", h2)`  (correct)
- **C.** `h1.length === 60`  (correct)
- **D.** `bcrypt.compareSync(h1, "opensesame")`
- **E.** `bcrypt.compareSync("OpenSesame", h1)`

**Answer:** B. `bcrypt.compareSync("opensesame", h2)`, C. `h1.length === 60`

**Explanation:** Each hashSync picks a new random salt, so the two hashes differ, yet each verifies the password. A bcrypt hash is always 60 characters. compareSync takes the typed password first and the stored hash second.

**Why not the others:**
- A: A new salt each time gives a different hash for the same password.
- D: With the arguments swapped, compareSync quietly returns false.
- E: Case matters: OpenSesame is a different password.

*Source: ch8 bcrypt; book activity 8.3*
