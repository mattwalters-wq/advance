const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
const Module = require('node:module')
const filename = require('node:path').resolve('src/lib/shared-preview.ts')
const loaded = new Module(filename, module)
loaded._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, filename)
const {makeSharedPreview} = loaded.exports
const tour = {name: 'Example Folk Festival 2026', artists: {name: 'Example Artist'}, share_token:'SECRET'}
test('festival preview uses show dates, not the whole tour or other data', () => {
 const p=makeSharedPreview('festival',{tour,shows:[{date:'2026-12-27',notes:'PRIVATE',stage:'SECRET'},{date:'2026-12-27'}],travel:[{reference:'ABC'}]})
 assert.equal(p.title,'Example Artist | Example Folk Festival 2026')
 assert.equal(p.dates,'27 December 2026')
 assert.doesNotMatch(JSON.stringify(p),/SECRET|PRIVATE|ABC/)
})
test('sorts multiple days and ignores malformed dates', () => {
 assert.equal(makeSharedPreview('festival',{tour,shows:[{date:'2027-01-02'},{date:'2026-12-31'},{date:'2026-02-31'}]}).dates,'31 December 2026 – 2 January 2027')
})
test('day sheet preview excludes schedule, contact and booking details', () => {
 const p=makeSharedPreview('daysheet',{tour,show:{date:'2027-01-16',venue:'Toyota Park - Access via private gate',soundcheck_time:'3:30pm',notes:'ABC',set_time:'9:05pm'}})
 assert.equal(p.title,'Example Artist | Toyota Park')
 assert.doesNotMatch(JSON.stringify(p),/3:30|9:05|ABC|gate/)
})
test('invalid and private title fallbacks are neutral', () => {
 assert.equal(makeSharedPreview('festival',{tour,shows:[]}).title,'Festival sheet | Advance')
 assert.equal(makeSharedPreview('daysheet',{tour,show:{venue:'Private residence',date:'2027-01-16'}}).event,'Day sheet')
 assert.equal(makeSharedPreview('daysheet',{tour,show:{venue:'23 Example Crescent'}}).event,'Day sheet')
 assert.equal(makeSharedPreview('daysheet',null).artist,'Advance')
})
