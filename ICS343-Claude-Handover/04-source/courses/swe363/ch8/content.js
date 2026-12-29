/* SWE 363 Chapter 8: Authentication and a full MERN app. Slides and LESSON. Spine: ch8/STORY.md (the Message Board,
   React + Express + Mongoose, read the way an exam booklet prints an app). Slide ids are stable; never rename them.
   The app's code lives here (content.js runs first, widgets.js reuses it); panels and models are in widgets.js. */
var LESSON={name:"Authentication and a full MERN app",
  sections:['Start','A server calls an API','Tokens','Password hashing','Message Board: back end','Message Board: front end','Login for the board','Mixed review'],
  keyPoints:[
   'Token flow: log in once with username and password, the server checks them and returns a signed token, the browser stores it (localStorage), every protected request carries it (X-Auth here, often <code>Authorization: Bearer</code>), and the server checks the signature; missing or invalid means 401.',
   'A JWT is header.payload.signature in base64url: anyone can read the payload, but any change breaks the signature, and only the holder of the secret can make valid tokens. jwt-simple <code>decode</code> throws on a bad token.',
   'Store a slow, salted hash, never the password and never an encryption of it: <code>hashSync(pw, 10)</code> gives a different 60-character string each call, <code>compareSync(attempt, hash)</code> gives true or false, and a lost password can only be reset.',
   'The Message Board API: GET /api/messages 200 newest first; GET /:id 200, 404 absent, 400 malformed; POST 201 with the document or 400; PUT /:id 204, 404 or 400; DELETE /:id 204 (even for an absent id, a bug in the printed code) or 400.',
   'MessageApi never throws on an error status: it logs the response and returns null. The components do not check, so Add and Save go home and the X removes the card whatever the server answered.',
   'MessageList starts with <code>messages = []</code> and <code>isLoading = true</code> (spinner); the <code>[]</code> effect loads once and sets both; deleteFromList removes the card without waiting for the server.',
   'EditMessage gets <code>messageId</code> from <code>useParams</code>, loads the message in an effect on <code>[messageId]</code>, and fills the form only when the GET answers; Save always sends a PUT.',
   'Where things live: port and middleware in server.js, the database name in db.js, the schema in models/message.js, the routes in api/messages.js, every fetch in MessageApi.js, paths to components in App.js, state in the components.'],
  reading:'Web Engineering and Development textbook, Chapter 8 (third-party web APIs, authentication, password hashing, the MERN Message Board)'};

/* ---------- small helpers ---------- */
function ch8_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch8_pre(lines,hl,lang){return '<pre class="code"'+(lang?' data-lang="'+lang+'"':'')+'>'+lines.map(function(l,k){l=ch8_esc(l);return hl&&hl.indexOf(k+1)>=0?'<span class="hl">'+l+'</span>':l+'\n'}).join('').replace(/\n$/,'')+'</pre>'}
function ch8_term(lines){return '<pre class="code ch8-term" data-lang="plain">'+ch8_esc(lines.join('\n'))+'</pre>'}
function ch8_cap(t){return '<p class="muted ch8-cap">'+t+'</p>'}
function ch8_lbl(t){return '<p class="ch8-lbl">'+t+'</p>'}
function ch8_J(a){return a.join('\n')}
/* a small sequence strip: lanes across, one row per message, rows after k hidden, row k lit */
function ch8_seq(lanes,msgs,k){var n=lanes.length;
  var h='<div class="ch8-sq" style="grid-template-columns:repeat('+n+',minmax(0,1fr))" role="img" aria-label="Sequence: '+ch8_esc(msgs.slice(0,k+1).map(function(m){return m[2]}).join(', then '))+'">'+
   lanes.map(function(l,j){return '<b style="grid-column:'+(j+1)+'">'+l+'</b>'}).join('');
  msgs.forEach(function(m,j){if(j>k)return;var a=m[0],b=m[1],lo=Math.min(a,b),hi=Math.max(a,b),self=a===b;
    h+='<div class="ch8-sm'+(j===k?' on':'')+(b<a?' back':'')+(self?' self':'')+'" style="grid-column:'+(lo+1)+' / '+(hi+2)+'"><span>'+m[2]+'</span>'+(self?'':'<i aria-hidden="true"></i>')+'</div>'});
  return h+'</div>'}
function ch8_bare(l){return l.replace(/\s{2,}.*$/,'')}
function ch8_tree(lines,lit){return '<pre class="code ch8-tree" data-lang="plain">'+lines.map(function(l,k){l=ch8_esc(l);return lit&&lit.indexOf(k)>=0?'<span class="hl">'+l+'</span>':l+'\n'}).join('').replace(/\n$/,'')+'</pre>'}

/* ---------- the textbook's code (exactly as printed unless a comment says otherwise) ---------- */
var ch8_WEATHER=['app.get("/weather", function(req, res) {','   const zip = 90210;','   const params = new URLSearchParams({','      zip: zip,','      units: "imperial",','      appid: "APIKEY"});','','   fetch("http://api.openweathermap.org/data/2.5/weather?" + params)','      .then(response => response.json())','      .then(data => {','         const locals = {','            data: data,','            zip: zip','         };','         res.render("weather", locals);','      })','      .catch(error => console.log(error))','});'];
var ch8_PUG=['title Weather','body','   h2 Weather for #{zip}','   p Current temp:','      | #{data.main.temp} °F','   p Description:','      | #{data.weather[0].description}','   p Humidity:','      | #{data.main.humidity}%'];

var ch8_JWT_SRV=ch8_J(['const express = require("express");','const jwt = require("jwt-simple");','const app = express();','const router = express.Router();','// Parse application/x-www-form-urlencoded','router.use(express.urlencoded({ extended: false }));','// Secret used to encode/decode JWTs','const secret = "supersecret";','router.post("/auth", function(req, res) {','   // Verify bsmith/pass was POSTed','   if (req.body.username === "bsmith" && req.body.password === "pass") {','      // Send back a token that contains the user\'s username','      const token = jwt.encode({username: "bsmith"}, secret);','      res.json({ token: token });','   }','   else {','      // Unauthorized access','      res.status(401).json({ error: "Bad username/password" });','   }','});','router.get("/status", function(req, res) {','   // Check if the X-Auth header is set','   if (!req.headers["x-auth"]) {','      return res.status(401).json({error: "Missing X-Auth header"});','   }','   // X-Auth should contain the token value','   const token = req.headers["x-auth"];','   try {','      const decoded = jwt.decode(token, secret);','      // Send back a status','      if (decoded.username === "bsmith") {','         res.json({status: "Enjoying a beautiful day!"});','      }','      else {','         res.json({status: "Working hard!"});','      }','   }','   catch (ex) {','      res.status(401).json({ error: "Invalid JWT" });','   }','});','app.use("/api", router);','app.listen(8080);']);
var ch8_BSMITH='eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6ImJzbWl0aCJ9.yuHqmPCsMMWPZvVflRwxkJV3o1Gk0xsUfaCI7wmleC0';
var ch8_BOB='eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6ImJvYiJ9.Mm0fNOZMBFOrFu99NlnHdz3jkp5IE_BQCNOz4sh1epQ';

/* the users API with hashing (the 8.3 project): User model with status, /user, /auth, /status */
var ch8_UMODEL=ch8_J(['const db = require("../db");','const User = db.model("User", {','   username: String,','   password: String,','   status: String','});','module.exports = User;']);
var ch8_USERS=ch8_J(['const jwt = require("jwt-simple");','const bcrypt = require("bcryptjs");','const User = require("../models/user");','const router = require("express").Router();','// For encoding/decoding JWT','const secret = "supersecret";','// Adds a new user to the database','router.post("/user", async function (req, res) {','   if (!req.body.username || !req.body.password) {','      res.status(418).json(','         { error: "Missing username and/or password" });','      return;','   }','   const hash = bcrypt.hashSync(req.body.password, 10);','   const newuser = new User({','      username: req.body.username,','      password: hash,','      status: req.body.status','   });','   await newuser.save();','   res.sendStatus(201);','});','// Sends a token when given valid username/password','router.post("/auth", async function (req, res) {','   const user = await User.findOne({ username: req.body.username });','   if (!user) {','      res.status(401).json({ error: "Bad username" });','   }','   else if (bcrypt.compareSync(req.body.password, user.password)) {','      const token = jwt.encode({ username: user.username }, secret);','      res.json({ token: token });','   }','   else {','      res.status(401).json({ error: "Bad password" });','   }','});','// Gets the status of all users when given a valid token','router.get("/status", async function (req, res) {','   if (!req.headers["x-auth"]) {','      return res.status(401).json({ error: "Missing X-Auth header" });','   }','   const token = req.headers["x-auth"];','   try {','      jwt.decode(token, secret);','      const users = await User.find({}, "username status");','      res.json(users);','   }','   catch (ex) {','      res.status(401).json({ error: "Invalid JWT" });','   }','});','module.exports = router;']);
var ch8_USRV=ch8_J(['const express = require("express");','const app = express();','app.use(express.urlencoded({ extended: false }));','app.use(express.static("public"));','app.use("/api", require("./api/users"));','app.listen(8080);']);
var ch8_UDB=ch8_J(['const mongoose = require("mongoose");','mongoose.connect("mongodb://localhost/userdb");','module.exports = mongoose;']);
var ch8_LOGIN_JS=ch8_J(['async function login(username, password) {','   const response = await fetch("/api/auth", {','      method: "POST",','      body: new URLSearchParams({','         username: username,','         password: password })','   });','   if (response.ok) {','      const tokenResponse = await response.json();','      localStorage.setItem("token",','         tokenResponse.token);','   }','}','async function displayStatus() {','   const token = localStorage.getItem("token");','','   const response = await fetch("/api/status", {','      headers: { "X-Auth": token }','   });','   if (response.ok) {','      const users = await response.json();','      let html = "";','      for (let user of users) {','         html += "<li>" + user.username + " - " +','            user.status + "</li>";','      }','      const status = document.querySelector("ul");','      status.innerHTML = html;','   }','}']);
/* the page around login() and displayStatus(): the book shows only the two functions; the form is ours, kept minimal */
var ch8_LOGIN_HTML=ch8_J(['<!DOCTYPE html>','<html>','<body>','   <p>Username: <input id="username" value="bsmith"></p>','   <p>Password: <input id="password" type="password" value="pass"></p>','   <button id="login">Login</button>','   <button id="status">Get status</button>','   <button id="logout">Logout</button>','   <p>Status:</p>','   <ul></ul>','   <script>'].concat(ch8_LOGIN_JS.split('\n').map(function(l){return l?'      '+l:l}),['   <\/script>','   <script>','      document.querySelector("#login").addEventListener("click", () =>','         login(document.querySelector("#username").value,','               document.querySelector("#password").value));','      document.querySelector("#status").addEventListener("click", displayStatus);','      document.querySelector("#logout").addEventListener("click", () =>','         localStorage.removeItem("token"));','   <\/script>','</body>','</html>']));

