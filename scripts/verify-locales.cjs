// Run from the repository with node scripts/verify-locales.cjs.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
global.window = {};
for (const asset of ["data/languages", "data/pages", "data/meanings", "data/context", "travel-copy", "guide-lessons"]) {
  require(path.join(root, "assets", asset + ".js"));
}
const { KYO_LABELS: labels, KYO_PAGES: pages, KYO_CONTEXT: notes, KYO_MEANINGS: meanings,
  KYOFREEZE_TRAVEL_COPY: guides, KYOFREEZE_LESSONS: lessons } = window;
const words = require("../assets/data/terms.json").map(term => term.k);
const languages = Object.keys(labels);
const foreign = languages.filter(tag => tag !== "ja").sort();
assert.deepEqual(Object.keys(guides).sort(), [...languages].sort());
for (const set of [pages, notes]) assert.deepEqual(Object.keys(set).sort(), foreign);
assert.deepEqual([...meanings.languages].sort(), foreign);
const keys = Object.keys(pages.en);
for (const tag of foreign) {
  const page = pages[tag];
  assert.deepEqual(Object.keys(page).sort(), [...keys].sort(), tag);
  for (const name of keys) {
    const field = page[name];
    if (Array.isArray(pages.en[name])) assert.equal(field.length, pages.en[name].length, tag+" "+name);
    for (const text of [field].flat()) assert.equal(typeof text === "string" && !!text.trim(), true, tag+" "+name);
  }
  assert.deepEqual(Object.keys(notes[tag]).sort(), [...words].sort(), tag);
  for (const word of words) {
    const pair = notes[tag][word];
    assert.equal(pair.length, 2);
    const gloss = meanings.terms[word][meanings.languages.indexOf(tag)];
    for (const s of [...pair,gloss]) {
      assert(typeof s === "string" && s.trim() && !/[⁇�<>]|\bundefined\b/u.test(s), tag+" "+word);
    }
  }
}
for (const [word] of lessons.en.groups.flat()) assert(words.includes(word),word);
for (const {answer,options} of lessons.en.exercises) assert(words.includes(answer) && options.includes(answer));
const files = fs.readdirSync(root).filter(f => f.endsWith(".html"));
for (const folder of ["guide","lexicon","words"]) {
  const names = fs.readdirSync(path.join(root,folder), {recursive:true});
  files.push(...names.filter(name => name.endsWith(".html")).map(name => path.join(folder,name)));
}
for (const file of files) {
  const html = fs.readFileSync(path.join(root,file),"utf8");
  assert(html.includes("page-locale.js") || html.includes('id="travel-language"') || html.includes('id="language"'), file);
  assert(html.includes('rel="icon"'), file);
}
console.log(files.length+" pages, "+languages.length+" languages, "+words.length*foreign.length+" usage and example pairs");
