# SWE 363 Web Engineering and Development: Chapter 1, The web in 10 minutes

*Part of the full export (swe363-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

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

## Practice: book questions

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
