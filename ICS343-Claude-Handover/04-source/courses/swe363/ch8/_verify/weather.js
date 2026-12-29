const express = require("express"); const app = express(); app.set("view engine", "pug");
let mode = "ok"; const seen = [];
const realFetch = global.fetch;
global.fetch = async (url) => { seen.push(String(url)); if (mode === "ok") return new Response(JSON.stringify({ main: { temp: 53.2, humidity: 71 }, weather: [{ description: "clear sky" }], wind: { speed: 3 } })); if (mode === "badkey") return new Response(JSON.stringify({ cod: 401, message: "Invalid API key." }), { status: 401 }); throw new TypeError("fetch failed"); };
app.get("/weather", function(req, res) { 
   const zip = 90210;
   const params = new URLSearchParams({ 
      zip: zip,
      units: "imperial", 
      appid: "APIKEY"}); 
   fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())   
      .then(data => {
         const locals = { data: data, zip: zip };
         res.render("weather", locals);
      })    
      .catch(error => console.log("catch:", error.message))
});
app.listen(8020, async () => {
  for (mode of ["ok", "badkey", "down"]) {
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 1500);
    try { const r = await realFetch("http://localhost:8020/weather", { signal: ctl.signal }); console.log(mode, "->", r.status, (await r.text()).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 160)); }
    catch (e) { console.log(mode, "-> no response within 1.5 s (", e.name, ")"); }
  }
  console.log("URL sent:", seen[0]); console.log("params string:", String(new URLSearchParams({ zip: 90210, units: "imperial", appid: "APIKEY" })));
  process.exit(0);
});