/* ---------- the Message Board: back end (mern-server) ---------- */
var ch8_SRV=ch8_J(['const morgan = require("morgan");','const express = require("express");','const cors = require("cors");','','const app = express();','// Middleware that parses HTTP requests with JSON body','app.use(express.json());','','// Shows HTTP requests in the console','app.use(morgan("dev"));','','// CORS to allow requests from any origin','app.use(cors());','// Create endpoint http://localhost:8000/api/messages','app.use("/api/messages", require("./api/messages"));','const port = 8000;','app.listen(port, () => console.log(`Server listening on port ${port}`));','module.exports = app;']);
var ch8_DB=ch8_J(['const mongoose = require("mongoose");','mongoose.connect("mongodb://localhost/message_db");','module.exports = mongoose;']);
var ch8_MODEL=ch8_J(['const db = require("../db");','// Create a model from the schema','const Message = db.model("Message", {','   username: { type: String, required: true },','   text:     { type: String, required: true },','   posted:   { type: Date, default: Date.now }','});','module.exports = Message;']);
/* the routes as printed: Mongoose callbacks (work on Mongoose 6, removed in 7) */
var ch8_ROUTES_CB=['const Message = require("../models/message");','const router = require("express").Router();','// Get list of all messages sorted by posted field in descending order','router.get("/", function(req, res) {','   Message.find().sort("-posted").exec(function(err, messages) {','      if (err) {','         res.status(400).send(err);','      }','      else {','         res.json(messages);','      }','   });','});','// Get a message with an ID','router.get("/:id", function(req, res) {','   Message.findById(req.params.id, function(err, message) {','      if (err) {','         res.status(400).send(err);','      }','      else if (message === null) {','         res.sendStatus(404);','      }','      else {','         res.json(message);','      }','   });','});','// Add a new message to the database','router.post("/", function(req, res) {','   const message = new Message(req.body);','   message.save(function(err, message) {','      if (err) {','         res.status(400).send(err);','      }','      else {','         res.status(201).json(message);','      }','   });','});','// Update an existing message','router.put("/:id", function(req, res) {','   const messagePart = req.body;','   Message.updateOne({ _id: req.params.id }, messagePart,','      { runValidators: true }, function(err, result) {','      if (err) {','         res.status(400).send(err);','      }','      else if (result.matchedCount === 0) {','         res.sendStatus(404);','      }','      else {','         res.sendStatus(204);','      }','   });','});','// Delete a message with an ID','router.delete("/:id", function(req, res) {','   Message.deleteOne({ _id: req.params.id }, function(err, result) {','      if (err) {','         res.status(400).send(err);','      }','      else if (result.matchedCount === 0) {','         res.sendStatus(404);','      }','      else {','         res.sendStatus(204);','      }','   });','});','module.exports = router;'];
/* the same routes with async/await: same structure, comments, status codes and the same DELETE check (matchedCount) */
var ch8_ROUTES_A=['const Message = require("../models/message");','const router = require("express").Router();','// Get list of all messages sorted by posted field in descending order','router.get("/", async function(req, res) {','   try {','      const messages = await Message.find().sort("-posted");','      res.json(messages);','   }','   catch (err) {','      res.status(400).send(err);','   }','});','// Get a message with an ID','router.get("/:id", async function(req, res) {','   try {','      const message = await Message.findById(req.params.id);','      if (message === null) {','         res.sendStatus(404);','      }','      else {','         res.json(message);','      }','   }','   catch (err) {','      res.status(400).send(err);','   }','});','// Add a new message to the database','router.post("/", async function(req, res) {','   try {','      const message = new Message(req.body);','      const saved = await message.save();','      res.status(201).json(saved);','   }','   catch (err) {','      res.status(400).send(err);','   }','});','// Update an existing message','router.put("/:id", async function(req, res) {','   try {','      const messagePart = req.body;','      const result = await Message.updateOne({ _id: req.params.id },','         messagePart, { runValidators: true });','      if (result.matchedCount === 0) {','         res.sendStatus(404);','      }','      else {','         res.sendStatus(204);','      }','   }','   catch (err) {','      res.status(400).send(err);','   }','});','// Delete a message with an ID','router.delete("/:id", async function(req, res) {','   try {','      const result = await Message.deleteOne({ _id: req.params.id });','      if (result.matchedCount === 0) {','         res.sendStatus(404);','      }','      else {','         res.sendStatus(204);','      }','   }','   catch (err) {','      res.status(400).send(err);','   }','});','module.exports = router;'];
var ch8_ROUTES=ch8_J(ch8_ROUTES_A);

/* ---------- the Message Board: front end (mern-client) ---------- */
var ch8_HTML=ch8_J(['<!DOCTYPE html>','<html lang="en">','<head>','   <meta charset="utf-8" />','   <meta name="viewport" content="width=device-width, initial-scale=1" />','   <link rel="stylesheet"','href="https://cdn.jsdelivr.net/npm/bootstrap/dist/css/bootstrap.min.css">','   <title>React Message Board</title>','</head>','<body>','   <noscript>You need to enable JavaScript to run this app.</noscript>','   <div id="root"></div>','</body>','</html>']);
var ch8_INDEX=ch8_J(['import React from "react";','import ReactDOM from "react-dom/client";','import { BrowserRouter } from "react-router-dom";','import App from "./App";','import TimeAgo from "javascript-time-ago"','import en from "javascript-time-ago/locale/en.json";','TimeAgo.addDefaultLocale(en)','const root = ReactDOM.createRoot(document.getElementById("root"));','root.render(','   <React.StrictMode>','      <BrowserRouter>','         <App />','      </BrowserRouter>','   </React.StrictMode>',');']);
var ch8_APP=['import { Route, Routes } from "react-router-dom";','import Container from "react-bootstrap/Container";','import Header from "./components/Header";','import MessageList from "./components/MessageList";','import AddMessage from "./components/AddMessage";','import EditMessage from "./components/EditMessage";','function App() {','   return (','      <Container className="mt-3">','         <Header />','         <Routes>','            <Route path="/" element={<MessageList />} />','            <Route path="/add" element={<AddMessage />} />','            <Route path="/edit/:messageId" element={<EditMessage />} />','         </Routes>','      </Container>','   );','}','export default App;'];
var ch8_API=['const apiEndpoint = "http://localhost:8000/api/messages";','async function getMessages() {','   const response = await fetch(apiEndpoint);','   if (response.ok) {','      return response.json();','   }','   else {','      console.log(response);','      return null;','   }','}','async function getMessage(messageId) {','   const response = await fetch(`${apiEndpoint}/${messageId}`);','   if (response.ok) {','      return response.json();','   }','   else {','      console.log(response);','      return null;','   }','}','async function addMessage(message) {','   const response = await fetch(apiEndpoint, {','      method: "POST",','      headers: {','         "Content-Type": "application/json",','      },','      body: JSON.stringify(message),','   })','   if (response.ok) {','      return response.body;','   }','   else {','      console.log(response);','      return null;','   }','}','async function editMessage(messageId, messagePart) {','   const response = await fetch(`${apiEndpoint}/${messageId}`, {','      method: "PUT",','      headers: {','         "Content-Type": "application/json",','      },','      body: JSON.stringify(messagePart),','   })','   if (response.ok) {','      return response.body;','   }','   else {','      console.log(response);','      return null;','   }','}','async function deleteMessage(messageId) {','   const response = await fetch(`${apiEndpoint}/${messageId}`, {','      method: "DELETE"','   });','   if (response.ok) {','      return response.body;','   }','   else {','      console.log(response);','      return null;','   }','}','export {','   getMessages,','   getMessage,','   addMessage,','   editMessage,','   deleteMessage','};'];
var ch8_HEADER=['import { LinkContainer } from "react-router-bootstrap";','import { Button, Row, Col } from "react-bootstrap";','function Header() {','   return (','      <Row>','         <Col>','            <h1>Message Board</h1>','         </Col>','         <Col>','            <LinkContainer to="/add">','               <Button className="float-end">','                  Add Message','               </Button>','            </LinkContainer>','         </Col>','      </Row>','   );','}','export default Header;'];
var ch8_MSG=['import { Card, CloseButton } from "react-bootstrap";','import ReactTimeAgo from "react-time-ago";','import { Link } from "react-router-dom";','function Message(props) {','   const message = props.value;','   const deleteMessage = props.delete;','   const editRoute = `/edit/${message._id}`;','   return (','      <Card className="mb-3">','         <Card.Body>','            <CloseButton className="float-end"','               onClick={() => deleteMessage(message._id)} />','            <Link to={editRoute} className="float-end">&#x270E;</Link>','            {message.text}','         </Card.Body>','         <Card.Footer className="text-muted">','            {message.username}','            <ReactTimeAgo className="float-end"','               date={new Date(message.posted)} locale="en-US" />','         </Card.Footer>','      </Card>','   );','}','export default Message;'];
var ch8_LIST=['import { useState, useEffect } from "react";','import Spinner from "react-bootstrap/Spinner";','import Message from "./Message";','import { getMessages, deleteMessage } from "../MessageApi";','function MessageList() {','   const [messages, setMessages] = useState([]);','   const [isLoading, setIsLoading] = useState(true);','   function deleteFromList(messageId) {','      // Delete message from database','      deleteMessage(messageId);','      // Delete message from message list','      setMessages(prevMessages => prevMessages.filter(','         message => message._id !== messageId));','   }','   useEffect(() => {','      async function getAllMessages() {','         const messages = await getMessages();','         setMessages(messages);','         setIsLoading(false);','      }','      getAllMessages();','   }, []);','   return (','      <>','         {isLoading','            ? (','               <Spinner animation="border" role="status">','                  <span className="visually-hidden">Loading...</span>','               </Spinner>','            ) : messages.map(message => (','               <Message key={message._id} value={message}','                  delete={deleteFromList} />','            ))','         }','      </>','   );','}','export default MessageList;'];
var ch8_ADD=['import { Form, Button } from "react-bootstrap";','import { useState } from "react";','import { useNavigate } from "react-router-dom";','import { addMessage } from "../MessageApi";','function AddMessage() {','   const navigate = useNavigate();','   const [inputs, setInputs] = useState({ username: "", messageText: "" });','   function handleChange(name, value) {','      setInputs(values => ({ ...values, [name]: value }));','   }','   async function handleSubmit(event) {','      event.preventDefault();','      const message = {','         username: inputs.username,','         text: inputs.messageText','      };','      await addMessage(message);','      goBack();','   }','   function goBack() {','      navigate("/");','   }','   return (','      <Form onSubmit={handleSubmit}>','         <Form.Group className="mb-3" controlId="username">','            <Form.Label>Username</Form.Label>','            <Form.Control type="text"','               value={inputs.username}','               onChange={(e) => handleChange("username", e.target.value)} />','         </Form.Group>','         <Form.Group className="mb-3" controlId="messageText">','            <Form.Label>Message</Form.Label>','            <Form.Control as="textarea" rows={3}','               value={inputs.messageText}','               onChange={(e) => handleChange("messageText", e.target.value)} />','         </Form.Group>','         <Button variant="primary" type="submit" className="me-2">','            Add','         </Button>','         <Button variant="secondary" type="button" onClick={goBack}>','            Cancel','         </Button>','      </Form>','   );','}','export default AddMessage;'];
var ch8_EDIT=['import { Form, Button } from "react-bootstrap";','import { useState, useEffect } from "react";','import { useNavigate, useParams } from "react-router-dom";','import { getMessage, editMessage } from "../MessageApi";','function EditMessage() {','   const { messageId } = useParams();','   const navigate = useNavigate();','   const [inputs, setInputs] = useState({ username: "", messageText: "" });','   function handleChange(name, value) {','      setInputs(values => ({ ...values, [name]: value }));','   }','   async function handleSubmit(event) {','      event.preventDefault();','      const messagePart = {','         username: inputs.username,','         text: inputs.messageText','      };','      await editMessage(messageId, messagePart);','      goBack();','   }','   function goBack() {','      navigate("/");','   }','   useEffect(() => {','      async function loadMessage() {','         const message = await getMessage(messageId);','         setInputs({','            username: message.username,','            messageText: message.text','         });','      }','      loadMessage();','   }, [messageId]);','   return (','      <Form onSubmit={handleSubmit}>','         <Form.Group className="mb-3" controlId="username">','            <Form.Label>Username</Form.Label>','            <Form.Control type="text"','               value={inputs.username}','               onChange={(e) => handleChange("username", e.target.value)} />','         </Form.Group>','         <Form.Group className="mb-3" controlId="messageText">','            <Form.Label>Message</Form.Label>','            <Form.Control as="textarea" rows={3}','               value={inputs.messageText}','               onChange={(e) => handleChange("messageText", e.target.value)} />','         </Form.Group>','         <Button variant="primary" type="submit" className="me-2">','            Save','         </Button>','         <Button variant="secondary" type="button" onClick={goBack}>','            Cancel','         </Button>','      </Form>','   );','}','export default EditMessage;'];

