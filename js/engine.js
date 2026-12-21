/* ==========================================================================
   TKDLingo Web — Exact 1:1 Port of TkdEngine.kt
   ========================================================================== */
(function (global) {
  'use strict';

  const NAME_REGEX = /^[\p{L}\p{N} _.'-]{2,20}$/u;
  const COMBINING_MARKS = /[\u0300-\u036f]/g;
  const NON_ALNUM = /[^a-z0-9]/g;
  const DIGITS_ONLY = /^\d+$/;
  const WHITESPACE = /\s+/;

  const PRAISE_WORDS = ['Richtig', 'Stark', 'Sauber', 'Perfekt', 'Genau so'];

  function p2(n) {
    return String(n).padStart(2, '0');
  }

  function todayString(dateObj) {
    const d = dateObj || new Date();
    return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  }

  function parseDateUtcMillis(s) {
    const parts = String(s || '').split('-');
    if (parts.length !== 3) return null;
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    const d = parseInt(parts[2], 10);
    if (isNaN(y) || isNaN(m) || isNaN(d)) return null;
    return Date.UTC(y, m - 1, d, 0, 0, 0);
  }

  function dayDiff(a, b) {
    const msA = parseDateUtcMillis(a);
    const msB = parseDateUtcMillis(b);
    if (msA === null || msB === null) return 9999;
    return Math.round((msA - msB) / 86400000);
  }

  function streakNow(game, today) {
    const td = today || todayString();
    if (game && game.lastDay && dayDiff(td, game.lastDay) <= 1) {
      return game.streak || 0;
    }
    return 0;
  }

  function todayXp(game, today) {
    const td = today || todayString();
    return (game && game.daysXp && game.daysXp[td]) || 0;
  }

  function formatDuration(ms) {
    const s = Math.max(1, Math.round(ms / 1000));
    const m = Math.floor(s / 60);
    return m > 0 ? m + ':' + p2(s % 60) : s + ' Sek.';
  }

  function cleanName(raw) {
    return String(raw || '').trim().replace(/\s+/g, ' ');
  }

  function isValidName(raw) {
    return NAME_REGEX.test(cleanName(raw));
  }

  function alts(list) {
    return (list || []).map(x => String(x).trim()).filter(Boolean);
  }

  function fieldValues(term, isTkd) {
    return alts(isTkd ? term.tkd : term.de);
  }

  function isAnswerTkd(q) { return !q.dirToDe; }
  function isPromptTkd(q) { return !!q.dirToDe; }
  function promptText(q) { return fieldValues(q.term, isPromptTkd(q))[0] || ''; }
  function primaryAnswer(q) { return fieldValues(q.term, isAnswerTkd(q))[0] || ''; }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(COMBINING_MARKS, '')
      .replace(/ß/g, 'ss')
      .replace(NON_ALNUM, '');
  }

  function lev(a, b) {
    const d = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) d[j] = j;
    for (let i = 1; i <= a.length; i++) {
      let prev = d[0];
      d[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const temp = d[j];
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + cost);
        prev = temp;
      }
    }
    return d[b.length];
  }

  function dlev(a, b) {
    const n = a.length;
    const m = b.length;
    const dp = Array.from({ length: n + 1 }, (_, i) =>
      Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
    );
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        const c = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          v = Math.min(v, dp[i - 2][j - 2] + 1);
        }
        dp[i][j] = v;
      }
    }
    return dp[n][m];
  }

  function tol(m, v) {
    if (DIGITS_ONLY.test(m) || m.length <= 1) return 0;
    const n = m.length;
    const base = n <= 5 ? 1 : n <= 9 ? 2 : n <= 15 ? 3 : 4;
    if (v && v.length > n) return Math.max(base, n <= 5 ? 2 : base);
    return base;
  }

  function equiv(q) {
    const promptTkd = isPromptTkd(q);
    const pn = new Set(fieldValues(q.term, promptTkd).map(norm));
    return global.TkdData.TERMS.filter(x =>
      x === q.term || (x.cat === q.term.cat && fieldValues(x, promptTkd).some(v => pn.has(norm(v))))
    );
  }

  function ansText(q) {
    const ansTkd = isAnswerTkd(q);
    const seen = new Set();
    const out = [];
    for (const item of equiv(q)) {
      const s = fieldValues(item, ansTkd).join(' / ');
      if (!seen.has(s)) {
        seen.add(s);
        out.push(s);
      }
    }
    return out.join('  oder  ');
  }

  function judge(q, input) {
    const ansTkd = isAnswerTkd(q);
    const v = norm(input);
    const eq = equiv(q);
    const mine = [];
    for (const item of eq) for (const val of fieldValues(item, ansTkd)) mine.push(norm(val));
    if (!v) return 'WRONG';
    if (mine.includes(v)) return 'EXACT';

    const mineSet = new Set(mine);
    const eqSet = new Set(eq);
    let dO = 99;
    for (const x of global.TkdData.TERMS) {
      if (eqSet.has(x) || x.cat !== q.term.cat) continue;
      for (const fv of fieldValues(x, ansTkd)) {
        const nf = norm(fv);
        if (mineSet.has(nf)) continue;
        const d = dlev(v, nf);
        if (d < dO) dO = d;
      }
    }
    if (dO === 0) return 'WRONG';

    const isClose = mine.some(m => {
      const d = dlev(v, m);
      const t = tol(m, v);
      return d <= t && (d < dO || (v.length > m.length && d === 1));
    });
    return isClose ? 'CLOSE' : 'WRONG';
  }

  function units(s) {
    const out = [];
    for (let i = 0; i < s.length; i++) {
      const ns = norm(s[i]);
      for (let k = 0; k < ns.length; k++) {
        out.push({ k: ns[k], origIndex: i });
      }
    }
    return out;
  }

  function bestAlt(q, input) {
    const ansTkd = isAnswerTkd(q);
    const v = norm(input);
    let best = '';
    let bestD = Infinity;
    for (const item of equiv(q)) {
      for (const x of fieldValues(item, ansTkd)) {
        const d = lev(v, norm(x));
        if (d < bestD) {
          bestD = d;
          best = x;
        }
      }
    }
    return { alt: best, distance: bestD };
  }

  function spell(input, target) {
    const aUnits = units(input);
    const bUnits = units(target);
    const n = aUnits.length;
    const m = bUnits.length;
    const dp = Array.from({ length: n + 1 }, (_, i) =>
      Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
    );
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        const cost = aUnits[i - 1].k === bUnits[j - 1].k ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }

    const ops = [];
    let i = n;
    let j = m;
    while (i > 0 || j > 0) {
      const diagCost = i > 0 && j > 0 && aUnits[i - 1].k === bUnits[j - 1].k ? 0 : 1;
      if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + diagCost) {
        ops.push({ type: diagCost === 0 ? 'EQ' : 'SUB', a: aUnits[i - 1], b: bUnits[j - 1] });
        i--;
        j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
        ops.push({ type: 'DEL', a: aUnits[i - 1] });
        i--;
      } else {
        ops.push({ type: 'INS', b: bUnits[j - 1] });
        j--;
      }
    }
    ops.reverse();

    const ci = new Array(input.length).fill('NORMAL');
    const ct = new Array(target.length).fill('NORMAL');
    const miss = {};
    let last = -1;
    let sel = null;
    let hasSub = false;
    let hasIns = false;
    let hasDel = false;

    for (const op of ops) {
      if (op.a) last = op.a.origIndex;
      if (op.type === 'EQ') continue;
      if (op.type === 'SUB') {
        hasSub = true;
        ci[op.a.origIndex] = 'BAD';
        ct[op.b.origIndex] = 'FIX';
        if (!sel) sel = [op.a.origIndex, op.a.origIndex + 1];
      } else if (op.type === 'DEL') {
        hasDel = true;
        ci[op.a.origIndex] = 'EXTRA';
        if (!sel) sel = [op.a.origIndex, op.a.origIndex + 1];
      } else if (op.type === 'INS') {
        hasIns = true;
        const pos = last + 1;
        miss[pos] = (miss[pos] || 0) + 1;
        ct[op.b.origIndex] = 'FIX';
        if (!sel) sel = [pos, pos];
      }
    }

    const inputTokens = [];
    for (let idx = 0; idx <= input.length; idx++) {
      const mc = miss[idx] || 0;
      for (let k = 0; k < mc; k++) inputTokens.push({ text: '', kind: 'MISS' });
      if (idx < input.length) inputTokens.push({ text: input[idx], kind: ci[idx] });
    }
    const solutionTokens = [];
    for (let idx = 0; idx < target.length; idx++) {
      solutionTokens.push({ text: target[idx], kind: ct[idx] });
    }
    const finalSel = sel || [input.length, input.length];
    const errorCount = ops.filter(op => op.type !== 'EQ').length;

    return {
      inputTokens,
      solutionTokens,
      selStart: finalSel[0],
      selEnd: finalSel[1],
      errorCount,
      hasSub,
      hasIns,
      hasDel,
    };
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function orderDirections(term) {
    const dirs = [];
    if (fieldValues(term, true)[0].split(WHITESPACE).length > 1) dirs.push(false);
    if (fieldValues(term, false)[0].split(WHITESPACE).length > 1) dirs.push(true);
    return dirs;
  }

  function makeQuestion(term, tier, learnPref, avoid) {
    const orderDirs = orderDirections(term);
    const wc = learnPref === 'type' ? 0 : learnPref === 'choice' ? 4 : tier < 4 ? 2 : 1;
    const wt = learnPref === 'choice' ? 0 : learnPref === 'type' ? 4 : tier < 4 ? 4 : 5;
    const wo = orderDirs.length > 0 ? 3 : 0;

    const opts = [];
    for (let i = 0; i < wc; i++) opts.push('CHOICE');
    for (let i = 0; i < wt; i++) opts.push('TYPE');
    for (let i = 0; i < wo; i++) opts.push('ORDER');
    if (!opts.length) opts.push('CHOICE');

    const filtered = avoid && opts.some(x => x !== avoid) ? opts.filter(x => x !== avoid) : opts;
    const picked = filtered[Math.floor(Math.random() * filtered.length)];
    const dirToDe = picked === 'ORDER' && orderDirs.length
      ? orderDirs[Math.floor(Math.random() * orderDirs.length)]
      : Math.random() < 0.5;
    return { term, dirToDe, type: picked, retry: false };
  }

  function buildLessonQuestions(terms, tier, learnPref) {
    const n = terms.length;
    if (n === 0) return [];

    const multiIndices = shuffle(
      terms.map((_, i) => i).filter(i => orderDirections(terms[i]).length > 0)
    );
    const desiredOrder = multiIndices.length === 0
      ? 0
      : n < 3
        ? Math.min(multiIndices.length, 1)
        : Math.min(multiIndices.length, Math.max(1, Math.round(n * 0.35)));

    let desiredChoice;
    if (learnPref === 'type') {
      desiredChoice = 0;
    } else if (learnPref === 'choice') {
      desiredChoice = n - desiredOrder;
    } else {
      const ratio = tier < 2 ? 0.25 : tier < 4 ? 0.20 : 0.15;
      const raw = Math.round(n * ratio);
      const minChoice = n >= 4 ? 1 : 0;
      const maxChoice = Math.max(minChoice, Math.floor((n - desiredOrder) / 2));
      desiredChoice = Math.max(minChoice, Math.min(maxChoice, raw));
    }

    const orderSet = new Set(multiIndices.slice(0, desiredOrder));
    const remaining = shuffle(terms.map((_, i) => i).filter(i => !orderSet.has(i)));
    const choiceSet = new Set(remaining.slice(0, desiredChoice));

    const assigned = terms.map((term, idx) => {
      if (orderSet.has(idx)) {
        const dirs = orderDirections(term);
        return { term, dirToDe: dirs[Math.floor(Math.random() * dirs.length)], type: 'ORDER', retry: false };
      }
      if (choiceSet.has(idx)) {
        return { term, dirToDe: Math.random() < 0.5, type: 'CHOICE', retry: false };
      }
      return {
        term,
        dirToDe: Math.random() < 0.5,
        type: learnPref === 'choice' ? 'CHOICE' : 'TYPE',
        retry: false,
      };
    });

    const pool = shuffle(assigned);
    const result = [];
    while (pool.length) {
      const prevType = result.length ? result[result.length - 1].type : null;
      const pickIdx = pool.findIndex(q => q.type !== prevType);
      result.push(pool.splice(pickIdx >= 0 ? pickIdx : 0, 1)[0]);
    }
    return result;
  }

  function pickTerms(pool, count, game, nowMillis) {
    const now = nowMillis || Date.now();
    const map = (game && game.terms) || {};
    function score(t) {
      const r = map[t.key];
      if (!r) return 0.5;
      return r.dueMillis <= now ? -1.0 + r.box * 0.1 : 2.0 + r.box;
    }
    return shuffle(pool)
      .sort((a, b) => score(a) - score(b))
      .slice(0, count);
  }

  function distract(q, count, rank, splitWords) {
    const ansTkd = isAnswerTkd(q);
    const eq = equiv(q);
    const eqSet = new Set(eq);
    const seen = new Set();
    for (const item of eq) for (const v of fieldValues(item, ansTkd)) seen.add(norm(v));
    if (splitWords) {
      for (const w of fieldValues(q.term, ansTkd)[0].split(WHITESPACE)) seen.add(norm(w));
    }

    function bucket(pred) {
      return shuffle(global.TkdData.TERMS.filter(x => !eqSet.has(x) && pred(x)));
    }
    const ordered = [
      ...bucket(x => x.cat === q.term.cat && global.TkdData.fits(x, rank)),
      ...bucket(x => x.cat === q.term.cat && !global.TkdData.fits(x, rank)),
      ...bucket(x => x.cat !== q.term.cat && global.TkdData.fits(x, rank)),
      ...bucket(x => x.cat !== q.term.cat && !global.TkdData.fits(x, rank)),
    ];

    const out = [];
    for (const x of ordered) {
      const firstVal = fieldValues(x, ansTkd)[0];
      const cands = splitWords ? firstVal.split(WHITESPACE) : [firstVal];
      for (const v of cands) {
        const k = norm(v);
        if (!k || seen.has(k)) continue;
        seen.add(k);
        out.push(v);
        if (out.length >= count) return out;
      }
    }
    return out;
  }

  function applySrs(game, term, ok, isRetry, nowMillis) {
    const now = nowMillis || Date.now();
    const key = term.key;
    const prev = (game.terms && game.terms[key]) || { box: 0, dueMillis: 0, correct: 0, wrong: 0 };
    let updated;
    if (ok) {
      const newBox = !isRetry ? Math.min(5, prev.box + 1) : prev.box;
      updated = {
        box: newBox,
        correct: prev.correct + 1,
        wrong: prev.wrong,
        dueMillis: now + global.TkdData.SRS_DAYS[newBox] * 86400000,
      };
    } else {
      updated = {
        box: 0,
        correct: prev.correct,
        wrong: prev.wrong + 1,
        dueMillis: now + global.TkdData.SRS_DAYS[0] * 86400000,
      };
    }
    return {
      ...game,
      terms: { ...(game.terms || {}), [key]: updated },
      totalCount: (game.totalCount || 0) + 1,
      okCount: ok ? (game.okCount || 0) + 1 : (game.okCount || 0),
    };
  }

  function shouldShowWrongSpellingDiff(judgeResult, best) {
    const threshold = Math.max(2, Math.ceil(norm(best.alt).length / 3));
    return judgeResult === 'CLOSE' || best.distance <= threshold;
  }

  function pctRound(num, den) {
    if (den <= 0) return 0;
    return Math.round((num / den) * 100);
  }

  global.TkdEngine = {
    NAME_REGEX, PRAISE_WORDS, p2, todayString, dayDiff, streakNow, todayXp,
    formatDuration, cleanName, isValidName, alts, fieldValues, isAnswerTkd, isPromptTkd,
    promptText, primaryAnswer, norm, lev, dlev, tol, equiv, ansText, judge,
    bestAlt, spell, shuffle, orderDirections, makeQuestion, buildLessonQuestions,
    pickTerms, distract, applySrs, shouldShowWrongSpellingDiff, pctRound,
  };
})(window);
