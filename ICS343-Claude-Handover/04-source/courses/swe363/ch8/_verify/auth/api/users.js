const jwt = require("jwt-simple");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const router = require("express").Router();
const secret = "supersecret";
// Adds a new user
router.post("/user", async function (req, res) {
   if (!req.body.username || !req.body.password) {
      res.status(418).json({ error: "Missing username and/or password" });
      return;
   }
   const hash = bcrypt.hashSync(req.body.password, 10);
   const newUser = new User({ username: req.body.username, password: hash });
   await newUser.save();
   res.sendStatus(201);
});
// Logs a user in: sends back a JWT
router.post("/auth", async function (req, res) {
   const user = await User.findOne({ username: req.body.username });
   if (!user) {
      res.status(401).json({ error: "Bad username" });
   }
   else if (!bcrypt.compareSync(req.body.password, user.password)) {
      res.status(401).json({ error: "Bad password" });
   }
   else {
      const token = jwt.encode({ username: user.username }, secret);
      res.json({ token: token });
   }
});
module.exports = router;
