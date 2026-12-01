#!/usr/bin/env node
'use strict';
// No dependencies. Run from any directory: node scripts/check-revision.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const bank = vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8') + ';GRAMMAR_DATA');
const topics = Object.values(bank).flatMap(term => Object.keys(term)).sort();
const dir = path.join(root, 'revision/topics');
const errors = []; let sections = 0, questions = 0, tables = 0;
const plain = txt => typeof txt === 'string' && txt.trim().length > 0 && !/<\/?[a-z][^>]*>/i.test(txt);
const bilingual = o => plain(o?.en) && plain(o?.zh);
function checkTable(table, ref, captionRequired = false) {
  if (!table || (captionRequired || table.caption !== undefined ? !bilingual(table.caption) : false) ||
      !Array.isArray(table.headers) || table.headers.length !== 2 || !table.headers.every(bilingual) ||
      !Array.isArray(table.rows) || table.rows.length < 2 || table.rows.length > 4 ||
      !table.rows.every(row => Array.isArray(row) && row.length === 2 && row.every(bilingual))) errors.push(ref + ': invalid reference table (bilingual caption, when required/present; two headers; 2–4 two-cell rows)');
}
const canonical = s => String(s).trim().replace(/\s+/g,' ').normalize('NFKC').toLowerCase();
const names = fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort();
if (names.join('|') !== topics.map(k=>k+'.json').join('|')) errors.push('Topic files must exactly match the challenge topic IDs.');
for(const key of topics) {
  let doc;
  try { doc = JSON.parse(fs.readFileSync(path.join(dir,key+'.json'),'utf8')); } catch(e) { errors.push(key+': '+e.message);continue; }
  if (doc.key !== key || !bilingual(doc.title) || doc.sections?.length !== 3) errors.push(key+': check key, bilingual topic title and three sections');
  const stems = new Set();let topicTables=0;
  for(const [i,s] of (doc.sections || []).entries()) {
    sections++;const ref = `${key} / section ${i+1}`;
    if(!bilingual(s.title)||!bilingual(s.rule)) errors.push(ref+': missing note translation');
    if(!Array.isArray(s.examples)||s.examples.length<1||s.examples.length>2||!s.examples.every(x=>plain(x.sentence)&&bilingual(x.note))) errors.push(ref+': invalid worked examples');
    if(s.table != null){
      topicTables++;tables++;
      checkTable(s.table, ref + ' / table');
    }
    if(s.extraTables !== undefined){
      if(!Array.isArray(s.extraTables) || s.extraTables.length > 2) errors.push(ref+': extraTables must be an array of at most two tables');
      if(Array.isArray(s.extraTables)) for(const [j,table] of s.extraTables.entries()) {
        topicTables++;tables++;
        checkTable(table, `${ref} / extraTables ${j+1}`, true);
      }
    }
    if(s.questions?.length!==10) errors.push(ref+': expected exactly ten questions');
    for(const [j,q] of (s.questions||[]).entries()) {
      questions++;const tag=`${ref} / question ${j+1}`;
      if(!plain(q.stem)||stems.has(canonical(q.stem))) errors.push(tag+': missing or duplicated question');
      stems.add(canonical(q.stem));
      if(q.choices?.length!==3||!q.choices.every(plain)||new Set(q.choices.map(canonical)).size!==3||q.choices.filter(x=>x===q.answer).length!==1) errors.push(tag+': choices or exact answer key invalid');
      if(!bilingual(q.why)) errors.push(tag+': missing feedback translation');
    }
  }
  if(!topicTables) errors.push(key+': no comparison table');
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`${topics.length} topics; ${sections} bilingual sections; ${tables} reference tables; ${questions} distinct, keyed questions. Content structure passes.`);
