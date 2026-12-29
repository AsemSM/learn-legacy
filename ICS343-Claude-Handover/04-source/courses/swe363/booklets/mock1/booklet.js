/* Mock final 1: Online Store (courses/swe363/BOOKLETS.md; constructs per book section in SCOPE.md).
   One MERN app, like Part 1 of the final: a React product list with quantity boxes and a cart total, a search form
   that sends ?category= and ?maxPrice=, a login that stores a jwt-simple token (X-Auth) checked against bcryptjs
   hashes, admin-only write routes behind two middleware functions, and Mongoose models with validation.
   Every key in questions.js was checked by running this exact code (_verify/verify.js, results in _verify/KEYS.md). */
BOOKLET = {
 title: 'Mock final 1: Online Store',
 mock: true,
 intro: 'Shoppers browse products, type a quantity for each and see the cart total. Two accounts exist: <b>admin</b> (password <code>store123</code>) can add, restock and delete products; <b>sara</b> (password <code>sara2024</code>) is a customer. Nobody is signed in when the page first opens, and the browser\'s localStorage is empty. The server runs <b>Express 5</b> (package.json: <code>"express": "^5.3.0"</code>), with Mongoose, jwt-simple and bcryptjs.',
 booklet: {
  title: 'Online Store',
  server: 'server/server.js',
  trace: true,
  db: true,
  seed: {
   Product: [
    {name: 'Notebook', price: 4.5, stock: 12, category: 'Stationery'},
    {name: 'Desk lamp', price: 18, stock: 0, category: 'Electronics'},
    {name: 'JS Guide', price: 32, stock: 3, category: 'Books'},
    {name: 'Headphones', price: 45.99, stock: 7, category: 'Electronics'}],
   User: [
    {username: 'admin', password: '$2b$10$xV5PSnDUeC8SNHSTXY.yk.ecdtq8aLjlTZ.KP6Ql4mcX/38yuOYRK', role: 'admin'},
    {username: 'sara', password: '$2b$10$/wddqG3tRBMllj5Cqitu2uYBW5eTOmH6ysBUojnsCu.heQjl2C.0O', role: 'customer'}]},
  files: {
'client/src/main.jsx': `
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);
`,
'client/src/App.jsx': `
import { useEffect, useState } from "react";
import { getProducts } from "./api";
import Login from "./Login";
import SearchBar from "./SearchBar";
import ProductRow from "./ProductRow";
import CartSummary from "./CartSummary";
import AddProductForm from "./AddProductForm";

function App() {
   const [products, setProducts] = useState([]);
   const [search, setSearch] = useState("");
   const [errorMessage, setErrorMessage] = useState("");
   const [cart, setCart] = useState({});
   const [role, setRole] = useState(localStorage.getItem("role"));

   useEffect(() => {
      async function loadProducts() {
         setErrorMessage("");
         try {
            const response = await getProducts(search);
            if (response.ok) {
               setProducts(await response.json());
            } else {
               setErrorMessage("Error in the response.");
            }
         } catch (err) {
            setErrorMessage("Cannot reach the store.");
         }
      }
      loadProducts();
   }, [search]);

   function changeQuantity(productId, quantity) {
      const newCart = { ...cart };
      newCart[productId] = quantity;
      setCart(newCart);
   }

   function addToList(product) {
      setProducts([...products, product]);
   }

   function replaceInList(changed) {
      setProducts(products.map(p => p._id === changed._id ? changed : p));
   }

   function removeFromList(productId) {
      setProducts(prevProducts => prevProducts.filter(p => p._id !== productId));
   }

   function logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      setRole(null);
   }

   return (
      <main>
         <h1>Online Store</h1>
         {role
            ? <p>Signed in as {role} <button onClick={logout}>Log out</button></p>
            : <Login onLogin={setRole} />}
         <SearchBar onSearch={setSearch} />
         {errorMessage && <p className="error">{errorMessage}</p>}
         <ul>
            {products.map(product => (
               <ProductRow key={product._id} product={product} role={role}
                  quantity={cart[product._id] || ""} onQuantity={changeQuantity}
                  onChanged={replaceInList} onDeleted={removeFromList} />
            ))}
         </ul>
         <CartSummary products={products} cart={cart} />
         {role === "admin" && <AddProductForm onAdded={addToList} />}
      </main>
   );
}

export default App;
`,
'client/src/ProductRow.jsx': `
import { updateProduct, deleteProduct } from "./api";

function ProductRow({ product, role, quantity, onQuantity, onChanged, onDeleted }) {
   async function handleRestock() {
      const ok = await updateProduct(product._id, { stock: product.stock + 5 });
      if (ok) {
         onChanged({ ...product, stock: product.stock + 5 });
      }
   }

   async function handleDelete() {
      const ok = await deleteProduct(product._id);
      if (ok) {
         onDeleted(product._id);
      }
   }

   return (
      <li>
         <b>{product.name}</b> \${product.price}
         {product.stock && <span> ({product.stock} left)</span>}
         <input type="number" min="0" value={quantity}
            onChange={e => onQuantity(product._id, e.target.value)} />
         {role === "admin" && (
            <>
               <button onClick={handleRestock}>Restock</button>
               <button onClick={handleDelete}>Delete</button>
            </>
         )}
      </li>
   );
}

export default ProductRow;
`,
'client/src/CartSummary.jsx': `
function CartSummary({ products, cart }) {
   let count = 0;
   let total = 0;
   for (let product of products) {
      const quantity = cart[product._id];
      if (quantity) {
         count += quantity;
         total += product.price * quantity;
      }
   }

   return (
      <p className="cart">
         Items: {count} | Total: \${total.toFixed(2)}
      </p>
   );
}

export default CartSummary;
`,
'client/src/SearchBar.jsx': `
import { useState } from "react";

function SearchBar({ onSearch }) {
   const [category, setCategory] = useState("");
   const [maxPrice, setMaxPrice] = useState("");

   function handleSubmit(event) {
      event.preventDefault();
      onSearch(\`?category=\${category}&maxPrice=\${maxPrice}\`);
   }

   return (
      <form onSubmit={handleSubmit}>
         <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All</option>
            <option>Books</option>
            <option>Electronics</option>
            <option>Stationery</option>
         </select>
         <input value={maxPrice} placeholder="Max price"
            onChange={e => setMaxPrice(e.target.value)} />
         <button type="submit">Search</button>
      </form>
   );
}

export default SearchBar;
`,
'client/src/Login.jsx': `
import { useState } from "react";
import { login } from "./api";

function Login({ onLogin }) {
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState("");

   async function handleSubmit(event) {
      event.preventDefault();
      const result = await login(username, password);
      if (result.token) {
         onLogin(result.role);
      } else {
         setError(result.error);
      }
   }

   return (
      <form onSubmit={handleSubmit}>
         <input value={username} placeholder="Username"
            onChange={e => setUsername(e.target.value)} />
         <input type="password" value={password} placeholder="Password"
            onChange={e => setPassword(e.target.value)} />
         <button type="submit">Log in</button>
         {error && <p className="error">{error}</p>}
      </form>
   );
}

export default Login;
`,
'client/src/AddProductForm.jsx': `
import { useState } from "react";
import { addProduct } from "./api";

function AddProductForm({ onAdded }) {
   const [product, setProduct] = useState({ name: "", price: "", stock: "", category: "Books" });
   const [error, setError] = useState("");

   function handleChange(event) {
      setProduct({ ...product, [event.target.name]: event.target.value });
   }

   async function handleSubmit(event) {
      event.preventDefault();
      const response = await addProduct(product);
      const result = await response.json();
      if (response.ok) {
         onAdded(result);
         setError("");
      } else {
         setError(result.message || result.error);
      }
   }

   return (
      <form onSubmit={handleSubmit}>
         <input name="name" value={product.name} placeholder="Name" onChange={handleChange} />
         <input name="price" value={product.price} placeholder="Price" onChange={handleChange} />
         <input name="stock" value={product.stock} placeholder="Stock" onChange={handleChange} />
         <select name="category" value={product.category} onChange={handleChange}>
            <option>Books</option>
            <option>Electronics</option>
            <option>Stationery</option>
         </select>
         <button type="submit">Add product</button>
         {error && <p className="error">{error}</p>}
      </form>
   );
}

export default AddProductForm;
`,
'client/src/api.js': `
const apiEndpoint = "/api/products";

function authHeaders() {
   return {
      "Content-Type": "application/json",
      "X-Auth": localStorage.getItem("token")
   };
}

export async function getProducts(search) {
   return fetch(apiEndpoint + search);
}

export async function login(username, password) {
   const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: username, password: password })
   });
   const result = await response.json();
   if (response.ok) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("role", result.role);
   }
   return result;
}

export async function addProduct(product) {
   const response = await fetch(apiEndpoint, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(product)
   });
   return response;
}

export async function updateProduct(productId, productPart) {
   const response = await fetch(\`\${apiEndpoint}/\${productId}\`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(productPart)
   });
   return response.ok;
}

export async function deleteProduct(productId) {
   const response = await fetch(\`\${apiEndpoint}/\${productId}\`, {
      method: "DELETE",
      headers: authHeaders()
   });
   return response.ok;
}
`,
'server/server.js': `
const express = require("express");
const mongoose = require("mongoose");
const products = require("./routes/products");
const auth = require("./routes/auth");

const app = express();
app.use(express.json());
app.use("/api/products", products);
app.use("/api/auth", auth);

mongoose.connect("mongodb://127.0.0.1:27017/store");
app.listen(5000);
`,
'server/middleware/checkToken.js': `
const jwt = require("jwt-simple");
const secret = "store-secret";

// Lets the request through only with a valid JWT in X-Auth
function checkToken(req, res, next) {
   const token = req.headers["x-auth"];
   if (!token) {
      return res.status(401).json({ error: "Missing X-Auth header" });
   }
   try {
      req.user = jwt.decode(token, secret);
      next();
   }
   catch (ex) {
      res.status(401).json({ error: "Invalid JWT" });
   }
}

module.exports = checkToken;
`,
'server/middleware/adminOnly.js': `
// Runs after checkToken: req.user holds the decoded token
function adminOnly(req, res, next) {
   if (req.user.role === "admin") {
      next();
   } else {
      res.status(401).json({ error: "Admins only" });
   }
}

module.exports = adminOnly;
`,
'server/routes/auth.js': `
const express = require("express");
const jwt = require("jwt-simple");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const router = express.Router();
const secret = "store-secret";

// Logs a user in: sends back a JWT and the user's role
router.post("/", async function (req, res) {
   const user = await User.findOne({ username: req.body.username });
   if (!user) {
      return res.status(401).json({ error: "Bad username" });
   }
   if (bcrypt.compareSync(req.body.password, user.password)) {
      const token = jwt.encode({ username: user.username, role: user.role }, secret);
      res.json({ token: token, role: user.role });
   } else {
      res.status(401).json({ error: "Bad password" });
   }
});

module.exports = router;
`,
'server/routes/products.js': `
const express = require("express");
const Product = require("../models/product");
const checkToken = require("../middleware/checkToken");
const adminOnly = require("../middleware/adminOnly");
const router = express.Router();
// All products, or only those matching ?category= and ?maxPrice=
router.get("/", async function (req, res) {
   let query = {};
   if (req.query.category) {
      query = { category: req.query.category };
   }
   if (req.query.maxPrice) {
      query.price = { $lte: req.query.maxPrice };
   }
   try {
      const products = await Product.find(query).sort({ price: "asc" });
      res.json(products);
   } catch (err) {
      res.status(400).send(err);
   }
});

router.post("/", checkToken, adminOnly, async function (req, res) {
   try {
      const product = new Product(req.body);
      await product.save();
      res.status(201).json(product);
   } catch (err) {
      res.status(400).send(err);
   }
});

router.put("/:id", checkToken, adminOnly, async function (req, res) {
   try {
      const result = await Product.updateOne({ _id: req.params.id }, req.body, { runValidators: true });
      if (result.matchedCount === 0) {
         res.sendStatus(404);
      } else {
         res.sendStatus(204);
      }
   } catch (err) {
      res.status(400).send(err);
   }
});

router.delete("/:id", checkToken, adminOnly, async function (req, res) {
   try {
      const result = await Product.deleteOne({ _id: req.params.id });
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
'server/models/product.js': `
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
   name:     { type: String, required: true },
   price:    { type: Number, required: true, min: 0 },
   stock:    { type: Number, default: 0, min: 0 },
   category: { type: String, enum: ["Books", "Electronics", "Stationery"] }
});

module.exports = mongoose.model("Product", productSchema);
`,
'server/models/user.js': `
const mongoose = require("mongoose");

// password holds a bcrypt hash, made once with bcrypt.hashSync(plainPassword, 10)
const userSchema = new mongoose.Schema({
   username: { type: String, required: true },
   password: { type: String, required: true },
   role:     { type: String, enum: ["admin", "customer"], default: "customer" }
});

module.exports = mongoose.model("User", userSchema);
`},
  open: 'client/src/App.jsx',
  variants: [
   {label: 'As written'},
   {label: 'Server stopped', server: false, note: 'Nothing listens on the server port, so every <code>fetch</code> rejects.'}]
 }
};
