/* ==========================================================================
   TKDLingo Web — Core Screens: BootSplash, Onboarding, Home, Train, Vocab, Profile
   ========================================================================== */
(function (global) {
  'use strict';

  const V = global.TkdVectors;
  const esc = V.esc;
  const PATH_OFFSETS = [0, -40, -64, -40, 0, 40, 64, 40];
  const DAY_NAMES = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

  /* ============ SHARED UI BUILDERS ============ */

  function mascotSpeechHtml(text, mascotSize, isPrompt, isTkdPrompt) {
    return `<div class="mascot-row">
      ${V.kibaMascotHtml(mascotSize || 70, false)}
      <div class="speech-bubble${isPrompt ? ' prompt' : ''}${isTkdPrompt ? ' tkd' : ''}">${esc(text)}</div>
    </div>`;
  }

  function glossyMeterHtml(fraction, isGold, heightPx) {
    const pct = Math.max(0, Math.min(100, Math.round((fraction || 0) * 1000) / 10));
    return `<div class="glossy-meter${isGold ? ' gold' : ''}" style="height:${heightPx || 16}px">
      <div class="glossy-meter-fill" style="width:${pct}%"></div>
    </div>`;
  }

  function btnHtml(opts) {
    const style = opts.style || 'primary';
    const disabled = opts.disabled ? ' disabled' : '';
    const sub = opts.subtext ? `<span class="tkd-btn-sub">${esc(opts.subtext)}</span>` : '';
    return `<div class="tkd-btn-wrap">
      <button type="button" class="tkd-btn ${style}" ${opts.attrs || ''}${disabled}>
        <span class="tkd-btn-main">${esc(opts.text)}</span>${sub}
      </button>
    </div>`;
  }

  /* ============ 1. BOOT SPLASH ============ */

  function runBootSplash(onDone) {
    const el = document.getElementById('boot-splash');
    if (!el) { onDone(); return; }
    el.className = 'boot-splash';
    el.innerHTML = `<div class="splash-center">
      <div class="splash-logo-stage">
        <div class="splash-ripple"></div>
        <img class="splash-logo-img" src="assets/splash-icon.png" alt="TKDLingo"/>
      </div>
      <div class="splash-wordmark">
        <div class="splash-title">TKDLingo</div>
        <div class="splash-sub">TAEKWONDO TRAINER</div>
      </div>
    </div>`;
    setTimeout(() => {
      el.classList.add('exiting');
      setTimeout(() => {
        el.classList.add('hidden');
        el.innerHTML = '';
        onDone();
      }, 310);
    }, 1150);
  }

  /* ============ 2. ONBOARDING (5 STEPS) ============ */

  function renderThemePreviewCard(title, isDarkCard, selected, prefKey) {
    const bg = isDarkCard ? '#131F24' : '#FFFFFF';
    const surf = isDarkCard ? '#1C2B33' : '#FFFFFF';
    const line = isDarkCard ? '#2F4450' : '#E5E5E5';
    const head = isDarkCard ? '#FFFFFF' : '#3C3C3C';
    const icon = isDarkCard ? V.iconHtml('moon', '#1CB0F6', 20) : V.iconHtml('sun', '#FF9600', 20);
    return `<button type="button" class="theme-preview-card${selected ? ' selected' : ''}" data-theme-pick="${prefKey}">
      <div class="mini-phone" style="background:${bg};border:1.5px solid ${line}">
        <div class="h-between">
          <div style="display:flex;gap:5px">
            <span style="width:10px;height:10px;border-radius:50%;background:#FF9600;display:inline-block"></span>
            <span style="width:10px;height:10px;border-radius:50%;background:#FFC800;display:inline-block"></span>
            <span style="width:10px;height:10px;border-radius:50%;background:#CE82FF;display:inline-block"></span>
          </div>
          <span style="width:24px;height:7px;border-radius:3px;background:${line};display:inline-block"></span>
        </div>
        <div style="height:8px;border-radius:4px;background:${line};overflow:hidden">
          <div style="width:65%;height:100%;background:#58CC02;border-radius:4px"></div>
        </div>
        <div style="border-radius:9px;background:${surf};border:1.5px solid ${line};padding:8px;display:flex;flex-direction:column;gap:5px">
          <div style="width:72%;height:7px;border-radius:3px;background:${head};opacity:0.85"></div>
          <div style="width:48%;height:6px;border-radius:3px;background:${line}"></div>
        </div>
        <div style="height:20px;border-radius:7px;background:#58CC02;box-shadow:0 2px 0 #58A700"></div>
      </div>
      <div class="h-row" style="gap:6px">
        ${icon}
        <span style="font-weight:900;font-size:15.5px;color:${selected ? 'var(--blue)' : 'var(--head)'}">${title}</span>
      </div>
    </button>`;
  }

  function renderOnboarding(ctrl, host) {
    const o = ctrl.onboarding;
    const mascotLines = [
      'Hallo! Ich bin Kiba, dein Trainingspartner. Wie heißt du?',
      'Hell oder Dunkel – in welchem Look möchtest du trainieren?',
      'Welchen Gürtel trägst du gerade?',
      'Gestalte deinen eigenen Taekwondo-Avatar!',
      'Zerschlage das Brett zur Bestätigung – KIAP!',
    ];
    let dots = '';
    for (let i = 1; i <= 5; i++) {
      dots += `<span class="onb-dot${i === o.step ? ' active' : i < o.step ? ' done' : ''}"></span>`;
    }

    let stepBody = '';
    if (o.step === 1) {
      stepBody = `
        <h1 class="onb-h1">Willkommen bei TKDLingo!</h1>
        <p class="onb-lead">Wir bereiten dein persönliches Training vor. Wie sollen wir dich nennen?</p>
        <div style="margin-top:6px">
          <label class="field-label" for="onb-name-input">Dein Benutzername</label>
          <input id="onb-name-input" class="tkd-input" type="text" maxlength="20" placeholder="z. B. Max" value="${esc(o.name)}" autocomplete="off" autocorrect="off" />
          <div id="onb-name-err" style="min-height:22px;margin-top:4px;color:var(--red);font-weight:800;font-size:14.5px">${esc(o.error)}</div>
          <div class="muted" style="font-size:14px">2–20 Zeichen. Du kannst ihn jederzeit ändern.</div>
        </div>
        <div style="margin-top:6px">${btnHtml({ text: 'Weiter', attrs: 'id="onb-next-btn"' })}</div>
      `;
    } else if (o.step === 2) {
      const autoSel = ctrl.themePref === 'auto';
      stepBody = `
        <h1 class="onb-h1">Wähle dein Design</h1>
        <p class="onb-lead">Tippe auf eine Vorschau – das Design wechselt sofort live.</p>
        <div class="theme-preview-row" style="margin-top:6px">
          ${renderThemePreviewCard('Hell', false, ctrl.themePref === 'light', 'light')}
          ${renderThemePreviewCard('Dunkel', true, ctrl.themePref === 'dark', 'dark')}
        </div>
        <button type="button" class="select-opt-row${autoSel ? ' selected' : ''}" data-theme-pick="auto" style="margin-top:2px">
          <span style="width:26px;height:26px;border-radius:50%;overflow:hidden;border:2px solid ${autoSel ? 'var(--blue)' : 'var(--line)'};display:flex;flex-shrink:0">
            <span style="flex:1;background:#FFFFFF"></span><span style="flex:1;background:#131F24"></span>
          </span>
          <span style="flex:1;display:flex;flex-direction:column;gap:1px">
            <span style="font-weight:900;font-size:16px;color:${autoSel ? 'var(--blue)' : 'var(--head)'}">Automatisch (System)</span>
            <span class="muted" style="font-size:13px">Passt sich deinem Handy an</span>
          </span>
          ${autoSel ? `<span style="width:24px;height:24px;border-radius:50%;background:var(--blue);display:flex;align-items:center;justify-content:center">${V.iconHtml('check', '#FFFFFF', 14, 3.2)}</span>` : ''}
        </button>
        <div style="margin-top:6px">${btnHtml({ text: 'Weiter', attrs: 'id="onb-next-btn"' })}</div>
        ${btnHtml({ text: 'Zurück', style: 'ghost', attrs: 'id="onb-back-btn"' })}
      `;
    } else if (o.step === 3) {
      const selBelt = global.TkdData.beltById(o.belt);
      const availCnt = global.TkdData.avail(global.TkdData.rankFor(selBelt.id, o.dan)).length;
      const cards = global.TkdData.BELT_LEVELS.map(b => {
        const isSel = b.id === o.belt;
        return `<button type="button" class="belt-card${isSel ? ' selected' : ''}" data-belt-pick="${b.id}">
          ${V.beltGraphicHtml(b, o.dan, 84)}
          <span style="font-weight:900;font-size:15px;color:${isSel ? 'var(--blue)' : 'var(--head)'}">${esc(b.name)}</span>
          <span class="muted" style="font-size:12.5px">${esc(b.kupLabel)}</span>
        </button>`;
      }).join('');
      const danPicker = o.belt === 'dan' ? `
        <div style="margin-top:4px">
          <span class="field-label">Dan-Grad</span>
          <button type="button" class="tkd-dropdown-trigger" id="onb-dan-trigger">
            <span class="tkd-dropdown-val">${o.dan}. Dan</span>
            ${V.iconHtml('chevronDown', 'var(--mute)', 18)}
          </button>
        </div>` : '';
      stepBody = `
        <h1 class="onb-h1">Welchen Gürtel trägst du?</h1>
        <p class="onb-lead">Danach richten sich Fragen und Lernpfad.</p>
        <div class="belt-grid" style="margin-top:4px">${cards}</div>
        ${danPicker}
        <div class="tkd-card" style="margin-top:4px;font-size:16px">
          Perfekt! Du trainierst aktuell auf dem Niveau <strong style="color:var(--head);font-weight:900">${esc(global.TkdData.beltName(selBelt.id, o.dan))}</strong> – dazu passen <strong style="color:var(--head);font-weight:900">${availCnt}</strong> Begriffe.
        </div>
        ${btnHtml({ text: 'Weiter', attrs: 'id="onb-next-btn"' })}
        ${btnHtml({ text: 'Zurück', style: 'ghost', attrs: 'id="onb-back-btn"' })}
      `;
    } else if (o.step === 4) {
      const selBelt = global.TkdData.beltById(o.belt);
      stepBody = `
        <h1 class="onb-h1">Erstelle deinen Avatar</h1>
        <p class="onb-lead" style="font-size:15.5px">Dein Charakter trägt automatisch deinen aktuellen Gürtelgrad (${esc(global.TkdData.beltName(selBelt.id, o.dan))}).</p>
        <div id="onb-avatar-editor-slot" style="margin-top:4px"></div>
        <div style="margin-top:6px">${btnHtml({ text: 'Weiter', attrs: 'id="onb-next-btn"' })}</div>
        ${btnHtml({ text: 'Zurück', style: 'ghost', attrs: 'id="onb-back-btn"' })}
      `;
    } else {
      const b = global.TkdData.beltById(o.belt);
      stepBody = `
        <h1 class="onb-h1" style="text-align:center">Bereit für den Dojang, ${esc(o.name)}?</h1>
        <div class="h-row" style="justify-content:center;gap:14px;margin:4px 0">
          ${global.TkdAvatar.avatarBoxHtml(o.avatar, b, o.dan, 92, 20, ctrl.isDark(), false)}
          <div>
            <div style="font-size:20px;font-weight:900;color:var(--head)">${esc(o.name)}</div>
            <div style="font-size:15.5px;font-weight:800;color:var(--blue)">${esc(global.TkdData.beltName(b.id, o.dan))}</div>
          </div>
        </div>
        <div id="onb-board-break-slot"></div>
        ${btnHtml({ text: 'Zurück', style: 'ghost', attrs: 'id="onb-back-btn"' })}
      `;
    }

    host.innerHTML = `<div class="scroll-screen">
      <div class="screen-container no-nav">
        <div class="onb-dots">${dots}</div>
        ${mascotSpeechHtml(mascotLines[o.step - 1] || mascotLines[0], 82, false, false)}
        ${stepBody}
      </div>
    </div>`;

    const nameIn = host.querySelector('#onb-name-input');
    if (nameIn) {
      nameIn.addEventListener('input', () => {
        ctrl.updateOnboardingName(nameIn.value);
        const errEl = host.querySelector('#onb-name-err');
        if (errEl && ctrl.onboarding.error) { ctrl.onboarding.error = ''; errEl.textContent = ''; }
      });
      nameIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); ctrl.onboardingNext(); }
      });
    }
    host.querySelectorAll('[data-theme-pick]').forEach(btn => {
      btn.addEventListener('click', () => ctrl.setTheme(btn.getAttribute('data-theme-pick')));
    });
    host.querySelectorAll('[data-belt-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        global.TkdSound.playTap();
        ctrl.updateOnboardingBelt(btn.getAttribute('data-belt-pick'));
      });
    });
    const danTrig = host.querySelector('#onb-dan-trigger');
    if (danTrig) {
      danTrig.addEventListener('click', () => {
        ctrl.openSelectDialog({
          title: 'Dan-Grad wählen',
          selected: o.dan,
          options: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => ({ value: d, label: d + '. Dan' })),
          onSelect: (val) => ctrl.updateOnboardingDan(val),
        });
      });
    }
    const avSlot = host.querySelector('#onb-avatar-editor-slot');
    if (avSlot) {
      global.TkdAvatar.mountEditor(avSlot, {
        config: o.avatar,
        belt: global.TkdData.beltById(o.belt),
        dan: o.dan,
        isDark: ctrl.isDark(),
        onChange: (cfg) => ctrl.updateOnboardingAvatar(cfg),
      });
    }
    const bbSlot = host.querySelector('#onb-board-break-slot');
    if (bbSlot) {
      global.TkdBoardBreak.mount(bbSlot, {
        userName: o.name,
        onWoodHit: (stage) => { global.TkdSound.playWoodHit(stage); global.TkdHaptics.woodHit(); },
        onBoardBrokenSound: () => { global.TkdSound.playBoardBreak(); global.TkdHaptics.comboMilestone(); },
        onTriggerConfetti: () => V.triggerConfetti(56, false),
        onConfirmed: () => ctrl.onboardingFinish(),
      });
    }
    const nextBtn = host.querySelector('#onb-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', () => ctrl.onboardingNext());
    const backBtn = host.querySelector('#onb-back-btn');
    if (backBtn) backBtn.addEventListener('click', () => ctrl.onboardingBack());
  }

  /* ============ 3. HOME SCREEN (KURS / LERNEN) ============ */

  function renderHome(ctrl, host) {
    const profile = ctrl.profileOrDefault();
    const game = ctrl.appState.game;
    const belt = global.TkdData.beltById(profile.belt);
    const rank = ctrl.currentRank();
    const lv = global.TkdData.level(game.xp);
    const streak = global.TkdEngine.streakNow(game);
    const plan = global.TkdData.buildPlan(rank);
    const nextNode = global.TkdData.nextNode(plan, game);
    const selectedId = ctrl.selectedPathNodeId;

    let planHtml = '';
    for (const sec of plan) {
      planHtml += `<div class="section-header${sec.index === 0 ? ' first' : ''}">
        <div class="section-kicker">ABSCHNITT ${sec.index + 1}</div>
        <div class="section-title">${esc(sec.name)}</div>
      </div>`;

      for (const unit of sec.units) {
        const locked = unit.availableTerms.length === 0;
        const pct = Math.round(global.TkdData.mastery(unit.availableTerms, game) * 100);
        const shadow = locked ? 'rgba(0,0,0,0.12)' : V.darkenHex(unit.color, 0.22);
        const icon = locked ? V.iconHtml('lock', 'var(--mute)', 34) : V.categoryIconHtml(unit.cat, '#FFFFFF', 34);
        const rightTxt = locked
          ? 'ab ' + global.TkdData.beltOfTier(global.TkdData.minTier(unit.cat))
          : pct + '%';

        planHtml += `<div class="unit-banner${locked ? ' locked' : ''}" style="background:${locked ? 'var(--lock-bg)' : unit.color};box-shadow:0 5px 0 ${shadow}">
          ${icon}
          <div class="unit-banner-mid">
            <div class="unit-banner-sub">Einheit ${unit.number}${locked ? '' : ' · ' + unit.availableTerms.length + ' Begriffe'}</div>
            <div class="unit-banner-name">${esc(unit.cat)}</div>
          </div>
          <div class="unit-banner-right">${esc(rightTxt)}</div>
        </div>`;

        planHtml += `<div class="path-lane">`;
        unit.nodes.forEach((node, idx) => {
          const isDone = global.TkdData.nodeDone(node, game);
          const isUnlocked = global.TkdData.isNodeUnlockedInUnit(unit, idx, game);
          const isSelected = selectedId === node.id && isUnlocked;
          const isNext = nextNode && nextNode.id === node.id && !isSelected;
          const xOff = PATH_OFFSETS[idx % PATH_OFFSETS.length];
          const visLocked = node.isLocked || !isUnlocked;

          const face = visLocked ? 'var(--lock-bg)' : node.color;
          const lip = visLocked ? 'rgba(0,0,0,0.16)' : V.darkenHex(node.color, 0.28);
          const glyph = visLocked
            ? V.iconHtml('lock', 'var(--mute)', 30)
            : node.isTest
              ? V.iconHtml('trophy', '#FFFFFF', 30)
              : V.categoryIconHtml(node.cat, '#FFFFFF', 32);

          const startTag = isNext
            ? `<div class="start-tag-wrap"><div class="start-tag">START</div><div class="start-tag-caret"></div></div>`
            : '';

          const ripple = isNext
            ? `<div class="path-node-ripple" style="border-color:${node.color}"></div>`
            : '';

          const doneBadge = isDone && !visLocked
            ? `<span class="path-node-done-badge">${V.iconHtml('check', '#FFFFFF', 14, 3.2)}</span>`
            : '';

          let bubbleHtml = '';
          if (isSelected) {
            const darker = V.darkenHex(node.color, 0.24);
            bubbleHtml = `<div class="node-bubble-wrap" data-bubble-stop="1">
              <div class="node-bubble-caret" style="border-bottom-color:${node.color};transform:translateX(${xOff}px)"></div>
              <div class="node-bubble" style="background:${node.color};box-shadow:0 4px 0 ${darker}">
                <div class="node-bubble-title">${esc(node.label)}</div>
                <button type="button" class="node-bubble-start" data-start-node="${esc(node.id)}" style="color:${node.color}">
                  ${isDone ? 'NOCHMAL ÜBEN' : 'STARTEN'}
                </button>
              </div>
            </div>`;
          }

          planHtml += `<div class="path-node-wrap" data-wrap-id="${esc(node.id)}" data-x-off="${xOff}" data-node-color="${esc(node.color)}" data-node-label="${esc(node.label)}" data-node-done="${isDone ? '1' : '0'}">
            <div class="path-node-col" style="transform:translateX(${xOff}px)">
              ${startTag}
              <div class="path-node-btn-box">
                ${ripple}
                <button type="button" class="path-node-btn${node.isTest ? ' test-node' : ''}${isSelected ? ' selected' : ''}"
                        data-node-id="${esc(node.id)}"
                        data-lip-color="${esc(lip)}"
                        aria-label="${esc(node.label)}"
                        style="background:${face};box-shadow:0 ${isSelected ? 4 : 7}px 0 ${lip}">
                  ${glyph}
                  ${doneBadge}
                </button>
              </div>
            </div>
            ${bubbleHtml}
          </div>`;
        });
        planHtml += `</div>`;
      }
    }

    const existingScroll = host.querySelector('#home-scroll');
    const prevScroll = existingScroll ? existingScroll.scrollTop : (ctrl._homeScrollTop || 0);
    const shouldResetScroll = ctrl.consumeResetHomeScroll();

    // Fast in-place bubble toggle when staying on Home so scroll position & DOM NEVER jump or reload!
    if (existingScroll && !shouldResetScroll && ctrl._homeBubbleOnlyUpdate) {
      ctrl._homeBubbleOnlyUpdate = false;
      existingScroll.querySelectorAll('.node-bubble-wrap').forEach(el => el.remove());
      existingScroll.querySelectorAll('.path-node-wrap').forEach(wrap => {
        const wid = wrap.getAttribute('data-wrap-id');
        const isSel = !!(selectedId && wid === selectedId);
        const btn = wrap.querySelector('.path-node-btn');
        if (btn) {
          const lip = btn.getAttribute('data-lip-color') || 'rgba(0,0,0,0.22)';
          btn.classList.toggle('selected', isSel);
          btn.style.boxShadow = `0 ${isSel ? 4 : 7}px 0 ${lip}`;
        }
        const tag = wrap.querySelector('.start-tag-wrap');
        if (tag) tag.style.display = isSel ? 'none' : '';
        const rip = wrap.querySelector('.path-node-ripple');
        if (rip) rip.style.display = isSel ? 'none' : '';
      });
      if (selectedId) {
        const wrap = Array.from(existingScroll.querySelectorAll('.path-node-wrap'))
          .find(w => w.getAttribute('data-wrap-id') === selectedId);
        if (wrap) {
          const xOff = parseInt(wrap.getAttribute('data-x-off') || '0', 10);
          const col = wrap.getAttribute('data-node-color') || '#58CC02';
          const lbl = wrap.getAttribute('data-node-label') || '';
          const isDone = wrap.getAttribute('data-node-done') === '1';
          const darker = V.darkenHex(col, 0.24);
          const bDiv = document.createElement('div');
          bDiv.className = 'node-bubble-wrap';
          bDiv.setAttribute('data-bubble-stop', '1');
          bDiv.innerHTML = `<div class="node-bubble-caret" style="border-bottom-color:${col};transform:translateX(${xOff}px)"></div>
            <div class="node-bubble" style="background:${col};box-shadow:0 4px 0 ${darker}">
              <div class="node-bubble-title">${esc(lbl)}</div>
              <button type="button" class="node-bubble-start" data-start-node="${esc(selectedId)}" style="color:${col}">
                ${isDone ? 'NOCHMAL ÜBEN' : 'STARTEN'}
              </button>
            </div>`;
          bDiv.addEventListener('click', (e) => e.stopPropagation());
          bDiv.querySelector('[data-start-node]').addEventListener('click', (e) => {
            e.stopPropagation();
            ctrl.startPathNode(selectedId);
          });
          wrap.appendChild(bDiv);

          // Gently nudge into view ONLY if bubble overflows visible viewport bottom/top
          const scRect = existingScroll.getBoundingClientRect();
          const bRect = bDiv.getBoundingClientRect();
          const navEl = document.querySelector('.bottom-nav');
          const navH = (navEl && navEl.offsetParent !== null) ? navEl.getBoundingClientRect().height : 0;
          const safeBottom = scRect.bottom - navH - 14;
          if (bRect.bottom > safeBottom) {
            existingScroll.scrollBy({ top: bRect.bottom - safeBottom + 16, behavior: 'smooth' });
          } else if (bRect.top < scRect.top + 16) {
            existingScroll.scrollBy({ top: bRect.top - scRect.top - 24, behavior: 'smooth' });
          }
        }
      }
      return;
    }
    ctrl._homeBubbleOnlyUpdate = false;

    host.innerHTML = `
      <div class="home-topbar">
        <div class="home-topbar-inner">
          <div class="stat-pill" style="color:var(--orange)">${V.iconHtml('flame', 'var(--orange)', 26)}<span>${streak}</span></div>
          <div class="stat-pill" style="color:var(--gold)">${V.iconHtml('bolt', 'var(--gold)', 26)}<span>${game.xp}</span></div>
          <div class="stat-pill" style="color:var(--purple)">${V.iconHtml('star', 'var(--purple)', 26)}<span>${lv}</span></div>
          ${V.beltGraphicHtml(belt, profile.dan, 64)}
        </div>
      </div>
      <div class="scroll-screen" id="home-scroll">
        <div class="screen-container" style="padding-top:8px">
          ${mascotSpeechHtml('Hallo, ' + profile.name, 54, false, false)}
          ${planHtml}
        </div>
      </div>
    `;

    const sc = host.querySelector('#home-scroll');
    if (sc) {
      if (shouldResetScroll) {
        sc.scrollTop = 0;
        ctrl._homeScrollTop = 0;
      } else {
        sc.scrollTop = prevScroll;
        ctrl._homeScrollTop = prevScroll;
      }
      sc.addEventListener('scroll', () => {
        ctrl._homeScrollTop = sc.scrollTop;
      }, { passive: true });
      sc.addEventListener('click', () => {
        if (ctrl.selectedPathNodeId) ctrl.dismissPathNodeBubble();
      });
    }

    host.querySelectorAll('[data-node-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        ctrl.selectPathNode(btn.getAttribute('data-node-id'));
      });
    });
    host.querySelectorAll('[data-start-node]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        ctrl.startPathNode(btn.getAttribute('data-start-node'));
      });
    });
    host.querySelectorAll('[data-bubble-stop]').forEach(b => {
      b.addEventListener('click', (e) => e.stopPropagation());
    });
  }

  /* ============ 4. TRAIN SCREEN (ÜBUNGSBEREICH: QUIZ | FORMEN) ============ */

  function renderTrain(ctrl, host) {
    const game = ctrl.appState.game;
    const rank = ctrl.currentRank();
    const now = Date.now();
    const av = global.TkdData.avail(rank);
    const due = av.filter(t => {
      const r = game.terms[t.key];
      return r && r.dueMillis <= now;
    }).length;
    const own = global.TkdData.ownBelt(rank).length;
    const lab = global.TkdData.rankLabel(rank);
    const subTab = ctrl.trainSubTab;

    let bodyHtml = '';
    if (subTab === 'FORMS') {
      bodyHtml = `<div id="forms-overview-slot"></div>`;
    } else {
      const catBtns = global.TkdData.CATS.map(cat => {
        const count = global.TkdData.availCat(cat, rank).length;
        return btnHtml({
          text: cat,
          subtext: count > 0 ? count + ' Begriffe für deinen Gürtel' : 'Für deinen Gürtel noch keine Begriffe',
          style: 'ghost',
          disabled: count === 0,
          attrs: `data-train-cat="${esc(cat)}"`,
        });
      }).join('');

      bodyHtml = `
        ${btnHtml({ text: `Wiederholen (${due} fällig)`, attrs: 'data-train-mode="REVIEW"' })}
        ${btnHtml({
          text: `Neu im ${lab}`,
          subtext: `${own} Begriffe mit der ID ${global.TkdData.RANKS[rank]}`,
          style: 'ghost',
          disabled: own === 0,
          attrs: 'data-train-mode="BELT"',
        })}
        ${btnHtml({
          text: `Alles bis ${lab}`,
          subtext: `${av.length} Begriffe`,
          style: 'ghost',
          attrs: 'data-train-mode="FREE"',
        })}
        <h2 class="section-h2">Training nach Kategorie</h2>
        <div class="v-col">${catBtns}</div>
      `;
    }

    host.innerHTML = `<div class="scroll-screen">
      <div class="screen-container wide-680">
        <h1 class="page-h1">Übungsbereich</h1>
        <div class="seg-bar">
          <button type="button" class="seg-btn${subTab === 'QUIZ' ? ' active' : ''}" data-subtab="QUIZ">
            ${V.iconHtml('navTrain', subTab === 'QUIZ' ? 'var(--blue)' : 'var(--mute)', 19)}
            <span>QUIZ</span>
          </button>
          <button type="button" class="seg-btn${subTab === 'FORMS' ? ' active' : ''}" data-subtab="FORMS">
            ${V.iconHtml('forms', subTab === 'FORMS' ? 'var(--blue)' : 'var(--mute)', 19)}
            <span>FORMEN (${global.HyongRepository.ALL_FORMS.length})</span>
          </button>
        </div>
        ${bodyHtml}
      </div>
    </div>`;

    host.querySelectorAll('[data-subtab]').forEach(btn => {
      btn.addEventListener('click', () => ctrl.selectTrainSubTab(btn.getAttribute('data-subtab')));
    });
    host.querySelectorAll('[data-train-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        global.TkdSound.playTap();
        ctrl.startLesson({ mode: btn.getAttribute('data-train-mode'), cat: '' });
      });
    });
    host.querySelectorAll('[data-train-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        global.TkdSound.playTap();
        ctrl.startLesson({ mode: 'FREE', cat: btn.getAttribute('data-train-cat') });
      });
    });

    const formsSlot = host.querySelector('#forms-overview-slot');
    if (formsSlot) {
      global.TkdScreensFormsFacts.mountFormsOverview(ctrl, formsSlot);
    }
  }

  /* ============ 5. VOCAB SCREEN (VOKABELN) ============ */

  function renderVocab(ctrl, host) {
    const profile = ctrl.profileOrDefault();
    const game = ctrl.appState.game;
    const rank = ctrl.currentRank();
    const st = ctrl.vocabState;

    function buildListHtml() {
      const q = st.query.trim().toLowerCase();
      const base = st.onlyMyBelt ? global.TkdData.avail(rank) : global.TkdData.TERMS;
      const filtered = base.filter(term => {
        if (st.selectedCat !== 'Alle' && term.cat !== st.selectedCat) return false;
        if (!q) return true;
        return term.de.some(x => x.toLowerCase().includes(q))
          || term.tkd.some(x => x.toLowerCase().includes(q))
          || term.cat.toLowerCase().includes(q)
          || global.TkdData.rankLabel(global.TkdData.tierOf(term)).toLowerCase().includes(q);
      });

      const countBadge = host.querySelector('#vocab-count-badge');
      if (countBadge) countBadge.textContent = filtered.length + ' Begriffe';

      const grouped = [];
      global.TkdData.CATS.forEach((cat, idx) => {
        const list = filtered.filter(t => t.cat === cat)
          .sort((a, b) => global.TkdData.tierOf(a) - global.TkdData.tierOf(b));
        if (list.length) grouped.push({ cat, color: global.TkdData.UCOL[idx % global.TkdData.UCOL.length], list });
      });

      if (!grouped.length) {
        return `<div class="tkd-card" style="text-align:center;padding:28px 16px">
          ${V.iconHtml('search', 'var(--mute)', 34)}
          <div style="margin-top:8px;font-weight:900;font-size:17px;color:var(--head)">Keine passenden Begriffe gefunden</div>
          <div class="muted" style="margin-top:4px;font-size:14px">Prüfe deinen Suchbegriff oder wechsle auf „Alle Gürtel“.</div>
        </div>`;
      }

      return grouped.map(g => {
        const rows = g.list.map((term, i) => {
          const box = (game.terms[term.key] && game.terms[term.key].box) || 0;
          const dotCol = box >= 3 ? 'var(--green)' : box >= 1 ? 'var(--gold)' : 'var(--line)';
          return `<div class="vocab-row${i % 2 === 1 ? ' alt' : ''}">
            <div style="flex:1.05;display:flex;flex-direction:column;gap:3px">
              <div style="color:var(--head);font-weight:800;font-size:14.5px;line-height:1.3">${esc(term.de[0])}</div>
              ${term.de.length > 1 ? `<div class="muted" style="font-size:12px;font-weight:600">${esc(term.de.slice(1).join(' · '))}</div>` : ''}
              <div style="display:flex;align-items:center;gap:6px">
                <span style="width:7px;height:7px;border-radius:50%;background:${dotCol};display:inline-block"></span>
                <span class="muted" style="font-size:11.5px">${esc(global.TkdData.rankLabel(global.TkdData.tierOf(term)))}</span>
              </div>
            </div>
            <div style="flex:0.95;text-align:right;display:flex;flex-direction:column;gap:2px">
              <div style="color:var(--blue);font-weight:900;font-size:15px;line-height:1.3">${esc(term.tkd[0])}</div>
              ${term.tkd.length > 1 ? `<div class="muted" style="font-size:12px">${esc(term.tkd.slice(1).join(' · '))}</div>` : ''}
            </div>
          </div>`;
        }).join('');

        return `<div class="vocab-cat-card">
          <div class="vocab-cat-hdr" style="background:${g.color}">
            <div class="h-row" style="gap:10px">
              <span style="width:30px;height:30px;border-radius:9px;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center">
                ${V.categoryIconHtml(g.cat, '#FFFFFF', 18, 2.3)}
              </span>
              <span style="font-weight:900;font-size:16px">${esc(g.cat)}</span>
            </div>
            <span style="background:rgba(0,0,0,0.16);border-radius:8px;padding:3px 8px;font-size:12.5px;font-weight:900">${g.list.length}</span>
          </div>
          <div class="vocab-subhdr"><span>DEUTSCH</span><span>TAEKWONDO</span></div>
          ${rows}
        </div>`;
      }).join('');
    }

    const catChips = [
      `<button type="button" class="tkd-chip${st.selectedCat === 'Alle' ? ' selected' : ''}" data-vcat="Alle" style="font-size:13.5px;padding:8px 12px">Alle</button>`,
      ...global.TkdData.CATS.map((cat, idx) => {
        const col = global.TkdData.UCOL[idx % global.TkdData.UCOL.length];
        const sel = st.selectedCat === cat;
        const bg = sel ? V.hexToRgba(col, ctrl.isDark() ? 0.24 : 0.14) : 'var(--surface)';
        const ink = sel ? (ctrl.isDark() ? '#FFFFFF' : col) : 'var(--ink)';
        return `<button type="button" class="tkd-chip" data-vcat="${esc(cat)}"
          style="font-size:13.5px;padding:8px 12px;background:${bg};border-color:${sel ? col : 'var(--line)'};box-shadow:0 3px 0 ${sel ? col : 'var(--line)'};color:${ink}">
          ${V.categoryIconHtml(cat, sel ? col : 'var(--mute)', 16, 2.3)}
          <span>${esc(cat)}</span>
        </button>`;
      }),
    ].join('');

    host.innerHTML = `<div class="scroll-screen">
      <div class="screen-container wide-720">
        <div class="h-between">
          <h1 class="page-h1">Vokabeln</h1>
          <span id="vocab-count-badge" class="pill-tag blue" style="border-radius:10px;padding:5px 10px"></span>
        </div>

        <div class="search-wrap">
          <input id="vocab-search" class="tkd-input" type="search" placeholder="Deutsch, Koreanisch oder Kup suchen …" value="${esc(st.query)}" style="padding-top:11px;padding-bottom:11px" />
          <div class="search-end-icon" id="vocab-search-icon">
            ${st.query ? `<button type="button" class="search-clear-btn" id="vocab-clear">${V.iconHtml('close', 'var(--ink)', 14)}</button>` : V.iconHtml('search', 'var(--mute)', 19)}
          </div>
        </div>

        <div class="seg-bar">
          <button type="button" class="seg-btn${st.onlyMyBelt ? ' active' : ''}" data-vscope="mine">
            Bis ${esc(global.TkdData.beltName(profile.belt, profile.dan))}
          </button>
          <button type="button" class="seg-btn${!st.onlyMyBelt ? ' active' : ''}" data-vscope="all">
            Alle Gürtel (${global.TkdData.TERMS.length})
          </button>
        </div>

        <div class="chip-scroll-row">${catChips}</div>
        <div id="vocab-list" class="v-col"></div>

        <div class="h-row" style="justify-content:center;gap:14px;padding:4px 0;font-size:12.5px">
          <span class="h-row" style="gap:5px"><span style="width:8px;height:8px;border-radius:50%;background:var(--green)"></span><span class="muted">Sicher</span></span>
          <span class="h-row" style="gap:5px"><span style="width:8px;height:8px;border-radius:50%;background:var(--gold)"></span><span class="muted">Am Lernen</span></span>
          <span class="h-row" style="gap:5px"><span style="width:8px;height:8px;border-radius:50%;background:var(--line)"></span><span class="muted">Neu</span></span>
        </div>
      </div>
    </div>`;

    const listEl = host.querySelector('#vocab-list');
    listEl.innerHTML = buildListHtml();

    const searchIn = host.querySelector('#vocab-search');
    function updateSearchIcon() {
      const iconBox = host.querySelector('#vocab-search-icon');
      if (!iconBox) return;
      if (st.query) {
        iconBox.innerHTML = `<button type="button" class="search-clear-btn" id="vocab-clear">${V.iconHtml('close', 'var(--ink)', 14)}</button>`;
        iconBox.querySelector('#vocab-clear').addEventListener('click', () => {
          st.query = '';
          searchIn.value = '';
          updateSearchIcon();
          listEl.innerHTML = buildListHtml();
        });
      } else {
        iconBox.innerHTML = V.iconHtml('search', 'var(--mute)', 19);
      }
    }
    updateSearchIcon();
    searchIn.addEventListener('input', () => {
      st.query = searchIn.value;
      updateSearchIcon();
      listEl.innerHTML = buildListHtml();
    });
    host.querySelectorAll('[data-vscope]').forEach(btn => {
      btn.addEventListener('click', () => {
        global.TkdSound.playTap();
        st.onlyMyBelt = btn.getAttribute('data-vscope') === 'mine';
        renderVocab(ctrl, host);
      });
    });
    host.querySelectorAll('[data-vcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        global.TkdSound.playTap();
        st.selectedCat = btn.getAttribute('data-vcat');
        renderVocab(ctrl, host);
      });
    });
  }

  /* ============ 6. PROFILE SCREEN (PROFIL) ============ */

  function renderProfile(ctrl, host) {
    const profile = ctrl.profileOrDefault();
    const game = ctrl.appState.game;
    const rank = ctrl.currentRank();
    const belt = global.TkdData.beltById(profile.belt);
    const lv = global.TkdData.level(game.xp);
    const a = global.TkdData.levelStart(lv);
    const b = global.TkdData.levelStart(lv + 1);
    const pc = Math.max(0, Math.min(1, (game.xp - a) / Math.max(1, b - a)));
    const hitPct = game.totalCount > 0 ? global.TkdEngine.pctRound(game.okCount, game.totalCount) : 0;
    const streak = global.TkdEngine.streakNow(game);

    const statItems = [
      { big: 'Lv ' + lv, small: 'Level', isStreak: false },
      { big: String(game.xp), small: 'XP gesamt', isStreak: false },
      { big: String(streak), small: 'Streak', isStreak: true },
      { big: String(game.lessonCount), small: 'Lektionen', isStreak: false },
      { big: String(game.okCount), small: 'richtige Antworten', isStreak: false },
      { big: hitPct + '%', small: 'Trefferquote', isStreak: false },
    ];

    // 7-day weekly bar
    let weekHtml = '';
    for (let i = 0; i <= 6; i++) {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const key = global.TkdEngine.todayString(d);
      const active = (game.daysXp[key] || 0) > 0;
      weekHtml += `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">
        <div class="week-circle${active ? ' active' : ''}">${active ? V.iconHtml('check', '#FFFFFF', 18, 3.2) : ''}</div>
        <span class="muted" style="font-size:14px">${DAY_NAMES[d.getDay()]}</span>
      </div>`;
    }

    // Flawless Combo Card
    let comboHtml = '';
    if (game.perfectCombo > 0 || game.bestPerfectCombo > 0) {
      const filled = game.perfectCombo === 0 ? 0 : (game.perfectCombo % 5 === 0 ? 5 : game.perfectCombo % 5);
      let pips = '';
      for (let i = 1; i <= 5; i++) {
        pips += `<div style="flex:1;height:8px;border-radius:4px;background:${i <= filled ? 'var(--gold)' : 'var(--line)'}"></div>`;
      }
      comboHtml = `<div class="tkd-card">
        <div class="h-between">
          <div class="h-row" style="gap:7px">
            ${V.iconHtml('bolt', 'var(--gold)', 18)}
            <span style="color:var(--head);font-weight:900;font-size:15px">Fehlerfrei-Kombo: ${game.perfectCombo}×</span>
          </div>
          <span class="muted" style="font-size:13px;font-weight:800">Rekord: ${game.bestPerfectCombo}×</span>
        </div>
        <div style="display:flex;gap:7px;margin-top:9px">${pips}</div>
      </div>`;
    }

    // Achievements
    const unlockedCount = global.TkdData.ACHIEVEMENTS.filter(ach => !!game.achievements[ach.id]).length;
    const achHtml = global.TkdData.ACHIEVEMENTS.map(ach => {
      const unlocked = !!game.achievements[ach.id];
      const [cur, maxP] = ach.progress(game, rank);
      const ratio = Math.max(0, Math.min(1, cur / Math.max(1, maxP)));
      const borderCol = unlocked ? ach.accentColor : 'var(--line)';
      const lipCol = unlocked ? V.darkenHex(ach.accentColor, 0.22) : 'var(--line)';
      const medalBg = unlocked ? ach.accentColor : 'var(--field)';
      const medalShadow = unlocked ? V.darkenHex(ach.accentColor, 0.24) : 'var(--line)';
      const suffix = ach.id === 'cat' ? '%' : '';

      const footer = unlocked
        ? `<span style="margin-top:10px;border-radius:8px;padding:3px 9px;font-size:10.5px;font-weight:900;letter-spacing:0.6px;background:${V.hexToRgba(ach.accentColor, ctrl.isDark() ? 0.24 : 0.14)};color:${ctrl.isDark() ? '#FFFFFF' : ach.accentColor}">GESCHAFFT</span>`
        : `<div style="width:100%;margin-top:10px;display:flex;flex-direction:column;align-items:center;gap:4px">
             <div style="width:100%;height:7px;border-radius:4px;background:var(--line);overflow:hidden">
               ${ratio > 0 ? `<div style="height:100%;width:${Math.max(8, Math.round(ratio * 100))}%;border-radius:4px;background:${V.hexToRgba(ach.accentColor, 0.8)}"></div>` : ''}
             </div>
             <span class="muted" style="font-size:11.5px;font-weight:800">${cur}${suffix} / ${maxP}${suffix}</span>
           </div>`;

      return `<div class="ach-card" style="border-color:${borderCol};box-shadow:0 3px 0 ${lipCol}">
        <div style="position:relative">
          <div style="width:50px;height:50px;border-radius:16px;background:${medalBg};box-shadow:0 3px 0 ${medalShadow};${!unlocked ? 'border:1.5px solid var(--line);' : ''}display:flex;align-items:center;justify-content:center">
            ${V.achievementGlyphHtml(ach.icon, unlocked ? '#FFFFFF' : 'var(--mute)', 26)}
          </div>
          ${unlocked ? `<span style="position:absolute;top:-4px;right:-5px;width:22px;height:22px;border-radius:50%;background:var(--gold);border:2px solid var(--surface);display:flex;align-items:center;justify-content:center">${V.iconHtml('check', '#FFFFFF', 12, 3.2)}</span>` : ''}
        </div>
        <div style="margin-top:10px;font-weight:900;font-size:14.5px;color:${unlocked ? 'var(--head)' : 'var(--ink)'}">${esc(ach.name)}</div>
        <div class="muted" style="margin-top:3px;font-size:12px;line-height:1.35;min-height:32px">${esc(ach.description)}</div>
        ${footer}
      </div>`;
    }).join('');

    // Category Mastery
    const catProgHtml = global.TkdData.CATS.map(cat => {
      const av = global.TkdData.availCat(cat, rank);
      const m = Math.round(global.TkdData.mastery(av, game) * 100);
      return `<div class="tkd-card">
        <div class="h-between" style="margin-bottom:8px">
          <span style="color:var(--head);font-weight:900;font-size:17px">${esc(cat)}</span>
          ${av.length
            ? `<span><strong style="color:var(--ink)">${m}% </strong><span class="muted" style="font-size:14px">· ${av.length} Begriffe</span></span>`
            : `<span class="muted" style="font-size:14px">noch keine Begriffe</span>`}
        </div>
        ${glossyMeterHtml(m / 100, false, 14)}
      </div>`;
    }).join('');

    const curBeltLabel = profile.belt === 'dan' ? 'Schwarz' : belt.name + ' (' + belt.kupLabel + ')';
    const curLearnLabel = (global.TkdData.LEARN.find(l => l.id === profile.learn) || global.TkdData.LEARN[0]).label;

    host.innerHTML = `<div class="scroll-screen">
      <div class="screen-container">
        <h1 class="page-h1">${esc(profile.name)}</h1>

        <!-- Top Avatar Box + Vertically Centered Belt Name -->
        <div class="tkd-card">
          <div class="h-row" style="gap:16px">
            <div id="profile-avatar-btn">
              ${global.TkdAvatar.avatarBoxHtml(profile.avatar, belt, profile.dan, 104, 22, ctrl.isDark(), true)}
            </div>
            <div style="flex:1;display:flex;align-items:center">
              <span style="color:var(--head);font-weight:900;font-size:21px">${esc(global.TkdData.beltName(profile.belt, profile.dan))}</span>
            </div>
          </div>
        </div>

        <!-- 3x2 Stats -->
        <div class="stats-3x2">
          ${statItems.map(it => `<div class="stat-tile">
            <div class="h-row" style="gap:4px">
              ${it.isStreak ? V.iconHtml('flame', 'var(--orange)', 22) : ''}
              <span style="font-size:22px;font-weight:900;color:${it.isStreak ? 'var(--orange)' : 'var(--blue)'}">${esc(it.big)}</span>
            </div>
            <span class="muted" style="font-size:12px;font-weight:800">${esc(it.small)}</span>
          </div>`).join('')}
        </div>

        <!-- Level Progress -->
        <div class="tkd-card">
          <div class="muted" style="font-size:14px;margin-bottom:8px">Level ${lv + 1} in ${Math.max(0, b - game.xp)} XP</div>
          ${glossyMeterHtml(pc, false, 16)}
        </div>

        ${comboHtml}

        <!-- Weekly Bar -->
        <h2 class="section-h2">Diese Woche</h2>
        <div class="tkd-card"><div class="week-row">${weekHtml}</div></div>

        <!-- Achievements -->
        <div class="h-between" style="margin-top:8px">
          <h2 class="section-h2" style="margin:0">Erfolge</h2>
          <span style="border-radius:10px;padding:4px 10px;font-size:13px;font-weight:900;background:${unlockedCount > 0 ? 'var(--warn-bg)' : 'var(--field)'};color:${unlockedCount > 0 ? 'var(--warn-ink)' : 'var(--mute)'};border:1.5px solid ${unlockedCount > 0 ? 'rgba(255,200,0,0.55)' : 'var(--line)'}">
            ${unlockedCount} / ${global.TkdData.ACHIEVEMENTS.length}
          </span>
        </div>
        <div class="ach-grid">${achHtml}</div>

        <!-- Category Mastery -->
        <h2 class="section-h2">Fortschritt je Kategorie</h2>
        <div class="v-col">${catProgHtml}</div>

        <!-- Settings -->
        <h2 class="section-h2">Einstellungen</h2>
        <div class="tkd-card v-col" style="gap:14px">
          <div>
            <label class="field-label" for="prof-name-in">Benutzername</label>
            <input id="prof-name-in" class="tkd-input" type="text" maxlength="20" value="${esc(profile.name)}" autocomplete="off" />
          </div>
          <div>
            <span class="field-label">Gürtelgrad</span>
            <button type="button" class="tkd-dropdown-trigger" id="prof-belt-dd">
              ${V.beltGraphicHtml(belt, profile.dan, 48)}
              <span class="tkd-dropdown-val">${esc(curBeltLabel)}</span>
              ${V.iconHtml('chevronDown', 'var(--mute)', 18)}
            </button>
          </div>
          ${profile.belt === 'dan' ? `<div>
            <span class="field-label">Dan-Grad</span>
            <button type="button" class="tkd-dropdown-trigger" id="prof-dan-dd">
              <span class="tkd-dropdown-val">${profile.dan}. Dan</span>
              ${V.iconHtml('chevronDown', 'var(--mute)', 18)}
            </button>
          </div>` : ''}
          <div>
            <span class="field-label">Lernart</span>
            <button type="button" class="tkd-dropdown-trigger" id="prof-learn-dd">
              <span class="tkd-dropdown-val">${esc(curLearnLabel)}</span>
              ${V.iconHtml('chevronDown', 'var(--mute)', 18)}
            </button>
          </div>
          <div>
            <span class="field-label">Fragen pro Lektion</span>
            <button type="button" class="tkd-dropdown-trigger" id="prof-size-dd">
              <span class="tkd-dropdown-val">${profile.size} Fragen</span>
              ${V.iconHtml('chevronDown', 'var(--mute)', 18)}
            </button>
          </div>
          ${btnHtml({ text: 'Avatar anpassen', style: 'ghost', attrs: 'id="prof-edit-avatar"' })}
        </div>

        <!-- Theme & Sound -->
        <h2 class="section-h2">Darstellung & Ton</h2>
        <div class="tkd-card v-col" style="gap:14px">
          <div>
            <span class="field-label">Design</span>
            <div class="chip-wrap-row">
              ${[['auto', 'Automatisch'], ['light', 'Hell'], ['dark', 'Dunkel']].map(([id, lbl]) =>
                `<button type="button" class="tkd-chip${ctrl.themePref === id ? ' selected' : ''}" data-prof-theme="${id}">${lbl}</button>`
              ).join('')}
            </div>
          </div>
          <div>
            <span class="field-label">Soundeffekte</span>
            <div class="chip-wrap-row">
              <button type="button" class="tkd-chip${ctrl.soundEnabled ? ' selected' : ''}" data-prof-sound="1">Ein (Dezent)</button>
              <button type="button" class="tkd-chip${!ctrl.soundEnabled ? ' selected' : ''}" data-prof-sound="0">Aus</button>
            </div>
          </div>
        </div>

        ${btnHtml({ text: 'Lernfortschritt zurücksetzen', style: 'ghost', attrs: 'id="prof-reset-prog"' })}
        ${btnHtml({ text: 'Alle Profildaten zurücksetzen', style: 'red', attrs: 'id="prof-reset-all"' })}
      </div>
    </div>`;

    const nameInput = host.querySelector('#prof-name-in');
    const commitName = () => {
      if (nameInput.value !== profile.name) {
        if (!ctrl.updateProfileName(nameInput.value)) nameInput.value = profile.name;
      }
    };
    nameInput.addEventListener('blur', commitName);
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); nameInput.blur(); }
    });

    const openAvModal = () => {
      global.TkdSound.playTap();
      ctrl.openAvatarEditorModal();
    };
    host.querySelector('#profile-avatar-btn').addEventListener('click', openAvModal);
    host.querySelector('#prof-edit-avatar').addEventListener('click', openAvModal);

    host.querySelector('#prof-belt-dd').addEventListener('click', () => {
      ctrl.openSelectDialog({
        title: 'Gürtelgrad wählen',
        selected: profile.belt,
        options: global.TkdData.BELT_LEVELS.map(b => ({
          value: b.id,
          label: b.id === 'dan' ? 'Schwarz' : b.name + ' (' + b.kupLabel + ')',
          leadingHtml: V.beltGraphicHtml(b, profile.dan, 48),
        })),
        onSelect: (val) => ctrl.updateProfileBelt(val),
      });
    });

    const danDd = host.querySelector('#prof-dan-dd');
    if (danDd) {
      danDd.addEventListener('click', () => {
        ctrl.openSelectDialog({
          title: 'Dan-Grad wählen',
          selected: profile.dan,
          options: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => ({ value: d, label: d + '. Dan' })),
          onSelect: (val) => ctrl.updateProfileDan(val),
        });
      });
    }

    host.querySelector('#prof-learn-dd').addEventListener('click', () => {
      ctrl.openSelectDialog({
        title: 'Lernart wählen',
        selected: profile.learn,
        options: global.TkdData.LEARN.map(l => ({ value: l.id, label: l.label })),
        onSelect: (val) => ctrl.updateProfileLearn(val),
      });
    });

    host.querySelector('#prof-size-dd').addEventListener('click', () => {
      ctrl.openSelectDialog({
        title: 'Fragen pro Lektion',
        selected: profile.size,
        options: global.TkdData.SIZES.map(sz => ({ value: sz, label: sz + ' Fragen' })),
        onSelect: (val) => ctrl.updateProfileSize(val),
      });
    });

    host.querySelectorAll('[data-prof-theme]').forEach(btn => {
      btn.addEventListener('click', () => ctrl.setTheme(btn.getAttribute('data-prof-theme')));
    });
    host.querySelectorAll('[data-prof-sound]').forEach(btn => {
      btn.addEventListener('click', () => ctrl.updateSoundEnabled(btn.getAttribute('data-prof-sound') === '1'));
    });
    host.querySelector('#prof-reset-prog').addEventListener('click', () => ctrl.requestReset(false));
    host.querySelector('#prof-reset-all').addEventListener('click', () => ctrl.requestReset(true));
  }

  global.TkdScreensCore = {
    mascotSpeechHtml, glossyMeterHtml, btnHtml, runBootSplash,
    renderOnboarding, renderHome, renderTrain, renderVocab, renderProfile,
  };
})(window);
