/* ==========================================================================
   TKDLingo Web — 1:1 Port of TkdAvatar.kt (Custom Taekwondo Avatar & Editor)
   ========================================================================== */
(function (global) {
  'use strict';

  const V = global.TkdVectors;
  const esc = V.esc;

  const SKIN_TONES = ['#FFE0C8', '#F6C6A0', '#E3A87C', '#C68658', '#9A603B', '#6B3E26'];
  const HAIR_COLORS = ['#1F242B', '#4A3122', '#8C5B36', '#E5BA57', '#C4512C', '#9EA8B4', '#284D7E'];
  const HAIR_STYLES = ['Kurz', 'Wuschelig', 'Scheitel', 'Zopf', 'Bob', 'Dutt', 'Lockig', 'Glatze'];
  const EYE_STYLES = ['Lächelnd', 'Fokussiert', 'Fröhlich', 'Cool'];
  const ACCESSORIES = ['Keins', 'Brille', 'Sonnenbrille', 'Stirnband', 'Sommersprossen'];
  const BG_LIGHT = ['#DDF4FF', '#E4F9D3', '#FFF1C7', '#EDE2FF', '#FFE3E3', '#E2E8F0'];
  const BG_DARK = ['#183647', '#1C3820', '#3E3317', '#2E2245', '#402024', '#23323C'];

  function mixHex(hex, targetHex, amount) {
    const p = (h) => {
      const c = h.replace('#', '');
      const n = parseInt(c, 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };
    const a = p(hex), b = p(targetHex);
    const out = [0, 1, 2].map(i => Math.round(a[i] * (1 - amount) + b[i] * amount));
    return '#' + out.map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function luminance(hex) {
    const c = hex.replace('#', '');
    const n = parseInt(c, 16);
    return (((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) / 255;
  }

  function randomConfig() {
    return {
      skinTone: Math.floor(Math.random() * SKIN_TONES.length),
      hairStyle: Math.floor(Math.random() * HAIR_STYLES.length),
      hairColor: Math.floor(Math.random() * HAIR_COLORS.length),
      eyeStyle: Math.floor(Math.random() * EYE_STYLES.length),
      accessory: Math.floor(Math.random() * ACCESSORIES.length),
      bgColor: Math.floor(Math.random() * BG_LIGHT.length),
    };
  }

  let avUid = 0;

  function avatarSvgHtml(config, belt, dan, sizePx) {
    const cfg = config || global.TkdStorage.defaultAvatar();
    const skin = SKIN_TONES[Math.max(0, Math.min(5, cfg.skinTone | 0))];
    const skinShadow = mixHex(skin, '#000000', 0.13);
    const hair = HAIR_COLORS[Math.max(0, Math.min(6, cfg.hairColor | 0))];
    const hairHi = mixHex(hair, '#FFFFFF', 0.18);
    const hairDark = mixHex(hair, '#000000', 0.18);
    const style = Math.max(0, Math.min(7, cfg.hairStyle | 0));
    const eyeStyle = Math.max(0, Math.min(3, cfg.eyeStyle | 0));
    const accessory = Math.max(0, Math.min(4, cfg.accessory | 0));

    const isBlackBelt = belt.id === 'dan';
    const isWhiteBelt = belt.id === '10kup';
    const collarCol = isBlackBelt ? '#1F242B' : '#FFFFFF';
    const collarEdge = isBlackBelt ? '#0E1115' : '#CBD5E1';
    const beltFill = isWhiteBelt ? '#F3F4F6' : belt.color;
    const beltEdge = isWhiteBelt ? '#94A3B8' : mixHex(beltFill, '#000000', 0.28);
    const stripeCol = belt.stripeColor;
    const browCol = mixHex(hair, '#000000', 0.22);
    const ink = '#1E2630';
    const uid = 'av' + (++avUid);

    let backHair = '';
    if (style === 3) {
      backHair = `<path d="M64 32 C82 30 88 50 78 66 C71 60 68 46 62 40 Z" fill="${hairDark}"/>
        <circle cx="67" cy="34" r="4.2" fill="#FF4B4B"/>`;
    } else if (style === 4) {
      backHair = `<rect x="24" y="28" width="52" height="39" rx="18" fill="${hairDark}"/>`;
    } else if (style === 5) {
      backHair = `<circle cx="50" cy="15.5" r="11.5" fill="${hairDark}"/>
        <circle cx="50" cy="14.5" r="9.5" fill="${hair}"/>
        <path d="M44 12 A7 6 0 0 1 56 12" fill="none" stroke="${hairHi}" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (style === 6) {
      const pts = [[26,36],[74,36],[28,24],[72,24],[38,17],[62,17],[50,15],[25,48],[75,48]];
      backHair = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10.5" fill="${hairDark}"/>`).join('');
    }

    let brows = '';
    if (eyeStyle === 1) {
      brows = `<line x1="35.5" y1="37.2" x2="44.5" y2="39.2" stroke="${browCol}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="64.5" y1="37.2" x2="55.5" y2="39.2" stroke="${browCol}" stroke-width="2.5" stroke-linecap="round"/>`;
    } else if (eyeStyle === 3) {
      brows = `<line x1="35.5" y1="38" x2="44.5" y2="38" stroke="${browCol}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="55.5" y1="38" x2="64.5" y2="38" stroke="${browCol}" stroke-width="2.5" stroke-linecap="round"/>`;
    } else {
      brows = `<path d="M35.8 38.6 Q40 35.4 44.2 38.6" fill="none" stroke="${browCol}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M55.8 38.6 Q60 35.4 64.2 38.6" fill="none" stroke="${browCol}" stroke-width="2.2" stroke-linecap="round"/>`;
    }

    let eyes = '';
    if (eyeStyle === 2) {
      eyes = `<path d="M36.5 44.5 Q40.2 40.5 44 44.5" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M56 44.5 Q59.8 40.5 63.5 44.5" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`;
    } else {
      const r = eyeStyle === 3 ? 2.9 : 3.3;
      eyes = `<g class="kiba-eyes-open">
        <circle cx="40.5" cy="43.8" r="${r}" fill="${ink}"/>
        <circle cx="59.5" cy="43.8" r="${r}" fill="${ink}"/>
        <circle cx="41.5" cy="42.6" r="1.15" fill="#FFFFFF"/>
        <circle cx="60.5" cy="42.6" r="1.15" fill="#FFFFFF"/>
      </g>`;
    }

    let mouth = '';
    if (eyeStyle === 1) {
      mouth = `<path d="M45 55.2 Q50.5 56.8 55.5 54.4" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (eyeStyle === 2) {
      mouth = `<path d="M43.2 53.5 Q50 61.5 56.8 53.5 Z" fill="#B83B3B" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>
        <line x1="45.2" y1="54.4" x2="54.8" y2="54.4" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>`;
    } else if (eyeStyle === 3) {
      mouth = `<path d="M44.5 55 Q51.5 57.8 56.5 53.2" fill="none" stroke="${ink}" stroke-width="2.3" stroke-linecap="round"/>`;
    } else {
      mouth = `<path d="M43.8 54 Q50 59 56.2 54" fill="none" stroke="${ink}" stroke-width="2.3" stroke-linecap="round"/>`;
    }

    let frontHair = '';
    if (style === 0) {
      frontHair = `<path d="M27.5 41 C26.5 24 37 17.5 50 17.5 C63 17.5 73.5 24 72.5 41 C69 31.5 62 28.5 50 28.5 C38 28.5 31 31.5 27.5 41 Z" fill="${hair}"/>
        <path d="M38 24 Q49 19 60 24" fill="none" stroke="${hairHi}" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (style === 1) {
      frontHair = `<path d="M27.5 41 C26 28 31 21 36 19 L39 13.5 L46 18 L52 12.5 L58 18.5 L65 15.5 C71 21 74 29 72.5 41 C68 32 61 30 54 32.5 L50 28.5 L43 33 C36 30 31 33 27.5 41 Z" fill="${hair}"/>`;
    } else if (style === 2) {
      frontHair = `<path d="M27.5 41.5 C26 22 38 17 51 17.5 C64 18 74 24.5 72.5 41.5 C69 32 64 29 59 29 C52 34.5 39 35.5 27.5 41.5 Z" fill="${hair}"/>
        <line x1="40" y1="22.5" x2="57" y2="22.5" stroke="${hairHi}" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (style === 3 || style === 5) {
      frontHair = `<path d="M27.5 40 C26.5 23 37.5 18 50 18 C62.5 18 73.5 23 72.5 40 C69.5 29.5 60 26.5 50 26.5 C40 26.5 30.5 29.5 27.5 40 Z" fill="${hair}"/>`;
    } else if (style === 4) {
      frontHair = `<path d="M26.5 44 C26 22 37 17 50 17 C63 17 74 22 73.5 44 C69 33 63 30 50 31 C37 30 31 33 26.5 44 Z" fill="${hair}"/>`;
    } else if (style === 6) {
      const pts = [[33,26],[42,22],[50,21],[58,22],[67,26],[29,33],[71,33]];
      frontHair = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.2" fill="${hair}"/>`).join('');
    } else if (style === 7) {
      frontHair = `<path d="M38 28 Q49 23 59 27" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="2.6" stroke-linecap="round"/>`;
    }

    let accSvg = '';
    if (accessory === 1) {
      accSvg = `<circle cx="40.5" cy="43.8" r="7.2" fill="rgba(255,255,255,0.22)" stroke="#2B3440" stroke-width="2"/>
        <circle cx="59.5" cy="43.8" r="7.2" fill="rgba(255,255,255,0.22)" stroke="#2B3440" stroke-width="2"/>
        <line x1="47.7" y1="43.8" x2="52.3" y2="43.8" stroke="#2B3440" stroke-width="2"/>
        <line x1="28.5" y1="42.5" x2="33.3" y2="43.5" stroke="#2B3440" stroke-width="1.8"/>
        <line x1="66.7" y1="43.5" x2="71.5" y2="42.5" stroke="#2B3440" stroke-width="1.8"/>`;
    } else if (accessory === 2) {
      accSvg = `<rect x="32.5" y="39.2" width="15.5" height="10.2" rx="4" fill="#1A222B"/>
        <rect x="52" y="39.2" width="15.5" height="10.2" rx="4" fill="#1A222B"/>
        <line x1="48" y1="42.2" x2="52" y2="42.2" stroke="#0E1318" stroke-width="2.4"/>
        <line x1="28.5" y1="41.5" x2="32.5" y2="41.5" stroke="#0E1318" stroke-width="2"/>
        <line x1="67.5" y1="41.5" x2="71.5" y2="41.5" stroke="#0E1318" stroke-width="2"/>
        <line x1="35.5" y1="46.8" x2="41" y2="41.2" stroke="rgba(255,255,255,0.32)" stroke-width="1.7" stroke-linecap="round"/>
        <line x1="55" y1="46.8" x2="60.5" y2="41.2" stroke="rgba(255,255,255,0.32)" stroke-width="1.7" stroke-linecap="round"/>`;
    } else if (accessory === 3) {
      const bandCol = isWhiteBelt ? '#FF4B4B' : belt.color;
      const bandEdge = mixHex(bandCol, '#000000', 0.22);
      accSvg = `<rect x="28" y="29" width="44" height="6" rx="2.8" fill="${bandCol}" stroke="${bandEdge}" stroke-width="1.2"/>
        <line x1="71.5" y1="32" x2="79.5" y2="36.5" stroke="${bandCol}" stroke-width="3" stroke-linecap="round"/>
        <line x1="71.5" y1="32.5" x2="77.5" y2="41.5" stroke="${bandCol}" stroke-width="2.6" stroke-linecap="round"/>`;
    } else if (accessory === 4) {
      const pts = [[35.2,48],[37.8,49.4],[40.2,48.2],[59.8,48.2],[62.2,49.4],[64.8,48]];
      accSvg = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.95" fill="rgba(156,91,56,0.55)"/>`).join('');
    }

    let danBarsSvg = '';
    if (isBlackBelt) {
      const shown = Math.max(1, Math.min(9, dan || 1));
      const spacing = shown <= 4 ? 2.0 : 1.15;
      const sw = shown <= 4 ? 1.25 : 0.78;
      for (let i = 0; i < shown; i++) {
        const frac = Math.min(0.92, 0.25 + i * spacing * 0.075);
        const cx = 51.5 + 8.0 * frac;
        const cy = 90.5 + 10.5 * frac;
        danBarsSvg += `<line x1="${(cx - 2.6).toFixed(1)}" y1="${(cy + 1.1).toFixed(1)}" x2="${(cx + 2.6).toFixed(1)}" y2="${(cy - 1.1).toFixed(1)}" stroke="#FFD026" stroke-width="${sw}"/>`;
      }
    }

    return `<svg viewBox="0 0 100 100" width="${sizePx}" height="${sizePx}" style="display:block;width:100%;height:100%" aria-label="Taekwondo Avatar">
      <defs>
        <radialGradient id="${uid}_glow" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.34)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="46" r="48" fill="url(#${uid}_glow)"/>

      <!-- Dobok Torso -->
      <path d="M11 102 C13 77 23 69 37 66.5 L63 66.5 C77 69 87 77 89 102 Z" fill="#FAFBFD" stroke="#C5D0DC" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="25" y1="76" x2="22" y2="99" stroke="#E4EBF2" stroke-width="3" stroke-linecap="round"/>
      <line x1="75" y1="76" x2="78" y2="99" stroke="#E4EBF2" stroke-width="3" stroke-linecap="round"/>

      <!-- Neck & V-Neck Collar -->
      <rect x="43" y="58" width="14" height="14" rx="5" fill="${skinShadow}"/>
      <rect x="44" y="57" width="12" height="11" rx="4" fill="${skin}"/>
      <path d="M41.5 66.5 L50 78.5 L58.5 66.5 Z" fill="${skin}"/>
      <path d="M37.5 66.5 L42.5 66.5 L50 77.5 L50 83 Z" fill="${collarCol}" stroke="${collarEdge}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M62.5 66.5 L57.5 66.5 L50 77.5 L50 83 Z" fill="${collarCol}" stroke="${collarEdge}" stroke-width="1.2" stroke-linejoin="round"/>

      <!-- Belt & Hanging Tails -->
      <rect x="17.5" y="84.5" width="65" height="7.4" rx="2.5" fill="${beltFill}" stroke="${beltEdge}" stroke-width="1.3"/>
      ${stripeCol ? `<rect x="18.5" y="86.7" width="63" height="3" fill="${stripeCol}"/>` : ''}
      <path d="M45.5 89.5 L51.5 91 L44 102 L36.5 102 Z" fill="${beltFill}" stroke="${beltEdge}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M54.5 89.5 L48.5 91 L56 102 L63.5 102 Z" fill="${beltFill}" stroke="${beltEdge}" stroke-width="1.2" stroke-linejoin="round"/>
      ${stripeCol ? `<line x1="47.2" y1="91.5" x2="40.5" y2="101.5" stroke="${stripeCol}" stroke-width="2.4"/><line x1="52.8" y1="91.5" x2="59.5" y2="101.5" stroke="${stripeCol}" stroke-width="2.4"/>` : ''}
      ${danBarsSvg}
      <rect x="44.5" y="83.8" width="11" height="8.8" rx="3.2" fill="${beltFill}" stroke="${beltEdge}" stroke-width="1.35"/>
      ${stripeCol ? `<rect x="45.5" y="86.7" width="9" height="3" fill="${stripeCol}"/>` : ''}

      <!-- Animated Head Group -->
      <g class="kiba-wrap" style="animation-duration:4.4s">
        ${backHair}
        <circle cx="27.5" cy="44.5" r="5.4" fill="${skin}"/><circle cx="27.5" cy="44.5" r="2.6" fill="${skinShadow}"/>
        <circle cx="72.5" cy="44.5" r="5.4" fill="${skin}"/><circle cx="72.5" cy="44.5" r="2.6" fill="${skinShadow}"/>
        <ellipse cx="50" cy="43.75" rx="21.5" ry="21.75" fill="${skin}"/>
        <path d="M33 56 A21 21 0 0 0 67 56" fill="none" stroke="${skinShadow}" stroke-opacity="0.45" stroke-width="1.8" stroke-linecap="round"/>
        <ellipse cx="36.75" cy="49.9" rx="4.25" ry="2.4" fill="rgba(255,122,122,0.22)"/>
        <ellipse cx="63.25" cy="49.9" rx="4.25" ry="2.4" fill="rgba(255,122,122,0.22)"/>
        ${brows}
        ${eyes}
        <path d="M48.2 48.2 Q50 50.4 51.8 48.2" fill="none" stroke="${skinShadow}" stroke-width="1.7" stroke-linecap="round"/>
        ${mouth}
        ${frontHair}
        ${accSvg}
      </g>
    </svg>`;
  }

  function avatarBoxHtml(config, belt, dan, sizePx, radiusPx, isDark, clickable) {
    const sz = sizePx || 104;
    const rad = radiusPx || 22;
    const palette = isDark ? BG_DARK : BG_LIGHT;
    const bgTint = palette[Math.max(0, Math.min(5, (config && config.bgColor) | 0))];
    const borderCol = belt.id === '10kup'
      ? 'var(--line)'
      : V.hexToRgba(belt.color, isDark ? 0.72 : 0.55);
    const lipCol = belt.id === '10kup' ? 'var(--line)' : V.darkenHex(belt.color, 0.28);

    return `<div class="avatar-box-wrap">
      <div class="avatar-box${clickable ? ' clickable' : ''}" style="width:${sz}px;height:${sz}px;border-radius:${rad}px;background:${bgTint};border-color:${borderCol};box-shadow:0 3px 0 ${lipCol}">
        ${avatarSvgHtml(config, belt, dan, sz)}
      </div>
    </div>`;
  }

  function mountEditor(container, opts) {
    let cfg = { ...(opts.config || global.TkdStorage.defaultAvatar()) };
    let activeTab = 0;
    const tabs = ['Haut', 'Frisur', 'Haare', 'Ausdruck', 'Extras', 'Farbe'];

    function draw() {
      const isDark = document.documentElement.classList.contains('dark');
      let panelHtml = '';
      if (activeTab === 0) {
        panelHtml = `<div class="swatch-grid">${SKIN_TONES.map((col, idx) => swatchBtnHtml(col, cfg.skinTone === idx, 'skinTone', idx)).join('')}</div>`;
      } else if (activeTab === 1) {
        panelHtml = `<div class="chip-wrap-row">${HAIR_STYLES.map((lbl, idx) =>
          `<button type="button" class="tkd-chip${cfg.hairStyle === idx ? ' selected' : ''}" data-av-key="hairStyle" data-av-val="${idx}" style="font-size:14.5px">${esc(lbl)}</button>`
        ).join('')}</div>`;
      } else if (activeTab === 2) {
        panelHtml = `<div class="swatch-grid">${HAIR_COLORS.map((col, idx) => swatchBtnHtml(col, cfg.hairColor === idx, 'hairColor', idx)).join('')}</div>`;
      } else if (activeTab === 3) {
        panelHtml = `<div class="chip-wrap-row">${EYE_STYLES.map((lbl, idx) =>
          `<button type="button" class="tkd-chip${cfg.eyeStyle === idx ? ' selected' : ''}" data-av-key="eyeStyle" data-av-val="${idx}" style="font-size:14.5px">${esc(lbl)}</button>`
        ).join('')}</div>`;
      } else if (activeTab === 4) {
        panelHtml = `<div class="chip-wrap-row">${ACCESSORIES.map((lbl, idx) =>
          `<button type="button" class="tkd-chip${cfg.accessory === idx ? ' selected' : ''}" data-av-key="accessory" data-av-val="${idx}" style="font-size:14.5px">${esc(lbl)}</button>`
        ).join('')}</div>`;
      } else {
        const pal = isDark ? BG_DARK : BG_LIGHT;
        panelHtml = `<div class="swatch-grid">${pal.map((col, idx) => swatchBtnHtml(col, cfg.bgColor === idx, 'bgColor', idx)).join('')}</div>`;
      }

      container.innerHTML = `<div class="v-col" style="align-items:center;gap:14px">
        ${avatarBoxHtml(cfg, opts.belt, opts.dan, 148, 28, isDark, false)}
        <button type="button" id="av-random-btn" style="border-radius:12px;background:var(--surface);border:2px solid var(--line);padding:7px 14px;color:var(--blue);font-weight:900;font-size:12.5px;letter-spacing:0.6px">
          ZUFÄLLIG ERSTELLEN
        </button>
        <div class="chip-scroll-row" style="width:100%">
          ${tabs.map((t, i) => `<button type="button" class="tkd-chip${activeTab === i ? ' selected' : ''}" data-av-tab="${i}" style="font-size:14px">${t}</button>`).join('')}
        </div>
        <div class="tkd-card">${panelHtml}</div>
      </div>`;

      container.querySelector('#av-random-btn').addEventListener('click', () => {
        global.TkdSound.playTap();
        cfg = randomConfig();
        opts.onChange({ ...cfg });
        draw();
      });
      container.querySelectorAll('[data-av-tab]').forEach(b => {
        b.addEventListener('click', () => {
          global.TkdSound.playTap();
          activeTab = parseInt(b.getAttribute('data-av-tab'), 10);
          draw();
        });
      });
      container.querySelectorAll('[data-av-key]').forEach(b => {
        b.addEventListener('click', () => {
          global.TkdSound.playTap();
          cfg[b.getAttribute('data-av-key')] = parseInt(b.getAttribute('data-av-val'), 10);
          opts.onChange({ ...cfg });
          draw();
        });
      });
    }

    draw();
  }

  function swatchBtnHtml(color, selected, key, idx) {
    const checkCol = luminance(color) > 0.62 ? '#1E293B' : '#FFFFFF';
    return `<button type="button" class="swatch-btn${selected ? ' selected' : ''}" data-av-key="${key}" data-av-val="${idx}">
      <span class="swatch-inner" style="background:${color}">
        ${selected ? V.iconHtml('check', checkCol, 18, 3.2) : ''}
      </span>
    </button>`;
  }

  global.TkdAvatar = {
    SKIN_TONES, HAIR_COLORS, HAIR_STYLES, EYE_STYLES, ACCESSORIES, BG_LIGHT, BG_DARK,
    randomConfig, avatarSvgHtml, avatarBoxHtml, mountEditor,
  };
})(window);
