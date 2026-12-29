const jwt = require("jwt-simple");
const Message = require("../models/message");
const router = require("express").Router();
const secret = "supersecret";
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
router.get("/", async function (req, res) {
   try {
      const messages = await Message.find().sort("-posted");
      res.json(messages);
   } catch (err) { res.status(400).send(err); }
});
router.get("/:id", async function (req, res) {
   try {
      const message = await Message.findById(req.params.id);
      if (message === null) res.sendStatus(404);
      else res.json(message);
   } catch (err) { res.status(400).send(err); }
});
router.post("/", checkToken, async function (req, res) {
   try {
      const message = await new Message(req.body).save();
      res.status(201).json(message);
   } catch (err) { res.status(400).send(err); }
});
router.put("/:id", checkToken, async function (req, res) {
   try {
      const result = await Message.updateOne({ _id: req.params.id }, req.body, { runValidators: true });
      if (result.matchedCount === 0) res.sendStatus(404);
      else res.sendStatus(204);
   } catch (err) { res.status(400).send(err); }
});
router.delete("/:id", checkToken, async function (req, res) {
   try {
      const result = await Message.deleteOne({ _id: req.params.id });
      console.log("   deleteOne result:", JSON.stringify(result));
      if (result.matchedCount === 0) res.sendStatus(404);
      else res.sendStatus(204);
   } catch (err) { res.status(400).send(err); }
});
module.exports = router;
