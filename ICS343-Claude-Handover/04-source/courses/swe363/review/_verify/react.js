// React keys for the review (R-N3, R-N11): React 19 + jsdom from ../../ch5/_verify/node_modules. Plain createElement, no JSX.
const req = require("module").createRequire(require("path").join(__dirname, "../../ch5/_verify/x.js"));
const { JSDOM } = req("jsdom");
const dom = new JSDOM("<!doctype html><div id=root></div>"); global.window = dom.window; global.document = dom.window.document;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const React = req("react"), { createRoot } = req("react-dom/client"), { act, useState, useEffect } = React, h = React.createElement;
(async () => {
  // R-N3: two setCount(count + 1), log, and {count && <p>}
  const logs = []; const orig = console.log;
  function Cart() { const [count, setCount] = useState(0);
    function add() { setCount(count + 1); setCount(count + 1); logs.push(count); }
    return h("div", null, count && h("p", null, "Items: ", count), h("button", { onClick: add }, "Add")); }
  const host = document.getElementById("root"); const root = createRoot(host);
  await act(async () => root.render(h(Cart)));
  const before = host.textContent;
  await act(async () => host.querySelector("button").dispatchEvent(new window.MouseEvent("click", { bubbles: true })));
  orig(`| R-N3 | Cart: before click / after one click / console | "${before}" / "${host.textContent}" / ${logs.join(",")} |`);
  await act(async () => root.unmount());
  // R-N11: effect with [zip]; typing changes input only; Submit sets zip
  let fetches = 0; let setInput, submit;
  function Weather() { const [zip, setZip] = useState("90210"); const [input, si] = useState(""); setInput = si; submit = () => setZip(input);
    useEffect(() => { fetches++; }, [zip]); return h("p", null, zip + " " + input); }
  const host2 = document.createElement("div"); document.body.appendChild(host2); const r2 = createRoot(host2);
  await act(async () => r2.render(h(Weather)));
  for (const t of ["7", "72", "722", "7220", "72201"]) await act(async () => setInput(t));
  const afterTyping = fetches;
  await act(async () => submit());
  const afterSubmit = fetches;
  await act(async () => submit());
  orig(`| R-N11 | effect [zip]: first render / after typing 5 chars / after Submit / Submit same zip again | 1 expected; ${afterTyping} / ${afterSubmit} / ${fetches} |`);
})();