/* ---------- the login extension (beyond the textbook, built only from its parts) ---------- */
var ch8_X_SRV=ch8_SRV.replace('app.use("/api/messages", require("./api/messages"));','app.use("/api", require("./api/users"));\napp.use("/api/messages", require("./api/messages"));');
var ch8_X_UMODEL=ch8_J(['const db = require("../db");','const User = db.model("User", {','   username: { type: String, required: true },','   password: { type: String, required: true }','});','module.exports = User;']);
var ch8_X_USERS=ch8_J(['const jwt = require("jwt-simple");','const bcrypt = require("bcryptjs");','const User = require("../models/user");','const router = require("express").Router();','const secret = "supersecret";','// Adds a new user','router.post("/user", async function (req, res) {','   if (!req.body.username || !req.body.password) {','      res.status(418).json({ error: "Missing username and/or password" });','      return;','   }','   const hash = bcrypt.hashSync(req.body.password, 10);','   const newUser = new User({ username: req.body.username, password: hash });','   await newUser.save();','   res.sendStatus(201);','});','// Logs a user in: sends back a JWT','router.post("/auth", async function (req, res) {','   const user = await User.findOne({ username: req.body.username });','   if (!user) {','      res.status(401).json({ error: "Bad username" });','   }','   else if (!bcrypt.compareSync(req.body.password, user.password)) {','      res.status(401).json({ error: "Bad password" });','   }','   else {','      const token = jwt.encode({ username: user.username }, secret);','      res.json({ token: token });','   }','});','module.exports = router;']);
var ch8_CHECK=['// Lets the request through only with a valid JWT in X-Auth','function checkToken(req, res, next) {','   const token = req.headers["x-auth"];','   if (!token) {','      return res.status(401).json({ error: "Missing X-Auth header" });','   }','   try {','      req.username = jwt.decode(token, secret).username;','      next();','   }','   catch (ex) {','      res.status(401).json({ error: "Invalid JWT" });','   }','}'];
var ch8_X_ROUTES=['const jwt = require("jwt-simple");','const Message = require("../models/message");','const router = require("express").Router();','const secret = "supersecret";'].concat(ch8_CHECK,ch8_ROUTES_A.slice(2)).join('\n')
  .replace('router.post("/", async function(req, res) {','router.post("/", checkToken, async function(req, res) {')
  .replace('router.put("/:id", async function(req, res) {','router.put("/:id", checkToken, async function(req, res) {')
  .replace('router.delete("/:id", async function(req, res) {','router.delete("/:id", checkToken, async function(req, res) {');
var ch8_X_LOGINAPI=['const authEndpoint = "http://localhost:8000/api/auth";','async function login(username, password) {','   const response = await fetch(authEndpoint, {','      method: "POST",','      headers: {','         "Content-Type": "application/json",','      },','      body: JSON.stringify({ username: username, password: password }),','   });','   if (response.ok) {','      const tokenResponse = await response.json();','      localStorage.setItem("token", tokenResponse.token);','      return true;','   }','   return false;','}','function logout() {','   localStorage.removeItem("token");','}'];
var ch8_X_API=[ch8_API[0]].concat(ch8_X_LOGINAPI,ch8_API.slice(1)).join('\n')
  .replace('         "Content-Type": "application/json",\n      },\n      body: JSON.stringify(message),','         "Content-Type": "application/json",\n         "X-Auth": localStorage.getItem("token"),\n      },\n      body: JSON.stringify(message),')
  .replace('         "Content-Type": "application/json",\n      },\n      body: JSON.stringify(messagePart),','         "Content-Type": "application/json",\n         "X-Auth": localStorage.getItem("token"),\n      },\n      body: JSON.stringify(messagePart),')
  .replace('      method: "DELETE"\n','      method: "DELETE",\n      headers: { "X-Auth": localStorage.getItem("token") }\n')
  .replace('export {\n','export {\n   login,\n   logout,\n');
var ch8_X_APP=ch8_J(ch8_APP).replace('import EditMessage from "./components/EditMessage";','import EditMessage from "./components/EditMessage";\nimport Login from "./components/Login";')
  .replace('            <Route path="/edit/:messageId" element={<EditMessage />} />','            <Route path="/edit/:messageId" element={<EditMessage />} />\n            <Route path="/login" element={<Login />} />');
var ch8_X_HEADER=ch8_J(ch8_HEADER).replace('         <Col>\n            <LinkContainer to="/add">','         <Col>\n            <LinkContainer to="/login">\n               <Button variant="outline-primary" className="float-end ms-2">\n                  Login\n               </Button>\n            </LinkContainer>\n            <LinkContainer to="/add">');
var ch8_X_LOGIN=ch8_J(['import { Form, Button, Alert } from "react-bootstrap";','import { useState } from "react";','import { useNavigate } from "react-router-dom";','import { login } from "../MessageApi";','function Login() {','   const navigate = useNavigate();','   const [inputs, setInputs] = useState({ username: "", password: "" });','   const [error, setError] = useState("");','   function handleChange(name, value) {','      setInputs(values => ({ ...values, [name]: value }));','   }','   async function handleSubmit(event) {','      event.preventDefault();','      const ok = await login(inputs.username, inputs.password);','      if (ok) {','         navigate("/");','      }','      else {','         setError("Bad username or password");','      }','   }','   return (','      <Form onSubmit={handleSubmit}>','         {error && <Alert variant="danger">{error}</Alert>}','         <Form.Group className="mb-3" controlId="username">','            <Form.Label>Username</Form.Label>','            <Form.Control type="text"','               value={inputs.username}','               onChange={(e) => handleChange("username", e.target.value)} />','         </Form.Group>','         <Form.Group className="mb-3" controlId="password">','            <Form.Label>Password</Form.Label>','            <Form.Control type="password"','               value={inputs.password}','               onChange={(e) => handleChange("password", e.target.value)} />','         </Form.Group>','         <Button variant="primary" type="submit">','            Login','         </Button>','      </Form>','   );','}','export default Login;']);

/* ---------- figures built from text ---------- */
var ch8_TREE_SRV=['mern-server/','├── package.json        express, morgan, cors, mongoose','├── server.js           middleware, the router, port 8000','├── db.js               connects to message_db','├── models/','│   └── message.js      the Message schema','└── api/','    └── messages.js     the five routes'];
var ch8_TREE_CLI=['mern-client/','├── package.json        parcel, react-bootstrap, react-router-dom@6, ...','├── public/','│   └── index.html      Bootstrap CSS link, <div id="root">','└── src/','    ├── index.js        TimeAgo locale, StrictMode, BrowserRouter','    ├── App.js          Header + three Routes','    ├── MessageApi.js   every fetch to the server','    └── components/','        ├── Header.js       title, Add Message button','        ├── MessageList.js  messages, isLoading; loads; deletes','        ├── Message.js      one card: X, ✎, text, user, time','        ├── AddMessage.js   empty form; Add posts','        └── EditMessage.js  filled form; Save puts'];
var ch8_ROUTE_TABLE='<table class="plain ch8-tab"><tr><th>Request</th><th>Success</th><th>Failure</th></tr>'+
 '<tr><td><code>GET /api/messages</code></td><td>200, array, newest first</td><td>400 database error</td></tr>'+
 '<tr><td><code>GET /api/messages/:id</code></td><td>200, one message</td><td>404 <code>Not Found</code> absent id; 400 malformed id</td></tr>'+
 '<tr><td><code>POST /api/messages</code></td><td>201, the saved message</td><td>400 ValidationError</td></tr>'+
 '<tr><td><code>PUT /api/messages/:id</code></td><td>204, empty body</td><td>404 absent id; 400 invalid</td></tr>'+
 '<tr><td><code>DELETE /api/messages/:id</code></td><td>204, empty body</td><td>400 malformed id; an absent id also gets 204</td></tr></table>';
var ch8_API_TABLE='<table class="plain ch8-tab"><tr><th>Function</th><th>Request</th><th>Returns when ok</th></tr>'+
 '<tr><td><code>getMessages()</code></td><td>GET apiEndpoint</td><td>the array</td></tr>'+
 '<tr><td><code>getMessage(messageId)</code></td><td>GET apiEndpoint/id</td><td>the message object</td></tr>'+
 '<tr><td><code>addMessage(message)</code></td><td>POST, JSON body</td><td><code>response.body</code></td></tr>'+
 '<tr><td><code>editMessage(messageId, messagePart)</code></td><td>PUT apiEndpoint/id, JSON</td><td><code>response.body</code></td></tr>'+
 '<tr><td><code>deleteMessage(messageId)</code></td><td>DELETE apiEndpoint/id</td><td><code>response.body</code></td></tr>'+
 '<tr><td colspan="3">Any non-2xx status: <code>console.log(response)</code>, return <code>null</code>. No throw.</td></tr></table>';
/* the MERN map with the board's two messages */
function ch8_mern(){
  return '<div class="ch8-mern" role="img" aria-label="React in the browser calls the web API on Node and Express, which reads and writes MongoDB">'+
   '<div class="ch8-mb lit"><b>React</b><span>in the browser</span><small>shows the UI, calls the web API</small>'+
    '<div class="ch8-mini"><p class="h">Message Board <i>Add Message</i></p><p>Anyone need a ride?<em>bookkid223 · 5 minutes ago</em></p><p>Looking for a roommate.<em>jojo · 6 hours ago</em></p></div></div>'+
   '<div class="ch8-ma"><span>GET /api/messages</span><i aria-hidden="true">&#8594;</i><i aria-hidden="true">&#8592;</i><span>JSON array</span></div>'+
   '<div class="ch8-mb"><b>Express</b><span>on <b class="in">Node</b></span><small>Express answers the API requests; Node hosts the server</small></div>'+
   '<div class="ch8-ma"><span>find()</span><i aria-hidden="true">&#8594;</i><i aria-hidden="true">&#8592;</i><span>documents</span></div>'+
   '<div class="ch8-mb db"><b>MongoDB</b><span>message_db</span><small>stores the messages as documents</small></div></div>'}
