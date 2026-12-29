const { MongoMemoryServer } = require("mongodb-memory-server");
const mongoose = require("mongoose");
const log = (...a) => console.log(...a);
async function t(label, fn) { try { const r = await fn(); log(label, "=>", r); } catch (e) { log(label, "THROWS", e.name, "|", e.message.slice(0, 160)); } }
(async () => {
  const mem = await MongoMemoryServer.create();
  log("mongod", mem.instanceInfo ? "ok" : "");
  await mongoose.connect(mem.getUri() + "mydb");
  log("mongoose", mongoose.version, "db", mongoose.connection.name);
  const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    gpa: { type: Number, min: 0, max: 4 },
    birthDate: { type: Date, default: Date.now },
    interests: [String]
  });
  const Student = mongoose.model("Student", studentSchema);
  log("collection name:", Student.collection.collectionName);
  const Card = mongoose.model("Card", new mongoose.Schema({ x: Number }));
  log("Card ->", Card.collection.collectionName);
  const Person = mongoose.model("Person", new mongoose.Schema({ x: Number }));
  log("Person ->", Person.collection.collectionName);
  const SuperHero = mongoose.model("SuperHero", new mongoose.Schema({ _id: Number, name: String }));
  log("SuperHero ->", SuperHero.collection.collectionName);
  // _id when?
  const stu = new Student({ name: "Sue Black", gpa: 3.1, birthDate: "2006-11-02", interests: ["biking", "reading"] });
  log("_id before save:", String(stu._id), "isNew", stu.isNew, "__v before", stu.__v);
  const saved = await stu.save();
  log("_id after save:", String(saved._id), "same obj", saved === stu, "__v", stu.__v, "birthDate", stu.birthDate.toISOString());
  log("JSON:", JSON.stringify(stu));
  log("interests isArray", Array.isArray(stu.interests));
  // default birthDate
  const jack = new Student({ name: "Jack White", gpa: 2.5, interests: ["football"] });
  log("default birthDate before save:", jack.birthDate instanceof Date);
  // required missing
  await t("save without name", () => new Student({ gpa: 2.5 }).save());
  await t("gpa 5", () => new Student({ name: "X", gpa: 5 }).save());
  await t("gpa 'abc'", () => new Student({ name: "X", gpa: "abc" }).save());
  await t("gpa '3.5' string cast", async () => { const s = await new Student({ name: "Cast", gpa: "3.5" }).save(); return typeof s.gpa + " " + s.gpa; });
  await t("name empty string", () => new Student({ name: "" }).save());
  await t("extra field (strict)", async () => { const s = await new Student({ name: "Extra", color: "red" }).save(); const raw = await mongoose.connection.db.collection("students").findOne({ _id: s._id }); return JSON.stringify(Object.keys(raw)); });
  await t("validateSync no name", () => String(new Student({}).validateSync()));
  await t("create one", async () => { const r = await Student.create({ name: "Dana", gpa: 3.3 }); return r.constructor.name + " " + r.name; });
  await t("create array", async () => { const r = await Student.create([{ name: "Li", gpa: 4 }, { name: "Mara", gpa: 2.6 }]); return Array.isArray(r) + " len " + r.length; });
  await t("create array with one invalid", async () => { const r = await Student.create([{ name: "Ok1", gpa: 1 }, { gpa: 9 }]); return r.length; });
  log("count now", await Student.countDocuments());
  await t("find none", async () => JSON.stringify(await Student.find({ name: "Nobody" })));
  await t("findOne none", async () => await Student.findOne({ name: "Nobody" }));
  await t("findById valid missing", async () => await Student.findById("66901e8c09a55e28d1acc296"));
  await t("findById bad id", async () => await Student.findById("abc"));
  await t("findById 'someid'", async () => await Student.findById("someid"));
  await t("findById 12-char string", async () => await Student.findById("abcdefghijkl"));
  await t("find returns array?", async () => { const r = await Student.find({}); return Array.isArray(r) + " " + r.length; });
  await t("find without await", async () => { const q = Student.find({}); return q.constructor.name + " thenable " + (typeof q.then); });
  await t("find without await then length", async () => { const q = Student.find({}); return q.length; });
  await t("findOne regex black", async () => (await Student.findOne({ name: new RegExp("black", "i") })).name);
  await t("find by string number gpa", async () => (await Student.find({ gpa: "3.3" })).map(s => s.name).join());
  await t("updateOne result", async () => JSON.stringify(await Student.updateOne({ name: "Sue Black" }, { birthDate: new Date(2008, 11, 2) })));
  await t("updateOne same value", async () => JSON.stringify(await Student.updateOne({ name: "Dana" }, { gpa: 3.3 })));
  await t("updateOne no match", async () => JSON.stringify(await Student.updateOne({ name: "Nobody" }, { gpa: 3 })));
  await t("updateOne gpa 9 (no validators by default)", async () => { const r = await Student.updateOne({ name: "Dana" }, { gpa: 9 }); const d = await Student.findOne({ name: "Dana" }); return JSON.stringify(r) + " gpa now " + d.gpa; });
  await t("updateOne gpa 9 runValidators", async () => JSON.stringify(await Student.updateOne({ name: "Dana" }, { gpa: 9 }, { runValidators: true })));
  await Student.updateOne({ name: "Dana" }, { gpa: 3.3 });
  await t("updateOne gpa 'abc' cast", async () => JSON.stringify(await Student.updateOne({ name: "Dana" }, { gpa: "abc" })));
  await t("updateOne bad _id", async () => JSON.stringify(await Student.updateOne({ _id: "abc" }, { gpa: 1 })));
  await t("deleteOne bad _id", async () => JSON.stringify(await Student.deleteOne({ _id: "abc" })));
  await t("deleteOne valid missing id", async () => JSON.stringify(await Student.deleteOne({ _id: "66901e8c09a55e28d1acc296" })));
  await t("updateMany $inc", async () => JSON.stringify(await Student.updateMany({ gpa: { $lte: 3.5 } }, { $inc: { gpa: 0.5 } })));
  await t("findByIdAndUpdate default", async () => { const d = await Student.findOne({ name: "Li" }); const r = await Student.findByIdAndUpdate(d._id, { gpa: 3.0 }); return r.gpa; });
  await t("findByIdAndUpdate new:true", async () => { const d = await Student.findOne({ name: "Li" }); const r = await Student.findByIdAndUpdate(d._id, { gpa: 3.5 }, { new: true }); return r.gpa; });
  await t("findByIdAndUpdate returnDocument after", async () => { const d = await Student.findOne({ name: "Li" }); const r = await Student.findByIdAndUpdate(d._id, { gpa: 3.6 }, { returnDocument: "after" }); return r.gpa; });
  await t("findByIdAndDelete missing", async () => await Student.findByIdAndDelete("66901e8c09a55e28d1acc296"));
  await t("deleteOne(111) no object", async () => JSON.stringify(await SuperHero.deleteOne(111)));
  await t("save after findById change", async () => { const s = await Student.findOne({ name: "Mara" }); s.gpa += 0.1; await s.save(); return s.gpa; });
  await t("deleteMany", async () => JSON.stringify(await Student.deleteMany({ gpa: { $lt: 0 } })));
  await t("deleteOne 3 match", async () => { await Student.create([{ name: "A", birthDate: "2000-10-05" }, { name: "B", birthDate: "2000-10-05" }, { name: "C", birthDate: "2000-10-05" }]); return JSON.stringify(await Student.deleteOne({ birthDate: "2000-10-05" })); });
  await t("Query deleteMany book form", async () => JSON.stringify(await Student.find({ gpa: { $gt: 3.8 } }).deleteMany({ gpa: { $gt: 3.8 } }).exec()));
  await t("useUnifiedTopology set", () => { mongoose.set("useUnifiedTopology", true); return "ok"; });
  // chaining
  await Student.deleteMany({});
  await Student.create([
    { name: "Dana", gpa: 3.3, birthDate: "2008-01-15", interests: ["gardening", "biking"] },
    { name: "Sue", gpa: 3.1, birthDate: "2006-11-02", interests: ["biking", "reading"] },
    { name: "Greg", gpa: 3.2, birthDate: "1998-06-30", interests: ["fishing", "tennis"] },
    { name: "Li", gpa: 4.0, birthDate: "2001-02-06", interests: ["rock climbing"] },
    { name: "Mara", gpa: 2.6, birthDate: "2002-05-06", interests: ["dancing", "coding"] }]);
  const r = await Student.find({ gpa: { $gte: 3 } }).where("interests").in(["fishing", "biking"]).sort({ birthDate: "desc" }).limit(2).exec();
  log("chain:", r.map(s => s.name).join(","));
  const r2 = await Student.find({ gpa: { $gte: 3 } }).where("interests").in(["fishing", "biking"]).sort({ birthDate: "asc" }).limit(2);
  log("chain asc no exec:", r2.map(s => s.name).join(","));
  log("find matches array element interests:'biking':", (await Student.find({ interests: "biking" })).map(s => s.name).join());
  log("$in on array:", (await Student.find({ interests: { $in: ["fishing", "biking"] } })).map(s => s.name).join());
  await mongoose.disconnect(); await mem.stop();
})().catch(e => { console.error("FATAL", e); process.exit(1); });
