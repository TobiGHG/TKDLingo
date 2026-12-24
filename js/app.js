/* ==========================================================================
   TKDLingo Web — Central App Controller, Router, Modals, Theme & iOS Support
   Exact 1:1 port of TkdAppController.kt & TkdApp.kt
   ========================================================================== */
(function (global) {
  'use strict';

  const V = global.TkdVectors;
  const esc = V.esc;
  const NAV_SCREENS = new Set(['HOME', 'TRAIN', 'VOCAB', 'FACTS', 'PROFILE']);
  const NAV_ITEMS = [
    { id: 'HOME', label: 'Lernen', icon: 'navHome' },
    { id: 'TRAIN', label: 'Üben', icon: 'navTrain' },
    { id: 'VOCAB', label: 'Vokabeln', icon: 'navVocab' },
    { id: 'FACTS', label: 'Facts', icon: 'navFacts' },
    { id: 'PROFILE', label: 'Profil', icon: 'navProfile' },
  ];

  const mqlDark = global.matchMedia ? global.matchMedia('(prefers-color-scheme: dark)') : { matches: false };

  const ctrl = {
    appState: global.TkdStorage.loadState(),
    themePref: global.TkdStorage.loadThemePref(),
    soundEnabled: global.TkdStorage.loadSoundEnabled(),
    currentScreen: 'HOME',
    onboarding: {
      step: 1, name: '', belt: '10kup', dan: 1, learn: 'mix', size: 10,
      avatar: global.TkdStorage.defaultAvatar(), error: '',
    },
    activeLesson: null,
    resultSummary: null,
    selectedPathNodeId: null,
    trainSubTab: 'QUIZ',
    selectedFactId: null,
    selectedFormId: null,
    viewerStepIndex: 0,
    vocabState: { query: '', onlyMyBelt: true, selectedCat: 'Alle' },
    formsSearchState: { query: '' },
    factsState: { query: '', selectedCat: 'Alle' },
    _resetHomeScroll: false,
    _homeScrollTop: 0,
    _renderedScreen: null,
    _renderedShowNav: null,
    _toastTimer: null,
    _modalOpen: false,
    _viewerStepFn: null,

    init() {
      global.TkdSound.enabled = this.soundEnabled;
      this.currentScreen = this.appState.profile ? 'HOME' : 'ONBOARDING';
      this.applyTheme();
      if (mqlDark && mqlDark.addEventListener) {
        mqlDark.addEventListener('change', () => {
          if (this.themePref === 'auto') { this.applyTheme(); this.render(); }
        });
      }
      this.wireGlobalEvents();
      this.registerServiceWorker();
      this.render();
      global.TkdScreensCore.runBootSplash(() => {});
    },

    isDark() {
      if (this.themePref === 'dark') return true;
      if (this.themePref === 'light') return false;
      return !!(mqlDark && mqlDark.matches);
    },

    applyTheme() {
      const dark = this.isDark();
      document.documentElement.classList.toggle('dark', dark);
      const meta = document.getElementById('meta-theme-color');
      if (meta) meta.setAttribute('content', dark ? '#131F24' : '#FFFFFF');
    },

    profileOrDefault() {
      return this.appState.profile || {
        name: '', belt: '10kup', dan: 1, learn: 'mix', size: 10,
        avatar: global.TkdStorage.defaultAvatar(),
      };
    },

    currentRank() {
      const p = this.profileOrDefault();
      return global.TkdData.rankFor(p.belt, p.dan);
    },

    currentTier() {
      return global.TkdData.beltById(this.profileOrDefault().belt).tier;
    },

    consumeResetHomeScroll() {
      const v = this._resetHomeScroll;
      this._resetHomeScroll = false;
      return v;
    },

    /* ============ TOAST ============ */

    showToast(msg) {
      const host = document.getElementById('toast-host');
      if (!host) return;
      if (this._toastTimer) clearTimeout(this._toastTimer);
      host.innerHTML = `<div class="toast-pill">${esc(msg)}</div>`;
      this._toastTimer = setTimeout(() => { host.innerHTML = ''; }, 2600);
    },

    /* ============ MODALS ============ */

    closeModal() {
      const host = document.getElementById('modal-host');
      if (host) { host.classList.remove('open'); host.innerHTML = ''; }
      this._modalOpen = false;
    },

    openSelectDialog(opts) {
      global.TkdSound.playTap();
      const host = document.getElementById('modal-host');
      if (!host) return;
      this._modalOpen = true;
      host.innerHTML = `<div class="modal-sheet" role="dialog" aria-modal="true">
        <div class="modal-hdr">
          <span style="color:var(--head);font-weight:900;font-size:19px">${esc(opts.title)}</span>
          <button type="button" id="modal-close-x" style="width:34px;height:34px;border-radius:50%;background:var(--field);border:1.5px solid var(--line);display:flex;align-items:center;justify-content:center">
            ${V.iconHtml('close', 'var(--mute)', 15)}
          </button>
        </div>
        <div class="modal-scroll">
          ${opts.options.map((o, idx) => {
            const sel = o.value === opts.selected;
            return `<button type="button" class="select-opt-row${sel ? ' selected' : ''}" data-sel-idx="${idx}">
              ${o.leadingHtml || ''}
              <span style="flex:1;font-size:16px;font-weight:${sel ? 900 : 800};color:${sel ? 'var(--blue)' : 'var(--ink)'}">${esc(o.label)}</span>
              ${sel
                ? `<span style="width:24px;height:24px;border-radius:50%;background:var(--blue);display:flex;align-items:center;justify-content:center">${V.iconHtml('check', '#FFFFFF', 14, 3.2)}</span>`
                : `<span style="width:22px;height:22px;border-radius:50%;border:2px solid var(--line)"></span>`}
            </button>`;
          }).join('')}
        </div>
      </div>`;
      host.classList.add('open');
      host.onclick = (e) => { if (e.target === host) this.closeModal(); };
      host.querySelector('#modal-close-x').addEventListener('click', () => this.closeModal());
      host.querySelectorAll('[data-sel-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = opts.options[parseInt(btn.getAttribute('data-sel-idx'), 10)];
          global.TkdSound.playTap();
          this.closeModal();
          opts.onSelect(picked.value);
        });
      });
    },

    openAvatarEditorModal() {
      const host = document.getElementById('modal-host');
      if (!host) return;
      const profile = this.profileOrDefault();
      let draft = { ...profile.avatar };
      this._modalOpen = true;

      host.innerHTML = `<div class="modal-sheet" style="max-width:440px" role="dialog" aria-modal="true">
        <div class="modal-hdr">
          <span style="color:var(--head);font-weight:900;font-size:20px">Avatar bearbeiten</span>
          <button type="button" id="modal-close-x" style="width:34px;height:34px;border-radius:50%;background:var(--field);border:1.5px solid var(--line);display:flex;align-items:center;justify-content:center">
            ${V.iconHtml('close', 'var(--mute)', 15)}
          </button>
        </div>
        <div class="modal-scroll" style="padding:16px;gap:14px">
          <div id="modal-avatar-slot"></div>
          ${global.TkdScreensCore.btnHtml({ text: 'Speichern', attrs: 'id="modal-av-save"' })}
        </div>
      </div>`;
      host.classList.add('open');
      host.onclick = (e) => { if (e.target === host) this.closeModal(); };
      host.querySelector('#modal-close-x').addEventListener('click', () => this.closeModal());
      global.TkdAvatar.mountEditor(host.querySelector('#modal-avatar-slot'), {
        config: draft,
        belt: global.TkdData.beltById(profile.belt),
        dan: profile.dan,
        isDark: this.isDark(),
        onChange: (cfg) => { draft = cfg; },
      });
      host.querySelector('#modal-av-save').addEventListener('click', () => {
        global.TkdSound.playTap();
        this.updateProfileAvatar(draft);
        this.closeModal();
      });
    },

    requestReset(resetAll) {
      global.TkdSound.playTap();
      const host = document.getElementById('modal-host');
      if (!host) return;
      this._modalOpen = true;
      const title = resetAll ? 'Alle Profildaten löschen?' : 'Lernfortschritt zurücksetzen?';
      const body = resetAll
        ? 'Profil und Fortschritt werden gelöscht. Du startest mit der Einrichtung neu.'
        : 'XP, Streak, Erfolge und Wiederholungsstatus werden gelöscht. Dein Profil bleibt.';
      host.innerHTML = `<div class="modal-sheet" style="max-width:400px;padding:24px;gap:10px" role="dialog" aria-modal="true">
        <div style="color:var(--head);font-weight:900;font-size:22px">${title}</div>
        <div style="color:var(--ink);font-size:16.5px;margin-bottom:4px">${body}</div>
        ${global.TkdScreensCore.btnHtml({ text: 'Abbrechen', attrs: 'id="mod-cancel"' })}
        ${global.TkdScreensCore.btnHtml({ text: 'Ja, zurücksetzen', style: 'red', attrs: 'id="mod-confirm"' })}
      </div>`;
      host.classList.add('open');
      host.onclick = (e) => { if (e.target === host) this.closeModal(); };
      host.querySelector('#mod-cancel').addEventListener('click', () => this.closeModal());
      host.querySelector('#mod-confirm').addEventListener('click', () => this.confirmReset(resetAll));
    },

    requestQuitLesson() {
      global.TkdSound.playTap();
      const host = document.getElementById('modal-host');
      if (!host) return;
      this._modalOpen = true;
      host.innerHTML = `<div class="modal-sheet" style="max-width:400px;padding:24px;gap:10px" role="dialog" aria-modal="true">
        <div style="color:var(--head);font-weight:900;font-size:22px">Lektion beenden?</div>
        <div style="color:var(--ink);font-size:16.5px;margin-bottom:4px">Der Fortschritt dieser Lektion geht dabei verloren.</div>
        ${global.TkdScreensCore.btnHtml({ text: 'Weiter lernen', attrs: 'id="mod-cancel"' })}
        ${global.TkdScreensCore.btnHtml({ text: 'Beenden', style: 'ghost', attrs: 'id="mod-quit"' })}
      </div>`;
      host.classList.add('open');
      host.onclick = (e) => { if (e.target === host) this.closeModal(); };
      host.querySelector('#mod-cancel').addEventListener('click', () => this.closeModal());
      host.querySelector('#mod-quit').addEventListener('click', () => {
        this.closeModal();
        this.navigateTo('HOME');
      });
    },

    confirmReset(resetAll) {
      this.closeModal();
      this.selectedPathNodeId = null;
      this.activeLesson = null;
      this.resultSummary = null;
      if (resetAll) {
        this.onboarding = {
          step: 1, name: '', belt: this.onboarding.belt, dan: this.onboarding.dan,
          learn: 'mix', size: 10, avatar: global.TkdStorage.defaultAvatar(), error: '',
        };
        this.appState = global.TkdStorage.sanitize({ version: 2, profile: null, game: global.TkdStorage.defaultGame() });
        global.TkdStorage.saveState(this.appState);
        this.currentScreen = 'ONBOARDING';
      } else {
        this.appState = global.TkdStorage.sanitize({ ...this.appState, game: global.TkdStorage.defaultGame() });
        global.TkdStorage.saveState(this.appState);
        this.currentScreen = 'HOME';
      }
      this.render();
    },

    /* ============ ONBOARDING ============ */

    updateOnboardingName(v) { this.onboarding.name = String(v || '').slice(0, 20); },
    updateOnboardingBelt(id) { this.onboarding.belt = id; this.render(); },
    updateOnboardingDan(d) { this.onboarding.dan = Math.max(1, Math.min(9, d)); this.render(); },
    updateOnboardingAvatar(av) { this.onboarding.avatar = av; },

    onboardingNext() {
      const o = this.onboarding;
      if (o.step === 1) {
        const cleaned = global.TkdEngine.cleanName(o.name);
        if (!global.TkdEngine.isValidName(cleaned)) {
          o.error = "Bitte gib 2 bis 20 Zeichen ein (Buchstaben, Zahlen, Leerzeichen, - _ . ').";
          this.render();
          return;
        }
        global.TkdSound.playTap();
        o.name = cleaned;
        o.error = '';
        o.step = 2;
        this.render();
      } else if (o.step < 5) {
        global.TkdSound.playTap();
        o.step++;
        this.render();
      }
    },

    onboardingBack() {
      if (this.onboarding.step > 1) {
        global.TkdSound.playTap();
        this.onboarding.step--;
        this.render();
      }
    },

    onboardingFinish() {
      const o = this.onboarding;
      const newProfile = {
        name: o.name, belt: o.belt, dan: Math.max(1, Math.min(9, o.dan)),
        learn: o.learn, size: o.size, avatar: o.avatar,
      };
      this.appState = global.TkdStorage.sanitize({ ...this.appState, profile: newProfile });
      global.TkdStorage.saveState(this.appState);
      this.currentScreen = 'HOME';
      this._resetHomeScroll = true;
      this.render();
    },

    /* ============ NAVIGATION & PROFILE ============ */

    navigateTo(screen) {
      if (this.currentScreen !== screen) global.TkdSound.playTap();
      this.closeModal();
      this.selectedPathNodeId = null;
      this.activeLesson = null;
      if (screen !== 'RESULT') this.resultSummary = null;
      this.currentScreen = screen;
      if (screen === 'HOME') this._resetHomeScroll = true;
      this.render();
    },

    selectTrainSubTab(tab) {
      if (this.trainSubTab !== tab) global.TkdSound.playTap();
      this.trainSubTab = tab;
      this.render();
    },

    openFactDetail(id) { global.TkdSound.playTap(); this.selectedFactId = id; this.currentScreen = 'FACT_DETAIL'; this.render(); },
    closeFactDetail() { global.TkdSound.playTap(); this.currentScreen = 'FACTS'; this.render(); },
    openFormPreview(id) { global.TkdSound.playTap(); this.selectedFormId = id; this.trainSubTab = 'FORMS'; this.currentScreen = 'FORM_PREVIEW'; this.render(); },
    closeFormPreview() { global.TkdSound.playTap(); this.trainSubTab = 'FORMS'; this.currentScreen = 'TRAIN'; this.render(); },
    openFormViewer(stepIdx) { global.TkdSound.playTap(); this.viewerStepIndex = stepIdx || 0; this.currentScreen = 'FORM_VIEWER'; this.render(); },
    closeFormViewer() { global.TkdSound.playTap(); this._viewerStepFn = null; this.currentScreen = 'FORM_PREVIEW'; this.render(); },

    setTheme(pref) {
      global.TkdSound.playTap();
      this.themePref = pref;
      global.TkdStorage.saveThemePref(pref);
      this.applyTheme();
      this.render();
    },

    updateSoundEnabled(en) {
      this.soundEnabled = en;
      global.TkdSound.enabled = en;
      global.TkdStorage.saveSoundEnabled(en);
      if (en) global.TkdSound.playCorrect();
      this.render();
    },

    updateProfile(fn) {
      if (!this.appState.profile) return;
      this.appState = global.TkdStorage.sanitize({ ...this.appState, profile: fn(this.appState.profile) });
      global.TkdStorage.saveState(this.appState);
      this.render();
    },

    updateProfileName(raw) {
      const cleaned = global.TkdEngine.cleanName(raw);
      if (!global.TkdEngine.isValidName(cleaned)) {
        this.showToast('Name: 2 bis 20 Zeichen.');
        return false;
      }
      this.updateProfile(p => ({ ...p, name: cleaned }));
      return true;
    },
    updateProfileBelt(id) { this.selectedPathNodeId = null; this.updateProfile(p => ({ ...p, belt: id })); },
    updateProfileDan(d) { this.selectedPathNodeId = null; this.updateProfile(p => ({ ...p, dan: d })); },
    updateProfileLearn(l) { this.updateProfile(p => ({ ...p, learn: l })); },
    updateProfileSize(s) { this.updateProfile(p => ({ ...p, size: s })); },
    updateProfileAvatar(av) { this.updateProfile(p => ({ ...p, avatar: av })); },

    /* ============ PATH NODES ============ */

    dismissPathNodeBubble() {
      if (this.selectedPathNodeId !== null) {
        this.selectedPathNodeId = null;
        this._homeBubbleOnlyUpdate = true;
        this.render();
      }
    },

    selectPathNode(nodeId) {
      const rank = this.currentRank();
      const plan = global.TkdData.buildPlan(rank);
      const node = global.TkdData.flatNodes(plan).find(n => n.id === nodeId);
      if (!node) return;
      if (node.isLocked) {
        if (this.selectedPathNodeId !== null) {
          this.selectedPathNodeId = null;
          this._homeBubbleOnlyUpdate = true;
          this.render();
        }
        const mt = global.TkdData.minTier(node.cat);
        this.showToast(mt > rank ? `Ab dem ${global.TkdData.beltOfTier(mt)} freigeschaltet.` : 'Für deinen Gürtel gibt es hier keine Begriffe.');
        return;
      }
      if (!global.TkdData.isNodeUnlocked(plan, nodeId, this.appState.game)) {
        if (this.selectedPathNodeId !== null) {
          this.selectedPathNodeId = null;
          this._homeBubbleOnlyUpdate = true;
          this.render();
        }
        const prev = global.TkdData.previousNodeInUnit(plan, nodeId);
        this.showToast(prev ? `Schließe zuerst „${prev.label}“ ab.` : 'Diese Lektion ist noch gesperrt.');
        return;
      }
      global.TkdSound.playTap();
      this.selectedPathNodeId = this.selectedPathNodeId === nodeId ? null : nodeId;
      this._homeBubbleOnlyUpdate = true;
      this.render();
    },

    startPathNode(nodeId) {
      this.closeModal();
      this.selectedPathNodeId = null;
      const rank = this.currentRank();
      const plan = global.TkdData.buildPlan(rank);
      const node = global.TkdData.flatNodes(plan).find(n => n.id === nodeId);
      if (!node) return;
      if (node.isLocked || !global.TkdData.isNodeUnlocked(plan, nodeId, this.appState.game)) {
        const prev = global.TkdData.previousNodeInUnit(plan, nodeId);
        if (prev) this.showToast(`Schließe zuerst „${prev.label}“ ab.`);
        return;
      }
      global.TkdSound.playTap();
      this.startLesson({
        mode: 'PATH', cat: node.cat, nodeId: node.id,
        pool: node.terms, fill: global.TkdData.availCat(node.cat, rank),
      });
    },

    /* ============ LESSON LIFECYCLE ============ */

    startLesson(options) {
      const profile = this.appState.profile;
      if (!profile) return;
      const rank = this.currentRank();
      const tier = this.currentTier();
      const now = Date.now();

      let pool = options.pool
        ? options.pool.slice()
        : options.mode === 'BELT'
          ? global.TkdData.ownBelt(rank)
          : global.TkdData.avail(rank);
      if (options.cat) pool = pool.filter(t => t.cat === options.cat);
      if (options.mode === 'REVIEW') {
        pool = pool.filter(t => {
          const r = this.appState.game.terms[t.key];
          return r && r.dueMillis <= now;
        });
      }
      if (!pool.length) {
        this.showToast(options.mode === 'REVIEW' ? 'Aktuell ist nichts zu wiederholen – super!' : 'Hier gibt es noch keine Begriffe.');
        return;
      }
      if (options.fill && pool.length < profile.size) {
        const extraPool = options.fill.filter(c => !pool.includes(c));
        const extras = global.TkdEngine.pickTerms(extraPool, profile.size - pool.length, this.appState.game, now);
        pool = pool.concat(extras);
      }
      const selected = global.TkdEngine.pickTerms(pool, profile.size, this.appState.game, now);
      const questions = global.TkdEngine.buildLessonQuestions(selected, tier, profile.learn);

      const base = {
        options,
        queue: questions,
        index: 0,
        doneCount: 0,
        initialCount: questions.length,
        firstTryCorrect: 0,
        okCount: 0,
        missed: [],
        triesByKey: {},
        xp: 0,
        startMillis: now,
        lastAnimId: 0,
      };
      this.activeLesson = this.prepareQuestion(base, rank);
      this.resultSummary = null;
      this.selectedPathNodeId = null;
      this.closeModal();
      this.currentScreen = 'LESSON';
      this.render();
    },

    prepareQuestion(st, rank) {
      let q = st.queue[st.index];
      let choiceOptions = [];
      let orderChips = [];
      if (q.type === 'CHOICE') {
        const primary = global.TkdEngine.primaryAnswer(q);
        const opts = global.TkdEngine.shuffle([primary, ...global.TkdEngine.distract(q, 3, rank, false)]);
        if (opts.length < 2) q = { ...q, type: 'TYPE' };
        else choiceOptions = opts;
      }
      if (q.type === 'ORDER') {
        const primary = global.TkdEngine.primaryAnswer(q);
        const words = primary.split(/\s+/).concat(global.TkdEngine.distract(q, 3, rank, true));
        orderChips = global.TkdEngine.shuffle(words.map((word, id) => ({ id, word })));
      }
      const queue = st.queue.slice();
      queue[st.index] = q;
      return {
        ...st,
        queue,
        checked: false,
        lastWasCorrect: null,
        nearAttemptUsed: false,
        choiceOptions,
        selectedChoiceIndex: null,
        typedInput: '',
        orderChips,
        selectedChipIds: [],
        needsFocus: q.type === 'TYPE',
        feedback: { tone: 'NONE', headline: '', nearDiff: null, wrongDiff: null, wrongAnswerText: null, rememberText: null, triggerId: (st.feedback && st.feedback.triggerId) || 0 },
      };
    },

    selectChoice(idx) {
      const l = this.activeLesson;
      if (!l || l.checked || idx < 0 || idx >= l.choiceOptions.length) return;
      global.TkdSound.playTap();
      global.TkdHaptics.tap();
      l.selectedChoiceIndex = idx;
      this.render();
    },

    updateTypedInput(val) {
      const l = this.activeLesson;
      if (!l || l.checked) return;
      l.typedInput = val;
    },

    addOrderChip(id) {
      const l = this.activeLesson;
      if (!l || l.checked || l.selectedChipIds.includes(id)) return;
      global.TkdSound.playTap();
      global.TkdHaptics.tap();
      l.selectedChipIds = l.selectedChipIds.concat(id);
      this.render();
    },

    removeOrderChip(id) {
      const l = this.activeLesson;
      if (!l || l.checked) return;
      global.TkdSound.playTap();
      global.TkdHaptics.tap();
      l.selectedChipIds = l.selectedChipIds.filter(x => x !== id);
      this.render();
    },

    canSubmitLessonAction() {
      const l = this.activeLesson;
      if (!l) return false;
      if (l.checked) return true;
      const q = l.queue[l.index];
      if (q.type === 'CHOICE') return l.selectedChoiceIndex !== null;
      if (q.type === 'TYPE') return l.typedInput.trim().length > 0;
      return l.selectedChipIds.length > 0;
    },

    submitOrContinueLesson() {
      const l = this.activeLesson;
      if (!l) return;
      if (!l.checked) {
        this.checkCurrentQuestion();
      } else {
        const nextIdx = l.index + 1;
        if (nextIdx >= l.queue.length) {
          this.finishLesson(l);
        } else {
          global.TkdSound.playNextQuestion();
          this.activeLesson = this.prepareQuestion({ ...l, index: nextIdx }, this.currentRank());
          this.render();
        }
      }
    },

    checkCurrentQuestion() {
      const l = this.activeLesson;
      const profile = this.appState.profile;
      if (!l || !profile) return;
      const q = l.queue[l.index];
      const ans = global.TkdEngine.primaryAnswer(q);
      const trigger = (l.feedback.triggerId || 0) + 1;

      let isOk = false;
      let wrongDiff = null;

      if (q.type === 'CHOICE') {
        if (l.selectedChoiceIndex === null) return;
        isOk = l.choiceOptions[l.selectedChoiceIndex] === ans;
      } else if (q.type === 'TYPE') {
        const raw = l.typedInput;
        const judgeRes = global.TkdEngine.judge(q, raw);
        if (judgeRes === 'CLOSE' && !l.nearAttemptUsed) {
          global.TkdSound.playNear();
          global.TkdHaptics.near();
          const best = global.TkdEngine.bestAlt(q, raw);
          const sp = global.TkdEngine.spell(raw, best.alt);
          l.nearAttemptUsed = true;
          l.feedback = { tone: 'NEAR', headline: 'Fast richtig!', nearDiff: sp, wrongDiff: null, wrongAnswerText: null, rememberText: null, triggerId: trigger };
          this.render();
          return;
        }
        isOk = judgeRes === 'EXACT';
        if (!isOk && raw.trim()) {
          const best = global.TkdEngine.bestAlt(q, raw);
          if (global.TkdEngine.shouldShowWrongSpellingDiff(judgeRes, best)) {
            wrongDiff = global.TkdEngine.spell(raw, best.alt);
          }
        }
      } else if (q.type === 'ORDER') {
        const built = l.selectedChipIds
          .map(id => { const c = l.orderChips.find(x => x.id === id); return c ? c.word.toLowerCase() : ''; })
          .filter(Boolean).join(' ');
        isOk = built === ans.toLowerCase();
      }

      const key = q.term.key;
      const rememberLine = `Merke: ${q.term.de[0]} = ${q.term.tkd[0]}`;

      if (isOk) {
        global.TkdSound.playCorrect();
        global.TkdHaptics.correct();
        // Yellow "Fast richtig!" second chance does NOT hurt accuracy — only red errors (q.retry) do!
        const noRedError = !q.retry;
        const gainedXp = noRedError ? 10 : 5;
        const praise = global.TkdEngine.PRAISE_WORDS[Math.floor(Math.random() * global.TkdEngine.PRAISE_WORDS.length)];
        this.appState = { ...this.appState, game: global.TkdEngine.applySrs(this.appState.game, q.term, true, q.retry) };
        l.checked = true;
        l.lastWasCorrect = true;
        l.xp += gainedXp;
        if (noRedError) l.firstTryCorrect++;
        l.doneCount++;
        l.okCount++;
        l.feedback = { tone: 'OK', headline: `${praise}! +${gainedXp} XP`, nearDiff: null, wrongDiff: null, wrongAnswerText: null, rememberText: null, triggerId: trigger };
      } else {
        global.TkdSound.playWrong();
        global.TkdHaptics.wrong();
        const tries = (l.triesByKey[key] || 0) + 1;
        l.triesByKey[key] = tries;
        if (!l.missed.includes(q.term)) l.missed.push(q.term);
        this.appState = { ...this.appState, game: global.TkdEngine.applySrs(this.appState.game, q.term, false, false) };
        if (tries <= 2) {
          const retryQ = global.TkdEngine.makeQuestion(q.term, this.currentTier(), profile.learn, q.type);
          retryQ.retry = true;
          l.queue.push(retryQ);
        } else {
          l.doneCount++;
        }
        l.checked = true;
        l.lastWasCorrect = false;
        l.feedback = {
          tone: 'BAD', headline: 'Nicht schlimm!',
          nearDiff: null, wrongDiff,
          wrongAnswerText: wrongDiff ? null : global.TkdEngine.ansText(q),
          rememberText: rememberLine, triggerId: trigger,
        };
      }
      this.render();
    },

    finishLesson(lesson) {
      const g0 = this.appState.game;
      const n = Math.max(1, lesson.initialCount);
      const pct = global.TkdEngine.pctRound(lesson.firstTryCorrect, n);
      const xp0 = g0.xp;
      const lv0 = global.TkdData.level(xp0);
      const td = global.TkdEngine.todayString();
      const beforeTodayXp = global.TkdEngine.todayXp(g0, td);
      const prevStreak = global.TkdEngine.streakNow(g0, td);
      const newStreak = g0.lastDay !== td;

      const taskXp = lesson.xp;
      const doneBonus = 20;
      const accBonus = pct >= 90 ? 20 : pct >= 75 ? 10 : 0;
      const totalEarned = taskXp + doneBonus + accBonus;
      const newTotalXp = xp0 + totalEarned;

      const newDays = { ...g0.daysXp, [td]: beforeTodayXp + totalEarned };
      const newLes = { ...g0.lessonsByCat };
      if (lesson.options.mode === 'PATH' && lesson.options.cat) {
        newLes[lesson.options.cat] = (newLes[lesson.options.cat] || 0) + 1;
      }
      const newNodes = { ...g0.nodesDone };
      if (lesson.options.nodeId) {
        newNodes[lesson.options.nodeId] = (newNodes[lesson.options.nodeId] || 0) + 1;
      }
      const newStreakCount = newStreak
        ? (g0.lastDay && global.TkdEngine.dayDiff(td, g0.lastDay) === 1 ? g0.streak + 1 : 1)
        : g0.streak;
      const newLastDay = newStreak ? td : g0.lastDay;

      const isFlawless = pct === 100 && lesson.missed.length === 0;
      const newPerfectCombo = isFlawless ? g0.perfectCombo + 1 : 0;
      const newBestPerfectCombo = Math.max(g0.bestPerfectCombo, newPerfectCombo);
      const comboMilestoneReached = isFlawless && newPerfectCombo > 0 && newPerfectCombo % 5 === 0;

      let gUpdated = {
        ...g0,
        xp: newTotalXp,
        daysXp: newDays,
        lessonCount: g0.lessonCount + 1,
        lessonsByCat: newLes,
        nodesDone: newNodes,
        streak: newStreakCount,
        lastDay: newLastDay,
        perfectCombo: newPerfectCombo,
        bestPerfectCombo: newBestPerfectCombo,
      };

      const rank = this.currentRank();
      const fresh = global.TkdData.ACHIEVEMENTS.filter(a => !gUpdated.achievements[a.id] && a.check(gUpdated, rank));
      if (fresh.length) {
        const achMap = { ...gUpdated.achievements };
        fresh.forEach(a => { achMap[a.id] = td; });
        gUpdated = { ...gUpdated, achievements: achMap };
      }

      this.appState = global.TkdStorage.sanitize({ ...this.appState, game: gUpdated });
      global.TkdStorage.saveState(this.appState);

      const lv = global.TkdData.level(gUpdated.xp);
      const a = global.TkdData.levelStart(lv);
      const b = global.TkdData.levelStart(lv + 1);
      const span = Math.max(1, b - a);
      const pc0 = lv > lv0 ? 0 : Math.max(0, Math.min(1, (xp0 - a) / span));
      const pc1 = Math.max(0, Math.min(1, (gUpdated.xp - a) / span));

      const nextPathNode = lesson.options.mode === 'PATH'
        ? global.TkdData.nextNodeAfter(global.TkdData.buildPlan(rank), lesson.options.cat, gUpdated)
        : null;

      this.resultSummary = {
        options: lesson.options,
        totalQuestions: n,
        firstTryCorrect: lesson.firstTryCorrect,
        accuracyPct: pct,
        taskXp, doneBonus, accBonus, totalEarnedXp: totalEarned,
        newTotalXp: gUpdated.xp,
        prevLevel: lv0, newLevel: lv,
        levelPctStart: pc0, levelPctEnd: pc1,
        xpToNextLevel: Math.max(0, b - gUpdated.xp),
        newStreakAwarded: newStreak,
        previousStreak: prevStreak,
        currentStreak: global.TkdEngine.streakNow(gUpdated, td),
        freshAchievements: fresh,
        durationFormatted: global.TkdEngine.formatDuration(Date.now() - lesson.startMillis),
        missedTerms: lesson.missed.slice(),
        nextPathNode,
        isFlawless,
        perfectCombo: newPerfectCombo,
        bestPerfectCombo: newBestPerfectCombo,
        comboMilestoneReached,
      };

      this.activeLesson = null;
      if (!comboMilestoneReached) {
        global.TkdSound.playComplete();
        global.TkdHaptics.lessonComplete();
      }
      this.currentScreen = 'RESULT';
      this.render();
    },

    startAgainFromResult() {
      const s = this.resultSummary;
      if (!s) return;
      const nn = s.options.mode === 'PATH'
        ? global.TkdData.nextNodeAfter(global.TkdData.buildPlan(this.currentRank()), s.options.cat, this.appState.game)
        : null;
      if (nn) this.startPathNode(nn.id);
      else this.startLesson(s.options);
    },

    retryMissedFromResult() {
      const s = this.resultSummary;
      if (!s || !s.missedTerms.length) return;
      this.startLesson({ mode: 'RETRY', cat: '', pool: s.missedTerms });
    },

    /* ============ RENDER SHELL & ROUTER ============ */

    render() {
      const root = document.getElementById('app');
      if (!root) return;
      const showNav = NAV_SCREENS.has(this.currentScreen);
      const screenChanged = this._renderedScreen !== this.currentScreen;
      const navChanged = this._renderedShowNav !== showNav;

      const navButtonsHtml = (iconSz) => NAV_ITEMS.map(it => {
        const active = this.currentScreen === it.id;
        return `<button type="button" class="nav-btn${active ? ' active' : ''}" data-nav="${it.id}">
          ${V.iconHtml(it.icon, active ? 'var(--blue)' : 'var(--mute)', iconSz)}
          <span class="nav-btn-label">${it.label}</span>
        </button>`;
      }).join('');

      let host = root.querySelector('#screen-host');
      if (!host || navChanged) {
        root.innerHTML = `<div class="shell-layout">
          ${showNav ? `<nav class="side-nav" aria-label="Hauptnavigation">${navButtonsHtml(26)}</nav>` : ''}
          <main class="screen-host" id="screen-host"></main>
          ${showNav ? `<nav class="bottom-nav" aria-label="Hauptnavigation"><div class="bottom-nav-inner">${navButtonsHtml(24)}</div></nav>` : ''}
        </div>`;
        root.querySelectorAll('[data-nav]').forEach(btn => {
          btn.addEventListener('click', () => this.navigateTo(btn.getAttribute('data-nav')));
        });
        host = root.querySelector('#screen-host');
      } else if (showNav && screenChanged) {
        const sideNav = root.querySelector('.side-nav');
        if (sideNav) sideNav.innerHTML = navButtonsHtml(26);
        const bottomInner = root.querySelector('.bottom-nav-inner');
        if (bottomInner) bottomInner.innerHTML = navButtonsHtml(24);
        root.querySelectorAll('[data-nav]').forEach(btn => {
          btn.addEventListener('click', () => this.navigateTo(btn.getAttribute('data-nav')));
        });
      }

      if (screenChanged) {
        host.classList.remove('screen-enter');
        void host.offsetWidth;
        host.classList.add('screen-enter');
      }
      this._renderedScreen = this.currentScreen;
      this._renderedShowNav = showNav;

      switch (this.currentScreen) {
        case 'ONBOARDING': global.TkdScreensCore.renderOnboarding(this, host); break;
        case 'HOME': global.TkdScreensCore.renderHome(this, host); break;
        case 'TRAIN': global.TkdScreensCore.renderTrain(this, host); break;
        case 'VOCAB': global.TkdScreensCore.renderVocab(this, host); break;
        case 'FACTS': global.TkdScreensFormsFacts.renderFacts(this, host); break;
        case 'FACT_DETAIL': global.TkdScreensFormsFacts.renderFactDetail(this, host); break;
        case 'FORM_PREVIEW': global.TkdScreensFormsFacts.renderFormPreview(this, host); break;
        case 'FORM_VIEWER': global.TkdScreensFormsFacts.renderFormViewer(this, host); break;
        case 'PROFILE': global.TkdScreensCore.renderProfile(this, host); break;
        case 'LESSON': global.TkdScreensLearn.renderLesson(this, host); break;
        case 'RESULT': global.TkdScreensLearn.renderResult(this, host); break;
      }
    },

    /* ============ GLOBAL TAP-OUTSIDE BLUR, SHORTCUTS & PWA SW ============ */

    wireGlobalEvents() {
      // Tap anywhere outside text input closes mobile/iOS software keyboard cleanly
      document.addEventListener('pointerdown', (e) => {
        const ae = document.activeElement;
        if (!ae || (ae.tagName !== 'INPUT' && ae.tagName !== 'TEXTAREA')) return;
        if (e.target !== ae && !e.target.closest('input, textarea')) {
          ae.blur();
        }
      }, { passive: true });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this._modalOpen) {
          this.closeModal();
          return;
        }
        if (this.currentScreen === 'FORM_VIEWER' && this._viewerStepFn) {
          if (e.key === 'ArrowRight') { e.preventDefault(); this._viewerStepFn(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); this._viewerStepFn(-1); }
          return;
        }
        const l = this.activeLesson;
        if (this.currentScreen === 'LESSON' && l && !this._modalOpen) {
          const q = l.queue[l.index];
          if (!l.checked && q.type === 'CHOICE' && ['1', '2', '3', '4'].includes(e.key)) {
            const pick = parseInt(e.key, 10) - 1;
            if (pick < l.choiceOptions.length) {
              e.preventDefault();
              this.selectChoice(pick);
              return;
            }
          }
          if (e.key === 'Enter' || e.keyCode === 13) {
            e.preventDefault();
            if (!l.checked) {
              const ae = document.activeElement;
              if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA')) ae.blur();
              if (this.canSubmitLessonAction()) {
                this.checkCurrentQuestion();
              }
            }
          }
        }
      });
    },

    registerServiceWorker() {
      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
    },
  };

  global.TkdApp = ctrl;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => ctrl.init());
  } else {
    ctrl.init();
  }
})(window);
