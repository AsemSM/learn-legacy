module.exports = function (express) {
const Song = require("../models/song");
const router = express.Router();
router.get("/", async function (req, res) {
  let query = {};
  if (req.query.genre) { query = { genre: req.query.genre }; }
  try { const songs = await Song.find(query); res.json(songs); }
  catch (ex) { res.status(400).send(ex.message); }
});
router.get("/:id", async function (req, res) {
  try { const song = await Song.findById(req.params.id); res.json(song); }
  catch (ex) { res.status(400).send(ex.message); }
});
router.post("/", async function (req, res) {
  console.log("  [server] POST req.body =", req.body);
  try { const song = await Song.create(req.body); res.status(201).json(song); }
  catch (ex) { res.status(400).send(ex.message); }
});
router.put("/:id", async function (req, res) {
  const song = req.body;
  try {
    const result = await Song.updateOne({ _id: req.params.id }, song);
    if (result.matchedCount === 0) { res.sendStatus(404); } else { res.sendStatus(204); }
  } catch (ex) { res.status(400).send(ex.message); }
});
router.delete("/:id", async function (req, res) {
  try {
    const result = await Song.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) { res.sendStatus(404); } else { res.sendStatus(204); }
  } catch (ex) { res.status(400).send(ex.message); }
});
return router;
};
