// Differential check: the same Mongoose code on real Mongoose + MongoDB (mongodb-memory-server) and on the web-live shim.
// usage: node mongo_compare.js   (needs e5/node_modules with mongoose and mongodb-memory-server)
const fs = require('fs'), path = require('path'), vm = require('vm');
const E5 = path.join(__dirname, 'e5', 'node_modules');
const SCRIPT = async (mongoose, uri, out) => {
  await mongoose.connect(uri);
  const messageSchema = new mongoose.Schema({
    text: { type: String, required: true, trim: true, maxlength: 20 },
    author: { type: String, default: 'anonymous' },
    likes: { type: Number, default: 0, min: 0 },
    tags: [String],
  });
  const Message = mongoose.model('Message', messageSchema);
  const T = mongoose.model('Timed', new mongoose.Schema({ name: String }, { timestamps: true }));
  const a = await Message.create({ text: '  Hello  ', extra: 'dropped' });
  out('create', a);
  out('create keys', Object.keys(a.toObject()));
  out('id types', [typeof a._id, typeof a.id, a._id == a.id, a._id === a.id, a._id.toString() === a.id]);
  const b = new Message({ text: 'Second', likes: '5' });
  out('new keys before save', Object.keys(b.toObject()));
  await b.save();
  out('save', b);
  out('find', await Message.find());
  out('find keys', Object.keys((await Message.find())[0].toObject()));
  out('find filter', await Message.find({ likes: { $gte: 1 } }));
  out('findOne none', await Message.findOne({ text: 'nope' }));
  out('findById', await Message.findById(a.id));
  out('findById unknown', await Message.findById('6650a1f05e1a2b3c4d999999'));
  try { await Message.findById('abc') } catch (e) { out('findById bad', e.name + ': ' + e.message) }
  try { await Message.create({ author: 'x' }) } catch (e) { out('required', [e.name, e.message, Object.keys(e.errors), e.errors.text.kind]) }
  try { await Message.create({ text: 'way too long text for the limit', likes: -1 }) } catch (e) { out('min+maxlength', e.message) }
  try { await Message.create({ text: 'ok', likes: 'abc' }) } catch (e) { out('cast number', [e.name, e.message]) }
  try { await Message.find({ likes: 'abc' }) } catch (e) { out('cast filter', e.name + ': ' + e.message) }
  out('update default (old doc)', await Message.findByIdAndUpdate(a.id, { text: 'Changed' }));
  out('update new:true', await Message.findByIdAndUpdate(a.id, { $inc: { likes: 2 } }, { new: true }));
  out('update no validators', await Message.findByIdAndUpdate(a.id, { likes: -5 }, { new: true }));
  try { await Message.findByIdAndUpdate(a.id, { likes: -5 }, { new: true, runValidators: true }) } catch (e) { out('update runValidators', e.message) }
  out('updateOne', await Message.updateOne({ _id: a.id }, { author: 'Ann' }));
  out('sort/limit', (await Message.find().sort({ likes: -1 }).limit(1)).map(d => d.text));
  out('select', await Message.find().select('text'));
  out('lean', await Message.find({ text: 'Second' }).lean());
  out('count', await Message.countDocuments());
  out('json of doc', JSON.parse(JSON.stringify(b)));
  out('deleteOne', await Message.deleteOne({ _id: b._id }));
  out('deleteOne none', await Message.deleteOne({ text: 'nope' }));
  out('findByIdAndDelete', await Message.findByIdAndDelete(a.id));
  out('findByIdAndDelete again', await Message.findByIdAndDelete(a.id));
  const t = await T.create({ name: 'x' });
  out('timestamps keys', Object.keys(t.toObject()));
  try { Message.find({}, () => {}) } catch (e) { out('callback', e.message) }
  try { mongoose.model('Message', messageSchema) } catch (e) { out('overwrite', e.name + ': ' + e.message) }
  const q = Message.find();
  out('query is thenable, not array', [Array.isArray(q), typeof q.then]);
  try { JSON.stringify(q); out('stringify query', 'no error') } catch (e) { out('stringify query', e.name) }
  const User = mongoose.model('User', new mongoose.Schema({ name: String, age: Number, interests: [String] }));
  await User.create([{ name: 'Ann', age: 20, interests: ['chess', 'music'] }, { name: 'Bob', age: 35, interests: ['soccer'] },
    { name: 'Cy', age: 28, interests: ['music', 'soccer'] }, { name: 'Di', age: 17, interests: ['art'] }]);
  out('where.in.sort.limit', (await User.find().where('interests').in(['music', 'soccer']).sort({ age: -1 }).limit(2).exec()).map(d => d.name));
  out('where.gte.lte', (await User.find().where('age').gte(18).lte(30).sort('name')).map(d => d.name));
  out('where(obj).nin', (await User.find().where({ age: { $gt: 18 } }).where('name').nin(['Bob'])).map(d => d.name).sort());
  out('Model.where.equals', (await User.where('name').equals('Cy')).map(d => d.age));
  out('where(path,val).countDocuments', await User.countDocuments().where('age', 35));
  out('findOne.where.lt', (await User.findOne().where('age').lt(18)).name);
  out('updateOne same value', await User.updateOne({ name: 'Ann' }, { age: 20 }));
  out('updateOne new value', await User.updateOne({ name: 'Ann' }, { age: 21 }));
  out('updateMany partly same', await User.updateMany({ age: { $gte: 21 } }, { age: 35 }));
  out('updateOne no match', await User.updateOne({ name: 'Zed' }, { age: 1 }));
  out('upsert', await User.updateOne({ name: 'Eve' }, { age: 40 }, { upsert: true }));
  out('$rename', await User.updateOne({ name: 'Bob' }, { $rename: { age: 'years' } }));
  out('after $rename', (await User.findOne({ name: 'Bob' }).lean()).years);
  out('$inc', await User.updateOne({ name: 'Cy' }, { $inc: { age: 0 } }));
  out('deleteMany', await User.deleteMany({ age: { $lt: 30 } }));
  out('timestamps same value', await T.updateOne({ name: 'x' }, { name: 'x' }));
  await mongoose.disconnect();
};
function mask(v) { return JSON.stringify(v, null, 0).replace(/[0-9a-f]{24}/g, '<id>').replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, '<date>') }
(async () => {
  const real = [], shim = [];
  const { MongoMemoryServer } = require(path.join(E5, 'mongodb-memory-server'));
  const srv = await MongoMemoryServer.create();
  const mongoose = require(path.join(E5, 'mongoose'));
  await SCRIPT(mongoose, srv.getUri(), (k, v) => real.push([k, mask(v)]));
  await srv.stop();
  const ctx = vm.createContext({ setTimeout, clearTimeout, Promise, Date, JSON, Object, Array, String, Number, Error, TypeError, RegExp, Math, Symbol, isNaN, isFinite, parseInt });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'shims', 'mongoose.js'), 'utf8'), ctx);
  const W = { db: {}, emit() {}, where() { return null }, rid() { return 0 } };
  const shm = ctx.WL_SHIM_mongoose(W);
  await SCRIPT(shm, 'mongodb://127.0.0.1:27017/test', (k, v) => shim.push([k, mask(v)]));
  let same = 0;
  const sm = {}; shim.forEach(([k, v]) => { sm[k] = v });
  real.forEach(([k, v]) => { const s = k in sm ? sm[k] : '(missing)'; if (s === v) same++; else console.log(`DIFF ${k}\n  real: ${v}\n  shim: ${s}`) });
  console.log(`${same}/${real.length} results identical`);
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1) });
