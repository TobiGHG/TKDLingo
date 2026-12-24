/* ==========================================================================
   TKDLingo Web — LessonScreen & ResultScreen (incl. Streak-Up & 3D Kiba 5x Kombo)
   Exact 1:1 port of LessonScreen.kt & ResultScreen.kt
   ========================================================================== */
(function (global) {
  'use strict';

  const V = global.TkdVectors;
  const Core = global.TkdScreensCore;
  const esc = V.esc;
  const STREAK_DAY_LABELS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

  /* ============ SPELLING DIFF HELPERS ============ */

  function spellingDiffBoxHtml(tokens) {
    const inner = tokens.map(tok => {
      if (tok.kind === 'MISS') return `<span class="diff-ch miss"></span>`;
      if (tok.kind === 'BAD') return `<span class="diff-ch bad">${esc(tok.text)}</span>`;
      if (tok.kind === 'FIX') return `<span class="diff-ch fix">${esc(tok.text)}</span>`;
      if (tok.kind === 'EXTRA') return `<span class="diff-ch extra">${esc(tok.text)}</span>`;
      return `<span class="diff-ch">${tok.text === ' ' ? '&nbsp;&nbsp;' : esc(tok.text)}</span>`;
    }).join('');
    return `<div class="diff-box">${inner}</div>`;
  }

  function spellingDiffLegendHtml(diff) {
    const parts = [];
    if (diff.hasSub) {
      parts.push(`<span class="h-row" style="gap:4px"><span style="background:var(--red);color:#FFF;border-radius:4px;padding:0 5px;font-weight:800">a</span><span>falscher Buchstabe</span></span>`);
    }
    if (diff.hasIns) {
      parts.push(`<span class="h-row" style="gap:4px"><span style="display:inline-block;width:11px;height:14px;border:1.5px dashed var(--red);border-radius:3px"></span><span>hier fehlt etwas</span></span>`);
    }
    if (diff.hasDel) {
      parts.push(`<span class="h-row" style="gap:4px"><span style="color:var(--bad-ink);text-decoration:line-through;font-weight:800">a</span><span>zu viel</span></span>`);
    }
    return parts.length ? `<div class="diff-legend">${parts.join('')}</div>` : '';
  }

  /* ============ LESSON SCREEN ============ */

  function buildLessonTaskHtml(lesson, q, ans) {
    if (q.type === 'CHOICE') {
      return `<div class="choice-grid">${lesson.choiceOptions.map((opt, idx) => {
        let cls = '';
        if (lesson.checked && opt === ans) cls = ' right';
        else if (lesson.checked && idx === lesson.selectedChoiceIndex) cls = ' wrong';
        else if (idx === lesson.selectedChoiceIndex) cls = ' selected';
        return `<button type="button" class="choice-card${cls}" data-choice-idx="${idx}"${lesson.checked ? ' disabled' : ''}>
          <span class="choice-num">${idx + 1}</span>
          <span class="choice-text">${esc(opt)}</span>
        </button>`;
      }).join('')}</div>`;
    }
    if (q.type === 'TYPE') {
      return `<div style="margin-top:18px">
        <input id="lesson-type-in" class="tkd-input" type="text"
               style="font-size:22px;padding:16px"
               placeholder="Antwort eingeben"
               enterkeyhint="done"
               autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
               value="${esc(lesson.typedInput)}"${lesson.checked ? ' disabled' : ''} />
      </div>`;
    }
    if (q.type === 'ORDER') {
      const selectedHtml = lesson.selectedChipIds.map(id => {
        const chip = lesson.orderChips.find(c => c.id === id);
        if (!chip) return '';
        return `<button type="button" class="tkd-chip" data-remove-chip="${chip.id}" style="font-size:18px"${lesson.checked ? ' disabled' : ''}>${esc(chip.word)}</button>`;
      }).join('');
      const bankHtml = lesson.orderChips.map(chip => {
        const used = lesson.selectedChipIds.includes(chip.id);
        return `<button type="button" class="tkd-chip${used ? ' ghost-used' : ''}" data-add-chip="${chip.id}" style="font-size:18px"${lesson.checked || used ? ' disabled' : ''}>${esc(chip.word)}</button>`;
      }).join('');
      return `<div class="order-zone">${selectedHtml}</div><div class="order-bank">${bankHtml}</div>`;
    }
    return '';
  }

  function buildLessonFooterInnerHtml(ctrl, lesson) {
    const fb = lesson.feedback;
    let footInk = 'var(--ink)';
    let badgeHtml = '';
    let fbBody = '';
    if (fb.tone === 'OK') {
      footInk = 'var(--ok-ink)';
      badgeHtml = `<div class="fb-badge" style="background:var(--green)">${V.iconHtml('check', '#FFFFFF', 22, 3.2)}</div>`;
    } else if (fb.tone === 'BAD') {
      footInk = 'var(--bad-ink)';
      badgeHtml = `<div class="fb-badge" style="background:var(--red)">${V.iconHtml('close', '#FFFFFF', 20, 3.2)}</div>`;
    } else if (fb.tone === 'NEAR') {
      footInk = 'var(--warn-ink)';
      badgeHtml = `<div class="fb-badge" style="background:var(--orange)">${V.iconHtml('alert', '#FFFFFF', 22)}</div>`;
    }

    if (fb.tone !== 'NONE') {
      let extra = '';
      if (fb.nearDiff) {
        const sub = fb.nearDiff.errorCount === 1
          ? 'Eine Stelle stimmt noch nicht – hier musst du ausbessern:'
          : fb.nearDiff.errorCount + ' Stellen stimmen noch nicht – hier musst du ausbessern:';
        extra += `<div class="fb-sub">${sub}</div>
          ${spellingDiffBoxHtml(fb.nearDiff.inputTokens)}
          ${spellingDiffLegendHtml(fb.nearDiff)}`;
      }
      if (fb.wrongDiff) {
        extra += `<div class="fb-sub">Deine Antwort:</div>${spellingDiffBoxHtml(fb.wrongDiff.inputTokens)}
          <div class="fb-sub">Richtig geschrieben:</div>${spellingDiffBoxHtml(fb.wrongDiff.solutionTokens)}`;
      }
      if (fb.wrongAnswerText) {
        extra += `<div class="fb-sub">Richtig: ${esc(fb.wrongAnswerText)}</div>`;
      }
      if (fb.rememberText) {
        extra += `<div class="fb-sub" style="margin-top:2px">${esc(fb.rememberText)}</div>`;
      }
      fbBody = `<div class="fb-row" style="color:${footInk}">
        ${badgeHtml}
        <div style="flex:1;min-width:0">
          <div class="fb-title">${esc(fb.headline)}</div>
          ${extra}
        </div>
      </div>`;
    }

    const btnStyle = fb.tone === 'BAD' ? 'red' : fb.tone === 'NEAR' ? 'orange' : 'primary';
    const canSubmit = ctrl.canSubmitLessonAction();

    return `<div class="lesson-footer-inner">
      ${fbBody}
      ${Core.btnHtml({
        text: lesson.checked ? 'Weiter' : 'Prüfen',
        style: btnStyle,
        disabled: !canSubmit,
        attrs: 'id="lesson-submit-btn"',
      })}
    </div>`;
  }

  function wireLessonTaskEvents(ctrl, taskWrap, lesson) {
    taskWrap.querySelectorAll('[data-choice-idx]').forEach(btn => {
      btn.addEventListener('click', () => ctrl.selectChoice(parseInt(btn.getAttribute('data-choice-idx'), 10)));
    });
    taskWrap.querySelectorAll('[data-add-chip]').forEach(btn => {
      btn.addEventListener('click', () => ctrl.addOrderChip(parseInt(btn.getAttribute('data-add-chip'), 10)));
    });
    taskWrap.querySelectorAll('[data-remove-chip]').forEach(btn => {
      btn.addEventListener('click', () => ctrl.removeOrderChip(parseInt(btn.getAttribute('data-remove-chip'), 10)));
    });

    const typeIn = taskWrap.querySelector('#lesson-type-in');
    if (typeIn) {
      typeIn.addEventListener('input', () => {
        ctrl.updateTypedInput(typeIn.value);
        const submitBtn = document.getElementById('lesson-submit-btn');
        if (submitBtn) submitBtn.disabled = !ctrl.canSubmitLessonAction();
      });
      typeIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.keyCode === 13) {
          e.preventDefault();
          e.stopPropagation();
          typeIn.blur();
          if (!lesson.checked && ctrl.canSubmitLessonAction()) {
            ctrl.checkCurrentQuestion();
          }
        }
      });
    }
  }

  function renderLesson(ctrl, host) {
    const lesson = ctrl.activeLesson;
    if (!lesson) return;
    const q = lesson.queue[lesson.index];
    const prompt = global.TkdEngine.promptText(q);
    const isTkdPrompt = global.TkdEngine.isPromptTkd(q);
    const ans = global.TkdEngine.primaryAnswer(q);
    const progressPct = Math.max(0, Math.min(100, Math.round((Math.min(1, lesson.doneCount / Math.max(1, lesson.initialCount))) * 1000) / 10));
    const fb = lesson.feedback;
    const qKey = lesson.startMillis + ':' + lesson.index;

    let shell = host.querySelector('#lesson-shell');
    const isSameLesson = shell && shell.dataset.lessonId === String(lesson.startMillis);
    const isSameQuestion = isSameLesson && shell.dataset.qKey === qKey;

    if (!isSameLesson) {
      host.innerHTML = `<div class="lesson-shell" id="lesson-shell" data-lesson-id="${lesson.startMillis}" data-q-key="">
        <div class="lesson-top">
          <button type="button" class="icon-circle-btn" id="lesson-quit-btn" aria-label="Lektion beenden">
            ${V.iconHtml('close', 'var(--mute)', 22, 2.8)}
          </button>
          <div style="flex:1">
            <div class="glossy-meter" style="height:18px">
              <div class="glossy-meter-fill" id="lesson-meter-fill" style="width:${progressPct}%"></div>
            </div>
          </div>
        </div>
        <div class="lesson-scroll" id="lesson-scroll"></div>
        <div class="lesson-footer" id="lesson-footer"></div>
      </div>`;
      shell = host.querySelector('#lesson-shell');
      shell.querySelector('#lesson-quit-btn').addEventListener('click', () => ctrl.requestQuitLesson());
    } else {
      const fill = shell.querySelector('#lesson-meter-fill');
      if (fill) fill.style.width = progressPct + '%';
    }

    const scrollEl = shell.querySelector('#lesson-scroll');
    const footerEl = shell.querySelector('#lesson-footer');

    if (!isSameQuestion) {
      // Fresh question: play smooth slide-in animation ONCE!
      shell.dataset.qKey = qKey;
      scrollEl.scrollTop = 0;
      scrollEl.innerHTML = `<div class="lesson-body q-enter" id="lesson-body">
        <div class="h-row" style="gap:6px">
          <span class="pill-tag blue">${esc(q.term.cat)}</span>
          ${q.retry ? `<span class="pill-tag warn">Wiederholung</span>` : ''}
        </div>
        <h2 class="lesson-question-title">${esc(global.TkdData.frage(q))}</h2>
        ${Core.mascotSpeechHtml(prompt, 70, true, isTkdPrompt)}
        <div id="lesson-task-wrap">${buildLessonTaskHtml(lesson, q, ans)}</div>
      </div>`;
      const taskWrap = scrollEl.querySelector('#lesson-task-wrap');
      wireLessonTaskEvents(ctrl, taskWrap, lesson);

      if (q.type === 'TYPE' && lesson.needsFocus) {
        lesson.needsFocus = false;
        const typeIn = taskWrap.querySelector('#lesson-type-in');
        if (typeIn) setTimeout(() => { if (typeIn.isConnected && !lesson.checked) typeIn.focus(); }, 80);
      }
    } else {
      // Same question: update ONLY the interactive elements in place (ZERO slide-in / reload flicker!)
      const taskWrap = scrollEl.querySelector('#lesson-task-wrap');
      if (taskWrap) {
        if (q.type === 'CHOICE') {
          taskWrap.querySelectorAll('[data-choice-idx]').forEach(btn => {
            const idx = parseInt(btn.getAttribute('data-choice-idx'), 10);
            const opt = lesson.choiceOptions[idx];
            btn.classList.remove('selected', 'right', 'wrong');
            if (lesson.checked && opt === ans) btn.classList.add('right');
            else if (lesson.checked && idx === lesson.selectedChoiceIndex) btn.classList.add('wrong');
            else if (idx === lesson.selectedChoiceIndex) btn.classList.add('selected');
            btn.disabled = !!lesson.checked;
          });
        } else if (q.type === 'ORDER') {
          taskWrap.innerHTML = buildLessonTaskHtml(lesson, q, ans);
          wireLessonTaskEvents(ctrl, taskWrap, lesson);
        } else if (q.type === 'TYPE') {
          const typeIn = taskWrap.querySelector('#lesson-type-in');
          if (typeIn) {
            typeIn.disabled = !!lesson.checked;
            if (lesson.checked) {
              typeIn.blur();
            } else if (fb.tone === 'NEAR' && fb.nearDiff && lesson.lastNearFocusId !== fb.triggerId) {
              lesson.lastNearFocusId = fb.triggerId;
              // Keep keyboard closed after Enter so user can read the yellow spelling diff clearly;
              // highlight error span if field is still focused (e.g. desktop button click).
              if (document.activeElement === typeIn) {
                try {
                  const s = Math.max(0, Math.min(typeIn.value.length, fb.nearDiff.selStart));
                  const e = Math.max(s, Math.min(typeIn.value.length, fb.nearDiff.selEnd));
                  typeIn.setSelectionRange(s, e);
                } catch (_) {}
              }
            }
          }
        }

        // Play lift/shake feedback ONLY when newly checked
        if (lesson.checked && lesson.lastAnimId !== fb.triggerId) {
          lesson.lastAnimId = fb.triggerId;
          taskWrap.classList.remove('lesson-lift', 'lesson-shake');
          void taskWrap.offsetWidth;
          if (lesson.lastWasCorrect === true) taskWrap.classList.add('lesson-lift');
          else if (lesson.lastWasCorrect === false) taskWrap.classList.add('lesson-shake');
        }
      }
    }

    // Update footer cleanly (only play slide-up animation when new feedback appears!)
    const prevFbId = footerEl.dataset.fbId || '';
    const curFbId = fb.tone === 'NONE' ? 'NONE' : fb.tone + ':' + fb.triggerId;
    const fbChanged = curFbId !== prevFbId;
    footerEl.dataset.fbId = curFbId;

    footerEl.className = 'lesson-footer'
      + (fb.tone === 'OK' ? ' ok' : fb.tone === 'BAD' ? ' bad' : fb.tone === 'NEAR' ? ' near' : '')
      + (fbChanged && fb.tone !== 'NONE' ? ' fb-enter' : '');

    if (fbChanged || !footerEl.querySelector('#lesson-submit-btn') || !isSameQuestion) {
      footerEl.innerHTML = buildLessonFooterInnerHtml(ctrl, lesson);
      footerEl.querySelector('#lesson-submit-btn').addEventListener('click', () => ctrl.submitOrContinueLesson());
    } else {
      const submitBtn = footerEl.querySelector('#lesson-submit-btn');
      if (submitBtn) submitBtn.disabled = !ctrl.canSubmitLessonAction();
    }
  }

  /* ============ RESULT SCREEN + STREAK-UP + 3D KIBA ============ */

  let heroRaf = null;

  function renderResult(ctrl, host) {
    const summary = ctrl.resultSummary;
    if (!summary) return;
    if (heroRaf) { cancelAnimationFrame(heroRaf); heroRaf = null; }

    const game = ctrl.appState.game;
    const rank = ctrl.currentRank();
    const isDark = ctrl.isDark();
    const pct = summary.accuracyPct;
    const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;
    const title = pct === 100 ? 'Makellos!' : pct >= 90 ? 'Fantastisch!' : pct >= 60 ? 'Stark gelernt!' : 'Gut gekämpft!';
    const ctxLabel = summary.options.cat
      ? summary.options.cat
      : summary.options.mode === 'REVIEW'
        ? 'Wiederholung'
        : summary.options.mode === 'BELT'
          ? 'Neu im ' + global.TkdData.rankLabel(rank)
          : 'Training';

    // 3 Stars
    let starsHtml = '';
    for (let i = 1; i <= 3; i++) {
      const lit = i <= stars;
      const sz = i === 2 ? 44 : 36;
      const lift = i === 2 ? 'transform:translateY(-6px);' : '';
      starsHtml += `<div style="${lift}">
        <div class="result-star-item${lit ? '' : ' empty'}" style="${lit ? 'animation-delay:' + (240 + (i - 1) * 250) + 'ms' : ''}">
          ${V.starBadgeHtml(lit, sz, '#FFC800', '#E5B400', 'var(--line)')}
        </div>
      </div>`;
    }

    // Flawless Combo Progress Card
    let comboCardHtml = '';
    if (summary.isFlawless && summary.perfectCombo > 0) {
      const cycleFilled = summary.perfectCombo % 5 === 0 ? 5 : summary.perfectCombo % 5;
      const rem = 5 - cycleFilled;
      const isMil = summary.comboMilestoneReached;
      const accent = isMil ? 'var(--gold)' : 'var(--green)';
      const bg = isMil ? V.hexToRgba('#FFC800', isDark ? 0.16 : 0.10) : 'var(--surface)';
      let pips = '';
      for (let s = 1; s <= 5; s++) {
        pips += `<div style="flex:1;height:10px;border-radius:5px;background:${s <= cycleFilled ? accent : 'var(--line)'}"></div>`;
      }
      comboCardHtml = `<div class="tkd-card-3d" style="background:${bg};border-color:${isMil ? 'var(--gold)' : 'var(--line)'};box-shadow:0 3px 0 ${isMil ? 'var(--gold-d)' : 'var(--line)'}">
        <div class="h-between" style="margin-bottom:10px">
          <div class="h-row" style="gap:7px">
            ${V.iconHtml('bolt', accent, 19)}
            <span style="color:var(--head);font-weight:900;font-size:15.5px">${summary.perfectCombo}× Fehlerfrei-Kombo</span>
          </div>
          <span style="border-radius:9px;padding:3px 9px;font-size:11px;font-weight:900;background:${isMil ? 'var(--gold)' : V.hexToRgba('#58CC02', isDark ? 0.22 : 0.13)};color:${isMil ? '#422800' : isDark ? '#FFFFFF' : 'var(--green)'}">
            ${isMil ? summary.perfectCombo + 'er-KOMBO!' : 'noch ' + rem + ' bis 5er'}
          </span>
        </div>
        <div style="display:flex;gap:8px">${pips}</div>
      </div>`;
    }

    // Dynamic Streak-Up Card
    let streakCardHtml = '';
    if (summary.newStreakAwarded) {
      let daysHtml = '';
      for (let i = 0; i <= 6; i++) {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        const key = global.TkdEngine.todayString(d);
        const isToday = i === 6;
        const active = (game.daysXp[key] || 0) > 0 || isToday;
        daysHtml += `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">
          <div class="week-circle${active ? ' active' : ''}" style="${isToday ? 'background:var(--orange);box-shadow:0 0 0 4px rgba(255,150,0,0.28)' : ''}">
            ${active ? V.iconHtml('check', '#FFFFFF', 17, 3.2) : ''}
          </div>
          <span style="font-size:12.5px;font-weight:900;color:${isToday ? 'var(--orange)' : 'var(--mute)'}">${STREAK_DAY_LABELS[d.getDay()]}</span>
        </div>`;
      }
      streakCardHtml = `<div class="streak-card" style="animation-delay:1040ms">
        <div class="h-row" style="gap:14px">
          <div style="width:54px;height:54px;border-radius:16px;background:var(--warn-bg);border:2px solid rgba(255,150,0,0.55);display:flex;align-items:center;justify-content:center;flex-shrink:0">
            ${V.iconHtml('flame', 'var(--orange)', 30)}
          </div>
          <div style="flex:1">
            <div style="color:var(--orange);font-weight:900;font-size:11.5px;letter-spacing:0.9px">STREAK ERHÖHT!</div>
            <div class="h-row" style="gap:8px">
              <span class="streak-roll-viewport">
                <span class="streak-roll-track">
                  <span class="streak-roll-num">${summary.previousStreak}</span>
                  <span class="streak-roll-num">${summary.currentStreak}</span>
                </span>
              </span>
              <span style="color:var(--head);font-weight:900;font-size:20px">${summary.currentStreak === 1 ? 'Tag in Folge' : 'Tage in Folge'}</span>
            </div>
          </div>
        </div>
        <div class="week-row">${daysHtml}</div>
      </div>`;
    }

    // Achievements unlocked
    let achHtml = '';
    if (summary.freshAchievements.length) {
      const baseD = summary.newStreakAwarded ? 1850 : 1400;
      achHtml = summary.freshAchievements.map((ach, idx) => {
        const darker = V.darkenHex(ach.accentColor, 0.24);
        const tint = V.hexToRgba(ach.accentColor, isDark ? 0.14 : 0.08);
        return `<div class="ach-unlock-card" style="animation-delay:${baseD + idx * 240}ms;border-color:${ach.accentColor};box-shadow:0 4px 0 ${darker};background:${tint}">
          <div style="position:relative;flex-shrink:0">
            <div style="width:48px;height:48px;border-radius:15px;background:${ach.accentColor};box-shadow:0 3px 0 ${darker};display:flex;align-items:center;justify-content:center">
              ${V.achievementGlyphHtml(ach.icon, '#FFFFFF', 25)}
            </div>
            <span style="position:absolute;top:-4px;right:-5px;width:20px;height:20px;border-radius:50%;background:var(--gold);border:2px solid var(--surface);display:flex;align-items:center;justify-content:center">${V.iconHtml('check', '#FFFFFF', 11, 3.2)}</span>
          </div>
          <div style="flex:1">
            <div style="font-size:11px;font-weight:900;letter-spacing:0.9px;color:${isDark ? 'var(--gold)' : ach.accentColor}">ERFOLG FREIGESCHALTET</div>
            <div style="color:var(--head);font-weight:900;font-size:17px">${esc(ach.name)}</div>
            <div class="muted" style="font-size:13.5px">${esc(ach.description)}</div>
          </div>
        </div>`;
      }).join('');
    }

    // Collapsible Mistakes
    let missedHtml = '';
    if (summary.missedTerms.length) {
      missedHtml = `<div class="tkd-card" style="padding:0;overflow:hidden">
        <button type="button" id="res-toggle-missed" style="width:100%;padding:13px 16px;display:flex;align-items:center;justify-content:space-between">
          <span style="color:var(--head);font-weight:800;font-size:15px">Fehler ansehen (${summary.missedTerms.length})</span>
          <span id="res-missed-chev" style="transition:transform 240ms ease">${V.iconHtml('chevronDown', 'var(--mute)', 18)}</span>
        </button>
        <div id="res-missed-body" style="display:none;padding:0 12px 12px;flex-direction:column;gap:6px">
          ${summary.missedTerms.map(t => `<div style="border-radius:10px;background:var(--field);padding:8px 12px;display:flex;justify-content:space-between;gap:12px">
            <span style="color:var(--ink);font-size:14px">${esc(t.de[0])}</span>
            <span style="color:var(--blue);font-weight:900;font-size:14px;text-align:right">${esc(t.tkd[0])}</span>
          </div>`).join('')}
        </div>
      </div>`;
    }

    host.innerHTML = `<div class="lesson-shell">
      <div class="lesson-scroll">
        <div class="screen-container no-nav" style="max-width:560px;align-items:center;gap:14px;padding-top:calc(18px + var(--safe-top))">
          <div class="result-hero">
            <canvas id="res-hero-canvas" class="result-hero-canvas" width="328" height="328"></canvas>
            ${V.kibaMascotHtml(108, true)}
          </div>
          <div class="result-stars">${starsHtml}</div>
          <div style="text-align:center">
            <div style="color:var(--head);font-weight:900;font-size:29px;line-height:1.15">${title}</div>
            <div class="muted" style="margin-top:4px;font-size:15px">${esc(ctxLabel)} · ${summary.firstTryCorrect}/${summary.totalQuestions} ohne Fehler</div>
          </div>

          <div class="result-stats-row" style="margin-top:4px">
            <div class="result-stat-card" style="animation-delay:550ms">
              ${V.iconHtml('bolt', 'var(--gold)', 20)}
              <span id="res-xp-val" style="color:var(--gold);font-weight:900;font-size:22px">+0</span>
              <span class="muted" style="font-size:12px;font-weight:800">XP</span>
            </div>
            <div class="result-stat-card" style="animation-delay:720ms">
              ${V.iconHtml('target', 'var(--green)', 20)}
              <span id="res-acc-val" style="color:var(--green);font-weight:900;font-size:22px">0%</span>
              <span class="muted" style="font-size:12px;font-weight:800">Genauigkeit</span>
            </div>
            <div class="result-stat-card" style="animation-delay:890ms">
              ${V.iconHtml('clock', 'var(--blue)', 20)}
              <span style="color:var(--blue);font-weight:900;font-size:20px">${esc(summary.durationFormatted)}</span>
              <span class="muted" style="font-size:12px;font-weight:800">Zeit</span>
            </div>
          </div>

          ${comboCardHtml}
          ${streakCardHtml}

          <!-- Level Progress Card -->
          <div class="tkd-card-3d v-col" style="gap:10px">
            <div class="h-between">
              <div class="h-row" style="gap:8px">
                <span style="color:var(--head);font-weight:900;font-size:16px">Level ${summary.newLevel}</span>
                ${summary.newLevel > summary.prevLevel ? `<span style="border-radius:9px;background:var(--warn-bg);color:var(--warn-ink);padding:3px 8px;display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:900">${V.iconHtml('levelUp', 'var(--warn-ink)', 14)}LEVEL UP</span>` : ''}
              </div>
              <span class="muted" style="font-size:14px">noch ${summary.xpToNextLevel} XP</span>
            </div>
            <div class="glossy-meter gold" style="height:13px">
              <div id="res-lv-bar" class="glossy-meter-fill" style="width:${Math.round(summary.levelPctStart * 100)}%"></div>
            </div>
          </div>

          ${achHtml}
          ${missedHtml}
        </div>
      </div>

      <div class="lesson-footer">
        <div class="lesson-footer-inner v-col" style="max-width:560px;gap:10px">
          ${Core.btnHtml({ text: summary.nextPathNode ? 'Weiter' : 'Nächste Lektion', attrs: 'id="res-next-btn"' })}
          ${summary.missedTerms.length ? Core.btnHtml({ text: `Fehler wiederholen (${summary.missedTerms.length})`, style: 'ghost', attrs: 'id="res-retry-btn"' }) : ''}
          <button type="button" id="res-home-btn" style="width:100%;padding:6px;color:var(--mute);font-weight:900;font-size:13.5px;letter-spacing:0.8px">ZUM KURS</button>
        </div>
      </div>
    </div>`;

    // Animate Hero Sunburst Canvas
    const hCanvas = host.querySelector('#res-hero-canvas');
    if (hCanvas) {
      const ctx = hCanvas.getContext('2d');
      const startT = performance.now();
      function drawHero(now) {
        if (!hCanvas.isConnected) { heroRaf = null; return; }
        const elapsed = now - startT;
        ctx.setTransform(2, 0, 0, 2, 0, 0);
        ctx.clearRect(0, 0, 164, 164);
        const cx = 82, cy = 82, maxR = 82;
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxR);
        g.addColorStop(0, 'rgba(255,200,0,0.28)'); g.addColorStop(0.55, 'rgba(88,204,2,0.08)'); g.addColorStop(1, 'transparent');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, maxR, 0, Math.PI * 2); ctx.fill();

        const sunAngle = (elapsed / 26000) * 360;
        for (let i = 0; i < 12; i++) {
          const rad = ((sunAngle + i * 30) * Math.PI) / 180;
          const r0 = maxR * 0.54, r1 = maxR * (i % 2 === 0 ? 0.88 : 0.76);
          ctx.strokeStyle = `rgba(255,200,0,${i % 2 === 0 ? 0.34 : 0.18})`;
          ctx.lineWidth = 2.6; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(rad) * r0, cy + Math.sin(rad) * r0);
          ctx.lineTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
          ctx.stroke();
        }
        const r1 = Math.min(1, elapsed / 1750);
        if (r1 < 0.99) {
          ctx.strokeStyle = `rgba(255,200,0,${(1 - r1) * 0.50})`; ctx.lineWidth = 3.5 * (1 - r1) + 1;
          ctx.beginPath(); ctx.arc(cx, cy, maxR * (0.36 + 0.64 * r1), 0, Math.PI * 2); ctx.stroke();
        }
        if (elapsed > 320) {
          const r2 = Math.min(1, (elapsed - 320) / 2000);
          if (r2 < 0.99) {
            ctx.strokeStyle = `rgba(88,204,2,${(1 - r2) * 0.42})`; ctx.lineWidth = 2.8 * (1 - r2) + 0.8;
            ctx.beginPath(); ctx.arc(cx, cy, maxR * (0.34 + 0.66 * r2), 0, Math.PI * 2); ctx.stroke();
          }
        }
        heroRaf = requestAnimationFrame(drawHero);
      }
      heroRaf = requestAnimationFrame(drawHero);
    }

    // Slow clean count-up for XP & Accuracy + Level bar fill
    setTimeout(() => {
      const xpEl = host.querySelector('#res-xp-val');
      const accEl = host.querySelector('#res-acc-val');
      if (!xpEl || !accEl) return;
      const t0 = performance.now();
      function tick(now) {
        if (!xpEl.isConnected) return;
        const p = Math.min(1, (now - t0) / 1150);
        const e = 1 - Math.pow(1 - p, 3);
        xpEl.textContent = '+' + Math.round(summary.totalEarnedXp * e);
        accEl.textContent = Math.round(pct * e) + '%';
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, 680);

    setTimeout(() => {
      const bar = host.querySelector('#res-lv-bar');
      if (bar) bar.style.width = Math.round(summary.levelPctEnd * 100) + '%';
    }, summary.newStreakAwarded ? 1420 : 1150);

    // One-time celebration sounds & confetti
    if (!summary._fxPlayed) {
      summary._fxPlayed = true;
      if (pct >= 60 || summary.freshAchievements.length || summary.newStreakAwarded) {
        setTimeout(() => {
          V.triggerConfetti(pct === 100 || summary.freshAchievements.length ? 54 : pct >= 90 || summary.newStreakAwarded ? 42 : 26, false);
        }, 460);
      }
      if (summary.comboMilestoneReached) {
        showKiba3DComboOverlay(summary.perfectCombo);
        setTimeout(() => {
          global.TkdSound.playComboMilestone();
          global.TkdHaptics.comboMilestone();
          V.triggerConfetti(64, false);
        }, 260);
      }
      if (summary.newStreakAwarded) {
        setTimeout(() => {
          global.TkdSound.playStreak();
          global.TkdHaptics.streakUp();
        }, 1180);
      }
      if (summary.freshAchievements.length) {
        setTimeout(() => {
          global.TkdSound.playAchievement();
          global.TkdHaptics.achievement();
        }, summary.newStreakAwarded ? 1950 : 1450);
      }
    }

    const tog = host.querySelector('#res-toggle-missed');
    if (tog) {
      let open = false;
      tog.addEventListener('click', () => {
        open = !open;
        host.querySelector('#res-missed-body').style.display = open ? 'flex' : 'none';
        host.querySelector('#res-missed-chev').style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)';
      });
    }
    host.querySelector('#res-next-btn').addEventListener('click', () => ctrl.startAgainFromResult());
    const retryBtn = host.querySelector('#res-retry-btn');
    if (retryBtn) retryBtn.addEventListener('click', () => ctrl.retryMissedFromResult());
    host.querySelector('#res-home-btn').addEventListener('click', () => ctrl.navigateTo('HOME'));
  }

  /**
   * Once-only auto-dismissing 3D Kiba 5x Flawless-Lesson Combo Celebration Overlay
   * (no replay button — plays once cleanly for 3.4s and fades away).
   */
  function showKiba3DComboOverlay(comboCount) {
    const existing = document.getElementById('kiba3d-overlay');
    if (existing) existing.remove();

    const headline = comboCount >= 20 ? `${comboCount}× makellos in Folge!`
      : comboCount >= 15 ? `Unglaubliche ${comboCount}er-Kombo!`
      : comboCount >= 10 ? `${comboCount}× fehlerfrei – Meisterklasse!`
      : `${comboCount}× fehlerfrei in Folge!`;

    const line = comboCount >= 15 ? 'Kiba verneigt sich – dein Fokus und deine Disziplin sind auf Dan-Niveau!'
      : comboCount >= 10 ? 'Zehn makellose Runden am Stück – das ist echte Taekwon-Do-Präzision!'
      : 'Starke Disziplin! Fünf Lektionen ohne einen einzigen Fehler – weiter so!';

    const ov = document.createElement('div');
    ov.id = 'kiba3d-overlay';
    ov.className = 'kiba3d-overlay';
    ov.innerHTML = `<div class="kiba3d-col">
      <div class="kiba3d-pill">
        ${V.starBadgeHtml(true, 16, '#4F2E00', '#3A2000', 'transparent')}
        <span>${comboCount}× FEHLERFREI-KOMBO</span>
      </div>
      <div class="kiba3d-stage">
        <div class="kiba3d-ring"></div>
        <div class="kiba3d-coin">
          <div class="kiba3d-coin-depth" style="background:#9C6200;transform:translateZ(-8px)"></div>
          <div class="kiba3d-coin-depth" style="background:#C48200;transform:translateZ(-4px)"></div>
          <div class="kiba3d-coin-depth" style="background:#E6A300;transform:translateZ(0px)"></div>
          <div class="kiba3d-coin-face">
            <div class="kiba3d-emerald">${V.kibaMascotHtml(134, true)}</div>
            <div class="kiba3d-glint"></div>
          </div>
        </div>
      </div>
      <div class="kiba3d-card">
        <div style="color:var(--head);font-weight:900;font-size:22px">${esc(headline)}</div>
        <div style="color:var(--ink);font-size:15px;line-height:1.4">${esc(line)}</div>
        <div class="kiba3d-timer-track"><div class="kiba3d-timer-fill"></div></div>
      </div>
    </div>`;

    document.body.appendChild(ov);
    let dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      ov.style.transition = 'opacity 240ms ease';
      ov.style.opacity = '0';
      setTimeout(() => ov.remove(), 250);
    }
    setTimeout(() => {
      ov.addEventListener('click', dismiss, { once: true });
    }, 680);
    setTimeout(dismiss, 3400);
  }

  global.TkdScreensLearn = { renderLesson, renderResult, showKiba3DComboOverlay };
})(window);
