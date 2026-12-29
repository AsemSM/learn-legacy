/* Booklet set "lost-found": University Lost and Found (courses/swe363/BOOKLETS.md, constructs per book section in SCOPE.md).
   A React list of found items with a report form, an Express router at /api/items guarded by an X-Auth JWT
   (jwt-simple, as in the book's ch8), an ownership check on PUT and DELETE, and a Mongoose Item model with validation.
   Every key in questions.js was checked by running this exact code (_verify/verify.js, results in _verify/KEYS.md). */
BOOKLET = {
 title: 'University Lost and Found',
 intro: 'Students list things they found on campus. Sara is signed in: she can report an item, mark an item she reported as returned, and delete it. The list shows only items nobody has collected yet.',
 booklet: {
  title: 'Lost and Found',
  server: 'server/index.js',
  trace: true,
  db: true,
  seed: {Item: [
   {name: 'Black wallet', place: 'Library', reporter: 'omar', returned: false},
   {name: 'Calculator', place: 'Gym', reporter: 'sara', returned: false},
   {name: 'Water bottle', place: 'Cafeteria', reporter: 'sara', returned: false}]},
  files: {
'client/src/main.jsx': `
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);
`,
'client/src/App.jsx': `
import { useEffect, useState } from "react";
import ItemRow from "./ItemRow";
import ReportForm from "./ReportForm";
import { getItems } from "./itemApi";

function App() {
   const [items, setItems] = useState([]);

   useEffect(() => {
      async function loadItems() {
         const list = await getItems();
         setItems(list);
      }
      loadItems();
   }, []);

   function addToList(item) {
      setItems([...items, item]);
   }

   function markInList(itemId) {
      setItems(items.map(item =>
         item._id === itemId ? { ...item, returned: true } : item));
   }

   function removeFromList(itemId) {
      setItems(prevItems => prevItems.filter(item => item._id !== itemId));
   }

   return (
      <main>
         <h1>Lost and Found</h1>
         <ul>
            {items.map(item => (
               <ItemRow key={item._id} item={item}
                  onReturned={markInList} onDelete={removeFromList} />
            ))}
         </ul>
         <ReportForm onReported={addToList} />
      </main>
   );
}

export default App;
`,
'client/src/ItemRow.jsx': `
import { useState } from "react";
import { markReturned, deleteItem } from "./itemApi";

function ItemRow({ item, onReturned, onDelete }) {
   const [note, setNote] = useState("");

   async function handleReturned() {
      const ok = await markReturned(item._id);
      if (ok) {
         onReturned(item._id);
      } else {
         setNote("Only the reporter can change this item");
      }
   }

   function handleDelete() {
      deleteItem(item._id);
      onDelete(item._id);
   }

   return (
      <li>
         <b>{item.name}</b> ({item.place}, reported by {item.reporter})
         {item.returned
            ? <span> Returned</span>
            : <button onClick={handleReturned}>Mark returned</button>}
         <button onClick={handleDelete}>Delete</button>
         {note && <p className="note">{note}</p>}
      </li>
   );
}

export default ItemRow;
`,
'client/src/ReportForm.jsx': `
import { useState } from "react";
import { reportItem } from "./itemApi";

function ReportForm({ onReported }) {
   const [name, setName] = useState("");
   const [place, setPlace] = useState("Library");
   const [error, setError] = useState("");

   async function handleSubmit(event) {
      event.preventDefault();
      const response = await reportItem({ name: name, place: place });
      const result = await response.json();
      if (response.ok) {
         onReported(result);
         setName("");
         setError("");
      } else {
         setError(result.message);
      }
   }

   return (
      <form onSubmit={handleSubmit}>
         <input value={name} placeholder="What did you find?"
            onChange={e => setName(e.target.value)} />
         <select value={place} onChange={e => setPlace(e.target.value)}>
            <option>Library</option>
            <option>Gym</option>
            <option>Cafeteria</option>
         </select>
         <button type="submit">Report</button>
         {error && <p className="error">{error}</p>}
      </form>
   );
}

export default ReportForm;
`,
'client/src/itemApi.js': `
const apiEndpoint = "/api/items";
// Saved when Sara signed in: jwt.encode({ username: "sara" }, secret)
const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6InNhcmEifQ.46BGjKDhWlFfJNVy3-wr3PhuINhgGjB2h4QBnOxH56A";

export async function getItems() {
   const response = await fetch(apiEndpoint);
   return response.json();
}

export async function reportItem(item) {
   const response = await fetch(apiEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Auth": token },
      body: JSON.stringify(item)
   });
   return response;
}

export async function markReturned(itemId) {
   const response = await fetch(\`\${apiEndpoint}/\${itemId}\`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Auth": token },
      body: JSON.stringify({ returned: true })
   });
   return response.ok;
}

export async function deleteItem(itemId) {
   const response = await fetch(\`\${apiEndpoint}/\${itemId}\`, {
      method: "DELETE",
      headers: { "X-Auth": token }
   });
   return response.ok;
}
`,
'server/index.js': `
const express = require("express");
const mongoose = require("mongoose");
const items = require("./api/items");

const app = express();
app.use(express.json());
app.use("/api/items", items);

mongoose.connect("mongodb://127.0.0.1:27017/lostfound");
app.listen(8000);
`,
'server/api/checkToken.js': `
const jwt = require("jwt-simple");
const secret = "lost-and-found-secret";

// Lets the request through only with a valid JWT in X-Auth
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

module.exports = checkToken;
`,
'server/api/items.js': `
const express = require("express");
const Item = require("../models/item");
const checkToken = require("./checkToken");
const router = express.Router();

// Items nobody has collected yet
router.get("/", async function (req, res) {
   const items = await Item.find({ returned: false }).sort({ name: "asc" });
   res.json(items);
});

router.post("/", checkToken, async function (req, res) {
   try {
      const item = new Item(req.body);
      item.reporter = req.username;
      await item.save();
      res.status(201).json(item);
   } catch (err) {
      res.status(400).send(err);
   }
});

router.put("/:id", checkToken, async function (req, res) {
   try {
      const item = await Item.findById(req.params.id);
      if (item === null) {
         return res.sendStatus(404);
      }
      if (item.reporter !== req.username) {
         return res.status(401).json({ error: "Not your item" });
      }
      await Item.updateOne({ _id: req.params.id }, req.body, { runValidators: true });
      res.sendStatus(204);
   } catch (err) {
      res.status(400).send(err);
   }
});

router.delete("/:id", checkToken, async function (req, res) {
   try {
      const result = await Item.deleteOne({ _id: req.params.id, reporter: req.username });
      if (result.deletedCount === 0) {
         res.sendStatus(404);
      } else {
         res.sendStatus(204);
      }
   } catch (err) {
      res.status(400).send(err);
   }
});

module.exports = router;
`,
'server/models/item.js': `
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
   name:     { type: String, required: true },
   place:    { type: String, enum: ["Library", "Gym", "Cafeteria"] },
   reporter: { type: String, required: true },
   returned: { type: Boolean, default: false }
});

module.exports = mongoose.model("Item", itemSchema);
`},
  open: 'server/api/items.js',
  variants: [
   {label: 'As written'},
   {label: 'Without return', files: {'server/api/items.js': null}, note: 'items.js without <code>return</code> before <code>res.status(401)</code> in the PUT route.'}]
 }
};
/* the variant changes one line; written here from the base file so the two never drift apart */
(function(b){var f=b.files;
 b.variants[1].files['server/api/items.js']=f['server/api/items.js'].replace('         return res.status(401).json({ error: "Not your item" });','         res.status(401).json({ error: "Not your item" });');
})(BOOKLET.booklet);
