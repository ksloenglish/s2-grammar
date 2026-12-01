#!/usr/bin/env node
'use strict';
/**
 * Independent browser-only revision QA; never edits production or uses a browser.
 * Run: node scripts/test-revision.cjs
 * Optional: --site=/absolute/path/to/site --content-only --topic=relative-clauses
 * External dependency: jsdom 31.0.1 (available via NODE_PATH).
 * Loads the actual index.html and its actual script tags through a local-only
 * ResourceLoader. JSON fetch is a filesystem stub; no replacement UI/app logic.
 * Fake intervals are observed and can be deterministically ticked for practice.
 * Structural checks do NOT certify grammar uniqueness or HK translation quality;
 * they flag common simplified characters and excessive note length as warnings.
 */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {JSDOM, VirtualConsole} = require('jsdom');
const SITE = path.resolve(process.argv.find(a => a.startsWith('--site='))?.slice(7) || path.join(__dirname, '..'));
const FILTER = process.argv.find(a => a.startsWith('--topic='))?.slice(8);
const CONTENT_ONLY = process.argv.includes('--content-only');
const ORIGIN = 'https://kslo-revision-qa.invalid/';
const TOPICS = [
  ['First Term', 'comparatives-superlatives', 'passage'],
  ['First Term', 'present-past', 'passage'],
  ['First Term', 'gerunds-to-infinitives', 'passage'],
  ['First Term', 'present-perfect', 'passage'],
  ['First Term', 'conditionals', 'passage'],
  ['Second Term', 'relative-clauses', 'builder'],
  ['Second Term', 'passive-voice', 'passage'],
  ['Second Term', 'articles', 'passage'],
  ['Second Term', 'reported-speech', 'builder-rs']
];
if (FILTER && !TOPICS.some(t => t[1] === FILTER)) throw new Error(`Unknown --topic=${FILTER}`);
const failures = [], warnings = [], content = new Map();
let assertions = 0, checkpoints = 0, retries = 0, answered = 0, languageChecks = 0, tables = 0, supplementalTables = 0;
const norm = value => String(value ?? '').replace(/\s+/g, ' ').trim();
const plain = value => norm(String(value).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
function check(condition, message) { assertions++; assert.ok(condition, message); }
function eq(actual, expected, message) { assertions++; assert.deepEqual(actual, expected, message); }
function fail(label, error) { failures.push(`${label}: ${error.message}`); console.error(`FAIL ${label}: ${error.message}`); }
function requireString(value, label) { check(typeof value === 'string' && value.trim().length > 0, `${label}: expected non-empty string`); }
function localized(value, label, maxEn = 500, maxZh = 300) {
  check(value && typeof value === 'object' && !Array.isArray(value), `${label}: expected {en, zh}`);
  requireString(value.en, `${label}.en`); requireString(value.zh, `${label}.zh`);
  const tableCell = /\.(?:table|extraTables\[\d+\])\.rows\[/.test(label);
  if (!tableCell) check(/[\u3400-\u9fff]/u.test(value.zh), `${label}.zh: must contain Chinese text, not an English placeholder`);
  check(!/[\u3400-\u9fff]/u.test(value.en), `${label}.en: Chinese found in English default content`);
  if (!tableCell) check(norm(value.en) !== norm(value.zh), `${label}: EN and Chinese must not be identical`);
  if (value.en.length > maxEn || value.zh.length > maxZh) warnings.push(`${label}: review concision (${value.en.length} EN / ${value.zh.length} Chinese characters)`);
  if (/[这们为说语习问个时会应过让与从对进体变还学]/u.test(value.zh)) warnings.push(`${label}.zh: possible simplified Chinese; review HK Traditional Chinese manually`);
}
function validateTable(table, label, captionRequired = false) {
  check(table && typeof table === 'object' && !Array.isArray(table), `${label}: expected table object`);
  if (captionRequired || table.caption !== undefined) localized(table.caption, `${label}.caption`, 150, 100);
  check(Array.isArray(table.headers), `${label}.headers: expected array`);
  eq(table.headers.length, 2, `${label}: expected 2 bilingual column headers`);
  table.headers.forEach((cell, h) => localized(cell, `${label}.headers[${h}]`, 150, 100));
  check(Array.isArray(table.rows) && table.rows.length >= 2 && table.rows.length <= 4, `${label}.rows: expected 2–4 rows`);
  table.rows.forEach((row, r) => {
    check(Array.isArray(row) && row.length === 2, `${label}.rows[${r}]: expected exactly 2 cells`);
    row.forEach((cell, c) => localized(cell, `${label}.rows[${r}][${c}]`, 250, 160));
  });
  tables++; if (captionRequired) supplementalTables++;
}
function validateContent() {
  const allStems = new Map();
  for (const [, key] of TOPICS) {
    const label = `CONTENT ${key}`;
    try {
      const file = path.join(SITE, 'revision', 'topics', `${key}.json`);
      check(fs.existsSync(file), `${file}: missing topic JSON (no waiting/retrying for unfinished content)`);
      const data = JSON.parse(fs.readFileSync(file, 'utf8'));
      eq(data.key, key, `${label}.key: must match filename and real app key`);
      localized(data.title, `${label}.title`, 120, 80);
      check(Array.isArray(data.sections), `${label}.sections: expected array`);
      eq(data.sections.length, 3, `${label}: expected exactly 3 concise bilingual sections`);
      for (const [s, section] of data.sections.entries()) {
        const p = `${label} section ${s + 1}`;
        localized(section.title, `${p}.title`, 120, 80);
        localized(section.rule, `${p}.rule`);
        check(Array.isArray(section.examples) && section.examples.length > 0, `${p}.examples: expected at least one contextual example`);
        section.examples.forEach((example, e) => {
          requireString(example.sentence, `${p}.examples[${e}].sentence`);
          check(!/[\u3400-\u9fff]/u.test(example.sentence), `${p}.examples[${e}]: example sentence must remain English`);
          localized(example.note, `${p}.examples[${e}].note`, 300, 180);
        });
        if (section.table != null) {
          validateTable(section.table, `${p}.table`);
        }
        if (section.extraTables !== undefined) {
          check(Array.isArray(section.extraTables) && section.extraTables.length <= 2, `${p}.extraTables: expected array of at most 2 tables`);
          section.extraTables.forEach((table, i) => validateTable(table, `${p}.extraTables[${i}]`, true));
        }
        check(Array.isArray(section.questions), `${p}.questions: expected array`);
        eq(section.questions.length, 10, `${p}: expected exactly 10 end-checkpoint questions`);
        for (const [i, q] of section.questions.entries()) {
          const loc = `${p} question ${i + 1}`;
          requireString(q.stem, `${loc}.stem`);
          check(!/[\u3400-\u9fff]/u.test(q.stem), `${loc}.stem: checkpoint question must be English`);
          const stemKey = norm(q.stem).toLowerCase();
          check(!allStems.has(stemKey), `${loc}: duplicate stem also used at ${allStems.get(stemKey)}: ${q.stem}`);
          allStems.set(stemKey, loc);
          check(Array.isArray(q.choices), `${loc}.choices: expected array`);
          eq(q.choices.length, 3, `${loc}: expected exactly 3 choices`);
          q.choices.forEach((c, j) => {
            requireString(c, `${loc}.choices[${j}]`);
            check(!/[\u3400-\u9fff]/u.test(c), `${loc}.choices[${j}]: choices must remain English`);
          });
          eq(new Set(q.choices.map(c => norm(c).toLowerCase())).size, 3, `${loc}: choices must be distinct after case/whitespace normalization`);
          requireString(q.answer, `${loc}.answer`);
          eq(q.choices.filter(c => c === q.answer).length, 1, `${loc}: answer must exactly match one choice string`);
          localized(q.why, `${loc}.why`, 300, 180);
        }
      }
      check(data.sections.some(section => section.table != null || section.extraTables?.length), `${label}: expected at least one comparison table`);
      content.set(key, data);
      console.log(`PASS ${label}: 3 bilingual sections, 30 distinct English questions`);
    } catch (e) { fail(label, e); }
  }
  const dir = path.join(SITE, 'revision', 'topics');
  if (fs.existsSync(dir)) {
    const actual = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort();
    try { eq(actual, TOPICS.map(t => `${t[1]}.json`).sort(), 'Revision topic inventory must contain exactly the 9 expected JSON files'); } catch (e) { fail('CONTENT inventory', e); }
  }
}
function resolveLocal(url) {
  const u = new URL(String(url), ORIGIN);
  check(u.origin === new URL(ORIGIN).origin, `Unexpected network request blocked: ${u.href}`);
  const target = path.resolve(SITE, '.' + decodeURIComponent(u.pathname));
  check(target.startsWith(SITE + path.sep), `Request escapes site directory: ${u.href}`);
  return target;
}
async function boot() {
  const scriptFile = path.join(SITE, 'revision', 'revision.js');
  check(fs.existsSync(scriptFile), `${scriptFile}: missing real revision runtime; harness will not wait for implementation`);
  const html = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
  check(/<script[^>]+src=["'][^"']*revision\/revision\.js(?:\?[^"']*)?["']/i.test(html), 'Real index.html must load revision/revision.js');
  const logs = {writes: [], errors: [], intervals: new Map(), intervalStarts: [], fetches: [], now: 1800000000000};
  let nextTimer = 1;
  const console = new VirtualConsole();
  console.on('jsdomError', e => logs.errors.push(e.message));
  console.on('error', (...a) => logs.errors.push(a.map(String).join(' ')));
  const inline = html.replace(/<script\s+src="([^"]+)"[^>]*><\/script>/g, (_,url) => '<script>' + fs.readFileSync(resolveLocal(url), 'utf8').replace(/<\/script/gi, '<\\/script') + '</script>');
  const dom = new JSDOM(inline, {
    url: ORIGIN, runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: console,
    beforeParse(w) {
      w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = () => {};
      w.matchMedia = query => ({matches: false, media: query, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}});
      w.confirm = () => true;
      w.requestAnimationFrame = () => 0; w.cancelAnimationFrame = () => {};
      w.Date.now = () => logs.now;
      w.setInterval = (fn, ms, ...args) => { const id = nextTimer++; logs.intervalStarts.push({id, ms}); logs.intervals.set(id, () => fn(...args)); return id; };
      w.clearInterval = id => logs.intervals.delete(id);
      w.fetch = async input => {
        const url = typeof input === 'string' || input instanceof URL ? String(input) : input.url;
        const file = resolveLocal(url);
        check(file.endsWith('.json'), `Revision fetch must request local JSON, received ${url}`);
        logs.fetches.push(file);
        if (!fs.existsSync(file)) return {ok: false, status: 404, json: async () => {throw new Error(`Missing local fetch JSON: ${file}`);}, text: async () => ''};
        const text = fs.readFileSync(file, 'utf8');
        return {ok: true, status: 200, url: new URL(url, ORIGIN).href, json: async () => JSON.parse(text), text: async () => text};
      };
      const proto = w.Storage.prototype;
      for (const name of ['setItem', 'removeItem', 'clear']) {
        const original = proto[name];
        proto[name] = function(...args) { logs.writes.push({name, key: name === 'clear' ? '*' : String(args[0]), value: args[1]}); return original.apply(this, args); };
      }
      // Existing real practice marks are canaries; initialization baseline is separate.
      w.localStorage.setItem('kslo_grammar_attempts', '7');
      w.localStorage.setItem('kslo_grammar_best_score', '80%');
      w.localStorage.setItem('kslo_grammar_best_time', '00:42.00');
      w.addEventListener('error', e => logs.errors.push(e.error?.stack || e.message));
      w.addEventListener('unhandledrejection', e => logs.errors.push(String(e.reason)));
    }
  });
  const h = {dom, w: dom.window, d: dom.window.document, logs};
  try {
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Real index/script initialization did not finish within 3 seconds')), 3000);
      const done = () => { clearTimeout(timeout); resolve(); };
      if (h.d.readyState === 'complete') done(); else h.w.addEventListener('load', done, {once: true});
    });
    await settle(h);
    must(h, '#btn-revision'); must(h, '#screen-revision');
    // Seed a VALID existing mistake through the real public store, not a fabricated revision/fingerprint.
    const data = h.w.eval('GRAMMAR_DATA');
    const sample = data['First Term']['comparatives-superlatives'].exercises[0];
    check(h.w.KSLOMistakes?.record, 'Real window.KSLOMistakes store is required for persistence isolation test');
    const max = sample.segments.filter(s => s && typeof s === 'object' && typeof s.answer === 'string').length;
    h.w.KSLOMistakes.record('First Term', 'comparatives-superlatives', sample, 0, max);
    check(h.w.KSLOMistakes.list().length > 0, 'Could not seed valid real practice mistake canary');
    h.baseline = isolationSnapshot(h);
    h.writeStart = logs.writes.length; h.intervalStart = logs.intervalStarts.length;
    return h;
  } catch (e) { dom.window.close(); throw e; }
}
function must(h, selector, scope = h.d) {
  const element = scope.querySelector(selector);
  check(element, `Missing required real DOM control ${selector}`); return element;
}
function visible(e) {
  if (!e) return false;
  for (let p = e; p && p.nodeType === 1; p = p.parentElement) {
    if (p.hidden || p.classList.contains('hidden') || p.style.display === 'none' || p.getAttribute('aria-hidden') === 'true') return false;
    if (p.classList.contains('screen') && !p.classList.contains('active')) return false;
  }
  return true;
}
async function settle(h) {
  await Promise.resolve(); await new Promise(resolve => setImmediate(resolve)); await Promise.resolve();
  eq(h.logs.errors, [], 'Real app/revision emitted JavaScript or resource errors');
}
async function click(h, selector, scope = h.d) {
  const e = typeof selector === 'string' ? must(h, selector, scope) : selector;
  check(visible(e), `Attempt to click hidden control ${typeof selector === 'string' ? selector : e.outerHTML}`);
  check(!e.disabled, `Required control is disabled: ${typeof selector === 'string' ? selector : e.outerHTML}`);
  e.click(); await settle(h);
}
const action = (name, extra = '') => `[data-r-action="${name}"]${extra}`;
const revision = h => must(h, '#screen-revision');
function active(h, id) {
  const ids = [...h.d.querySelectorAll('main.screen.active')].map(e => e.id);
  eq(ids, [id], `Exactly the ${id} screen should be active; stale practice/revision screens must be hidden`);
}
function storage(h) { return Object.fromEntries(Object.keys(h.w.localStorage).sort().map(k => [k, h.w.localStorage.getItem(k)])); }
function isolationSnapshot(h) {
  return {
    storage: storage(h), mistakes: JSON.stringify(h.w.KSLOMistakes.list()),
    hud: ['hud-score', 'builder-score', 'rs-score', 'res-score', 'hud-timer', 'passage-timer', 'builder-timer', 'rs-timer'].map(id => [id, h.d.getElementById(id)?.textContent]),
    intervals: [...h.logs.intervals.keys()]
  };
}
function isolated(h, label) {
  const now = isolationSnapshot(h);
  // Revision may store its own language preference, but never practice scores/mistakes.
  const protectedKey = key => key === '*' || /mistake|kslo_grammar_(attempts|best_score|best_time)|(?:^|_)(marks?|high_?scores?)(?:_|$)/i.test(key);
  const writes = h.logs.writes.slice(h.writeStart).filter(x => protectedKey(x.key));
  eq(writes, [], `${label}: revision attempted a practice mark/mistake storage write (including no-op writes)`);
  for (const key of new Set([...Object.keys(h.baseline.storage), ...Object.keys(now.storage)])) {
    if (protectedKey(key)) eq(now.storage[key], h.baseline.storage[key], `${label}: revision mutated protected storage ${key}`);
  }
  eq(now.mistakes, h.baseline.mistakes, `${label}: existing real mistake records changed`);
  eq(now.hud, h.baseline.hud, `${label}: revision mutated real practice score/timer DOM`);
  eq(now.intervals, h.baseline.intervals, `${label}: revision started an interval/timer`);
  eq(h.logs.intervalStarts.length, h.intervalStart, `${label}: revision created then stopped an interval/timer`);
  check(!revision(h).querySelector('.hud, [id$="-timer"], [data-r-role="timer"]'), `${label}: revision must not display the practice HUD/timer`);
}
async function select(h, term, key, count) {
  active(h, 'screen-home');
  await click(h, `#term-group [data-term="${term}"]`);
  await click(h, `#topic-grid [data-topic="${key}"]`);
  if (count != null) await click(h, `#qcount-group [data-q="${count}"]`);
}
async function enter(h, term, key, count) {
  await select(h, term, key, count);
  if (count == null && ['relative-clauses', 'reported-speech'].includes(key)) {
    check(must(h, '#btn-start').disabled, `${key}: practice should still require count before revision entry`);
    check(!h.d.querySelector('#qcount-group [aria-pressed="true"]'), `${key}: precondition failed: a practice count is selected`);
  }
  await click(h, '#btn-revision'); active(h, 'screen-revision');
  check(h.logs.fetches.some(f => f.endsWith(`/revision/topics/${key}.json`)), `${key}: runtime must load the selected real topic JSON via local fetch`);
  h.topicKey = key;
}
async function language(h, lang) { await click(h, action('language', `[data-lang="${lang}"]`), revision(h)); }
function contains(h, text, label) { check(norm(revision(h).textContent).includes(plain(text)), `${label}: missing rendered text ${JSON.stringify(text)}`); }
function pattern(h, lang, label) {
  const expected = {
    'present-perfect': {formula: 'have or has + past participle (PP)', auxiliaries: ['have', 'has'], example: 'Maya has written a story.'},
    'passive-voice': {formula: 'be + past participle (PP)', auxiliaries: ['be'], example: 'The story was written by Maya.'}
  }[h.topicKey];
  const patterns = [...revision(h).querySelectorAll('.r-pattern')];
  eq(patterns.length, expected ? 1 : 0, `${label}: ${lang} must show ${expected ? 'exactly one' : 'no'} .r-pattern`);
  if (!expected) return;
  const callout = patterns[0], rule = must(h, '.r-rule', revision(h));
  check(visible(callout), `${label}: ${lang} formula callout must be visible`);
  check(callout.compareDocumentPosition(rule) & h.w.Node.DOCUMENT_POSITION_FOLLOWING, `${label}: ${lang} .r-pattern must precede its .r-rule`);
  const formula = norm(must(h, 'strong', callout).textContent);
  if (lang === 'en') eq(formula, expected.formula, `${label}: wrong English formula in .r-pattern strong`);
  else {
    expected.auxiliaries.forEach(aux => check(new RegExp(`\\b${aux}\\b`).test(formula), `${label}: Chinese formula must retain auxiliary ${aux}`));
    check(formula.includes('過去分詞') && /\bPP\b/.test(formula), `${label}: Chinese formula must contain 過去分詞 and PP`);
  }
  check(norm(callout.textContent).includes(expected.example), `${label}: ${lang} .r-pattern must retain English example ${JSON.stringify(expected.example)}`);
}
function notes(h, section, lang, label) {
  pattern(h, lang, label);
  eq(norm(must(h, '#r-section-title', revision(h)).textContent), plain(section.title[lang]), `${label}: wrong section title in ${lang}`);
  contains(h, section.rule[lang], `${label}: ${lang} rule`);
  section.examples.forEach((e, i) => { contains(h, e.sentence, `${label}: English example ${i + 1}`); contains(h, e.note[lang], `${label}: ${lang} example note ${i + 1}`); });
  const expected = [section.table, ...(section.extraTables || [])].filter(table => table != null);
  const rendered = [...revision(h).querySelectorAll('.r-paper .r-table')];
  eq(rendered.length, expected.length, `${label}: ${lang} primary + supplemental table count`);
  let previous = must(h, '.r-rule', revision(h));
  const examples = must(h, '.r-examples', revision(h));
  expected.forEach((table, i) => {
    const element = rendered[i], caption = must(h, 'caption', element), captioned = table.caption !== undefined;
    check(visible(element), `${label}: ${lang} table ${i + 1} must be visible`);
    eq(previous.nextElementSibling, element, `${label}: ${lang} table ${i + 1} must follow rule/previous table immediately`);
    previous = element;
    eq(caption.textContent, captioned ? table.caption[lang] : lang === 'zh' ? '重點對照' : 'Quick reference', `${label}: ${lang} table ${i + 1} caption`);
    eq(caption.classList.contains('r-sr'), !captioned, `${label}: ${lang} table ${i + 1} caption visibility`);
    eq(caption.classList.contains('r-table-caption'), captioned, `${label}: ${lang} visible caption style`);
    eq(element.classList.contains('r-table-captioned'), captioned, `${label}: ${lang} multiline table style`);
    eq([...element.querySelectorAll('thead th')].map(c => [c.textContent, c.getAttribute('scope')]), table.headers.map(c => [c[lang], 'col']), `${label}: ${lang} table ${i + 1} column headers`);
    eq([...element.querySelectorAll('tbody tr')].map(row => [...row.querySelectorAll('td')].map(c => c.textContent)), table.rows.map(row => row.map(c => c[lang])), `${label}: ${lang} table ${i + 1} exact rows/cells (including newlines)`);
    check(!element.querySelector('caption *, th *, td *'), `${label}: ${lang} table content must remain escaped text`);
  });
  eq(previous.nextElementSibling, examples, `${label}: ${lang} all tables must precede examples immediately`);
}
function choiceSnapshot(h) {
  return [...revision(h).querySelectorAll(action('choice'))].map(e => ({
    index: e.dataset.index, text: norm(must(h, '[data-r-role="choice-text"]', e).textContent),
    disabled: e.disabled, cls: e.className, pressed: e.getAttribute('aria-pressed'), selected: e.getAttribute('aria-selected'),
    checked: e.getAttribute('aria-checked'), state: e.getAttribute('data-state')
  }));
}
function question(h, section, label) {
  const stem = norm(must(h, '[data-r-role="stem"]', revision(h)).textContent);
  const q = section.questions.find(q => plain(q.stem) === stem);
  check(q, `${label}: displayed stem not found in the current section bank: ${stem}`);
  const choices = choiceSnapshot(h);
  eq(choices.length, 3, `${label}: expected 3 displayed choices`);
  eq(choices.map(c => c.text).sort(), q.choices.map(plain).sort(), `${label}: displayed English choice labels do not match real content`);
  eq(new Set(choices.map(c => c.index)).size, 3, `${label}: choice data-index values are duplicated`);
  return {q, stem, choices};
}
async function toggleRetains(h, section, langBefore, label, answeredQuestion = false) {
  const before = question(h, section, label);
  const nextBefore = revision(h).querySelector(action('next'));
  const nextState = nextBefore ? {disabled: nextBefore.disabled, visible: visible(nextBefore)} : null;
  const other = langBefore === 'en' ? 'zh' : 'en';
  await language(h, other);
  eq(question(h, section, label).stem, before.stem, `${label}: language toggle changed/reset the current English question`);
  eq(choiceSnapshot(h), before.choices, `${label}: language toggle changed choices, ordering, selected answer or answer lock`);
  if (answeredQuestion) {
    contains(h, before.q.why[other], `${label}: feedback did not switch to ${other}`);
    const why = must(h, '[data-r-role="why"]', revision(h));
    check(visible(why), `${label}: feedback disappeared on language toggle`);
  }
  const nextAfter = revision(h).querySelector(action('next'));
  eq(nextAfter ? {disabled: nextAfter.disabled, visible: visible(nextAfter)} : null, nextState, `${label}: language toggle changed checkpoint advancement state`);
  await language(h, langBefore);
  eq(choiceSnapshot(h), before.choices, `${label}: round-trip language toggle lost current answer`);
  if (answeredQuestion) contains(h, before.q.why[langBefore], `${label}: feedback did not switch back to ${langBefore}`);
  languageChecks++;
}
async function complete(h, section, label, missFirst, lang = 'en') {
  const seen = new Set();
  for (let i = 0; i < 10; i++) {
    const p = `${label} Q${i + 1}`;
    active(h, 'screen-revision');
    const current = question(h, section, p);
    check(!seen.has(current.stem), `${p}: checkpoint repeated a question before all 10 were used`); seen.add(current.stem);
    if (i === 0) {
      const why = revision(h).querySelector('[data-r-role="why"]');
      check(!why || !visible(why) || !norm(why.textContent), `${p}: fresh checkpoint/retry leaked previous feedback`);
      const next = revision(h).querySelector(action('next'));
      check(!next || !visible(next) || next.disabled, `${p}: Next enabled before an answer`);
      await toggleRetains(h, section, lang, p, false);
    }
    const selected = missFirst && i === 0 ? current.q.choices.find(c => c !== current.q.answer) : current.q.answer;
    const button = [...revision(h).querySelectorAll(action('choice'))].find(e => norm(must(h, '[data-r-role="choice-text"]', e).textContent) === plain(selected));
    check(button, `${p}: could not map displayed choice to intended ${missFirst && i === 0 ? 'wrong' : 'correct'} answer`);
    await click(h, button); answered++;
    const feedback = must(h, '[data-r-role="why"]', revision(h));
    check(visible(feedback), `${p}: answering did not show feedback`);
    contains(h, current.q.why[lang], `${p}: incorrect ${lang} why feedback`);
    await toggleRetains(h, section, lang, p, true);
    // Engines may lock one answer or permit correction. Neither may award the
    // first-attempt mark after the deliberate miss, and language must not reset it.
    if (missFirst && i === 0) {
      const correct = [...revision(h).querySelectorAll(action('choice'))].find(e => norm(must(h, '[data-r-role="choice-text"]', e).textContent) === plain(current.q.answer));
      if (correct && !correct.disabled) await click(h, correct);
    }
    await click(h, action('next'), revision(h));
    if (i < 9) check(!visible(revision(h).querySelector('[data-r-role="score"]')), `${p}: result appeared before all 10 questions were answered`);
    isolated(h, p);
  }
  eq([...seen].sort(), section.questions.map(q => plain(q.stem)).sort(), `${label}: checkpoint did not cover the exact 10 section questions`);
  const score = must(h, '[data-r-role="score"]', revision(h));
  check(visible(score), `${label}: checkpoint result missing after question 10`);
  eq(norm(score.textContent), missFirst ? '9 / 10' : '10 / 10', `${label}: incorrect first-attempt/reset scoring`);
  check(!visible(revision(h).querySelector('[data-r-role="stem"]')), `${label}: final question remains visible behind checkpoint result`);
  isolated(h, `${label} result`);
}
async function topicTest(term, key) {
  let h;
  try {
    h = await boot();
    const data = content.get(key);
    await enter(h, term, key);
    notes(h, data.sections[0], 'en', `${key}: English default`);
    isolated(h, `${key}: initial entry without count`);
    for (let s = 0; s < 3; s++) {
      if (s > 0) { await click(h, action('home'), revision(h)); active(h, 'screen-home'); await enter(h, term, key); }
      await language(h, 'en');
      const nav = [...revision(h).querySelectorAll('.r-roadmap ' + action('section'))];
      // Direct section navigation is optional; if offered, it must really change
      // notes and checkpoint bank, including non-linear 3 -> 1 -> target jumps.
      if (nav.length) {
        eq(nav.map(e => e.dataset.index).sort(), ['0', '1', '2'], `${key}: section navigation must offer exactly indices 0,1,2`);
        for (const index of [2, 0, s]) {
          await click(h, action('section', `[data-index="${index}"]`), revision(h));
          notes(h, data.sections[index], 'en', `${key}: direct section ${index + 1}`);
        }
      } else {
        // Without direct buttons, walk sections using Next on the notes screen.
        for (let index = 0; index < s; index++) await click(h, action('next'), revision(h));
      }
      const section = data.sections[s], label = `${key} section ${s + 1}`;
      notes(h, section, 'en', label);
      await language(h, 'zh'); notes(h, section, 'zh', label);
      await language(h, 'en'); notes(h, section, 'en', label);
      isolated(h, `${label} bilingual notes`);
      await click(h, action('begin'), revision(h));
      await complete(h, section, `${label} mixed attempt`, true);
      checkpoints++;
      await click(h, action('retry'), revision(h));
      // A retry may go straight to fresh questions or back to the same notes.
      if (!visible(revision(h).querySelector('[data-r-role="stem"]'))) {
        notes(h, section, 'en', `${label} retry notes`);
        await click(h, action('begin'), revision(h));
      }
      await complete(h, section, `${label} clean retry`, false);
      retries++;
      console.log(`PASS ${label}: all 10, 9 / 10 mixed, reset retry 10 / 10, language/state isolation`);
    }
    await click(h, action('home'), revision(h)); active(h, 'screen-home'); isolated(h, `${key}: Home reset`);
    await enter(h, term, key); await language(h, 'en');
    notes(h, data.sections[2], 'en', `${key}: re-entry preserves the last section`);
    eq(norm(must(h, '[data-r-role="score"]', revision(h)).textContent), '10 / 10', `${key}: re-entry preserves completed result`);
    await click(h, action('section', '[data-index="0"]'), revision(h));
    eq(norm(must(h, '[data-r-role="score"]', revision(h)).textContent), '10 / 10', `${key}: earlier result survives navigation`);
    await click(h, action('retry'), revision(h));
    const fresh = question(h, data.sections[0], `${key}: explicit fresh attempt`);
    check(fresh.choices.every(x => !x.disabled), `${key}: retry retained a locked answer`);
    check(!visible(revision(h).querySelector('[data-r-role="why"]')), `${key}: retry retained prior feedback`);
    isolated(h, `${key}: re-entry resumes; explicit retry resets`);
  } finally { h?.dom.window.close(); }
}
async function practiceRoute(term, key, type, count) {
  let h;
  const label = `PRACTICE ${key} ${count == null ? 'without count' : 'with count'}`;
  try {
    h = await boot(); await enter(h, term, key, count); isolated(h, `${label}: before leaving revision`);
    const root = revision(h);
    check(!root.querySelector(action('practice')), `${label}: revision must not launch an exercise`);
    for (let step = 0; step < 3; step++) {
      const buttons = [...root.querySelectorAll('.r-nextsteps button')];
      eq(buttons.length, step < 2 ? 1 : 0, `${label}: show Next step only when there is another section`);
      if (step < 2) {
        eq(buttons[0].dataset.index, String(step+1), `${label}: next step targets the following section`);
        await click(h, buttons[0]);
        active(h, 'screen-revision');
        notes(h, content.get(key).sections[step+1], 'en', `${label}: next step opens notes`);
      }
    }
    await click(h, action('home'), root);
    active(h, 'screen-home');
    if (type !== 'passage' && count == null) {
      active(h, 'screen-home');
      check(must(h, '#btn-start').disabled, `${label}: must not invent a count or start an exercise`);
      check(visible(must(h, '#qcount-section')), `${label}: count selection must be available on Home`);
      eq(must(h, '#topic-grid [aria-pressed="true"]').dataset.topic, key, `${label}: return to Home lost selected topic`);
      isolated(h, `${label}: count chooser`);
      await click(h, '#qcount-group [data-q="10"]');
    }
    await click(h, '#btn-start');
    const screenId = type === 'passage' ? 'screen-passage' : type === 'builder' ? 'screen-builder' : 'screen-builder-rs';
    active(h, screenId);
    eq(h.logs.intervals.size, 1, `${label}: real practice must have exactly one running timer`);
    const timerId = type === 'passage' ? 'passage-timer' : type === 'builder' ? 'builder-timer' : 'rs-timer';
    eq(norm(must(h, `#${timerId}`).textContent), '00:00.00', `${label}: practice timer must start fresh`);
    h.logs.now += 1250; for (const tick of [...h.logs.intervals.values()]) tick();
    eq(norm(must(h, `#${timerId}`).textContent), '00:01.25', `${label}: real practice timer did not advance`);
    if (type === 'passage') {
      eq(must(h, '#screen-passage').dataset.topic, key, `${label}: started wrong passage topic`);
      check(norm(must(h, '#passage-body').textContent).length > 0, `${label}: real practice passage is empty`);
      check(h.d.querySelectorAll('#passage-body select').length > 0, `${label}: real passage answer controls missing`);
    } else if (type === 'builder') {
      check(norm(must(h, '#builder-s1').textContent).length > 0 && h.d.querySelectorAll('#pronoun-chips button').length > 0, `${label}: real Relative Clauses builder did not render`);
      eq(norm(must(h, '#builder-progress').textContent).replace(/\s/g, ''), '1/10', `${label}: builder question count/current position incorrect`);
    } else {
      check(norm(must(h, '#rs-quote').textContent).length > 0 && h.d.querySelectorAll('#rs-frame-chips button').length > 0, `${label}: real Reported Speech builder did not render`);
      eq(norm(must(h, '#rs-progress').textContent).replace(/\s/g, ''), '1/10', `${label}: RS question count/current position incorrect`);
    }
    await click(h, type === 'passage' ? '#passage-quit' : type === 'builder' ? '#builder-quit' : '#rs-quit');
    active(h, 'screen-home'); eq(h.logs.intervals.size, 0, `${label}: quitting real practice leaked timer`);
    console.log(`PASS ${label}: real practice rendered, timer starts/ticks/stops, revision hidden`);
  } finally { h?.dom.window.close(); }
}
async function main() {
  console.log(`Revision-only QA against ${SITE}; jsdom, local files only; ${FILTER ? 'PARTIAL topic filter ' + FILTER : 'full 9-topic coverage'}`);
  validateContent();
  if (!CONTENT_ONLY && !failures.length) {
    for (const [term, key] of TOPICS.filter(t => !FILTER || t[1] === FILTER)) {
      try { await topicTest(term, key); } catch (e) { fail(`RUNTIME ${key}`, e); }
    }
    const routes = [
      ['First Term', 'comparatives-superlatives', 'passage', null],
      ['Second Term', 'relative-clauses', 'builder', null],
      ['Second Term', 'relative-clauses', 'builder', 10],
      ['Second Term', 'reported-speech', 'builder-rs', null],
      ['Second Term', 'reported-speech', 'builder-rs', 10]
    ];
    for (const route of routes.filter(r => !FILTER || r[1] === FILTER)) {
      try { await practiceRoute(...route); } catch (e) { fail(`ROUTE ${route[1]} count=${route[3]}`, e); }
    }
  } else if (!CONTENT_ONLY) console.error('Runtime tests skipped because structural content failures prevent meaningful all-bank coverage.');
  for (const warning of warnings) console.warn(`REVIEW ${warning}`);
  console.log(`\nSUMMARY: ${assertions} assertions; ${tables} reference tables (${supplementalTables} supplemental); ${checkpoints} mixed checkpoints; ${retries} perfect retries; ${answered} answers; ${languageChecks} question/answer language round-trips; ${failures.length} failures; ${warnings.length} editorial review warnings.`);
  if (!CONTENT_ONLY && !FILTER && !failures.length) {
    try { eq(checkpoints, 27, 'Full run must cover all 27 checkpoints'); eq(retries, 27, 'Full run must reset/retry all 27 checkpoints'); eq(answered, 540, 'Full run must answer 270 initial + 270 retry questions'); } catch (e) { fail('COVERAGE', e); }
  }
  if (failures.length) {
    console.error('\nSpecific failures:\n' + failures.map((f, i) => `${i + 1}. ${f}`).join('\n'));
    process.exitCode = 1;
  } else console.log(CONTENT_ONLY ? 'PASS structural checks only (runtime not run).' : FILTER ? 'PASS partial runtime run (not full 9-topic certification).' : 'PASS full revision-only functional/structural QA (manual grammar and translation review still required).');
}
main().catch(e => { console.error(`FATAL: ${e.stack || e}`); process.exitCode = 1; });
