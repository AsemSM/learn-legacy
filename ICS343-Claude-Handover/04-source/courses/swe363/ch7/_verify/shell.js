const { MongoMemoryServer } = require("mongodb-memory-server");
const mongoose = require("mongoose");
const { MongoClient } = require("mongodb");
const s = x => JSON.stringify(x);
async function t(label, fn) { try { log(label, "=>", await fn()); } catch (e) { log(label, "THROWS", e.name, "|", String(e.message).slice(0, 140)); } }
const log = console.log;
(async () => {
  const mem = await MongoMemoryServer.create({ instance: { ip: "127.0.0.1" } });
  const port = new URL(mem.getUri()).port;
  log("driver", require("mongodb/package.json").version);
  const c = await new MongoClient(`mongodb://localhost:${port}/`).connect();
  log("connect via localhost to 127.0.0.1-bound mongod: ok");
  const db = c.db("dealer"); const autos = db.collection("autos");
  const data = [
    { _id: 100, make: "Ford", model: "Fusion", year: 2014, options: ["engine start", "moon roof"], price: 13500 },
    { _id: 200, make: "Honda", model: "Accord", year: 2013, options: ["spoiler", "alloy wheels", "sunroof"], price: 16900 },
    { _id: 300, make: "Dodge", model: "Avenger", year: 2012, options: ["leather seats"], price: 10800 },
    { _id: 400, make: "Toyota", model: "Corolla", year: 2013, options: ["antitheft"], price: 13400 }];
  await t("insertMany", async () => s(await autos.insertMany(data)));
  await t("insertOne dup _id", async () => s(await autos.insertOne({ _id: 100, make: "X" })));
  const ids = async (q) => (await autos.find(q).toArray()).map(d => d._id).join(",") || "[] (empty)";
  await t("find {}", () => ids({}));
  await t("find year>=2013", () => ids({ year: { $gte: 2013 } }));
  await t("findOne year>=2013", async () => (await autos.findOne({ year: { $gte: 2013 } }))._id);
  await t("findOne year>=2016", async () => await autos.findOne({ year: { $gte: 2016 } }));
  await t("find year>=2016", () => ids({ year: { $gte: 2016 } }));
  await t("$and price<=15000 & options in", () => ids({ $and: [{ price: { $lte: 15000 } }, { options: { $in: ["sunroof", "antitheft", "moon roof"] } }] }));
  await t("$or Honda | year!=2013", () => ids({ $or: [{ make: "Honda" }, { year: { $ne: 2013 } }] }));
  await t("implicit AND two fields", () => ids({ year: 2013, price: { $lt: 15000 } }));
  await t("same key twice in object literal (last wins)", () => ids({ price: { $gte: 13000 }, price: { $lte: 14000 } }));
  await t("price $gte 13000 $lte 14000 one object", () => ids({ price: { $gte: 13000, $lte: 14000 } }));
  await t("string vs number year '2013'", () => ids({ year: "2013" }));
  await t("case sensitive make 'ford'", () => ids({ make: "ford" }));
  await t("options: 'sunroof' (array contains)", () => ids({ options: "sunroof" }));
  await t("$nin", () => ids({ make: { $nin: ["Ford", "Honda"] } }));
  await t("updateOne no operator (driver)", async () => s(await autos.updateOne({ _id: 100 }, { year: 2000 })));
  await t("updateOne price>10000 $set", async () => s(await autos.updateOne({ price: { $gt: 10000 } }, { $set: { sold: true } })) + " -> sold on " + await ids({ sold: true }));
  await t("updateMany {} $inc", async () => s(await autos.updateMany({}, { $inc: { price: -500, year: 2 } })) + " 100 now " + s(await autos.findOne({ _id: 100 }, { projection: { price: 1, year: 1 } })));
  await t("$set new field + $unset + $rename", async () => { await autos.updateOne({ _id: 100 }, { $rename: { make: "brand" }, $unset: { options: "" } }); return s(await autos.findOne({ _id: 100 })); });
  await t("$currentDate", async () => { await autos.updateOne({ _id: 100 }, { $currentDate: { soldDate: true } }); const d = await autos.findOne({ _id: 100 }); return d.soldDate instanceof Date; });
  await t("$inc on missing field", async () => { await autos.updateOne({ _id: 300 }, { $inc: { likes: 1 } }); return (await autos.findOne({ _id: 300 })).likes; });
  await t("updateOne same value", async () => s(await autos.updateOne({ _id: 300 }, { $set: { make: "Dodge" } })));
  await t("deleteOne {} ", async () => s(await autos.deleteOne({})) + " left " + await ids({}));
  await t("deleteMany {}", async () => s(await autos.deleteMany({})) + " left " + await ids({}));
  await t("find on empty -> toArray", async () => s(await autos.find({}).toArray()));
  await t("find returns cursor, not null", async () => { const cur = autos.find({ nothing: 1 }); return cur === null ? "null" : cur.constructor.name; });
  const { ObjectId } = require("mongodb"); const oid = new ObjectId();
  log("ObjectId hex length", oid.toHexString().length, "bytes", oid.id.length, "two ids made now share first 4 bytes(timestamp):", oid.toHexString().slice(0,8) === new ObjectId().toHexString().slice(0,8));
  // Mongoose: plain-object update is wrapped in $set
  await mongoose.connect(`mongodb://localhost:${port}/mydb`);
  const Student = mongoose.model("Student", new mongoose.Schema({ name: { type: String, required: true }, gpa: Number }));
  await Student.create({ name: "Sue", gpa: 3.1 });
  await Student.updateOne({ name: "Sue" }, { gpa: 3.3 });
  log("mongoose plain update keeps name:", s(await Student.findOne({}, { _id: 0, __v: 0 }).lean()));
  await t("mongoose find without await then .length", async () => Student.find({}).length);
  // save without await in route-like code
  const doc = new Student({ name: "Fast" }); const p = doc.save(); log("count right after unawaited save:", await mongoose.connection.db.collection("students").countDocuments({ name: "Fast" }) , "(may vary)"); await p;
  await mongoose.disconnect(); await c.close();
  // buffering when DB not running
  const m2 = new mongoose.Mongoose();
  m2.connect("mongodb://127.0.0.1:1/mydb", { serverSelectionTimeoutMS: 3000 }).catch(e => log("connect rejects:", e.name, e.message.slice(0, 80)));
  const S2 = m2.model("Student", new m2.Schema({ name: String }));
  const t0 = Date.now();
  await t("save while DB down", () => new S2({ name: "x" }).save());
  log("waited ms ~", Math.round((Date.now() - t0) / 1000) * 1000);
  await mem.stop(); process.exit(0);
})().catch(e => { console.error("FATAL", e); process.exit(1); });