/* weather step player: code with lit lines + the three-lane sequence + what the browser shows */
var ch8_WX_LANES=['Browser','Express server','OpenWeatherMap'];
var ch8_WX_MSGS=[[0,1,'GET /weather'],[1,1,'URLSearchParams'],[1,2,'GET ...weather?zip=90210&amp;units=imperial&amp;appid=APIKEY'],[2,1,'200 { json }'],[1,1,'response.json()'],[1,0,'200 HTML from weather.pug']];
function ch8_wxEnd(){return '<div class="ch8-two"><div>'+ch8_lbl('views/weather.pug')+ch8_pre(ch8_PUG,null,'plain')+'</div><div>'+ch8_lbl('The browser')+'<div class="ch8-page"><p class="u">localhost:8080/weather</p><h4>Weather for 90210</h4><p>Current temp: 53.2 °F</p><p>Description: clear sky</p><p>Humidity: 71%</p></div>'+'</div></div>'}
function ch8_wx(k,hl,screen){if(screen==='end')return ch8_seq(ch8_WX_LANES,ch8_WX_MSGS,k)+ch8_wxEnd();if(screen==='whole')return ch8_pre(ch8_WEATHER,hl)+ch8_cap('The browser then shows: Weather for 90210, Current temp: 53.2 °F, Description: clear sky, Humidity: 71%.');return ch8_seq(ch8_WX_LANES,ch8_WX_MSGS,k)+ch8_pre(ch8_WEATHER,hl)+(screen?'<div class="ch8-page"><p class="u">localhost:8080/weather</p><h4>Weather for 90210</h4><p>Current temp: 53.2 °F</p><p>Description: clear sky</p><p>Humidity: 71%</p></div>':'')}
/* token flow step player */
var ch8_TK_LANES=['Browser','Web server'];
var ch8_TK_MSGS=[[0,1,'POST bsmith / password'],[1,1,'user is valid: make token'],[1,0,'token (browser stores it)'],[0,1,'GET api/calendar + token'],[1,0,'token is valid: calendar data']];
function ch8_tk(k,store){return ch8_seq(ch8_TK_LANES,ch8_TK_MSGS,k)+'<p class="ch8-store"><b>Browser storage:</b> '+(store?'<code>token</code> = <code>eyJ0eXAi...</code>':'empty')+'</p>'}
/* hash compare step player (illustrative 10-character hashes, as in the textbook figure) */
function ch8_hc(k){var rows=[['bsmith','F993GH93F1'],['jwhite','83B8F2EE48'],['ablack','49A8EF48D3']];if(k>=0)rows.push(['pgreen','BC029G8A38']);
  var t='<table class="plain ch8-tab"><tr><th>username</th><th>passhash</th></tr>'+rows.map(function(r,j){return '<tr'+(j===3&&k<3?' class="ch8-on"':'')+'><td>'+r[0]+'</td><td><code>'+r[1]+'</code></td></tr>'}).join('')+'</table>';
  if(k===3)return '<p class="ch8-lbl">Database</p>'+t+'<p class="ch8-hrow">New user pgreen: <code>opensesame</code> &#8594; <code>BC029G8A38</code> stored</p><p class="ch8-hrow">Login <code>OpenSesame</code> &#8594; <code>75EE39FA90</code> &#8800; <code>BC029G8A38</code> <b class="bad">denied</b></p><p class="ch8-hrow">Login <code>opensesame</code> &#8594; <code>BC029G8A38</code> = <code>BC029G8A38</code> <b class="ok">allowed</b></p>';
  var a=k===0?'<p class="ch8-hrow">New user pgreen: <code>opensesame</code> &#8594; hash &#8594; <code>BC029G8A38</code> &#8594; stored</p>':
        k===1?'<p class="ch8-hrow">Login pgreen: <code>OpenSesame</code> &#8594; hash &#8594; <code>75EE39FA90</code> &#8800; <code>BC029G8A38</code> <b class="bad">denied</b></p>':
        '<p class="ch8-hrow">Login pgreen: <code>opensesame</code> &#8594; hash &#8594; <code>BC029G8A38</code> = <code>BC029G8A38</code> <b class="ok">allowed</b></p>';
  return '<p class="ch8-lbl">Database</p>'+t+a}
var ch8_CHAIN=[
 ['Screen','The user clicks <b>Add</b> on the /add form.'],
 ['AddMessage.js','The form\'s <code>onSubmit</code> runs <code>handleSubmit</code>: <code>preventDefault()</code>, then it builds <code>{username, text}</code> from <code>inputs</code>.'],
 ['MessageApi.js','<code>addMessage(message)</code> calls <code>fetch</code> with POST and a JSON body.'],
 ['Network','<code>POST /api/messages</code>, Content-Type application/json.'],
 ['server.js','<code>express.json()</code> fills <code>req.body</code>; morgan logs; cors adds its header; the router at <code>/api/messages</code> takes it.'],
 ['api/messages.js','<code>router.post("/")</code> runs <code>new Message(req.body)</code> and saves it.'],
 ['models/message.js + MongoDB','The schema checks username and text, adds <code>posted</code>; MongoDB stores the document; the route answers 201.'],
 ['AddMessage.js','<code>await addMessage</code> returns; <code>goBack()</code> calls <code>navigate("/")</code>.'],
 ['MessageList.js','The list mounts again, its effect sends <code>GET /api/messages</code>, and the new card appears first.']];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 363 · Chapter 8',h:'Authentication and a full MERN app',hero:true,
 idea:'<p><b>The question this chapter answers:</b> when a React page, an Express server and a MongoDB database run as one app, what exactly happens, file by file and request by request, when a user loads the page, posts, edits, deletes, logs in, or shows up with a bad token?</p>'+
  '<p><b>The plan.</b> First the server learns to call someone else\'s API. Then two security ideas: how a server knows who is asking (signed tokens), and how it stores passwords so a stolen database does not give them away (salted hashes). Then one complete app, the <b>Message Board</b>, runs on these slides: its screen, its files, its code, its requests and its database, all live.</p>'+
  '<p><b>After this chapter you can</b> read an app the way an exam booklet prints it and say what each click sends, which line answers, and what the screen shows next, including when something fails.</p>'},

{id:'mern',s:0,t:'The map',h:'One app, four layers',
 idea:'<p>The Message Board lets anyone read, post, edit and delete short messages. It is built on the <b>MERN</b> stack, one layer per letter. <b>MongoDB</b> stores the messages as documents. <b>Express</b> receives the web API requests and answers them. <b>React</b> runs in the browser, draws the screen and calls the web API. <b>Node</b> hosts the web server that runs Express.</p>'+
  '<p>The roles are easy to swap under pressure. Showing a form for a new message is React; receiving the new message from the browser is Express; running the web server is Node; adding the message to the database is MongoDB.</p>'+
  '<p>Front end and back end are two separate projects: <code>mern-client</code> and <code>mern-server</code>. The rest of the chapter fills in each arrow.</p>',
 b:ch8_mern()+ch8_cap('To show the list, React asks the server for the messages, the server asks MongoDB, and the documents travel back the same way.'),
 key:'MERN: MongoDB stores, Express answers API requests, React draws the UI in the browser and calls the API, Node hosts the server.'},

/* ===================== 1 A server calls an API ===================== */
{id:'third-party-api',s:1,t:'A server calls an API',h:'A server can be a client too',
 idea:'<p>A <b>third-party web API</b> is hosted by someone else and open to any web client: weather, maps, images, trivia. Many are free; others sell a subscription. Most ask for an <b>API key</b>, a string that identifies the developer or app making the call, so the provider can track usage and cap the number of requests per time period. The key identifies the app, not the person using it.</p>'+
  '<p>The OpenWeatherMap Weather API answers a GET to <code>/data/2.5/weather</code> with JSON. Three query parameters do the work: <code>zip</code>, <code>units</code> (standard, metric for Celsius, or imperial for Fahrenheit) and <code>appid</code>, the key. Other parameters, such as a city name, are in its documentation.</p>',
 b:'<div class="ch8-url" role="img" aria-label="The weather URL split into endpoint and three query parameters"><span class="e">http://api.openweathermap.org/data/2.5/weather</span><span class="q">?</span><span class="p">zip=90210</span><span class="q">&amp;</span><span class="p">units=imperial</span><span class="q">&amp;</span><span class="p k">appid=APIKEY</span></div>'+
  '<div class="ch8-urll"><span>endpoint</span><span>ZIP code</span><span>units</span><span>API key</span></div>'+
  '<table class="plain ch8-tab"><tr><th>Key?</th><th>Example APIs</th></tr>'+
  '<tr><td>Yes (6)</td><td>Bing Web Search, Facebook Graph, Google Maps Platform, Last.fm Music Discovery (albums, songs, artists), NASA Image and Video Library (tax funded), OpenWeatherMap</td></tr>'+
  '<tr><td>No (2)</td><td>Pokémon, Trivia</td></tr></table>',
 key:'A third-party web API is someone else\'s API open to any client; an API key identifies the calling app and lets the provider track and limit its requests.'},

{id:'weather-route',s:1,t:'A server calls an API',h:'The weather route, step by step',
 idea:'<p>An Express route can call the Weather API itself, with <code>fetch</code> (built into Node 18 and later; older code used the node-fetch module). <code>URLSearchParams</code> turns an object into <code>zip=90210&amp;units=imperial&amp;appid=APIKEY</code>; numbers become strings and the order is kept.</p>'+
  '<p><code>fetch</code> returns a promise. The first <code>then</code> runs once the API\'s response has arrived and returns <code>response.json()</code>, another promise. The second <code>then</code> runs when that one resolves, with the weather object, and <code>res.render</code> fills weather.pug. Wind speed would be <code>data.wind.speed</code>.</p>'+
  '<p>Why ask from the server? The key stays in server code and is never sent to visitors\' browsers.</p>',
 whole:ch8_wx(5,[],'whole'),wholeWhy:'The whole route. Step through it to see when each part runs.',b:'<div id="ch8-wx"></div>',after:'ch8_wx',
 steps:[{show:ch8_wx(0,[1]),why:'The browser requests <code>/weather</code> from the Express server, and the GET route runs.'},
  {show:ch8_wx(1,[3,4,5,6]),why:'<code>URLSearchParams</code> builds the query string <code>zip=90210&amp;units=imperial&amp;appid=APIKEY</code>.'},
  {show:ch8_wx(2,[8]),why:'<code>fetch</code> sends a GET to the Weather API with that query string. The route function returns; the promise waits.'},
  {show:ch8_wx(3,[9]),why:'OpenWeatherMap answers with JSON. Now the first <code>then</code> runs.'},
  {show:ch8_wx(4,[9,10]),why:'<code>response.json()</code> turns the JSON into an object; when it resolves, the second <code>then</code> receives it as <code>data</code>.'},
  {show:ch8_wx(5,null,'end'),why:'<code>res.render("weather", locals)</code> fills weather.pug with <code>data</code> and <code>zip</code>, and the page goes to the browser.'}],
 key:'fetch returns a promise; the first then runs when the response arrives and returns response.json(); the second gets the parsed object; res.render sends the page.'},

{id:'weather-fails',s:1,t:'A server calls an API',h:'When the weather API misbehaves',
 idea:'<p>The route has one <code>.catch</code>. Does it protect the browser? A call to someone else\'s API can fail in two ways: the provider rejects the key, or the network is down. Guess first, then switch between the cases.</p>'+
  '<p>For each case, follow the chain: does <code>fetch</code> get a response? Which <code>then</code> runs, or does <code>.catch</code> run? And which line, if any, ever calls <code>res</code>? The note under each case gives the rule.</p>',
 b:'<div id="ch8-wxf"></div>',after:'ch8_wxf',
 key:'fetch does not reject on 401: the bad key reaches Pug, which throws (500 page). A network failure lands in .catch, which only logs, so the browser gets no response.'},

{id:'check-weather',s:1,t:'Check · The weather route',h:'Celsius, please',
 q:'The weather page should show Celsius instead of Fahrenheit. Which change to the route does that?',
 o:['<code>units: "standard"</code>','<code>units: "celsius"</code>','<code>units: "metric"</code>','<code>temp: "C"</code>'],a:2,
 why:'The Weather API\'s <code>units</code> parameter takes standard, metric or imperial; metric gives Celsius.',
 miss:{0:{why:'That reads "standard" as the everyday scale. In this API it is the default set, in kelvin.',tag:'units-standard'},1:{why:'That expects the API to accept the unit\'s own name. It takes only its three set values.',tag:'units-name'},3:{why:'That invents a parameter. The request controls units with one parameter, units.',tag:'units-param'}},
 whyNot:{0:'standard is the API\'s default unit set (temperatures in kelvin), not Celsius.',1:'"celsius" is not one of the three values the API accepts.',3:'The query uses <code>units</code>; there is no <code>temp</code> parameter in the request.'},
 hint:'The parameter takes one of three unit systems.',src:'book activity 8.1.3'},

/* ===================== 2 Tokens ===================== */
{id:'token-flow',s:2,t:'Tokens',h:'Who is asking?',
 idea:'<p>A web API that lets anyone add or delete data is a toy. <b>Authentication</b> means checking that a user is who they claim to be, and most sites do it with a username and password plus a <b>token</b>.</p>'+
  '<p>In <b>token-based authentication</b> the password travels once. The server checks it and hands back a <b>signed token</b>: a string made with a secret key only the server knows. The browser stores it and sends it with every later request. The server never remembers who logged in; it only checks the signature.</p>'+
  '<p>Two related protocols: <b>OpenID</b> lets you log in with an account you already have at Google or Facebook (authentication); <b>OAuth</b> lets an app use a provider\'s services for you, as a game reads your Facebook friends (authorization).</p>',
 whole:ch8_tk(4,1),b:'<div id="ch8-tk"></div>',after:'ch8_tk',
 steps:[{show:ch8_tk(0),why:'User bsmith types a username and password; the browser POSTs them to the server.'},
  {show:ch8_tk(1),why:'The server checks that the username and password are valid and creates a token.'},
  {show:ch8_tk(2,1),why:'The token comes back, and the browser stores it for later requests.'},
  {show:ch8_tk(3,1),why:'The app wants bsmith\'s calendar, so the request <code>GET api/calendar</code> carries the token.'},
  {show:ch8_tk(4,1),why:'The server validates the token and sends back bsmith\'s calendar data.'}],
 key:'Log in once, get a signed token, store it, send it with every request; the server checks the signature instead of remembering sessions.'},

