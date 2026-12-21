/* ==========================================================================
   TKDLingo Web — Forms (20 Hyongs Overview, Preview, Swipeable Viewer) & Facts
   Exact 1:1 port of FormsScreen.kt, HyongDiagrams.kt & FactsScreen.kt
   ========================================================================== */
(function (global) {
  'use strict';

  const V = global.TkdVectors;
  const Core = global.TkdScreensCore;
  const esc = V.esc;

  /* ============ 1. FORMS OVERVIEW SECTION (IN TRAIN TAB) ============ */

  function mountFormsOverview(ctrl, container) {
    const rank = ctrl.currentRank();
    const isDark = ctrl.isDark();
    const st = ctrl.formsSearchState;

    function buildFormCard(form, unlocked) {
      const badgeBg = unlocked ? form.accentColor : 'var(--lock-bg)';
      const badgeShadow = unlocked ? V.darkenHex(form.accentColor, 0.22) : 'var(--line)';
      const badgeInner = form.isSpecialForm
        ? V.starBadgeHtml(true, 24, '#FFFFFF', '#E5B400', 'var(--line)')
        : !unlocked
          ? V.iconHtml('lock', 'var(--mute)', 22)
          : String(form.number);

      const beltPillBg = !unlocked
        ? 'var(--lock-bg)'
        : form.isSpecialForm
          ? 'var(--warn-bg)'
          : V.hexToRgba(form.accentColor, isDark ? 0.22 : 0.14);
      const beltPillInk = !unlocked
        ? 'var(--mute)'
        : form.isSpecialForm
          ? 'var(--warn-ink)'
          : isDark ? '#FFFFFF' : form.accentColor;

      const thumbSrc = global.HyongRepository.overviewImgPath(form.id, isDark);

      return `<button type="button" class="form-card${unlocked ? '' : ' locked'}${form.isSpecialForm ? ' special' : ''}" data-open-form="${esc(form.id)}">
        <div class="form-badge-3d" style="background:${badgeBg};box-shadow:0 3px 0 ${badgeShadow}">${badgeInner}</div>
        <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:3px">
          <div style="color:${unlocked ? 'var(--head)' : 'var(--mute)'};font-weight:900;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
            ${esc(form.isSpecialForm ? form.name : form.number + '. ' + form.name)}
          </div>
          <div style="color:${unlocked ? 'var(--ink)' : 'var(--mute)'};font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
            ${esc(form.shortMeaning)}
          </div>
          <div class="h-row" style="gap:6px;margin-top:1px">
            <span style="border-radius:8px;padding:2px 8px;font-size:11px;font-weight:900;background:${beltPillBg};color:${beltPillInk}">
              ${esc(unlocked ? form.beltLabel : 'Ab ' + form.beltLabel)}
            </span>
            <span class="muted" style="font-size:11.5px;font-weight:800">${form.movementCount} Bew.</span>
          </div>
        </div>
        <div class="floor-thumb" style="border-color:${unlocked ? V.hexToRgba(form.accentColor, 0.36) : 'var(--line)'}">
          <img src="${thumbSrc}" alt="Laufdiagramm ${esc(form.name)}" loading="lazy" style="${unlocked ? '' : 'opacity:0.58'}"/>
        </div>
      </button>`;
    }

    function buildResultsHtml() {
      const q = st.query.trim().toLowerCase();
      const special = global.HyongRepository.SPECIAL_FORMS.filter(f =>
        !q || f.name.toLowerCase().includes(q) || f.shortMeaning.toLowerCase().includes(q) || 'zusatzform'.includes(q)
      );
      const classical = global.HyongRepository.CLASSICAL_HYONGS.filter(f =>
        !q || f.name.toLowerCase().includes(q) || f.shortMeaning.toLowerCase().includes(q)
          || f.beltLabel.toLowerCase().includes(q) || String(f.number) === q
      );
      const unlockedCnt = global.HyongRepository.CLASSICAL_HYONGS.filter(f => global.HyongRepository.isFormUnlocked(f, rank)).length;

      let out = '';
      if (special.length) {
        out += `<div class="h-row" style="gap:7px;margin-top:2px">
          ${V.starBadgeHtml(true, 20, '#FFC800', '#E5B400', 'var(--line)')}
          <span style="color:var(--head);font-weight:900;font-size:19px">Zusatzform · Für alle</span>
        </div>`;
        out += special.map(f => buildFormCard(f, true)).join('');
      }
      if (classical.length) {
        out += `<div class="h-between" style="margin-top:4px">
          <span style="color:var(--head);font-weight:900;font-size:19px">Übungsformen (1–19)</span>
          <span style="color:var(--green);font-weight:900;font-size:13px">${unlockedCnt} aktiv</span>
        </div>`;
        out += classical.map(f => buildFormCard(f, global.HyongRepository.isFormUnlocked(f, rank))).join('');
      }
      if (!special.length && !classical.length) {
        out = `<div class="tkd-card" style="text-align:center;padding:24px 16px">
          ${V.iconHtml('search', 'var(--mute)', 32)}
          <div style="margin-top:6px;color:var(--head);font-weight:900;font-size:16.5px">Keine Übungsform gefunden</div>
        </div>`;
      }
      return out;
    }

    container.innerHTML = `<div class="v-col" style="gap:12px">
      <div class="search-wrap">
        <input id="forms-search-in" class="tkd-input" type="search" placeholder="Form suchen (z. B. Chon-Ji, Günsu, 1. Dan) …" value="${esc(st.query)}" style="padding-top:11px;padding-bottom:11px"/>
        <div class="search-end-icon" id="forms-search-icon"></div>
      </div>
      <div id="forms-list-box" class="v-col" style="gap:12px"></div>
    </div>`;

    const input = container.querySelector('#forms-search-in');
    const iconBox = container.querySelector('#forms-search-icon');
    const listBox = container.querySelector('#forms-list-box');

    function wireList() {
      listBox.innerHTML = buildResultsHtml();
      listBox.querySelectorAll('[data-open-form]').forEach(btn => {
        btn.addEventListener('click', () => ctrl.openFormPreview(btn.getAttribute('data-open-form')));
      });
    }
    function updateIcon() {
      if (st.query) {
        iconBox.innerHTML = `<button type="button" class="search-clear-btn" id="forms-clear">${V.iconHtml('close', 'var(--ink)', 14)}</button>`;
        iconBox.querySelector('#forms-clear').addEventListener('click', () => {
          st.query = ''; input.value = ''; updateIcon(); wireList();
        });
      } else {
        iconBox.innerHTML = V.iconHtml('search', 'var(--mute)', 19);
      }
    }
    updateIcon();
    wireList();
    input.addEventListener('input', () => { st.query = input.value; updateIcon(); wireList(); });
  }

  /* ============ 2. FORM PREVIEW SCREEN ============ */

  function renderFormPreview(ctrl, host) {
    const form = global.HyongRepository.byId(ctrl.selectedFormId);
    if (!form) { ctrl.closeFormPreview(); return; }
    const rank = ctrl.currentRank();
    const isDark = ctrl.isDark();
    const unlocked = global.HyongRepository.isFormUnlocked(form, rank);
    const heroBg = unlocked ? form.accentColor : 'var(--lock-bg)';
    const heroShadow = unlocked ? V.darkenHex(form.accentColor, 0.22) : 'var(--line)';
    const heroText = unlocked ? '#FFFFFF' : 'var(--head)';
    const heroSub = unlocked ? 'rgba(255,255,255,0.92)' : 'var(--mute)';
    const ovSrc = global.HyongRepository.overviewImgPath(form.id, isDark);

    const rowsHtml = form.steps.map((step, idx) => {
      const stanceMeta = global.HyongRepository.STANCES[step.stance] || { germanName: step.stance };
      const badgeBg = step.important
        ? 'rgba(255,75,75,0.16)'
        : step.isIntermediate
          ? 'var(--field)'
          : (step.stepLabel === 'Junbi' || step.stepLabel === 'Paro')
            ? 'var(--blue-bg)'
            : V.hexToRgba(form.accentColor, isDark ? 0.22 : 0.14);
      const badgeInk = step.important
        ? 'var(--red)'
        : step.isIntermediate
          ? 'var(--mute)'
          : (step.stepLabel === 'Junbi' || step.stepLabel === 'Paro')
            ? 'var(--blue)'
            : isDark ? '#FFFFFF' : form.accentColor;
      const shortBadge = step.stepLabel === 'Zwischenschritt' ? 'Zw.' : step.stepLabel === 'Vorbereitung' ? 'Vorb.' : step.stepLabel;

      return `<button type="button" data-open-step="${idx}"
        style="width:100%;border-radius:16px;border:2px solid ${step.important ? 'rgba(255,75,75,0.65)' : 'var(--line)'};box-shadow:0 3px 0 ${step.important ? 'rgba(255,75,75,0.4)' : 'var(--line)'};background:${step.isIntermediate ? 'var(--field)' : 'var(--surface)'};padding:11px 12px;display:flex;align-items:center;gap:11px;text-align:left">
        <span style="width:50px;flex-shrink:0;border-radius:10px;background:${badgeBg};color:${badgeInk};padding:6px 4px;text-align:center;font-weight:900;font-size:12.5px">${esc(shortBadge)}</span>
        <span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
          <span class="h-row" style="gap:5px">
            ${step.important ? V.iconHtml('alert', 'var(--red)', 15) : ''}
            <span style="color:var(--head);font-weight:900;font-size:14.5px;line-height:1.3">${esc(step.korean)}</span>
          </span>
          <span style="color:var(--ink);font-size:13px;font-weight:600;line-height:1.32">${esc(step.german)}</span>
          <span class="h-row" style="gap:6px;margin-top:2px;flex-wrap:wrap">
            <span class="muted" style="font-size:11.5px">${esc(stanceMeta.germanName)}</span>
            ${step.actionLabel ? `<span style="border-radius:6px;padding:1px 6px;font-size:10.5px;font-weight:900;background:${V.hexToRgba('#FF9600', isDark ? 0.22 : 0.14)};color:${isDark ? '#FFCA6B' : 'var(--orange-d)'}">${esc(step.actionLabel)}</span>` : ''}
          </span>
        </span>
        ${V.iconHtml('forward', 'var(--mute)', 18)}
      </button>`;
    }).join('');

    host.innerHTML = `<div class="lesson-shell">
      <div class="subscreen-bar">
        <div class="subscreen-bar-inner">
          <button type="button" class="back-box-btn" id="fp-back" aria-label="Zurück">${V.iconHtml('back', 'var(--head)', 20)}</button>
          <div style="flex:1;min-width:0">
            <div style="color:${unlocked ? form.accentColor : 'var(--mute)'};font-weight:900;font-size:11.5px;letter-spacing:0.8px">${form.isSpecialForm ? 'ZUSATZFORM' : form.number + '. HYONG'}</div>
            <div style="color:var(--head);font-weight:900;font-size:21px;line-height:1.15">${esc(form.name)}</div>
          </div>
          <span class="pill-tag blue" style="border-radius:10px;padding:5px 10px;font-size:12.5px">${form.movementCount} Bew.</span>
        </div>
      </div>

      <div class="scroll-screen">
        <div class="screen-container wide-680 no-nav" style="padding-top:16px">
          <div style="border-radius:20px;background:${heroBg};box-shadow:0 5px 0 ${heroShadow};padding:16px;display:flex;align-items:center;gap:14px">
            <div style="flex:1;display:flex;flex-direction:column;gap:6px;align-items:flex-start">
              <span style="border-radius:8px;padding:3px 8px;font-size:12px;font-weight:900;background:${unlocked ? 'rgba(255,255,255,0.22)' : 'var(--surface)'};color:${heroText}">
                ${esc(unlocked ? form.beltLabel : 'Ab ' + form.beltLabel)}
              </span>
              <div style="color:${heroSub};font-size:14px;line-height:1.4">${esc(form.description)}</div>
            </div>
            <div class="floor-thumb" style="width:88px;height:88px;padding:6px;background:${unlocked ? (isDark ? 'var(--bg)' : '#FFFFFF') : 'var(--field)'};border-color:${unlocked ? (isDark ? 'var(--line)' : 'rgba(255,255,255,0.85)') : 'var(--line)'}">
              <img src="${ovSrc}" alt="Laufdiagramm Übersicht" style="${unlocked ? '' : 'opacity:0.58'}"/>
            </div>
          </div>

          ${Core.btnHtml({
            text: 'Viewer starten',
            subtext: `Alle ${form.steps.length} Schritte wischbar mit Bild & Laufdiagramm`,
            attrs: 'id="fp-start-viewer"',
          })}

          <div class="h-between" style="margin-top:4px">
            <span style="color:var(--head);font-weight:900;font-size:19px">Alle Techniken (${form.steps.length})</span>
            <span class="muted" style="font-size:12.5px">Tippen zum Starten</span>
          </div>

          <div class="v-col">${rowsHtml}</div>
        </div>
      </div>
    </div>`;

    host.querySelector('#fp-back').addEventListener('click', () => ctrl.closeFormPreview());
    host.querySelector('#fp-start-viewer').addEventListener('click', () => ctrl.openFormViewer(0));
    host.querySelectorAll('[data-open-step]').forEach(btn => {
      btn.addEventListener('click', () => ctrl.openFormViewer(parseInt(btn.getAttribute('data-open-step'), 10)));
    });
  }

  /* ============ 3. SWIPEABLE FORM VIEWER SCREEN ============ */

  function renderFormViewer(ctrl, host) {
    const form = global.HyongRepository.byId(ctrl.selectedFormId);
    if (!form || !form.steps.length) { ctrl.closeFormViewer(); return; }
    const isDark = ctrl.isDark();
    let idx = Math.max(0, Math.min(form.steps.length - 1, ctrl.viewerStepIndex));

    function preloadNeighbors(cur) {
      [1, -1, 2].forEach(d => {
        const t = cur + d;
        if (t >= 0 && t < form.steps.length) {
          const img = new Image();
          img.src = global.HyongRepository.stepImgPath(form.id, t);
        }
      });
    }

    function drawStep(animateDir) {
      ctrl.viewerStepIndex = idx;
      const step = form.steps[idx];
      const stance = global.HyongRepository.STANCES[step.stance] || { koreanName: step.stance, germanName: step.stance, weightSplit: '' };
      const progress = (idx + 1) / form.steps.length;
      const stepImg = global.HyongRepository.stepImgPath(form.id, idx);
      const hasPrev = idx > 0;
      const isLast = idx >= form.steps.length - 1;
      preloadNeighbors(idx);

      host.innerHTML = `<div class="lesson-shell">
        <div class="subscreen-bar">
          <div style="width:100%;max-width:680px;margin:0 auto;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
            <div class="h-row">
              <button type="button" class="back-box-btn" id="fv-back" aria-label="Zurück" style="width:38px;height:38px">${V.iconHtml('back', 'var(--head)', 19)}</button>
              <div style="flex:1;min-width:0">
                <div style="color:var(--head);font-weight:900;font-size:18px;line-height:1.15">${esc(form.name)}</div>
                <div class="muted" style="font-size:12.5px">Schritt ${idx + 1} von ${form.steps.length} · Wischen zum Wechseln</div>
              </div>
              <span style="border-radius:10px;padding:5px 10px;font-weight:900;font-size:13px;background:${V.hexToRgba(form.accentColor, isDark ? 0.24 : 0.14)};color:${isDark ? '#FFFFFF' : form.accentColor}">
                ${esc(step.stepLabel)}
              </span>
            </div>
            ${Core.glossyMeterHtml(progress, false, 12)}
          </div>
        </div>

        <div class="viewer-stage" id="fv-stage">
          <div class="viewer-card-inner" style="${animateDir ? 'animation:questionSlideIn 210ms var(--ease-clean)' : ''}">
            <!-- 1. Clean TKDLingo Image Placeholder Card -->
            <div class="viewer-placeholder">
              ${V.iconHtml('placeholder', 'var(--mute)', 44)}
              <div style="color:var(--head);font-weight:800;font-size:13.5px">Bild-Platzhalter · ${esc(form.name)} (${esc(step.stepLabel)})</div>
              <div class="muted" style="font-size:12px">Technikfoto kann hier später hinterlegt werden</div>
              <span style="position:absolute;top:10px;right:10px;border-radius:8px;background:var(--surface);border:1.5px solid var(--line);padding:3px 8px;color:var(--mute);font-weight:900;font-size:11.5px">${idx + 1} / ${form.steps.length}</span>
            </div>

            <!-- 2. Technique Explanation Card -->
            <div class="tkd-card v-col" style="gap:8px;border-color:${step.important ? 'rgba(255,75,75,0.75)' : 'var(--line)'}">
              <div class="h-row" style="gap:6px;flex-wrap:wrap">
                <span class="pill-tag blue" style="border-radius:8px;padding:3px 9px;font-size:11.5px;letter-spacing:0.6px">${esc(step.stepLabel.toUpperCase())}</span>
                <span style="border-radius:8px;background:var(--field);color:var(--mute);padding:3px 9px;font-size:11.5px;font-weight:800">${esc(stance.koreanName)}</span>
                ${step.important ? `<span style="border-radius:8px;background:var(--bad-bg);color:var(--bad-ink);padding:3px 8px;display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:900">${V.iconHtml('alert', 'var(--red)', 13)}ACHTUNG</span>` : ''}
              </div>
              <div style="color:var(--head);font-weight:900;font-size:19.5px;line-height:1.25">${esc(step.korean)}</div>
              <div style="color:var(--ink);font-size:15.5px;line-height:1.4">${esc(step.german)}</div>
            </div>

            <!-- 3. Color-Corrected PDF Laufdiagramm Card -->
            <div class="tkd-card-3d v-col" style="gap:10px;border-color:${step.important ? 'rgba(255,75,75,0.72)' : 'var(--line)'};box-shadow:0 4px 0 ${step.important ? 'rgba(255,75,75,0.72)' : 'var(--line)'}">
              <div class="h-between">
                <div>
                  <div class="muted" style="font-weight:900;font-size:11px;letter-spacing:0.9px">LAUFDIAGRAMM</div>
                  <div style="color:var(--head);font-weight:900;font-size:15.5px">${esc(stance.germanName)}</div>
                </div>
                ${stance.weightSplit ? `<span style="border-radius:10px;padding:4px 10px;font-weight:900;font-size:12px;background:${V.hexToRgba(form.accentColor, isDark ? 0.22 : 0.13)};color:${isDark ? '#FFFFFF' : form.accentColor}">Gewicht ${esc(stance.weightSplit)}</span>` : ''}
              </div>
              <div class="viewer-diagram-box">
                <img src="${stepImg}" alt="Laufdiagramm ${esc(step.stepLabel)}: ${esc(step.korean)}"/>
              </div>
              <div style="display:flex;justify-content:space-evenly;flex-wrap:wrap;gap:8px;font-size:11.5px">
                <span class="h-row" style="gap:5px"><span style="width:9px;height:9px;border-radius:50%;background:#58CC02"></span><span class="muted">Neue Position</span></span>
                <span class="h-row" style="gap:5px"><span style="width:9px;height:9px;border-radius:50%;background:#7A8B9D"></span><span class="muted">Vorher</span></span>
                <span class="h-row" style="gap:5px"><span style="width:9px;height:9px;border-radius:50%;background:#189FE8"></span><span class="muted">Bewegung / Kick</span></span>
                ${step.important ? `<span class="h-row" style="gap:5px"><span style="width:9px;height:9px;border-radius:50%;background:#FF4B4B"></span><span class="muted">Wichtig</span></span>` : ''}
              </div>
            </div>
          </div>
        </div>

        <div class="viewer-footer">
          <div class="viewer-footer-inner">
            <button type="button" id="fv-prev" class="tkd-btn ghost" style="flex:1;min-height:46px;flex-direction:row;gap:6px;padding:11px 12px;font-size:14px;text-transform:uppercase"${hasPrev ? '' : ' disabled'}>
              ${V.iconHtml('back', hasPrev ? 'var(--blue)' : 'var(--disabled-ink)', 18)}
              <span>ZURÜCK</span>
            </button>
            <button type="button" id="fv-next" class="tkd-btn ${isLast ? 'primary' : 'blue'}" style="flex:1.25;min-height:46px;flex-direction:row;gap:6px;padding:11px 12px;font-size:14px">
              <span>${isLast ? 'FERTIG' : 'NÄCHSTER'}</span>
              ${isLast ? '' : V.iconHtml('forward', '#FFFFFF', 18)}
            </button>
          </div>
        </div>
      </div>`;

      host.querySelector('#fv-back').addEventListener('click', () => ctrl.closeFormViewer());
      host.querySelector('#fv-prev').addEventListener('click', () => goStep(-1));
      host.querySelector('#fv-next').addEventListener('click', () => {
        if (isLast) ctrl.closeFormViewer();
        else goStep(1);
      });

      // Touch swipe navigation on iOS & mobile browsers
      const stage = host.querySelector('#fv-stage');
      let sx = 0, sy = 0;
      stage.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          if (dx < 0 && idx < form.steps.length - 1) goStep(1);
          else if (dx > 0 && idx > 0) goStep(-1);
        }
      }, { passive: true });
    }

    function goStep(delta) {
      const next = idx + delta;
      if (next < 0 || next >= form.steps.length) return;
      idx = next;
      global.TkdSound.playSwipe();
      drawStep(delta);
    }

    ctrl._viewerStepFn = goStep;
    drawStep(0);
  }

  /* ============ 4. FACTS LIST SCREEN ============ */

  function renderFacts(ctrl, host) {
    const isDark = ctrl.isDark();
    const st = ctrl.factsState;

    function buildList() {
      const q = st.query.trim().toLowerCase();
      const filtered = global.FactsData.ITEMS.filter(entry => {
        if (st.selectedCat !== 'Alle' && entry.category !== st.selectedCat) return false;
        if (!q) return true;
        return entry.title.toLowerCase().includes(q)
          || entry.subtitle.toLowerCase().includes(q)
          || entry.summary.toLowerCase().includes(q)
          || entry.sections.some(sec =>
            sec.heading.toLowerCase().includes(q)
            || sec.body.toLowerCase().includes(q)
            || sec.bullets.some(b => b.toLowerCase().includes(q))
          );
      });
      const badge = host.querySelector('#facts-count-badge');
      if (badge) badge.textContent = filtered.length + ' Themen';

      const grouped = [];
      for (const cat of global.FactsData.CATEGORIES) {
        const list = filtered.filter(e => e.category === cat);
        if (list.length) grouped.push({ cat, list });
      }
      if (!grouped.length) {
        return `<div class="tkd-card" style="text-align:center;padding:24px 16px">
          ${V.iconHtml('navFacts', 'var(--mute)', 34)}
          <div style="margin-top:6px;color:var(--head);font-weight:900;font-size:17px">Kein passender Fact gefunden</div>
          <div class="muted" style="margin-top:4px;font-size:14px">Prüfe den Suchbegriff oder wähle „Alle“.</div>
        </div>`;
      }

      return grouped.map(g => {
        const cards = g.list.map(entry => {
          const shadow = V.darkenHex(entry.accentColor, 0.22);
          return `<button type="button" class="fact-list-card" data-open-fact="${esc(entry.id)}">
            <div style="width:50px;height:50px;border-radius:15px;background:${entry.accentColor};box-shadow:0 3px 0 ${shadow};display:flex;align-items:center;justify-content:center;flex-shrink:0">
              ${V.factIconHtml(entry.icon, '#FFFFFF', 26)}
            </div>
            <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px">
              <div style="color:var(--head);font-weight:900;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(entry.title)}</div>
              <div class="muted" style="font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(entry.subtitle)}</div>
              <div class="h-row" style="gap:8px;margin-top:2px">
                <span style="border-radius:8px;padding:2px 8px;font-size:11.5px;font-weight:900;background:${V.hexToRgba(entry.accentColor, isDark ? 0.22 : 0.13)};color:${isDark ? '#FFFFFF' : entry.accentColor}">${esc(entry.badge)}</span>
                ${entry.visual ? `<span class="muted" style="font-size:11.5px;font-weight:800">Illustriert</span>` : ''}
              </div>
            </div>
            ${V.iconHtml('forward', 'var(--mute)', 19)}
          </button>`;
        }).join('');

        return `<div class="h-between" style="margin-top:6px">
          <span style="color:var(--head);font-weight:900;font-size:20px">${esc(g.cat)}</span>
          <span class="muted" style="font-size:13px;font-weight:800">${g.list.length} ${g.list.length === 1 ? 'Eintrag' : 'Einträge'}</span>
        </div><div class="v-col">${cards}</div>`;
      }).join('');
    }

    host.innerHTML = `<div class="scroll-screen">
      <div class="screen-container wide-680">
        <div class="h-between">
          <h1 class="page-h1">Facts</h1>
          <span id="facts-count-badge" class="pill-tag blue" style="border-radius:10px;padding:5px 10px"></span>
        </div>
        <div class="search-wrap">
          <input id="facts-search-in" class="tkd-input" type="search" placeholder="Facts & Themen durchsuchen …" value="${esc(st.query)}" style="padding-top:11px;padding-bottom:11px"/>
          <div class="search-end-icon" id="facts-search-icon"></div>
        </div>
        <div class="chip-scroll-row">
          ${['Alle', ...global.FactsData.CATEGORIES].map(cat =>
            `<button type="button" class="tkd-chip${st.selectedCat === cat ? ' selected' : ''}" data-fcat="${esc(cat)}" style="font-size:14px">${esc(cat)}</button>`
          ).join('')}
        </div>
        <div id="facts-list-box" class="v-col"></div>
      </div>
    </div>`;

    const input = host.querySelector('#facts-search-in');
    const iconBox = host.querySelector('#facts-search-icon');
    const listBox = host.querySelector('#facts-list-box');

    function wire() {
      listBox.innerHTML = buildList();
      listBox.querySelectorAll('[data-open-fact]').forEach(btn => {
        btn.addEventListener('click', () => ctrl.openFactDetail(btn.getAttribute('data-open-fact')));
      });
    }
    function updateIcon() {
      if (st.query) {
        iconBox.innerHTML = `<button type="button" class="search-clear-btn" id="facts-clear">${V.iconHtml('close', 'var(--ink)', 14)}</button>`;
        iconBox.querySelector('#facts-clear').addEventListener('click', () => {
          st.query = ''; input.value = ''; updateIcon(); wire();
        });
      } else {
        iconBox.innerHTML = V.iconHtml('search', 'var(--mute)', 19);
      }
    }
    updateIcon();
    wire();
    input.addEventListener('input', () => { st.query = input.value; updateIcon(); wire(); });
    host.querySelectorAll('[data-fcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        global.TkdSound.playTap();
        st.selectedCat = btn.getAttribute('data-fcat');
        renderFacts(ctrl, host);
      });
    });
  }

  /* ============ 5. FACT DETAIL SCREEN (ALL 6 SECTION LAYOUTS) ============ */

  function renderFactSectionHtml(sec, accent, isDark) {
    if (sec.style === 'HIGHLIGHT_CALLOUT') {
      return `<div class="tkd-card-3d" style="border-color:${V.hexToRgba(accent, 0.65)};box-shadow:0 3px 0 ${V.hexToRgba(accent, 0.65)};background:${V.hexToRgba(accent, isDark ? 0.14 : 0.08)}">
        <div class="h-row" style="gap:8px;margin-bottom:6px">
          <span style="width:10px;height:10px;border-radius:50%;background:${accent};flex-shrink:0"></span>
          <span style="font-weight:900;font-size:16.5px;color:${isDark ? '#FFFFFF' : accent}">${esc(sec.heading)}</span>
        </div>
        ${sec.body ? `<div style="color:var(--ink);font-size:14.5px;line-height:1.45">${esc(sec.body)}</div>` : ''}
      </div>`;
    }

    if (sec.style === 'NUMBERED_STEPS') {
      return `<div class="v-col">
        <div style="color:var(--head);font-weight:900;font-size:18px;padding-left:2px">${esc(sec.heading)}</div>
        ${sec.bullets.map((raw, idx) => {
          const [t, d] = raw.split('::');
          return `<div class="tkd-card-3d" style="display:flex;align-items:flex-start;gap:12px">
            <span style="width:32px;height:32px;border-radius:10px;background:${accent};color:#FFFFFF;font-weight:900;font-size:15px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${idx + 1}</span>
            <div style="flex:1">
              <div style="color:var(--head);font-weight:900;font-size:15.5px">${esc((t || '').trim())}</div>
              ${d ? `<div style="color:var(--ink);font-size:13.5px;line-height:1.42;margin-top:3px">${esc(d.trim())}</div>` : ''}
            </div>
          </div>`;
        }).join('')}
      </div>`;
    }

    if (sec.style === 'TIMELINE') {
      return `<div class="v-col">
        <div style="color:var(--head);font-weight:900;font-size:18px;padding-left:2px">${esc(sec.heading)}</div>
        ${sec.bullets.map((raw, idx) => {
          const parts = raw.split('::');
          const era = (parts[0] || '').trim();
          const title = (parts[1] || '').trim();
          const desc = parts.slice(2).join('::').trim();
          const isLast = idx === sec.bullets.length - 1;
          return `<div class="timeline-row">
            <div class="timeline-rail">
              <div class="timeline-dot" style="background:${accent}"></div>
              ${isLast ? '' : `<div class="timeline-line" style="background:${accent}"></div>`}
            </div>
            <div class="tkd-card-3d" style="flex:1">
              <span style="display:inline-block;border-radius:8px;padding:3px 8px;font-size:11px;font-weight:900;letter-spacing:0.5px;background:${V.hexToRgba(accent, isDark ? 0.24 : 0.14)};color:${isDark ? '#FFFFFF' : accent}">${esc(era.toUpperCase())}</span>
              <div style="color:var(--head);font-weight:900;font-size:16px;margin-top:5px">${esc(title)}</div>
              ${desc ? `<div style="color:var(--ink);font-size:13.5px;line-height:1.42;margin-top:4px">${esc(desc)}</div>` : ''}
            </div>
          </div>`;
        }).join('')}
      </div>`;
    }

    if (sec.style === 'TWO_COL_TILES') {
      return `<div class="v-col">
        <div style="color:var(--head);font-weight:900;font-size:18px;padding-left:2px">${esc(sec.heading)}</div>
        <div class="fact-two-col">
          ${sec.bullets.map(raw => {
            const [t, d] = raw.split('::');
            return `<div class="tkd-card-3d" style="padding:12px;border-radius:16px;display:flex;flex-direction:column;gap:4px">
              <span style="width:24px;height:4px;border-radius:2px;background:${accent}"></span>
              <div style="color:var(--head);font-weight:900;font-size:14.5px;line-height:1.25">${esc((t || '').trim())}</div>
              ${d ? `<div style="color:var(--ink);font-size:12.5px;line-height:1.38">${esc(d.trim())}</div>` : ''}
            </div>`;
          }).join('')}
        </div>
      </div>`;
    }

    if (sec.style === 'KEY_VALUE_LIST') {
      return `<div class="tkd-card-3d v-col" style="gap:9px">
        <div style="color:var(--head);font-weight:900;font-size:17.5px">${esc(sec.heading)}</div>
        ${sec.bullets.map(raw => {
          const [l, r] = raw.split('::');
          return `<div style="border-radius:12px;background:var(--field);border:1px solid var(--line);padding:9px 12px">
            <div style="font-weight:900;font-size:14px;color:${isDark ? '#FFFFFF' : accent}">${esc((l || '').trim())}</div>
            ${r ? `<div style="color:var(--ink);font-size:13px;line-height:1.38;margin-top:2px">${esc(r.trim())}</div>` : ''}
          </div>`;
        }).join('')}
      </div>`;
    }

    // STANDARD
    return `<div class="tkd-card-3d v-col" style="gap:8px">
      <div style="color:var(--head);font-weight:900;font-size:17.5px">${esc(sec.heading)}</div>
      ${sec.body ? `<div style="color:var(--ink);font-size:14.5px;line-height:1.45">${esc(sec.body)}</div>` : ''}
      ${sec.bullets.length ? `<div class="v-col" style="gap:7px">${sec.bullets.map(b =>
        `<div style="display:flex;align-items:flex-start;gap:10px">
          <span style="width:8px;height:8px;border-radius:50%;background:${accent};margin-top:7px;flex-shrink:0"></span>
          <span style="flex:1;color:var(--ink);font-size:14px;line-height:1.4">${esc(b)}</span>
        </div>`
      ).join('')}</div>` : ''}
    </div>`;
  }

  function renderFactDetail(ctrl, host) {
    const entry = global.FactsData.byId(ctrl.selectedFactId);
    if (!entry) { ctrl.closeFactDetail(); return; }
    const isDark = ctrl.isDark();
    const bannerShadow = V.darkenHex(entry.accentColor, 0.22);

    const qfHtml = entry.quickFacts && entry.quickFacts.length
      ? `<div style="display:grid;grid-template-columns:repeat(${entry.quickFacts.length},1fr);gap:10px">
          ${entry.quickFacts.map(([big, small]) => `<div class="tkd-card-3d" style="padding:11px 6px;border-radius:16px;text-align:center">
            <div style="color:${entry.accentColor};font-weight:900;font-size:16px">${esc(big)}</div>
            <div class="muted" style="font-size:11.5px;font-weight:800;margin-top:1px">${esc(small)}</div>
          </div>`).join('')}
        </div>` : '';

    const tipHtml = entry.tip
      ? `<div class="tkd-card-3d" style="background:var(--blue-bg);border-color:rgba(28,176,246,0.6);box-shadow:0 3px 0 rgba(28,176,246,0.6);display:flex;align-items:flex-start;gap:12px">
          ${V.iconHtml('navFacts', 'var(--blue)', 24)}
          <div style="flex:1">
            <div style="color:var(--blue);font-weight:900;font-size:11.5px;letter-spacing:0.8px">MERKTIPP</div>
            <div style="color:var(--ink);font-size:14px;line-height:1.42;margin-top:2px">${esc(entry.tip)}</div>
          </div>
        </div>` : '';

    host.innerHTML = `<div class="lesson-shell">
      <div class="subscreen-bar">
        <div class="subscreen-bar-inner">
          <button type="button" class="back-box-btn" id="fd-back" aria-label="Zurück">${V.iconHtml('back', 'var(--head)', 20)}</button>
          <div style="flex:1;min-width:0">
            <div style="color:${entry.accentColor};font-weight:900;font-size:11.5px;letter-spacing:0.8px">${esc(entry.category.toUpperCase())}</div>
            <div style="color:var(--head);font-weight:900;font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(entry.title)}</div>
          </div>
        </div>
      </div>

      <div class="scroll-screen">
        <div class="screen-container wide-680 no-nav" style="padding-top:16px;gap:14px">
          <div style="border-radius:20px;background:${entry.accentColor};box-shadow:0 5px 0 ${bannerShadow};padding:18px;color:#FFFFFF;display:flex;flex-direction:column;gap:8px">
            <div class="h-row" style="gap:12px">
              <div style="width:44px;height:44px;border-radius:13px;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                ${V.factIconHtml(entry.icon, '#FFFFFF', 24)}
              </div>
              <div style="flex:1">
                <div style="font-size:11.5px;font-weight:900;letter-spacing:0.8px;opacity:0.85">${esc(entry.badge.toUpperCase())}</div>
                <div style="font-size:21px;font-weight:900;line-height:1.2">${esc(entry.title)}</div>
              </div>
            </div>
            <div style="font-size:15px;line-height:1.42;opacity:0.95">${esc(entry.summary)}</div>
          </div>

          ${qfHtml}
          ${entry.visual ? `<div id="fd-visual-slot"></div>` : ''}
          ${entry.sections.map(s => renderFactSectionHtml(s, entry.accentColor, isDark)).join('')}
          ${tipHtml}
        </div>
      </div>
    </div>`;

    host.querySelector('#fd-back').addEventListener('click', () => ctrl.closeFactDetail());
    const visSlot = host.querySelector('#fd-visual-slot');
    if (visSlot && entry.visual) {
      global.TkdFactVisuals.mountVisual(visSlot, entry.visual, isDark);
    }
  }

  global.TkdScreensFormsFacts = {
    mountFormsOverview, renderFormPreview, renderFormViewer, renderFacts, renderFactDetail,
  };
})(window);
