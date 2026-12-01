/* Topic revision: isolated from challenge marks, timers and browser storage. */
(() => {
  'use strict';
  const root = document.getElementById('screen-revision');
  if (!root) return;
  const t = (en, zh) => language === 'zh' ? zh : en;
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const text = field => esc(field[language]);
  const pad = n => String(n).padStart(2, '0');
  // Use the reader's release token for its lazy-loaded topic files, including on project Pages.
  const assetQuery = document.currentScript?.src ? new URL(document.currentScript.src).search : '';
  const bank = new Map();
  const sessions = new Map();
  let language = 'en', active = null, guide = null, session = null, ticket = 0;
  const state = () => session.sections[session.index];
  const section = () => guide.sections[session.index];
  const btn = (action, label, cls = '', attrs = '') => `<button type="button" class="r-btn ${cls}" data-r-action="${action}" ${attrs}>${label}</button>`;
  function moveFocus(selector, scroll = true) {
    const el = root.querySelector(selector);
    if (!el) return;
    el.focus({preventScroll: true});
    if (scroll && el.scrollIntoView) el.scrollIntoView({block: 'nearest', behavior:'instant'});
  }
  function attempt(questions) {
    const order = questions.map(q => {
      const a = q.choices.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    });
    return {at: 0, picks: [], order, mode: 'ready'};
  }
  function usable(data, key) {
    const pair = p => p && typeof p.en === 'string' && typeof p.zh === 'string';
    const tablePair = p => pair(p) && p.en.trim().length > 0 && p.zh.trim().length > 0;
    const validTable = (table, captionRequired = false) => table &&
      (captionRequired || table.caption !== undefined ? tablePair(table.caption) : true) &&
      Array.isArray(table.headers) && table.headers.length === 2 && table.headers.every(tablePair) &&
      Array.isArray(table.rows) && table.rows.length >= 2 && table.rows.length <= 4 &&
      table.rows.every(row => Array.isArray(row) && row.length === 2 && row.every(tablePair));
    const p = data?.pattern;
    const validPattern = !p || (pair(p.formula) && pair(p.note) && Array.isArray(p.example) && p.example.length === 3 && p.example.every(part => typeof part === 'string'));
    return data?.key === key && validPattern && pair(data.title) && Array.isArray(data.sections) && data.sections.length === 3 && data.sections.every(s =>
      pair(s.title) && pair(s.rule) && Array.isArray(s.examples) && s.examples.length && s.examples.every(x => typeof x.sentence === 'string' && pair(x.note)) &&
      (s.table == null || validTable(s.table)) &&
      (s.extraTables === undefined || (Array.isArray(s.extraTables) && s.extraTables.length <= 2 && s.extraTables.every(table => validTable(table, true)))) &&
      Array.isArray(s.questions) && s.questions.length === 10 && s.questions.every(q => typeof q.stem === 'string' && Array.isArray(q.choices) && q.choices.length === 3 && q.choices.every(x => typeof x === 'string') && new Set(q.choices).size === 3 && q.choices.includes(q.answer) && pair(q.why)));
  }
  async function open(context) {
    if (!/^[a-z0-9-]+$/.test(context.key)) return;
    const id = ++ticket;
    active = context; guide = null; session = null;
    root.lang = language === 'zh' ? 'zh-Hant' : 'en';
    root.setAttribute('aria-label',t('Topic revision','課題溫習'));
    root.setAttribute('aria-busy','true');
    root.innerHTML = `<div class="r-load"><p role="status" tabindex="-1" id="r-loading">${t('Opening revision notes…','正在開啟溫習筆記……')}</p>${btn('home',t('Back to topics','返回課題'))}</div>`;
    moveFocus('#r-loading', false);
    try {
      let data = bank.get(context.key);
      if (!data) {
        const res = await fetch(`revision/topics/${encodeURIComponent(context.key)}.json${assetQuery}`);
        if (!res.ok) throw new Error('Topic unavailable');
        data = await res.json();
        if (!usable(data,context.key)) throw new Error('Invalid topic');
        bank.set(context.key, data);
      }
      if (id !== ticket) return;
      guide = data;
      if (!sessions.has(context.key)) sessions.set(context.key, {index:0, sections:guide.sections.map(s => attempt(s.questions))});
      session = sessions.get(context.key);
      render(); moveFocus('#r-title', false);
    } catch (_) {
      if (id !== ticket) return;
      bank.delete(context.key); sessions.delete(context.key); guide = null; session = null;
      root.innerHTML = `<div class="r-load"><h1 tabindex="-1" id="r-title">${t('Notes could not load','未能載入筆記')}</h1><p>${t('Check your connection and try again.','請檢查網絡連線，然後再試一次。')}</p>${btn('reload',t('Try again','再試一次'),'r-primary')} ${btn('home',t('Back to topics','返回課題'))}</div>`; moveFocus('#r-title', false);
    } finally { if (id === ticket) root.removeAttribute('aria-busy'); }
  }
  function badge() {
    const done = session.sections.filter(q => q.mode === 'done').length;
    return t(`${done} of ${guide.sections.length} checkpoints complete`,`已完成 ${done} / ${guide.sections.length} 個小練習`);
  }
  function langButton(code, label) {
    return btn('language',label,'r-language-key',`data-lang="${code}" lang="${code === 'zh' ? 'zh-Hant' : 'en'}" aria-pressed="${language === code}"`);
  }
  function roadmap() {
    return guide.sections.map((step, i) => {
      const s = session.sections[i], done = s.mode === 'done', current = i === session.index;
      const status = done ? t('Complete','已完成') : s.mode === 'active' ? t('In progress','進行中') : '';
      return btn('section', `<span class="r-num">${done ? '✓' : pad(i+1)}</span><span><span class="r-nav-name">${text(step.title)}</span>${status ? `<small>${status}</small>` : ''}</span>`, 'r-step', `data-index="${i}" aria-current="${current ? 'step' : 'false'}"`);
    }).join('');
  }
  function tableHTML(table) {
    if (!table) return '';
    const captioned = table.caption !== undefined;
    return `<table class="r-table${captioned ? ' r-table-captioned' : ''}"><caption class="${captioned ? 'r-table-caption' : 'r-sr'}">${captioned ? text(table.caption) : t('Quick reference','重點對照')}</caption><thead><tr>${table.headers.map(h => `<th scope="col">${text(h)}</th>`).join('')}</tr></thead><tbody>${table.rows.map(row => `<tr>${row.map(cell => `<td>${text(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function patternHTML(pattern) {
    if (!pattern) return '';
    const [before, verbs, after] = pattern.example.map(esc);
    return `<div class="r-pattern"><p class="r-kicker">${t('KEY PATTERN','重點句式')}</p>
      <p class="r-pattern-form"><strong>${text(pattern.formula)}</strong></p>
      <p lang="en">${before}<b>${verbs}</b>${after}</p><p class="r-pattern-note">${text(pattern.note)}</p></div>`;
  }
  function notes() {
    const s = section();
    return `<article class="r-paper" aria-labelledby="r-section-title"><p class="r-kicker">${t('STEP','步驟')} ${pad(session.index + 1)} / ${pad(guide.sections.length)}</p><h2 id="r-section-title" tabindex="-1">${text(s.title)}</h2>${patternHTML(guide.pattern)}<p class="r-rule">${text(s.rule)}</p>${[s.table, ...(s.extraTables || [])].map(tableHTML).join('')}<div class="r-examples"><h3>${t(s.examples.length === 1 ? 'Worked example' : 'Worked examples','例句解析')}</h3>${s.examples.map(x => `<div class="r-example"><p class="r-sentence" lang="en">${esc(x.sentence)}</p><p class="r-example-note">${text(x.note)}</p></div>`).join('')}</div></article>`;
  }
  function checkIntro() {
    const total = section().questions.length;
    return `<h3 id="r-check-title" tabindex="-1">${t('Check your understanding','檢查你學會了多少')}</h3><p class="r-muted">${t(`${total} short questions, one at a time. No timer. Each answer comes with a reason.`,`${total} 道小題目，每次一題，不設時限。作答後可查看原因。`)}</p>${btn('begin',t('Start checkpoint →','開始小練習 →'),'r-primary')}`;
  }
  function activeQuestion() {
    const s = state(), qs = section().questions, q = qs[s.at], pick = s.picks[s.at], checked = pick !== undefined;
    const correct = pick === q.answer;
    const choices = s.order[s.at].map((choice,i) => {
      let cls = 'r-choice', tag = '';
      if (checked && choice === q.answer) {cls += ' is-right'; tag = t('Correct answer','正確答案');}
      else if (checked && choice === pick) {cls += ' is-wrong'; tag = t('Your answer','你的答案');}
      return btn('choice', `<span class="r-letter" aria-hidden="true">${String.fromCharCode(65+i)}</span><span data-r-role="choice-text" lang="en">${esc(choice)}</span>${tag ? `<small>${tag}</small>` : ''}`,cls,`data-index="${i}"${checked ? ' disabled' : ''}`);
    }).join('');
    return `<div class="r-statusline"><span>${t(`Question ${s.at + 1} of ${qs.length}`,`第 ${s.at + 1} 題，共 ${qs.length} 題`)}</span><progress value="${s.picks.length}" max="${qs.length}" aria-label="${t('Answers checked','已核對的答案')}"></progress></div><h3 lang="en" data-r-role="stem" id="r-check-title" tabindex="-1">${esc(q.stem)}</h3><div class="r-choices" role="group" aria-labelledby="r-check-title">${choices}</div>${checked ? `<div class="r-feedback ${correct?'is-right':'is-wrong'}" tabindex="-1" id="r-feedback"><strong>${correct ? t('Correct.','答對了。') : t('Not quite.','再看清楚。')}</strong> ${correct ? '' : `${t('Correct answer:','正確答案：')} <b lang="en">${esc(q.answer)}</b> `}<span data-r-role="why">${text(q.why)}</span></div>${btn('next',s.at===qs.length-1?t('See my result →','查看結果 →'):t('Next question →','下一題 →'),'r-primary')}` : ''}`;
  }
  function result() {
    const s = state(), qs = section().questions, missed = qs.map((q,i)=>({q,i})).filter(({q,i})=>s.picks[i]!==q.answer);
    return `<h3 id="r-check-title" tabindex="-1">${t('Checkpoint complete','已完成小練習')}</h3><div class="r-result"><strong data-r-role="score">${qs.length-missed.length} / ${qs.length}</strong><p>${missed.length ? t('Look back at the items below. You can try this section again or carry on.','看看以下答錯的題目。你可以再試一次，也可以繼續溫習。') : t('You got every answer right. Ready for the next step?','全部答對了！準備好繼續嗎？')}</p></div>${missed.length ? `<details class="r-review"><summary>${t(`Review ${missed.length} missed ${missed.length===1?'question':'questions'}`,`重溫 ${missed.length} 道錯題`)}</summary><ol>${missed.map(({q,i})=>`<li value="${i+1}"><b lang="en">${esc(q.stem)}</b><p>${t('Your answer:','你的答案：')} <span lang="en">${esc(s.picks[i])}</span></p><p>${t('Correct answer:','正確答案：')} <strong lang="en">${esc(q.answer)}</strong></p><p>${text(q.why)}</p></li>`).join('')}</ol></details>`:''}${btn('retry',t('Try this checkpoint again','再做這個小練習'),'r-secondary')}`;
  }
  function render() {
    const s = state(), end = session.index === guide.sections.length - 1;
    root.lang = language === 'zh' ? 'zh-Hant' : 'en';
    root.setAttribute('aria-label',t('Topic revision','課題溫習'));
    const term = active.term === 'First Term' ? t('First Term','上學期') : t('Second Term','下學期');
    const nextStep = end ? '' : `<div class="r-nextsteps">${btn('section', t('Next step →','下一步 →'), s.mode === 'done' ? 'r-primary' : 'r-secondary', `data-index="${session.index + 1}"`)}</div>`;
    root.innerHTML = `<div class="r-toolbar">${btn('home',t('← Back to topics','← 返回課題'),'r-back')}<div class="r-langs" role="group" aria-label="${t('Notes language','筆記語言')}">${langButton('en','English')}${langButton('zh','繁體中文')}</div></div><header class="r-hero"><div><p class="r-kicker">${t('REVISION NOTES','溫習筆記')} <span> / </span> ${term}</p><h1 id="r-title" tabindex="-1">${text(guide.title)}</h1><p>${t('Read a step, try its checkpoint, then move on when you are ready.','先閱讀一個步驟，再試做小練習。準備好便可繼續。')}</p></div><img src="assets/${esc(active.key)}.webp" alt="" width="240" height="160"></header><div class="r-layout"><nav class="r-rail" aria-label="${t('Revision steps','溫習步驟')}"><h2 class="r-kicker">${t('YOUR STEPS','溫習步驟')}</h2><div class="r-roadmap">${roadmap()}</div><p class="r-count">${badge()}</p></nav><div class="r-reading">${notes()}<section class="r-check" aria-labelledby="r-check-title"><p class="r-kicker">${t('SECTION CHECKPOINT','本節小練習')}</p>${s.mode==='ready' ? checkIntro() : s.mode==='active' ? activeQuestion() : result()}</section>${nextStep}</div></div>`;
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button[data-r-action]');
    if (!b || b.disabled || !active) return;
    const a = b.dataset.rAction, i = Number(b.dataset.index);
    if (a === 'home') { const callback = active.home; ++ticket; root.removeAttribute('aria-busy'); active = null; guide=null; session=null; callback(); return; }
    if (a === 'reload') { open(active); return; }
    if (!guide || !session) return;
    if (a === 'language') {
      if (b.dataset.lang === language) return;
      const reviewOpen = root.querySelector('.r-review')?.open;
      language = b.dataset.lang === 'zh' ? 'zh' : 'en'; render();
      if (reviewOpen && root.querySelector('.r-review')) root.querySelector('.r-review').open = true;
      moveFocus(`[data-r-action="language"][data-lang="${language}"]`, false); return;
    }
    if (a === 'section' && Number.isInteger(i) && guide.sections[i]) {
      session.index = i; render(); moveFocus('#r-section-title'); return;
    }
    const s = state(), qs = section().questions;
    if ((a === 'begin' && s.mode === 'ready') || (a === 'retry' && s.mode === 'done')) {
      if (a === 'retry') session.sections[session.index] = attempt(qs);
      state().mode = 'active'; render(); moveFocus('#r-check-title'); return;
    }
    if (s.mode !== 'active') return;
    if (a === 'choice' && s.picks[s.at] === undefined && Number.isInteger(i) && s.order[s.at][i] !== undefined) {
      s.picks[s.at] = s.order[s.at][i]; render(); moveFocus('#r-feedback'); return;
    }
    if (a === 'next' && s.picks[s.at] !== undefined) {
      if (s.at === qs.length - 1) s.mode = 'done'; else s.at++;
      render(); moveFocus('#r-check-title');
    }
  });
  window.KSLORevision = Object.freeze({open});
})();