{id:'jwt-inside',s:2,t:'Tokens',h:'Inside a JSON Web Token',
 idea:'<p>A <b>JSON Web Token</b> (JWT, said "jot") is three parts joined by periods: <code>Header.Payload.Signature</code>. The header is JSON naming the token type and the signing algorithm, <code>{"typ":"JWT","alg":"HS256"}</code>; it is almost always the same. The payload is JSON with whatever the server wants to remember, here <code>{"username":"bob"}</code>, and differs per user.</p>'+
  '<p>Both are <b>base64 encoded</b>: rewritten in 64 printable characters, not hidden. The signature is HMAC SHA256 over the encoded header, a period and the encoded payload, using the server\'s secret.</p>'+
  '<p>Change the payload or the secret and watch which parts change. The last row decodes the middle part without the secret.</p>',
 b:'<div id="ch8-jwt"></div>',after:'ch8_jwt',
 key:'A JWT is three base64url parts, header.payload.signature; the signature is HMAC SHA256 of the first two parts with the secret.'},

{id:'jwt-signed',s:2,t:'Tokens',h:'Signed, not secret',
 idea:'<p>When a token comes back, the server recomputes the signature from the header and payload it received and its own secret. Equal signatures: nothing was changed. Pick what the client sends back.</p>'+
  '<p>Swap the payload for jwhite and the old signature no longer fits; change one character of the signature and it no longer fits either. Only someone who knows the secret can make a matching signature, and that is the danger: whoever learns the secret can mint tokens for any user. Keep it long, random and in a configuration file, not in the source code.</p>'+
  '<p>Signed is not encrypted. The payload is readable by anyone, so it never holds a password.</p>',
 b:'<div id="ch8-jws"></div>',after:'ch8_jws',
 key:'Any change to a JWT breaks its signature; only the holder of the secret can make valid tokens; the payload is readable, never secret.'},

{id:'check-jwt',s:2,t:'Check · JWT',h:'What a stolen token reveals',
 q:'An attacker copies bsmith\'s JWT from a request but does not know the server\'s secret. What can the attacker do with the token alone?',
 o:['Recover the secret from the signature','Nothing: the payload is encrypted','Change the username to jwhite and use it','Read the payload, <code>{"username":"bsmith"}</code>'],a:3,
 why:'The payload is only base64 encoded, so anyone can decode it. Changing it breaks the signature, and the secret cannot be worked back out of an HMAC.',
 miss:{0:{why:'That treats the signature as reversible. An HMAC cannot be worked back to its secret.',tag:'hmac-reversible'},1:{why:'That treats base64 as encryption. It is only an encoding; no key is needed to read it.',tag:'jwt-encrypted'},2:{why:'That expects the payload to be editable. Any change breaks the signature.',tag:'jwt-editable'}},
 whyNot:{0:'HMAC SHA256 is one-way; the signature does not give the secret away.',1:'Base64 is an encoding, not encryption; no key is needed to read it.',2:'A changed payload no longer matches the signature, so the server rejects it.'},
 hint:'Base64 is an encoding.',src:'book activity 8.2.4'},

{id:'jwt-simple',s:2,t:'Tokens',h:'jwt-simple: encode, and a decode that throws',
 idea:'<p>In Node, the <code>jwt-simple</code> module (<code>npm install jwt-simple</code>) does the work. <code>jwt.encode(payload, secret)</code> returns the token string. <code>jwt.decode(token, secret)</code> checks the signature and returns the payload object.</p>'+
  '<p>The part to remember is what decode does with a bad token: it does not return <code>null</code> or <code>false</code>, it <b>throws</b>. A changed token gives "Signature verification failed"; a string that is not three parts, such as <code>"jwhite"</code>, gives "Not enough or too many segments"; <code>undefined</code> gives "No token supplied". That is why every server below wraps <code>decode</code> in try and catch.</p>'+
  '<p>The same payload and secret give the same token every time.</p>',
 b:'<div id="ch8-jwts"></div>',after:'ch8_jwts',
 key:'jwt.encode(payload, secret) returns the token; jwt.decode(token, secret) returns the payload or throws, never returns null.'},

{id:'jwt-server',s:2,t:'Tokens',h:'A server that hands out tokens',
 idea:'<p>Two routes under <code>/api</code>. <span data-wl="line:9"><code>POST /api/auth</code></span> reads a form-encoded username and password; for bsmith and pass it answers 200 with <code>{"token": ...}</code>, for anything else 401 <code>{"error":"Bad username/password"}</code>.</p>'+
  '<p><span data-wl="line:21"><code>GET /api/status</code></span> expects the token in an <b>X-Auth</b> header. <span data-wl="lines:23-25">No header</span>: 401 "Missing X-Auth header". A header that <span data-wl="lines:38-40">fails decode</span>: 401 "Invalid JWT", even a plain username like <code>X-Auth: jwhite</code>. A good token: 200 and bsmith\'s status.</p>'+
  '<p>Can "Working hard!" ever be sent? Only for a valid token with another username, and <code>/auth</code> only ever signs bsmith.</p>',
 b:'<div id="ch8-jsrv"></div>',after:'ch8_jsrv',
 key:'Bad login: 401, not 404. Missing X-Auth: 401 Missing X-Auth header. Anything decode rejects: 401 Invalid JWT. Good token: 200.'},

{id:'check-jwt-server',s:2,t:'Check · Tokens in a server',h:'A typo in the username',
 q:'The server above receives <code>POST /api/auth</code> with <code>username=bmsith&amp;password=opensesame</code>. What status code comes back?',
 o:['401','200','404','400'],a:0,
 why:'Anything other than bsmith with pass takes the else branch: 401 with "Bad username/password".',
 miss:{1:{why:'That expects a near-miss username to log in. The route compares exact strings.',tag:'login-near-match'},2:{why:'That treats a failed login as a missing route. The route exists and runs.',tag:'auth-fail-404'},3:{why:'That treats a failed login as a malformed request. The body is well formed.',tag:'auth-fail-400'}},
 whyNot:{1:'200 needs exactly bsmith and pass; here both are wrong.',2:'The route exists and runs; a failed login is unauthorized, not "not found".',3:'The body is well formed; the route itself chooses 401.'},
 hint:'Which branch does the if take?',src:'book activity 8.2.5'},

{id:'token-storage',s:2,t:'Tokens',h:'Keeping the token in localStorage',
 idea:'<p>The browser needs somewhere to keep the token between requests. <code>window.localStorage</code> stores strings per site and keeps them across reloads and tabs.</p>'+
  '<p>This page talks to a different server from the one above: the <b>users API</b>, whose <span data-wl="file:api/users.js">api/users.js</span> keeps users in MongoDB. Its <code>GET /api/status</code> sends an <b>array</b> with every user\'s username and status, which is why the page <span data-wl="line:public/index.html:34">loops over <code>users</code></span>, one <code>&lt;li&gt;</code> each. The token server above sends one object, <code>{status: ...}</code>, for the caller alone.</p>'+
  '<p><span data-wl="line:public/index.html:12"><code>login()</code></span> POSTs the username and password to <code>/api/auth</code>; only <span data-wl="lines:public/index.html:19-22">if the response is ok</span> does <code>setItem("token", ...)</code> store the token. A failed login stores nothing. <span data-wl="line:public/index.html:25"><code>displayStatus()</code></span> reads it back with <span data-wl="line:public/index.html:26"><code>getItem("token")</code></span> and sends it in the <span data-wl="line:public/index.html:29">X-Auth header</span>.</p>'+
  '<p><span data-wl="act:click #login">Log in</span>, <span data-wl="act:click #status">get the status</span>, then <span data-wl="act:click #logout">log out</span> (<code>removeItem</code>) and ask again. One surprise: with no token stored, <code>getItem</code> returns <code>null</code>, and the header carries the four letters <code>null</code>, so the answer is "Invalid JWT", not "Missing X-Auth header".</p>',
 b:'<div id="ch8-ls"></div>',after:'ch8_ls',
 key:'setItem stores the token only after an ok login; getItem returns it (or null); removeItem logs the user out as far as the API is concerned.'},

/* ===================== 3 Password hashing ===================== */
{id:'never-store',s:3,t:'Password hashing',h:'Never store the password',
 idea:'<p>Now the server checks passwords against a database. If it stores them as typed and the database leaks, every account is gone, and since people reuse passwords, their accounts elsewhere too. Encrypting them does not help: encryption is reversible by design, and the key has to sit on the same server, so a breach that gets the data usually gets the key.</p>'+
  '<p>Store a <b>cryptographic hash</b> instead: a function that turns text of any length into a fixed-length <b>digest</b>, and cannot be run backwards. Type below. The MD5 digest is always 32 hex characters, SHA-1 always 40, and changing one letter changes everything. Different inputs with the same digest can exist (a collision), and attackers can still guess.</p>',
 b:'<div id="ch8-hash"></div>',after:'ch8_hash',
 key:'Store a hash, never the password or an encryption of it: any length in, fixed length out, one-way, and one changed character changes the whole digest.'},

{id:'hash-login',s:3,t:'Password hashing',h:'Checking a login without the password',
 idea:'<p>If the database holds only hashes, how does login work? The server hashes the password the user just typed and compares that hash with the stored one. Equal hashes mean the right password; the real password is never stored and never needed.</p>'+
  '<p>Step through pgreen\'s account. The hashes here are short made-up stand-ins, so the idea stays visible. Note the second attempt: <code>OpenSesame</code> differs from <code>opensesame</code> only in case, and its hash is completely different.</p>',
 whole:ch8_hc(3),b:'<div id="ch8-hc"></div>',after:'ch8_hc',
 steps:[{show:ch8_hc(0),why:'A new user pgreen signs up with <code>opensesame</code>. Only its hash goes into the database.'},
  {show:ch8_hc(1),why:'pgreen logs in with <code>OpenSesame</code>. Its hash does not match the stored one, so the login is denied.'},
  {show:ch8_hc(2),why:'pgreen logs in with <code>opensesame</code>. The hashes match, so the user typed the correct password.'}],
 key:'At login the server hashes the attempt and compares hashes; equal hashes mean the correct password.'},

{id:'salt',s:3,t:'Password hashing',h:'Dictionary attacks and salt',
 idea:'<p>A stolen table of hashes cannot be reversed, but it can be guessed. A <b>dictionary attack</b> hashes likely passwords (words, names, leaked lists) and looks for matching hashes. Attackers <b>precompute</b> those tables once and reuse them on every leak.</p>'+
  '<p>A <b>salt</b> is a random string added to each password before hashing, so two users with the same password get different hashes. A precomputed table is useless; the attacker needs a new table per salt. The salt is not a secret: it is stored with the hash in the database.</p>'+
  '<p>LinkedIn, 2012: 6.5 million unsalted SHA-1 hashes leaked and over 60% of the unique passwords were cracked. Because only hashes are stored, a site cannot tell you a lost password; it can only reset it.</p>',
 b:'<div id="ch8-salt"></div>',after:'ch8_salt',
 key:'A dictionary attack hashes likely passwords and matches them; a random salt per password, stored with the hash, defeats precomputed tables.'},

