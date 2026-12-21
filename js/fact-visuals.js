/* ==========================================================================
   TKDLingo Web — 1:1 Port of FactVisuals.kt (All 6 Illustrated & Interactive Fact Blocks)
   ========================================================================== */
(function (global) {
  'use strict';

  const V = global.TkdVectors;
  const esc = V.esc;

  const STANCES_LIST = [
    { korean: 'Chongul Sogi', german: 'Gangstellung', weight: '50 / 50', hint: '1 Schulter breit, 1,5 lang · beide Füße gerade nach vorne.', file: 'chongul_sogi.png', isBasic: true },
    { korean: 'Hugul Sogi', german: 'L-Stellung', weight: '30 / 70', hint: '1,5 Schultern lang · vorderer Fuß gerade, hinterer 90° quer.', file: 'hugul_sogi.png', isBasic: true },
    { korean: 'Kima Sogi', german: 'Reiterstellung', weight: '50 / 50', hint: '1,5 Schultern breit · Knie gebeugt, Füße parallel nach vorne.', file: 'kima_sogi.png', isBasic: true },
    { korean: 'Narani Sogi', german: 'Schulterbreite Stellung', weight: '50 / 50', hint: '1 Schulter breit · Füße parallel, klassische Junbi-Haltung.', file: 'narani_sogi.png', isBasic: true },
    { korean: 'Moa Sogi', german: 'Geschlossene Stellung', weight: '50 / 50', hint: 'Beide Füße eng aneinander und gerade nach vorne.', file: 'moa_sogi.png', isBasic: true },
    { korean: 'Dit-Bal Sogi', german: 'Hinterfußstand', weight: '10 / 90', hint: 'Hinterer Fuß quer & voll belastet, vorderer auf dem Ballen.', file: 'dit_bal_sogi.png', isBasic: false },
    { korean: 'Dolra Dit-Bal Sogi', german: 'Eingedrehter Hinterfußstand', weight: '30 / 70', hint: 'Hinterer Fuß quer & belastet, vorderer Fuß leicht eingedreht auf dem Ballen.', file: 'dolra_dit_bal_sogi.png', isBasic: false },
    { korean: 'Kyocha Sogi', german: 'Kreuzstellung', weight: '50 / 50', hint: 'Beine gekreuzt, hinterer Fuß steht auf dem Fußballen.', file: 'kyocha_sogi.png', isBasic: false },
    { korean: 'Nachuo Sogi', german: 'Vertiefte Gangstellung', weight: '50 / 50', hint: 'Länger und tiefer als Chongul, beide Füße gerade nach vorne.', file: 'nachuo_sogi.png', isBasic: false },
    { korean: 'Goburyo Sogi A', german: 'Einbeinstand (Seitkick)', weight: '100 / 0', hint: 'Standbein leicht gebeugt, Spielbein hoch zur Seitkick-Kammer.', file: 'goburyo_sogi_a.png', isBasic: false },
    { korean: 'Oebal Sogi', german: 'Einbeinstand (Kniekehle)', weight: '100 / 0', hint: 'Ein Bein trägt voll, anderer Fuß liegt an der Kniekehle an.', file: 'oebal_sogi.png', isBasic: false },
    { korean: 'Mureup Sogi', german: 'Kniestand', weight: '50 / 50', hint: 'Vorderer Fuß voll aufgesetzt, hinteres Knie auf einer Linie am Boden.', file: 'mureup_sogi.png', isBasic: false },
  ];

  const BELT_MEANINGS = [
    ['10kup', 'Weiß (10. Kup)', 'Der Anfang – das unbeschriebene Blatt.'],
    ['9kup', 'Weiß-Gelb (9. Kup)', 'Erster Übergang: die ersten Grundtechniken sitzen.'],
    ['8kup', 'Gelb (8. Kup)', 'Der Samen, den man einpflanzt.'],
    ['7kup', 'Gelb-Grün (7. Kup)', 'Der Samen beginnt zu keimen.'],
    ['6kup', 'Grün (6. Kup)', 'Fortgeschritten: die Pflanze, die aus dem Samen wächst.'],
    ['5kup', 'Grün-Blau (5. Kup)', 'Die Pflanze streckt sich weiter empor.'],
    ['4kup', 'Blau (4. Kup)', 'Das Wasser, das die Pflanze zum Wachsen bringt.'],
    ['3kup', 'Blau-Rot (3. Kup)', 'Übergang zu höherer Kontrolle und Kraft.'],
    ['2kup', 'Rot (2. Kup)', 'Die aufgehende Sonne, die Wärme und Licht spendet.'],
    ['1kup', 'Rot-Schwarz (1. Kup)', 'Letzte Stufe vor der Meisterprüfung (1. Dan).'],
    ['dan', 'Schwarz (1.–9. Dan)', 'Kombiniert alle Farben – das Universum und die Unendlichkeit.'],
  ];

  const BELT_TIE_STEPS = [
    'Zuerst wird der Gürtel mittig gefaltet, um die Mitte zu finden.',
    'Der Gürtel wird vorne angelegt und die Enden nach hinten gezogen.',
    'Der Gürtel wird hinten gekreuzt. Das rechte Ende wird unten hergeführt und das linke Ende wird oben geführt.',
    'Die Gürtelenden werden wieder nach vorne gebracht.',
    'Das rechte Ende wird über das linke Ende gelegt.',
    'Das übergelegte Ende wird hinter die beiden Gürtellagen geführt.',
    'Beide Gürtelenden werden festgezogen.',
    'Das linke Gürtelende wird nach vorne gelegt. Bei Bedarf werden beide Enden auf gleiche Länge gezogen.',
    'Das rechte Gürtelende wird unter das linke gelegt und von oben durch die entstandene Schlaufe gesteckt.',
    'Beide Gürtelenden werden festgezogen und der Gürtel ist fertig gebunden. Beide Enden sollten gleich lang sein.',
  ];

  function renderThreeHeights(isDark) {
    const dobokStroke = isDark ? '#D8E4EF' : '#283747';
    const dobokFill = isDark ? '#243844' : '#FFFFFF';
    const beltCol = isDark ? '#0E1419' : '#1E293B';
    const a = isDark ? 0.22 : 0.14;

    function zoneCard(korean, german, detail, col, flex) {
      return `<div style="flex:${flex};border-radius:12px;background:${V.hexToRgba(col, isDark ? 0.16 : 0.10)};border:1.5px solid ${V.hexToRgba(col, 0.65)};padding:6px 10px;display:flex;flex-direction:column;justify-content:center;gap:1px">
        <div class="h-row" style="gap:6px">
          <span style="width:8px;height:8px;border-radius:50%;background:${col};display:inline-block"></span>
          <span style="font-weight:900;font-size:12.5px;letter-spacing:0.5px;color:${isDark ? '#FFFFFF' : col}">${korean}</span>
        </div>
        <div style="color:var(--head);font-weight:800;font-size:12px;line-height:1.25">${german}</div>
        <div class="muted" style="font-size:11px;line-height:1.25">${detail}</div>
      </div>`;
    }

    return `<div class="tkd-card-3d">
      <div class="muted" style="font-weight:900;font-size:11.5px;letter-spacing:0.8px;margin-bottom:10px">ZEICHNUNG · DIE 3 HÖHEN</div>
      <div style="display:flex;gap:10px;height:276px;border-radius:16px;background:var(--field);border:1.5px solid var(--line);padding:10px">
        <svg viewBox="0 0 120 260" style="width:120px;height:100%;flex-shrink:0" aria-label="Die 3 Höhen">
          <rect x="4" y="6" width="112" height="58" rx="10" fill="rgba(255,75,75,${a})"/>
          <rect x="4" y="68" width="112" height="76" rx="10" fill="rgba(28,176,246,${a})"/>
          <rect x="4" y="148" width="112" height="104" rx="10" fill="rgba(88,204,2,${a})"/>
          <line x1="4" y1="66" x2="116" y2="66" stroke="rgba(255,75,75,0.75)" stroke-width="1.6" stroke-dasharray="7 5"/>
          <line x1="4" y1="146" x2="116" y2="146" stroke="rgba(88,204,2,0.75)" stroke-width="1.6" stroke-dasharray="7 5"/>
          <path d="M40 146 L34 232 L50 232 L58 174 L62 174 L70 232 L86 232 L80 146 Z" fill="${dobokFill}" stroke="${dobokStroke}" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="42" cy="235.5" rx="9" ry="4.5" fill="${dobokFill}" stroke="${dobokStroke}" stroke-width="1.7"/>
          <ellipse cx="78" cy="235.5" rx="9" ry="4.5" fill="${dobokFill}" stroke="${dobokStroke}" stroke-width="1.7"/>
          <path d="M38 72 L22 118 L34 124 L40 96 L38 154 L82 154 L80 96 L86 124 L98 118 L82 72 Z" fill="${dobokFill}" stroke="${dobokStroke}" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="28" cy="124" r="6.2" fill="${dobokFill}" stroke="${dobokStroke}" stroke-width="1.8"/>
          <circle cx="92" cy="124" r="6.2" fill="${dobokFill}" stroke="${dobokStroke}" stroke-width="1.8"/>
          <path d="M50 72 L60 96 L70 72" fill="none" stroke="${dobokStroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="37" y="138" width="46" height="8.5" rx="3" fill="${beltCol}"/>
          <line x1="58" y1="145" x2="49" y2="170" stroke="${beltCol}" stroke-width="5" stroke-linecap="round"/>
          <line x1="62" y1="145" x2="71" y2="170" stroke="${beltCol}" stroke-width="5" stroke-linecap="round"/>
          <rect x="55" y="137" width="10" height="10" rx="3" fill="${beltCol}"/>
          <rect x="54" y="58" width="12" height="14" fill="${dobokFill}"/>
          <circle cx="60" cy="38" r="20" fill="${dobokFill}" stroke="${dobokStroke}" stroke-width="2"/>
        </svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:6px">
          ${zoneCard('SANGDAN', 'Oben · Kopfhöhe', 'Gesicht, Stirn & Kinn', '#FF4B4B', '0.27')}
          ${zoneCard('CHUNGDAN', 'Mitte · Hüfte bis Hals', 'Brust & Solarplexus', '#1CB0F6', '0.32')}
          ${zoneCard('HADAN', 'Unten · Füße bis Hüfte', 'Unterleib & Beine', '#58CC02', '0.41')}
        </div>
      </div>
    </div>`;
  }

  function renderAusholen(isDark) {
    function tile(title, examples, col, crossed) {
      const svg = crossed
        ? `<svg viewBox="0 0 54 54" width="54" height="54">
             <line x1="11" y1="12" x2="43" y2="42" stroke="var(--mute)" stroke-opacity="0.6" stroke-width="4" stroke-linecap="round"/>
             <line x1="43" y1="12" x2="11" y2="42" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
             <circle cx="11" cy="42" r="4.5" fill="${col}"/>
           </svg>`
        : `<svg viewBox="0 0 54 54" width="54" height="54">
             <line x1="16" y1="42" x2="16" y2="12" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
             <path d="M10 19 L16 11 L22 19" fill="none" stroke="${col}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
             <line x1="38" y1="12" x2="38" y2="42" stroke="var(--mute)" stroke-opacity="0.7" stroke-width="4" stroke-linecap="round"/>
             <path d="M32 35 L38 43 L44 35" fill="none" stroke="var(--mute)" stroke-opacity="0.7" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
           </svg>`;
      return `<div style="flex:1;border-radius:14px;background:${V.hexToRgba(col, isDark ? 0.14 : 0.08)};border:1.5px solid ${V.hexToRgba(col, 0.55)};padding:10px;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center">
        ${svg}
        <div style="font-weight:900;font-size:14px;color:${isDark ? '#FFFFFF' : col}">${title}</div>
        <div style="color:var(--ink);font-size:11.5px;line-height:1.35;white-space:pre-line">${examples}</div>
      </div>`;
    }
    return `<div class="tkd-card-3d">
      <div class="muted" style="font-weight:900;font-size:11.5px;letter-spacing:0.8px;margin-bottom:10px">GRUNDPRINZIPIEN DER AUSHOLBEWEGUNG</div>
      <div style="display:flex;gap:10px">
        ${tile('Gekreuzt', 'Hadan · Chukyo\nPakkatpalmok', '#FF9600', true)}
        ${tile('Parallel / Hüfte', 'Chungdan · Yoksudo\nChirugi (Hikite)', '#1CB0F6', false)}
      </div>
    </div>`;
  }

  function renderBeltColorsGuide() {
    return `<div class="v-col">${BELT_MEANINGS.map(([id, title, meaning]) => {
      const belt = global.TkdData.beltById(id);
      return `<div class="tkd-card-3d" style="display:flex;align-items:center;gap:12px">
        ${V.beltGraphicHtml(belt, 1, 64)}
        <div style="flex:1">
          <div style="color:var(--head);font-weight:900;font-size:15px">${esc(title)}</div>
          <div style="color:var(--ink);font-size:13.5px;line-height:1.35;margin-top:2px">${esc(meaning)}</div>
        </div>
      </div>`;
    }).join('')}</div>`;
  }

  function renderBeltTying(isDark) {
    const folder = isDark ? 'dark' : 'light';
    return `<div class="v-col">${BELT_TIE_STEPS.map((desc, idx) => {
      const no = idx + 1;
      const src = `assets/fact_images/belt_tie/${folder}/step_${String(no).padStart(2, '0')}.png`;
      return `<div class="tkd-card-3d" style="display:flex;align-items:center;gap:12px">
        <div style="width:102px;height:102px;flex-shrink:0;border-radius:14px;background:var(--field);border:1.5px solid var(--line);padding:6px;display:flex;align-items:center;justify-content:center">
          <img src="${src}" alt="Gürtel binden Schritt ${no}" style="max-width:100%;max-height:100%;object-fit:contain"/>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;gap:5px;align-items:flex-start">
          <span style="border-radius:8px;padding:3px 8px;font-size:11px;font-weight:900;letter-spacing:0.6px;background:${V.hexToRgba('#CE82FF', isDark ? 0.24 : 0.14)};color:${isDark ? '#FFFFFF' : '#CE82FF'}">SCHRITT ${no} / 10</span>
          <div style="color:var(--ink);font-size:13.5px;line-height:1.4">${esc(desc)}</div>
        </div>
      </div>`;
    }).join('')}</div>`;
  }

  function mountBaroVsBandae(slot, isDark) {
    let tab = 0;
    const folder = isDark ? 'dark' : 'light';

    function pill(col, text) {
      return `<div style="width:100%;border-radius:8px;background:var(--surface);padding:4px 7px;display:flex;align-items:center;gap:6px">
        <span style="width:7px;height:7px;border-radius:50%;background:${col};flex-shrink:0"></span>
        <span style="color:var(--ink);font-weight:800;font-size:11px">${esc(text)}</span>
      </div>`;
    }

    function tile(title, badge, imgFile, accent, legLbl, armLbl, same) {
      return `<div style="flex:1;border-radius:16px;background:${V.hexToRgba(accent, isDark ? 0.12 : 0.07)};border:2px solid ${V.hexToRgba(accent, 0.65)};padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px">
        <div style="color:var(--head);font-weight:900;font-size:14.5px;text-align:center">${title}</div>
        <span style="border-radius:7px;background:${accent};color:#FFFFFF;font-weight:900;font-size:10px;letter-spacing:0.5px;padding:2px 8px">${badge}</span>
        <div style="width:100%;height:132px;border-radius:12px;background:var(--surface);border:1px solid var(--line);padding:6px;position:relative;display:flex;align-items:center;justify-content:center">
          <img src="assets/fact_images/baro_bandae/${folder}/${imgFile}" alt="${title}" style="max-width:100%;max-height:100%;object-fit:contain"/>
          <svg viewBox="0 0 100 100" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">
            <line x1="64" y1="29" x2="92" y2="29" stroke="${accent}" stroke-opacity="0.85" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M84 25 L92 29 L84 33" fill="none" stroke="${accent}" stroke-opacity="0.85" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="v-col" style="width:100%;gap:3px">
          ${pill(same ? accent : '#FF9600', legLbl)}
          ${pill(accent, armLbl)}
        </div>
      </div>`;
    }

    function draw() {
      const content = tab === 0
        ? `<div style="display:flex;gap:10px">
             ${tile('Baro Chirugi', 'GLEICHE SEITE', 'baro_chongul.png', '#58CC02', 'Vorn: Rechts', 'Arm: Rechts', true)}
             ${tile('Bandae Chirugi', 'ANDERE SEITE', 'bandae_chongul.png', '#1CB0F6', 'Vorn: Links', 'Arm: Rechts', false)}
           </div>
           <div style="border-radius:12px;background:var(--field);border:1.5px solid var(--line);padding:9px 12px;display:flex;align-items:center;gap:8px">
             <span style="width:10px;height:10px;border-radius:50%;background:var(--green);flex-shrink:0"></span>
             <span style="color:var(--ink);font-size:12.5px;line-height:1.4">In der Gangstellung führt das vordere Bein: Stoß mit dem gleichen Arm = Baro, mit dem gegenüberliegenden = Bandae.</span>
           </div>`
        : `<div style="border-radius:16px;background:var(--field);border:1.5px solid var(--line);padding:12px;display:flex;align-items:center;gap:12px">
             <div style="width:112px;height:136px;flex-shrink:0;border-radius:12px;background:var(--surface);border:1.5px solid rgba(28,176,246,0.55);padding:6px;display:flex;align-items:center;justify-content:center">
               <img src="assets/fact_images/baro_bandae/${folder}/bandae_hugul.png" alt="Hugul Bandae Chirugi" style="max-width:100%;max-height:100%;object-fit:contain"/>
             </div>
             <div class="v-col" style="flex:1;gap:7px">
               <div style="color:var(--head);font-weight:900;font-size:14px">Schwerpunkt liegt HINTEN (70%)</div>
               <div style="display:flex;height:22px;border-radius:8px;overflow:hidden;font-size:10.5px;font-weight:900;color:#FFFFFF">
                 <div style="flex:0.7;background:var(--green);display:flex;align-items:center;justify-content:center">Hinten 70%</div>
                 <div style="flex:0.3;background:var(--blue);display:flex;align-items:center;justify-content:center">30%</div>
               </div>
               ${pill('#58CC02', 'Baro = Arm vom hinteren Bein')}
               ${pill('#1CB0F6', 'Bandae = Arm vom vorderen Bein')}
             </div>
           </div>`;

      slot.innerHTML = `<div class="tkd-card-3d v-col" style="gap:12px">
        <div class="muted" style="font-weight:900;font-size:11.5px;letter-spacing:0.8px">INTERAKTIVER VERGLEICH · BARO VS. BANDAE</div>
        <div class="seg-bar">
          <button type="button" class="seg-btn${tab === 0 ? ' active' : ''}" data-bb-tab="0">Gangstellung</button>
          <button type="button" class="seg-btn${tab === 1 ? ' active' : ''}" data-bb-tab="1">L-Stellung (30/70)</button>
        </div>
        ${content}
      </div>`;
      slot.querySelectorAll('[data-bb-tab]').forEach(b => {
        b.addEventListener('click', () => {
          global.TkdSound.playTap();
          tab = parseInt(b.getAttribute('data-bb-tab'), 10);
          draw();
        });
      });
    }
    draw();
  }

  function mountStancesGallery(slot, isDark) {
    let filterTab = 0;
    const mode = isDark ? 'dark' : 'light';

    function draw() {
      const list = filterTab === 1
        ? STANCES_LIST.filter(s => s.isBasic)
        : filterTab === 2
          ? STANCES_LIST.filter(s => !s.isBasic)
          : STANCES_LIST;

      slot.innerHTML = `<div class="v-col">
        <div class="chip-wrap-row">
          ${['Alle (12)', 'Grund (5)', 'Erweitert (7)'].map((lbl, idx) =>
            `<button type="button" class="tkd-chip${filterTab === idx ? ' selected' : ''}" data-st-tab="${idx}" style="font-size:13.5px">${lbl}</button>`
          ).join('')}
        </div>
        ${list.map(st => `<div class="tkd-card-3d" style="display:flex;align-items:center;gap:14px">
          <div style="width:104px;height:118px;flex-shrink:0;border-radius:14px;background:var(--field);border:1.5px solid var(--line);padding:6px;display:flex;align-items:center;justify-content:center">
            <img src="assets/fact_images/stances/${mode}/${st.file}" alt="${esc(st.korean)}" style="max-width:100%;max-height:100%;object-fit:contain"/>
          </div>
          <div style="flex:1;display:flex;flex-direction:column;gap:4px">
            <div class="h-row" style="gap:6px;flex-wrap:wrap">
              <span class="pill-tag blue" style="border-radius:7px;padding:2px 7px;font-size:11px">${esc(st.weight)}</span>
              <span class="muted" style="font-weight:900;font-size:10px;letter-spacing:0.5px">${st.isBasic ? 'GRUNDSTELLUNG' : 'FORTGESCHRITTEN'}</span>
            </div>
            <div style="color:var(--head);font-weight:900;font-size:16.5px">${esc(st.korean)}</div>
            <div style="color:var(--blue);font-weight:800;font-size:13px">${esc(st.german)}</div>
            <div style="color:var(--ink);font-size:13px;line-height:1.38">${esc(st.hint)}</div>
          </div>
        </div>`).join('')}
      </div>`;
      slot.querySelectorAll('[data-st-tab]').forEach(b => {
        b.addEventListener('click', () => {
          global.TkdSound.playTap();
          filterTab = parseInt(b.getAttribute('data-st-tab'), 10);
          draw();
        });
      });
    }
    draw();
  }

  function mountVisual(slot, visual, isDark) {
    switch (visual) {
      case 'THREE_HEIGHTS': slot.innerHTML = renderThreeHeights(isDark); break;
      case 'AUSHOLEN_PRINCIPLES': slot.innerHTML = renderAusholen(isDark); break;
      case 'BELT_COLORS_GUIDE': slot.innerHTML = renderBeltColorsGuide(); break;
      case 'BELT_TYING_STEPS': slot.innerHTML = renderBeltTying(isDark); break;
      case 'BARO_VS_BANDAE': mountBaroVsBandae(slot, isDark); break;
      case 'STANCES_GALLERY': mountStancesGallery(slot, isDark); break;
    }
  }

  global.TkdFactVisuals = { mountVisual, STANCES_LIST };
})(window);
