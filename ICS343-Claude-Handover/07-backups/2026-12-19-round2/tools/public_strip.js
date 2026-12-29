// Public build step: node tools/public_strip.js <in.js> <out.js> <mode>   mode "chapters" = blank origin fields + strip comments; "all" = strip comments only.
// Uses @babel/parser (app/node_modules) so strings, templates and regex literals are respected.
const fs = require('fs'), path = require('path');
const parser = require(path.join(__dirname, '..', 'app', 'node_modules', '@babel', 'parser'));
const [inp, outp, mode] = process.argv.slice(2);
const src = fs.readFileSync(inp, 'utf8');
const ast = parser.parse(src, { sourceType: 'script', errorRecovery: false });
const ORIG = new Set(['src', 'from', 'keyWhy', 'form', 'ansFrom', 'orig', 'origin']);
const edits = [];
for (const c of ast.comments) edits.push([c.start, c.end, c.type === 'CommentLine' ? '' : ' ']);
const keyName = p => p.computed ? null : (p.key.type === 'Identifier' ? p.key.name : p.key.type === 'StringLiteral' ? p.key.value : null);
const inComment = (s, e) => ast.comments.some(c => c.start <= s && e <= c.end);
function walk(n) {
  if (!n || typeof n.type !== 'string') return;
  if (mode === 'chapters') {
    if (n.type === 'ObjectExpression') {
      const props = n.properties.filter(p => p.type === 'ObjectProperty');
      const names = props.map(keyName);
      if (names.includes('id') && names.some(k => ORIG.has(k))) {
        props.forEach((p, i) => { if (ORIG.has(names[i])) { const ex = names[i] === 'from' && p.value.type === 'StringLiteral' && (p.value.value === 'past' || p.value.value === 'practice'); edits.push([p.value.start, p.value.end, ex ? "'',ex:1" : "''"]); } });
      }
      if (names.includes('lec') && names.includes('slide') && names.includes('alt')) {
        const p = props[names.indexOf('alt')]; edits.push([p.value.start, p.value.end, '""']);
      }
    }
    if (n.type === 'ObjectProperty' && keyName(n) === 'src' && !(n.value.type === 'StringLiteral' && /^data:/.test(n.value.value)) && (n.value.type === 'StringLiteral' || n.value.type === 'BinaryExpression' || n.value.type === 'TemplateLiteral')) edits.push([n.value.start, n.value.end, "''"]);
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && /_(SRC|PQ)$/.test(n.id.name) && n.init && n.init.type === 'StringLiteral') edits.push([n.init.start, n.init.end, "''"]);
  }
  for (const k in n) { if (k === 'loc' || k === 'comments' || k === 'leadingComments' || k === 'trailingComments' || k === 'innerComments') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); }
}
walk(ast.program);
edits.sort((a, b) => a[0] - b[0]);
let out = '', pos = 0;
for (const [s, e, r] of edits) { if (s < pos) continue; out += src.slice(pos, s) + r; pos = e; }
out += src.slice(pos);
fs.writeFileSync(outp, out);
console.log('edits', edits.length);