{id:'strong-passwords',s:3,t:'Password hashing',h:'Strong passwords',
 idea:'<p>Salt slows an attacker down; it does not stop a dictionary from containing your password. A <b>strong password</b> is one that is unlikely to be in the attacker\'s dictionary at all.</p>'+
  '<p>It has no dictionary or web words, mixes upper and lower case letters and digits (punctuation helps), is at least 10 characters long, has never been used before on any site, and avoids the popular patterns: a capital first letter, 2 to 4 digits at the end, or a <code>!</code> at the end.</p>',
 b:'<table class="plain ch8-tab"><tr><th>Password</th><th>Verdict</th><th>Why</th></tr>'+
  '<tr><td><code>fiBPs03!5a</code></td><td class="ok">strong</td><td>10 characters, mixed case, digits, punctuation, no words</td></tr>'+
  '<tr><td><code>PurpleRain</code></td><td class="bad">weak</td><td>two dictionary words, capital first letters</td></tr>'+
  '<tr><td><code>qwertyuiop</code></td><td class="bad">weak</td><td>a keyboard row: in every dictionary</td></tr>'+
  '<tr><td><code>qwerty123!</code></td><td class="bad">weak</td><td>common word, digits and ! at the end</td></tr></table>'+
  ch8_lbl('Among weak passwords, some are less weak')+
  '<table class="plain ch8-tab"><tr><td><code>abcdef</code></td><td>letters only</td></tr><tr><td><code>abc123</code></td><td>a very common pattern</td></tr><tr><td><code>abc%@#</code></td><td>the strongest of the three: punctuation is rarely guessed</td></tr></table>',
 key:'Strong: no dictionary words, mixed case and digits (plus punctuation), at least 10 characters, never reused, no common pattern.'},

{id:'check-salt',s:3,t:'Check · Salt',h:'Where the salt lives',
 q:'A site stores a salted hash for every password. Where is each user\'s salt kept?',
 o:['Only in the user\'s browser','In the database, next to the hash','Nowhere: it is thrown away after hashing','In a secret file the database cannot see'],a:1,
 why:'The server needs the same salt again at every login to hash the attempt, so it is stored with the hash. Its job is to make equal passwords hash differently, not to be secret.',
 miss:{0:{why:'That expects the browser to hash the password. Hashing happens on the server.',tag:'salt-in-browser'},2:{why:'That expects the salt to be needed only once. Every login hashes the attempt with it again.',tag:'salt-discarded'},3:{why:'That treats the salt as a secret like a key. Its job is to make equal passwords hash differently.',tag:'salt-secret'}},
 whyNot:{0:'The salt is created and used on the server; the browser never sees it.',2:'Without the salt the server could not reproduce the hash at login.',3:'Hiding it is not needed; a salt defeats precomputed tables even when it is known.'},
 hint:'What does the server need at the next login?',src:'book activity 8.3.3'},

{id:'bcrypt',s:3,t:'Password hashing',h:'bcrypt: slow on purpose',
 idea:'<p>MD5 and SHA-1 are fast and have known weaknesses. Password storage wants functions that are <b>slow on purpose</b>, such as bcrypt, scrypt or PBKDF2, so every guess costs the attacker time. In Node: <code>npm install bcryptjs</code>.</p>'+
  '<p><code>bcrypt.hashSync(password, 10)</code> returns 60 characters that already hold everything: the algorithm, the <b>cost factor</b> 10, a 22-character salt and a 31-character digest. A new random salt each call means the same password hashes differently every time, which is why <code>bcrypt.compareSync(password, hash)</code>, which returns true or false, needs nothing else. Never compare two hashSync results with <code>===</code>.</p>'+
  '<p>Each +1 in cost doubles the time. bcryptjs now writes <code>$2b$</code>; older hashes show <code>$2a$</code>; both verify.</p>',
 b:'<div class="ch8-bc" role="img" aria-label="A bcrypt hash split into algorithm, cost, salt and digest"><span class="a">$2a$</span><span class="c">10$</span><span class="s">33M.4Zn7R7k3jHOISHxCe.</span><span class="d">yUqI4vl9mv4/oeiLuhHDQZcfySVg6wC</span></div>'+
  '<div class="ch8-bcl"><span>algorithm</span><span>cost</span><span>salt (22)</span><span>digest (31)</span></div><div id="ch8-bcr"></div>'+
  ch8_cap('Time per hash with bcryptjs 3.0.3 on one laptop: cost 4, 3 ms; 8, 35 ms; 10, 142 ms; 12, 557 ms.'),after:'ch8_bcr',
 key:'hashSync(pw, cost) gives a different 60-character $2a$/$2b$ string each call; compareSync(pw, hash) gives true or false; a higher cost takes more time.'},

{id:'hash-api',s:3,t:'Password hashing',h:'Hashing inside the users API',
 idea:'<p>The users API puts it together, with users in MongoDB. <span data-wl="line:api/users.js:8"><code>POST /api/user</code></span> adds a user and stores <span data-wl="line:api/users.js:14"><code>bcrypt.hashSync(req.body.password, 10)</code></span>, never the password. Missing username or password: 418.</p>'+
  '<p><span data-wl="line:api/users.js:24"><code>POST /api/auth</code></span> finds the user by name. <span data-wl="lines:api/users.js:26-28">Not found</span>: 401 "Bad username". Found, and <span data-wl="line:api/users.js:29"><code>compareSync</code></span> true: a JWT. Found but false: 401 "Bad password". So adding a user calls hashSync and logging in calls compareSync.</p>'+
  '<p>Send the requests in order. Watch the password field in the database: pgreen\'s holds a <code>$2b$10$</code> hash.</p>',
 b:'<div id="ch8-hapi"></div>',after:'ch8_hapi',
 key:'POST /api/user stores hashSync(password, 10); POST /api/auth answers 401 Bad username, 401 Bad password, or 200 with a token after compareSync.'},

/* ===================== 4 Message Board: back end ===================== */
{id:'server-project',s:4,t:'Message Board: back end',h:'The back end: server.js, db.js, the model',
 idea:'<p>The back end is a Node project made with <code>npm init -y</code> and <code>npm install express morgan cors mongoose</code>. Three middleware lines run in order: <span data-wl="line:server.js:7"><code>express.json()</code></span> fills <code>req.body</code> from JSON, <span data-wl="line:server.js:10"><code>morgan("dev")</code></span> logs each request, <span data-wl="line:server.js:13"><code>cors()</code></span> lets a page from another origin read the answers. Then <span data-wl="line:server.js:15">one router</span> takes everything under <code>/api/messages</code>, on port 8000.</p>'+
  '<p><span data-wl="file:db.js">db.js</span> connects to the database <code>message_db</code>; <span data-wl="file:models/message.js">models/message.js</span> says a message needs <code>username</code> and <code>text</code>, and <code>posted</code> defaults to now.</p>'+
  '<p>Send the requests: a field not in the schema is dropped silently; a missing text is a 400; and a form-encoded body is never parsed, because only <code>express.json</code> is installed.</p>',
 b:'<div id="ch8-srv"></div>',after:'ch8_srv',
 key:'server.js: express.json, morgan, cors, then the router at /api/messages on port 8000; db.js connects to message_db; the schema requires username and text.'},

{id:'why-cors',s:4,t:'Message Board: back end',h:'Why the server needs cors()',
 idea:'<p>The React page and the API live on different <b>origins</b>: the page on the client\'s dev server (Parcel uses port 1234), the API on port 8000. A browser lets a page read an answer from another origin only if the answer says so, with an <code>Access-Control-Allow-Origin</code> header. <code>cors()</code> adds <code>Access-Control-Allow-Origin: *</code> to every reply.</p>'+
  '<p>Beyond the textbook, checked in Chromium without <code>cors()</code>: a GET still reaches the server and runs, but the browser hides the answer and <code>fetch</code> fails with "Failed to fetch". A JSON POST, a PUT or a DELETE is worse: the browser first sends an <code>OPTIONS</code> request (a <b>preflight</b>) to ask permission, it fails, and the real request is never sent.</p>',
 b:'<table class="plain ch8-tab"><tr><th>From the page at :1234</th><th>with cors()</th><th>without cors()</th></tr>'+
  '<tr><td><code>GET /api/messages</code></td><td class="ok">200, page reads the array</td><td class="bad">server runs it; browser blocks the answer</td></tr>'+
  '<tr><td><code>POST</code> with JSON</td><td class="ok">OPTIONS 204, then POST 201</td><td class="bad">OPTIONS fails; POST never sent</td></tr>'+
  '<tr><td><code>DELETE /api/messages/:id</code></td><td class="ok">OPTIONS 204, then DELETE 204</td><td class="bad">OPTIONS fails; DELETE never sent</td></tr></table>'+
  ch8_cap('The panels on these slides do not enforce CORS; this table is what a real browser does.'),
 key:'cors() lets the React page on another origin read the API; without it the browser hides GET answers and blocks JSON POST, PUT and DELETE at the preflight.'},

{id:'five-routes',s:4,t:'Message Board: back end',h:'The five routes',
 idea:'<p><span data-wl="file:api/messages.js">api/messages.js</span> holds the whole API. The router is mounted at <code>/api/messages</code>, so its <code>"/"</code> is <code>/api/messages</code> and its <code>"/:id"</code> is <code>/api/messages/:id</code>. The id goes in the path: <code>/api/messages/627d...</code>, not <code>?id=</code>.</p>'+
  '<p>Send each request and read the status. An <b>absent</b> id that is well formed (24 hex characters) gets 404 "Not Found"; a <b>malformed</b> id like <code>abc</code> cannot even be cast to an ObjectId, so the catch sends 400. A good POST answers 201 with the saved document, a good PUT or DELETE 204 with an empty body.</p>'+
  '<p>Read the last request too: with <code>?id=</code> no route matches, and Express answers 404 "Cannot DELETE /api/messages".</p>',
 b:'<div id="ch8-routes"></div>',after:'ch8_routes',
 key:'GET list 200; GET one 200, 404 absent, 400 malformed; POST 201 or 400; PUT 204, 404 or 400; DELETE 204 or 400. The id is part of the path.'},

{id:'delete-bug',s:4,t:'Message Board: back end',h:'Deleting what is not there',
 idea:'<p>The GET route answers 404 for an id no message has. Does the DELETE route? Guess, then send the other requests too, including deleting the same message twice.</p><div id="ch8-delbug-g"></div>',
 b:'<div id="ch8-delbug"></div>',after:'ch8_delbug',
 key:'deleteOne reports deletedCount, not matchedCount, so the printed DELETE route answers 204 even for a missing id.'},

{id:'callbacks-await',s:4,t:'Message Board: back end',h:'Callbacks then, await now',
 idea:'<p>The routes as printed pass <b>callbacks</b> to Mongoose; the panels run the same routes with <code>async</code> and <code>await</code>. An exam booklet may print either, so read both fluently. Hover each piece to see its twin.</p>'+
  '<p>The query is the same: <span data-cb="a:2 b:3"><code>Message.find().sort("-posted")</code></span>. The callback\'s first argument, <span data-cb="a:2-5 b:6-8"><code>err</code>, and its <code>if (err)</code> branch</span> become the <code>catch</code> block. Its second argument, <span data-cb="a:2 a:7 b:3-4"><code>messages</code></span>, is the value <code>await</code> returns. The <span data-cb="a:6-8 b:4">else branch</span> is simply the next line after the await. And the callback\'s <span data-cb="a:1 b:1">plain function</span> becomes an <code>async</code> one.</p>'+
  '<p>The printed callbacks run on Mongoose 6; Mongoose 7 and later reject them, which is why the panels use await. The answers are identical.</p>',
 b:'<p class="ch8-lbl">As printed (callback)</p><div id="ch8-cb1"></div><p class="ch8-lbl">As run here (await)</p><div id="ch8-cb2"></div>',after:'ch8_cb',
 key:'Callback (err, result) maps to try/await/catch: err is the catch, result is what await returns; Mongoose 7 and later reject callbacks.'},

