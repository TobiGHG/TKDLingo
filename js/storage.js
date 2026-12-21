/* ==========================================================================
   TKDLingo Web — Exact 1:1 Port of TkdStorage.kt (localStorage + Sanitization)
   ========================================================================== */
(function (global) {
  'use strict';

  const KEY_STATE = 'tkd-v2';
  const KEY_OLD_DONE = 'tkd-done';
  const KEY_THEME = 'tkd-theme';
  const KEY_SOUND = 'tkd-sound';
  const VALID_THEMES = new Set(['auto', 'light', 'dark']);

  function defaultAvatar() {
    return { skinTone: 1, hairStyle: 1, hairColor: 1, eyeStyle: 0, accessory: 0, bgColor: 0 };
  }

  function defaultGame() {
    return {
      xp: 0,
      terms: {},
      lessonsByCat: {},
      nodesDone: {},
      oldDone: {},
      lessonCount: 0,
      okCount: 0,
      totalCount: 0,
      daysXp: {},
      streak: 0,
      lastDay: '',
      achievements: {},
      perfectCombo: 0,
      bestPerfectCombo: 0,
    };
  }

  function clamp(v, minV, maxV) {
    const n = parseInt(v, 10);
    if (isNaN(n)) return minV;
    return Math.max(minV, Math.min(maxV, n));
  }

  function sanitize(state) {
    const rawG = (state && state.game) || defaultGame();
    const cleanCombo = Math.max(0, Number(rawG.perfectCombo) || 0);
    const cleanBest = Math.max(cleanCombo, Math.max(0, Number(rawG.bestPerfectCombo) || 0));
    const g = {
      xp: Math.max(0, Number(rawG.xp) || 0),
      terms: rawG.terms || {},
      lessonsByCat: rawG.lessonsByCat || {},
      nodesDone: rawG.nodesDone || {},
      oldDone: rawG.oldDone || {},
      lessonCount: Math.max(0, Number(rawG.lessonCount) || 0),
      okCount: Math.max(0, Number(rawG.okCount) || 0),
      totalCount: Math.max(0, Number(rawG.totalCount) || 0),
      daysXp: rawG.daysXp || {},
      streak: Math.max(0, Number(rawG.streak) || 0),
      lastDay: String(rawG.lastDay || ''),
      achievements: rawG.achievements || {},
      perfectCombo: cleanCombo,
      bestPerfectCombo: cleanBest,
    };

    let p = null;
    if (state && state.profile && state.profile.name) {
      const rawP = state.profile;
      const name = String(rawP.name).slice(0, 20);
      if (name.length > 0) {
        const migrated = global.TkdData.OLD_BELT_IDS[rawP.belt] || rawP.belt;
        const validBelt = global.TkdData.BELT_LEVELS.some(b => b.id === migrated) ? migrated : '10kup';
        const validDan = clamp(rawP.dan == null ? 1 : rawP.dan, 1, 9);
        const validLearn = global.TkdData.LEARN.some(l => l.id === rawP.learn) ? rawP.learn : 'mix';
        const validSize = global.TkdData.SIZES.includes(Number(rawP.size)) ? Number(rawP.size) : 10;
        const av = rawP.avatar || defaultAvatar();
        p = {
          name,
          belt: validBelt,
          dan: validDan,
          learn: validLearn,
          size: validSize,
          avatar: {
            skinTone: clamp(av.skinTone == null ? 1 : av.skinTone, 0, 5),
            hairStyle: clamp(av.hairStyle == null ? 1 : av.hairStyle, 0, 7),
            hairColor: clamp(av.hairColor == null ? 1 : av.hairColor, 0, 6),
            eyeStyle: clamp(av.eyeStyle == null ? 0 : av.eyeStyle, 0, 3),
            accessory: clamp(av.accessory == null ? 0 : av.accessory, 0, 4),
            bgColor: clamp(av.bgColor == null ? 0 : av.bgColor, 0, 5),
          },
        };
      }
    }
    return { version: 2, profile: p, game: g };
  }

  function toJson(state) {
    const s = sanitize(state);
    const termsJson = {};
    for (const k in s.game.terms) {
      const v = s.game.terms[k];
      termsJson[k] = { b: v.box, d: v.dueMillis, c: v.correct, w: v.wrong };
    }
    return {
      v: 2,
      p: s.profile ? {
        name: s.profile.name,
        belt: s.profile.belt,
        dan: s.profile.dan,
        learn: s.profile.learn,
        size: s.profile.size,
        av: {
          sk: s.profile.avatar.skinTone,
          hs: s.profile.avatar.hairStyle,
          hc: s.profile.avatar.hairColor,
          es: s.profile.avatar.eyeStyle,
          ac: s.profile.avatar.accessory,
          bg: s.profile.avatar.bgColor,
        },
      } : null,
      g: {
        xp: s.game.xp,
        terms: termsJson,
        les: s.game.lessonsByCat,
        nodes: s.game.nodesDone,
        old: s.game.oldDone,
        nl: s.game.lessonCount,
        ok: s.game.okCount,
        tot: s.game.totalCount,
        days: s.game.daysXp,
        streak: s.game.streak,
        last: s.game.lastDay,
        pc: s.game.perfectCombo,
        bpc: s.game.bestPerfectCombo,
        ach: s.game.achievements,
      },
    };
  }

  function fromJson(obj) {
    const pObj = obj && obj.p;
    const profile = pObj ? {
      name: String(pObj.name || ''),
      belt: String(pObj.belt || '10kup'),
      dan: Number(pObj.dan || 1),
      learn: String(pObj.learn || 'mix'),
      size: Number(pObj.size || 10),
      avatar: pObj.av ? {
        skinTone: pObj.av.sk,
        hairStyle: pObj.av.hs,
        hairColor: pObj.av.hc,
        eyeStyle: pObj.av.es,
        accessory: pObj.av.ac,
        bgColor: pObj.av.bg,
      } : defaultAvatar(),
    } : null;

    const gObj = obj && obj.g;
    const terms = {};
    if (gObj && gObj.terms) {
      for (const k in gObj.terms) {
        const it = gObj.terms[k];
        if (it) {
          terms[k] = {
            box: Number(it.b || 0),
            dueMillis: Number(it.d || 0),
            correct: Number(it.c || 0),
            wrong: Number(it.w || 0),
          };
        }
      }
    }
    const game = gObj ? {
      xp: Number(gObj.xp || 0),
      terms,
      lessonsByCat: gObj.les || {},
      nodesDone: gObj.nodes || {},
      oldDone: gObj.old || {},
      lessonCount: Number(gObj.nl || 0),
      okCount: Number(gObj.ok || 0),
      totalCount: Number(gObj.tot || 0),
      daysXp: gObj.days || {},
      streak: Number(gObj.streak || 0),
      lastDay: String(gObj.last || ''),
      achievements: gObj.ach || {},
      perfectCombo: Number(gObj.pc || 0),
      bestPerfectCombo: Number(gObj.bpc || 0),
    } : defaultGame();

    return sanitize({ version: 2, profile, game });
  }

  function safeGet(key) {
    try { return global.localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(key, val) {
    try { global.localStorage.setItem(key, val); } catch (_) {}
  }

  function loadState() {
    const raw = safeGet(KEY_STATE);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.v === 2) return fromJson(parsed);
      } catch (_) {}
    }
    const oldMap = {};
    const oldRaw = safeGet(KEY_OLD_DONE);
    if (oldRaw) {
      try {
        const obj = JSON.parse(oldRaw);
        for (const k in obj) {
          if (obj[k]) oldMap[k] = 1;
        }
      } catch (_) {}
    }
    return sanitize({ version: 2, profile: null, game: { ...defaultGame(), oldDone: oldMap } });
  }

  function saveState(state) {
    safeSet(KEY_STATE, JSON.stringify(toJson(state)));
  }

  function loadThemePref() {
    const v = safeGet(KEY_THEME);
    return VALID_THEMES.has(v) ? v : 'auto';
  }

  function saveThemePref(pref) {
    safeSet(KEY_THEME, VALID_THEMES.has(pref) ? pref : 'auto');
  }

  function loadSoundEnabled() {
    const v = safeGet(KEY_SOUND);
    if (v === null) return true;
    return v !== 'false' && v !== '0';
  }

  function saveSoundEnabled(enabled) {
    safeSet(KEY_SOUND, enabled ? 'true' : 'false');
  }

  global.TkdStorage = {
    defaultAvatar, defaultGame, sanitize, toJson, fromJson,
    loadState, saveState, loadThemePref, saveThemePref,
    loadSoundEnabled, saveSoundEnabled,
  };
})(window);
