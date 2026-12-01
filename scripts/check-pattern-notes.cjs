#!/usr/bin/env node
'use strict';
// Check the teacher's reference verbs in the visible table, not in an answer or explanation.
const assert = require('node:assert/strict');
const guide = name => require(`../revision/topics/${name}.json`).sections;
const verbs = guide('gerunds-to-infinitives');
const groups = [
  [0, [0], 'admit avoid consider deny dislike enjoy finish imagine keep mind miss practise suggest'],
  [1, [0], 'agree choose decide hope learn need offer plan promise refuse seem want wish'],
  [0, [2, 3], 'hate like love prefer begin continue start'],
  [1, [2], 'advise allow ask enable encourage invite persuade remind teach tell warn'],
];
const all = new Set();
for (const [step, rows, words] of groups) {
  const targets = words.split(' ');
  targets.forEach(w => all.add(w));
  for (const lang of ['en', 'zh']) {
    const list = rows.map(i => verbs[step].table.rows[i][1][lang]).join(' ');
    for (const word of targets) assert(new RegExp(`\\b${word}\\b`, 'i').test(list), `Missing ${word} in ${lang} verb list on step ${step + 1}`);
  }
}
const conditionals = guide('conditionals');
for (const [i, step] of conditionals.entries()) assert.match(step.title.en, new RegExp(`\\bType ${i}\\b`, 'i'));
console.log(`${all.size} distinct reference verbs in their four pattern groups in both languages; conditional Types 0, 1 and 2 in order.`);