{id:'check-routes',s:4,t:'Check · The web API',h:'Addressing a message',
 q:'Which request deletes the message with id <code>627d2e50fc4ebd4933877aae</code>?',
 o:['<code>POST /api/messages/627d2e50fc4ebd4933877aae</code>','<code>DELETE /api/messages?id=627d2e50fc4ebd4933877aae</code>','<code>DELETE /api/messages/:id/627d2e50fc4ebd4933877aae</code>','<code>DELETE /api/messages/627d2e50fc4ebd4933877aae</code>'],a:3,
 why:'The route is <code>router.delete("/:id")</code> under <code>/api/messages</code>, so the id replaces <code>:id</code> in the path.',
 miss:{0:{why:'That expects any method to reach the delete route. Express matches the method exactly.',tag:'route-any-method'},1:{why:'That puts the id in a query string. The route takes it as a path segment.',tag:'query-in-path'},2:{why:'That types :id into the URL. It is a placeholder in the route, replaced by the value.',tag:'param-literal'}},
 whyNot:{0:'POST to an id matches no route; deleting needs the DELETE method.',1:'A query string is not part of the path; no DELETE route matches <code>/api/messages</code>, so Express answers 404.',2:'<code>:id</code> is a placeholder in the route, never typed in the URL; this path has one segment too many.'},
 hint:'Where does :id sit in the route?',src:'book activity 8.4.4'},

/* ===================== 5 Message Board: front end ===================== */
{id:'client-project',s:5,t:'Message Board: front end',h:'The front end: three entry files',
 idea:'<p>The client is its own project, <code>mern-client</code>, bundled by Parcel. Three files start it. <code>public/index.html</code> links the Bootstrap CSS and has the empty <code>&lt;div id="root"&gt;</code>. <code>src/index.js</code> sets TimeAgo\'s English locale and renders <code>&lt;App/&gt;</code> inside <code>StrictMode</code> and <code>BrowserRouter</code>. <code>src/App.js</code> draws the Header on every screen and maps three paths to three components.</p>'+
  '<p>So which file does what is a fair question: the CSS link is in index.html, BrowserRouter and TimeAgo in index.js, the Routes in App.js. Router and Bootstrap are tools here: read them, no need to memorise their options. An unknown path such as <code>/foo</code> shows the Header and nothing below it.</p>',
 b:ch8_tree(ch8_TREE_CLI,[6])+ch8_lbl('src/App.js (the component)')+ch8_pre(ch8_APP.slice(6,18),[6,7,8]),
 key:'index.html: Bootstrap CSS and #root; index.js: TimeAgo, StrictMode, BrowserRouter; App.js: Header and Routes / MessageList, /add AddMessage, /edit/:messageId EditMessage.'},

{id:'message-api',s:5,t:'Message Board: front end',h:'MessageApi: the only door to the server',
 idea:'<p>No component calls <code>fetch</code> itself. Every request goes through <code>MessageApi.js</code>, five async functions around one <code>apiEndpoint</code>. Three of them take an id: <code>getMessage</code>, <code>editMessage</code>, <code>deleteMessage</code>. <code>getMessage("abc")</code> fetches <code>http://localhost:8000/api/messages/abc</code>.</p>'+
  '<p>Read the pattern once and you know all five: if <code>response.ok</code>, return the data; else <code>console.log(response)</code> and return <code>null</code>. A 400 or 404 never throws, so the caller cannot tell unless it checks for null, and no caller does. Only a request that gets no answer at all throws ("Failed to fetch").</p>'+
  '<p>One oddity: the write functions return <code>response.body</code>, a stream, not the saved message. Nothing uses it.</p>',
 b:ch8_API_TABLE+ch8_pre(ch8_API.slice(11,21),[4,8,9]),
 key:'MessageApi wraps every fetch; ok returns the data, anything else logs and returns null without throwing; getMessage, editMessage and deleteMessage take the id.'},

{id:'check-message-api',s:5,t:'Check · MessageApi',h:'A call that takes no id',
 q:'Which MessageApi function is called without a message id?',
 o:['<code>getMessage</code>','<code>deleteMessage</code>','<code>addMessage</code>','<code>editMessage</code>'],a:2,
 why:'A new message has no id yet: MongoDB creates <code>_id</code> when it is saved. addMessage POSTs to the bare endpoint.',
 miss:{0:{why:'That forgets that loading one message needs to say which one.',tag:'api-call-needs-id'},1:{why:'That forgets that deleting needs to say which message.',tag:'api-call-needs-id'},3:{why:'That forgets that an edit must name the message it changes.',tag:'api-call-needs-id'}},
 whyNot:{0:'getMessage(messageId) loads one message for the edit form.',1:'deleteMessage(messageId) puts the id in the DELETE path.',3:'editMessage(messageId, messagePart) puts the id in the PUT path.'},
 hint:'Which message has no _id yet?',src:'book activity 8.5.4'},

{id:'load-list',s:5,t:'Message Board: front end',h:'Loading the list',
 idea:'<p>Open <code>/</code>. MessageList starts with <span data-wl="line:mern-client/src/components/MessageList.js:6"><code>messages = []</code></span> and <span data-wl="line:mern-client/src/components/MessageList.js:7"><code>isLoading = true</code></span>, so the first render shows only the spinner. After that render the <span data-wl="lines:mern-client/src/components/MessageList.js:15-22">effect with <code>[]</code></span> calls <code>getMessages()</code>, which sends <span data-wl="msg:1"><code>GET /api/messages</code></span>.</p>'+
  '<p>When the array arrives, <span data-wl="line:mern-client/src/components/MessageList.js:18"><code>setMessages</code></span> and <span data-wl="line:mern-client/src/components/MessageList.js:19"><code>setIsLoading(false)</code></span> cause a new render, and one Message card per document replaces the spinner, newest first.</p>'+
  '<p>Look at the log: in development, StrictMode runs every effect twice, so each visit sends two GETs. A production build sends one.</p>',
 b:'<div id="ch8-load"></div>',after:'ch8_load',
 key:'MessageList renders the spinner first (isLoading true), the [] effect loads the array, and setIsLoading(false) swaps in the cards, newest first.'},

{id:'one-card',s:5,t:'Message Board: front end',h:'One card',
 idea:'<p>Each card is a <b>Message</b> component with two props: <code>value</code>, the message object, and <code>delete</code>, a function from MessageList. It shows the text, a ✎ link to <code>/edit/</code> plus the id, an X button, and a footer with the username and the time, which <code>ReactTimeAgo</code> turns into "5 minutes ago".</p>'+
  '<p>The X does not hide anything itself. Its <code>onClick</code> calls <code>deleteMessage(message._id)</code>, and <code>deleteMessage</code> here is only the local name for <code>props.delete</code>, which is MessageList\'s <code>deleteFromList</code>. Two different functions share the name: this one, and MessageApi\'s. Clicking ✎ changes the path to <code>/edit/627d...</code>.</p>',
 b:ch8_pre(ch8_MSG.slice(3,23),[3,4,9,10]),
 key:'Message gets value (the message) and delete (MessageList\'s deleteFromList); X calls it with message._id; ✎ links to /edit/<id>.'},

{id:'deleting',s:5,t:'Message Board: front end',h:'Deleting a message',
 idea:'<p>Click the <span data-wl="act:click .btn-close">X</span> on the first card. Message calls <code>props.delete</code>, which is <span data-wl="lines:mern-client/src/components/MessageList.js:8-14"><code>deleteFromList</code></span>. It calls <span data-wl="line:mern-client/src/components/MessageList.js:10"><code>deleteMessage(messageId)</code></span> without <code>await</code>, and in the same moment <span data-wl="lines:mern-client/src/components/MessageList.js:12-13">filters the card out of state</span>.</p>'+
  '<p>So the screen does not wait for the server. The card is gone in the next render, while the DELETE is still on its way. If the server refuses, nothing tells the user; the card simply comes back the next time the list loads.</p>',
 b:'<div id="ch8-del"></div>',after:'ch8_del',
 key:'deleteFromList sends the DELETE without await and removes the card from state at once; a failed DELETE shows nothing until the list reloads.'},

{id:'adding',s:5,t:'Message Board: front end',h:'Adding a message',
 idea:'<p>Click <span data-wl="act:click a.btn-primary">Add Message</span>: the path becomes <code>/add</code> and AddMessage shows an empty form; no request yet. Each keystroke runs <span data-wl="lines:mern-client/src/components/AddMessage.js:8-10"><code>handleChange</code></span>, which copies <code>inputs</code> with the spread and sets one field: a <b>controlled</b> form.</p>'+
  '<p>Type a <span data-wl="act:type #username sam">username</span> and a <span data-wl="act:type #messageText Free couch!">message</span>, then <span data-wl="act:click button[type=submit]">click Add</span>. <span data-wl="lines:mern-client/src/components/AddMessage.js:11-19"><code>handleSubmit</code></span> stops the browser\'s own submit, renames <code>messageText</code> to <code>text</code> for the API, awaits <code>addMessage</code> (POST, 201) and then <span data-wl="line:mern-client/src/components/AddMessage.js:21">navigates to <code>/</code></span>. MessageList mounts again, loads again, and the new card is first.</p>',
 b:'<div id="ch8-add"></div>',after:'ch8_add',
 key:'AddMessage keeps inputs {username, messageText}; submit builds {username, text}, awaits addMessage (POST 201), then navigate("/") reloads the list.'},

{id:'add-empty',s:5,t:'Message Board: front end',h:'Clicking Add with nothing typed',
 idea:'<p>The form has no checks of its own. What happens when both boxes are empty and the user clicks <span data-wl="act:click button[type=submit]">Add</span>? Guess, then click it and watch the Network row and the sequence.</p><div id="ch8-adde-g"></div>'+
  '<p>Follow the chain the same way as before: what <code>handleSubmit</code> builds, what the server says to it, what <code>addMessage</code> returns, and what runs after the <code>await</code>.</p>',
 b:'<div id="ch8-adde"></div>',after:'ch8_adde',
 key:'Add with empty fields still POSTs, gets 400, and navigates home with no message shown; guarding needs if (inputs.username && inputs.messageText).'},

{id:'editing',s:5,t:'Message Board: front end',h:'Editing a message',
 idea:'<p>Click <span data-wl="act:click .card-body>a">✎</span> on a card. The path becomes <code>/edit/</code> plus its id, and <span data-wl="line:mern-client/src/components/EditMessage.js:6"><code>useParams()</code></span> reads <code>messageId</code> from the <code>/edit/:messageId</code> route in App.js.</p>'+
  '<p>The form first renders empty. Then the <span data-wl="lines:mern-client/src/components/EditMessage.js:24-33">effect on <code>[messageId]</code></span> sends <code>GET /api/messages/</code> plus the id, and only when the message arrives does <span data-wl="lines:mern-client/src/components/EditMessage.js:27-30"><code>setInputs</code></span> fill the boxes. That is the moment EditMessage calls setInputs.</p>'+
  '<p>The buttons differ from AddMessage only in the label: <b>Save</b>. <span data-wl="act:click button[type=submit]">Save</span> sends a PUT even when nothing changed (204), then goes home. Cancel sends nothing.</p>',
 b:'<div id="ch8-edit"></div>',after:'ch8_edit',
 key:'EditMessage reads messageId with useParams, its [messageId] effect GETs the message and fills the form; Save always PUTs (204), then navigates home.'},

{id:'check-edit',s:5,t:'Check · Editing',h:'When the form fills',
 q:'When does EditMessage call <code>setInputs({ username: ..., messageText: ... })</code> with the message\'s values?',
 o:['Before the first render runs','After the user clicks Save','After the GET for the message returns','After the PUT returns 204'],a:2,
 why:'The effect runs after the first render, awaits getMessage(messageId), and then calls setInputs with the loaded values.',
 miss:{0:{why:'That expects effects to run before rendering. They run after a render.',tag:'effect-before-render'},1:{why:'That expects Save to reload the form. Save sends the change and leaves.',tag:'save-refills-form'},3:{why:'That expects the form to refill after saving. The component leaves after the PUT.',tag:'save-refills-form'}},
 whyNot:{0:'The first render shows the empty initial state; effects run after rendering.',1:'Save calls editMessage and then goBack; it does not refill the form.',3:'After the PUT the component navigates home; it never sets inputs again.'},
 hint:'What does the effect await?',src:'book activity 8.6.3'},

{id:'app-breaks',s:5,t:'Message Board: front end',h:'When the app breaks',
 idea:'<p>Three failures, three different screens. Pick each and watch.</p>'+
  '<p><b>An absent id in the edit path.</b> The GET gets 404, <code>getMessage</code> returns <code>null</code>, and <code>message.username</code> throws a TypeError <i>inside the effect\'s async function</i>. That error does not reach React: the form just stays empty.</p>'+
  '<p><b>The list request fails</b> (here the server answers 500). <code>setMessages(null)</code>, then the render calls <code>null.map</code>. An error <i>during rendering</i> unmounts the whole app: a blank page, Header included.</p>'+
  '<p><b>The server is down.</b> <code>fetch</code> throws "Failed to fetch", <code>getAllMessages</code> stops before <code>setIsLoading(false)</code>, and the spinner turns forever.</p>',
 b:'<div id="ch8-break"></div>',after:'ch8_break',
 key:'Absent edit id: empty form, page survives (error in an async effect). Failed list GET: null.map during render blanks the page. Server down: spinner forever.'},

/* ===================== 6 Login for the board ===================== */
{id:'lock-writes',s:6,t:'Login for the board',h:'Locking the writes',
 idea:'<p>Beyond the textbook, built only from its parts: put the chapter\'s login in front of the Message Board. Reading stays public; posting, editing and deleting need a token.</p>'+
  '<p>On the server, a User model and <code>api/users.js</code> (hashSync to register, compareSync and <code>jwt.encode</code> to log in) are mounted at <code>/api</code>, and a <code>checkToken</code> function runs <b>before</b> the POST, PUT and DELETE handlers: <code>router.post("/", checkToken, ...)</code>. It is middleware for one route: no header, 401 "Missing X-Auth header"; decode throws, 401 "Invalid JWT"; otherwise <code>next()</code>.</p>'+
  '<p>On the client, MessageApi gains <code>login()</code>, <code>logout()</code> and an X-Auth header on the three write calls; App gains <code>/login</code>.</p>',
 b:ch8_pre(ch8_CHECK,[4,5,8,9,12])+ch8_pre(['router.get("/", async function(req, res) { ...             // public','router.post("/", checkToken, async function(req, res) { ...','router.put("/:id", checkToken, async function(req, res) { ...','router.delete("/:id", checkToken, async function(req, res) { ...'],[2,3,4]),
 key:'checkToken runs before POST, PUT and DELETE only: no X-Auth gives 401 Missing X-Auth header, a token decode rejects gives 401 Invalid JWT, else next().'},

{id:'token-line',s:6,t:'Login for the board',h:'One header, five spellings',
 idea:'<p>Every write request now depends on one header line, and near misses are easy. Pick each request the client might send and read checkToken\'s answer.</p>'+
  '<p>Header names are case-insensitive, and Node lowercases them, so <code>X-Auth</code> and <code>x-auth</code> both arrive as <code>req.headers["x-auth"]</code>. A token in <code>Authorization</code> instead is simply missing. <code>Bearer </code> in front of it, or the text <code>null</code>, fails decode. A good token with an empty text passes the check and then fails the schema: 400, not 401.</p>'+
  '<p>Beyond the textbook, many apps spell the same idea with the jsonwebtoken module (<code>jwt.sign</code> makes, <code>jwt.verify</code> checks or throws) and the header <code>Authorization: Bearer &lt;token&gt;</code>. Read whichever spelling the booklet\'s own code uses.</p>'+
  '<p>On the server side the near miss is <code>req.headers["X-Auth"]</code> with capitals: always <code>undefined</code>, so every request would be "Missing".</p>',
 b:'<div id="ch8-tline"></div>',after:'ch8_tline',
 key:'X-Auth and x-auth both work; Authorization is missing; "Bearer <token>" or "null" is Invalid JWT; req.headers["X-Auth"] is always undefined.'},

{id:'login-board',s:6,t:'Login for the board',h:'Logging in, and a bad token',
 idea:'<p>Beyond the textbook: the board with login. Not logged in, click <span data-wl="act:click a.btn-primary">Add Message</span>, fill both boxes and click Add. What does the server answer? Guess first, then open the Network row.</p><div id="ch8-login-g"></div>'+
  '<p>Then click <span data-wl="act:click a.btn-outline-primary">Login</span> and try sam with a wrong password, then with <code>opensesame</code>, and add again. Watch the Storage line and the <code>X-Auth</code> header on each write request; the database view shows sam\'s password as a bcrypt hash.</p>',
 b:'<div id="ch8-login"></div>',after:'ch8_login',
 key:'Not logged in, X-Auth carries the text null: 401 Invalid JWT and the client goes home quietly. A wrong password shows the Alert and stores nothing.'},

{id:'body-format',s:6,t:'Login for the board',h:'The login that sends the wrong body',
 idea:'<p>Why does the board\'s <code>login()</code> send JSON, when the earlier status page sent <code>new URLSearchParams(...)</code>? Because the Message Board server installs only <code>express.json()</code>.</p>'+
  '<p>Send the earlier, form-encoded login to this server. Nothing parses the body, so in Express 5 <code>req.body</code> stays <code>undefined</code>, <code>req.body.username</code> throws a TypeError, and the answer is a 500 error page, not a 401. The rule from Express still holds, now with consequences: the body format the client sends must match a parser the server installed.</p>'+
  '<p>In Express 4, <code>express.json()</code> leaves <code>req.body</code> as <code>{}</code> instead, so the same request finds no user and the route answers 401 "Bad username" (run with Express 4.22). On an exam, check which Express version the booklet\'s package.json lists, if it shows one.</p>',
 b:'<div id="ch8-bodyf"></div>',after:'ch8_bodyf',
 key:'A form-encoded login sent to a server with only express.json(): in Express 5 req.body is undefined, req.body.username throws, 500; in Express 4 req.body is {} and the answer is 401 Bad username.'},

{id:'check-login',s:6,t:'Check · The locked board',h:'A changed token',
 q:'The token stored in the browser has one character changed. The user opens a message, edits it and clicks Save. Which requests reach MongoDB?',
 o:['The GET and the PUT','Only the GET that fills the form','Only the PUT','Neither: checkToken blocks both'],a:1,
 why:'GET routes have no checkToken, so the form loads. The PUT carries the changed token, decode throws, and checkToken answers 401 before the route runs.',
 miss:{0:{why:'That expects a bad token to be ignored. checkToken stops the PUT before its handler.',tag:'token-ignored'},2:{why:'That expects the read to be guarded and the write to pass. It is the other way round.',tag:'token-guards-get'},3:{why:'That expects the token check on every route. Here it guards only POST, PUT and DELETE.',tag:'token-guards-get'}},
 whyNot:{0:'The PUT stops at checkToken with 401 "Invalid JWT"; its handler never calls updateOne.',2:'The PUT is exactly the request that is blocked; the GET is public.',3:'checkToken sits only on POST, PUT and DELETE; reading stays public.'},
 hint:'Which routes have checkToken in front of them?',src:'login extension built from book parts (8.2 checkToken, 8.4 routes)'},

/* ===================== 7 Mixed review ===================== */
{id:'one-click',s:7,t:'Mixed review',h:'One click, nine hops',
 idea:'<p>A booklet question can start anywhere in this chain and ask for the next hop, or the one before. Read it top to bottom (screen to database) and bottom to top (which click made this request?).</p>'+
  '<p>Then change one fact and follow it through. Empty boxes: the chain stops at the schema with 400, and the last two hops still happen. Not logged in, on the locked board: it stops at checkToken with 401, and again the user lands on the list.</p>',
 b:'<ol class="ch8-chain">'+ch8_CHAIN.map(function(c){return '<li><b>'+c[0]+'</b><span>'+c[1]+'</span></li>'}).join('')+'</ol>',
 key:'Click, handleSubmit, addMessage, POST, express.json, router.post, save, 201, navigate("/"), GET, new card: and the failures branch off without the client noticing.'},

{id:'whole-app',s:7,t:'Mixed review',h:'The whole app on one page',
 idea:'<p>Everything an exam booklet would print about this app, in one place. Before an exam, cover the right column and answer: which file holds the port? The database name? The required fields? The PUT route? Every fetch? The <code>/edit/:messageId</code> path? The <code>messages</code> state?</p>'+
  '<p>Answers: server.js, db.js, models/message.js, api/messages.js, MessageApi.js, App.js, MessageList.js.</p>',
 b:'<div class="ch8-two"><div>'+ch8_tree(ch8_TREE_SRV.map(ch8_bare))+'</div><div>'+ch8_tree(ch8_TREE_CLI.map(ch8_bare))+'</div></div>'+ch8_ROUTE_TABLE+ch8_cap('State: MessageList <code>messages</code>, <code>isLoading</code>; AddMessage and EditMessage <code>inputs</code>; Login <code>inputs</code>, <code>error</code>. Everything else is props, the URL or localStorage.'),
 key:'Port and middleware: server.js; database: db.js; schema: models/message.js; routes: api/messages.js; fetches: MessageApi.js; paths: App.js; state: the components.'},

{id:'concept-index',s:7,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide. Use this list to jump back when you revise.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  [['MERN layers and their jobs','One app, four layers'],['Third-party web API, API key, Weather API parameters','A server can be a client too'],['URLSearchParams, fetch, then, response.json, res.render','The weather route, step by step'],
   ['fetch on 401, .catch that never answers','When the weather API misbehaves'],['Authentication, token flow, OpenID, OAuth','Who is asking?'],['JWT header, payload, signature, base64','Inside a JSON Web Token'],
   ['Tampering, secret key storage','Signed, not secret'],['jwt.encode, jwt.decode and its errors','jwt-simple: encode, and a decode that throws'],['/api/auth, /api/status, X-Auth, 401','A server that hands out tokens'],
   ['localStorage setItem, getItem, removeItem','Keeping the token in localStorage'],['Cryptographic hash, MD5, SHA-1, hash vs encrypt','Never store the password'],
   ['Login by comparing hashes','Checking a login without the password'],['Dictionary attack, salt, LinkedIn 2012','Dictionary attacks and salt'],['Strong passwords','Strong passwords'],
   ['bcryptjs hashSync, compareSync, cost factor','bcrypt: slow on purpose'],['/api/user, /api/auth with hashes','Hashing inside the users API'],['server.js, db.js, Message model, express.json','The back end: server.js, db.js, the model'],
   ['cors(), origins, preflight','Why the server needs cors()'],['The five routes and status codes','The five routes'],['deleteOne and the 204 bug','Deleting what is not there'],
   ['Mongoose callbacks vs await','Callbacks then, await now'],['index.html, index.js, App.js, Routes','The front end: three entry files'],['MessageApi functions, null on error','MessageApi: the only door to the server'],
   ['MessageList state, effect, spinner, StrictMode','Loading the list'],['Message props, ReactTimeAgo, edit link','One card'],['deleteFromList without await','Deleting a message'],
   ['AddMessage, controlled form, navigate','Adding a message'],['Empty Add, the && guard','Clicking Add with nothing typed'],['EditMessage, useParams, [messageId] effect','Editing a message'],
   ['Render error vs effect error, spinner forever','When the app breaks'],['checkToken on write routes','Locking the writes'],['Header name near misses, jsonwebtoken, Authorization: Bearer','One header, five spellings'],
   ['Login component, bad token on the board','Logging in, and a bad token'],['Body format vs parser','The login that sends the wrong body'],['One action as a chain','One click, nine hops']].map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')+'</table>'},

{id:'finish',s:7,t:'Finish',finish:true}
);
