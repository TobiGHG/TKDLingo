/* ==========================================================================
   TKDLingo Web — 1:1 Vector & Canvas Library (Upgraded Kiba, Belts, All Icons, Confetti)
   ========================================================================== */
(function (global) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function darkenHex(hex, factor) {
    const clean = (hex || '#58CC02').replace('#', '');
    const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
    const r = Math.max(0, Math.round(((n >> 16) & 255) * (1 - factor)));
    const g = Math.max(0, Math.round(((n >> 8) & 255) * (1 - factor)));
    const b = Math.max(0, Math.round((n & 255) * (1 - factor)));
    return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || '#58CC02').replace('#', '');
    const n = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')';
  }

  let uidCounter = 0;

  /**
   * Upgraded Kiba Mascot SVG (100x100 viewBox) matching KibaMascot in TkdVectors.kt:
   * Volumetric radial fur shading, cheek tufts, curved Taegeuk headband with fluttering ribbons,
   * glossy dual-catchlight blinking eyes, Dobok V-collar & celebratory grin.
   */
  function kibaMascotHtml(sizePx, celebrate) {
    const sz = sizePx || 96;
    const uid = 'k' + (++uidCounter);
    const browY = celebrate ? -1.4 : 0;

    const mouthSvg = celebrate
      ? `<path d="M41.5 81.2 Q50 82.8 58.5 81.2 Q57.2 88.2 50 88.2 Q42.8 88.2 41.5 81.2 Z" fill="#7D2E28" stroke="#3E291F" stroke-width="1.6" stroke-linejoin="round"/>
         <ellipse cx="50" cy="86.2" rx="4.5" ry="1.9" fill="#FF7A7A"/>`
      : `<line x1="50" y1="79.4" x2="50" y2="82.5" stroke="#3E291F" stroke-width="1.9" stroke-linecap="round"/>
         <path d="M42.5 82.2 Q46.2 86.2 50 82.5 Q53.8 86.2 57.5 82.2" fill="none" stroke="#3E291F" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`;

    return `<span class="kiba-wrap${celebrate ? ' celebrate' : ''}" style="width:${sz}px;height:${sz}px">
      <svg viewBox="0 0 100 100" width="${sz}" height="${sz}" aria-hidden="true">
        <defs>
          <radialGradient id="${uid}_fur" cx="41%" cy="34%" r="60%">
            <stop offset="0%" stop-color="#FFBC42"/>
            <stop offset="56%" stop-color="#FF9200"/>
            <stop offset="100%" stop-color="#DD6800"/>
          </radialGradient>
          <radialGradient id="${uid}_earL" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#FFBC42"/>
            <stop offset="58%" stop-color="#FF9200"/>
            <stop offset="100%" stop-color="#DD6800"/>
          </radialGradient>
          <radialGradient id="${uid}_hl" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.24)"/>
            <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
          </radialGradient>
          <linearGradient id="${uid}_band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="100%" stop-color="#EAF0F7"/>
          </linearGradient>
          <linearGradient id="${uid}_snout" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFBF0"/>
            <stop offset="100%" stop-color="#FBE6BE"/>
          </linearGradient>
        </defs>

        <!-- Headband Ribbons -->
        <g class="kiba-ribbons">
          <path d="M81 44.5 Q90 47 95 54 L89.5 56.5 Q85.5 50.5 79.5 48.5 Z" fill="#DDE5EE" stroke="#B5C4D4" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M81 40 Q91 37 96.5 42.5 L93.5 47.5 Q88 44.5 81 46 Z" fill="#F7FAFD" stroke="#B5C4D4" stroke-width="1.1" stroke-linejoin="round"/>
        </g>

        <!-- Dobok V-neck Collar -->
        <path d="M31 84.5 Q50 99 69 84.5 L65 95.5 Q50 99.5 35 95.5 Z" fill="#F6F9FC" stroke="#BAC6D4" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M38 87 L50 96.5 L62 87" fill="none" stroke="#232B35" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Rounded Tiger Ears -->
        <circle cx="22.5" cy="25" r="13.5" fill="url(#${uid}_earL)" stroke="rgba(140,66,0,0.72)" stroke-width="1.5"/>
        <circle cx="22.5" cy="25.8" r="7.4" fill="#FFE3B5"/>
        <circle cx="22.5" cy="26.5" r="4.2" fill="#F5A98A"/>
        <circle cx="77.5" cy="25" r="13.5" fill="url(#${uid}_earL)" stroke="rgba(140,66,0,0.72)" stroke-width="1.5"/>
        <circle cx="77.5" cy="25.8" r="7.4" fill="#FFE3B5"/>
        <circle cx="77.5" cy="26.5" r="4.2" fill="#F5A98A"/>

        <!-- Head Silhouette with Cheek Tufts -->
        <path d="M50 14.5 C71 14.5 85.5 29 86.2 49.5 L90.5 54.5 L86.2 59.5 L89.5 65 C86.5 79.5 71 90.5 50 90.5 C29 90.5 13.5 79.5 10.5 65 L13.8 59.5 L9.5 54.5 L13.8 49.5 C14.5 29 29 14.5 50 14.5 Z"
              fill="url(#${uid}_fur)" stroke="rgba(140,66,0,0.72)" stroke-width="1.6" stroke-linejoin="round"/>
        <ellipse cx="39" cy="24" rx="19" ry="9" fill="url(#${uid}_hl)"/>
        <path d="M20 75 A36 34 0 0 0 80 75" fill="none" stroke="rgba(122,48,0,0.20)" stroke-width="4.2" stroke-linecap="round"/>

        <!-- Tiger Forehead & Cheek Stripes -->
        <path d="M47.2 15.6 L52.8 15.6 L51.1 32.5 Q50 34.5 48.9 32.5 Z" fill="#A84C00"/>
        <path d="M35.5 17.8 L40.6 16.5 L43.2 31.2 Q41.8 32.8 40.3 31.5 Z" fill="#A84C00"/>
        <path d="M64.5 17.8 L59.4 16.5 L56.8 31.2 Q58.2 32.8 59.7 31.5 Z" fill="#A84C00"/>
        <path d="M12.2 62.5 L22.2 64.5 L13.2 67.2 Z" fill="#A84C00"/>
        <path d="M14.5 70.5 L23.2 71.2 L16.6 74.8 Z" fill="#A84C00"/>
        <path d="M87.8 62.5 L77.8 64.5 L86.8 67.2 Z" fill="#A84C00"/>
        <path d="M85.5 70.5 L76.8 71.2 L83.4 74.8 Z" fill="#A84C00"/>

        <!-- Curved Headband + Authentic Swirling Taegeuk -->
        <path d="M12.2 44.5 Q50 37.5 87.8 44.5 L87.2 53.5 Q50 47.5 12.8 53.5 Z" fill="rgba(110,40,0,0.19)"/>
        <path d="M12.5 41 Q50 33.8 87.5 41 L87.2 51.5 Q50 45.2 12.8 51.5 Z" fill="url(#${uid}_band)" stroke="#B7C5D3" stroke-width="1.25" stroke-linejoin="round"/>
        <line x1="18" y1="45.5" x2="34" y2="42.5" stroke="#D0DCE8" stroke-width="1" stroke-linecap="round"/>
        <line x1="66" y1="42.5" x2="82" y2="45.5" stroke="#D0DCE8" stroke-width="1" stroke-linecap="round"/>

        <circle cx="50" cy="43.2" r="8.9" fill="#FFFFFF" stroke="#CBD6E2" stroke-width="1"/>
        <path d="M42.6 43.2 A7.4 7.4 0 0 1 57.4 43.2 Z" fill="#E03A32"/>
        <path d="M57.4 43.2 A7.4 7.4 0 0 1 42.6 43.2 Z" fill="#189FE8"/>
        <circle cx="46.3" cy="43.2" r="3.7" fill="#E03A32"/>
        <circle cx="53.7" cy="43.2" r="3.7" fill="#189FE8"/>

        <!-- Rosy Blushes -->
        <ellipse cx="25.25" cy="72.4" rx="6.25" ry="3.4" fill="rgba(255,101,91,0.30)"/>
        <ellipse cx="74.75" cy="72.4" rx="6.25" ry="3.4" fill="rgba(255,101,91,0.30)"/>

        <!-- Eyebrows -->
        <path d="M28.5 ${54.8 + browY} Q35 ${51.8 + browY} 41.2 ${54.2 + browY}" fill="none" stroke="#8C4200" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M58.8 ${54.2 + browY} Q65 ${51.8 + browY} 71.5 ${54.8 + browY}" fill="none" stroke="#8C4200" stroke-width="2.3" stroke-linecap="round"/>

        <!-- Glossy Dual-Catchlight Eyes -->
        <g class="kiba-eyes-open">
          <ellipse cx="35" cy="63.5" rx="6.8" ry="7.3" fill="#FFFFFF" stroke="rgba(140,66,0,0.45)" stroke-width="1.1"/>
          <circle cx="35.6" cy="64" r="4.4" fill="#1F1916"/>
          <circle cx="35.6" cy="65.4" r="2.5" fill="rgba(107,54,18,0.55)"/>
          <circle cx="35.6" cy="64" r="2.4" fill="#14100E"/>
          <circle cx="34.1" cy="62.3" r="1.85" fill="#FFFFFF"/>
          <circle cx="37.2" cy="65.6" r="0.85" fill="rgba(255,255,255,0.85)"/>

          <ellipse cx="65" cy="63.5" rx="6.8" ry="7.3" fill="#FFFFFF" stroke="rgba(140,66,0,0.45)" stroke-width="1.1"/>
          <circle cx="65.6" cy="64" r="4.4" fill="#1F1916"/>
          <circle cx="65.6" cy="65.4" r="2.5" fill="rgba(107,54,18,0.55)"/>
          <circle cx="65.6" cy="64" r="2.4" fill="#14100E"/>
          <circle cx="64.1" cy="62.3" r="1.85" fill="#FFFFFF"/>
          <circle cx="67.2" cy="65.6" r="0.85" fill="rgba(255,255,255,0.85)"/>
        </g>

        <!-- Snout, Whiskers, Nose & Smile -->
        <ellipse cx="50" cy="79.25" rx="17" ry="9.75" fill="url(#${uid}_snout)" stroke="rgba(140,66,0,0.25)" stroke-width="1"/>
        <line x1="26" y1="76" x2="34" y2="77.2" stroke="rgba(140,66,0,0.55)" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="27" y1="80.5" x2="34.5" y2="80.2" stroke="rgba(140,66,0,0.55)" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="74" y1="76" x2="66" y2="77.2" stroke="rgba(140,66,0,0.55)" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="73" y1="80.5" x2="65.5" y2="80.2" stroke="rgba(140,66,0,0.55)" stroke-width="1.2" stroke-linecap="round"/>

        <path d="M45.2 74.2 Q50 72.5 54.8 74.2 Q55.5 76.2 51.3 79.4 Q50 80.3 48.7 79.4 Q44.5 76.2 45.2 74.2 Z" fill="#3E291F"/>
        <ellipse cx="48.8" cy="75" rx="1.6" ry="0.7" fill="rgba(255,255,255,0.45)"/>
        ${mouthSvg}
      </svg>
    </span>`;
  }

  /** Exact 120x28 Belt SVG */
  function beltGraphicHtml(belt, dan, widthPx) {
    const w = widthPx || 64;
    const h = Math.round((w * 28) / 120);
    const stripe = belt.stripeColor
      ? `<rect x="0" y="11" width="120" height="6" fill="${belt.stripeColor}"/>`
      : '';
    let danBars = '';
    if (belt.id === 'dan') {
      const cnt = Math.max(1, Math.min(9, dan || 1));
      for (let i = 0; i < cnt; i++) {
        danBars += `<rect x="${76 + i * 4.5}" y="7" width="2.6" height="14" fill="#F6B93B"/>`;
      }
    }
    return `<svg viewBox="0 0 120 28" width="${w}" height="${h}" style="flex-shrink:0" aria-label="${esc(belt.name)}">
      <rect x="0.5" y="4" width="119" height="20" rx="4" fill="${belt.color}" stroke="rgba(0,0,0,0.30)" stroke-width="1"/>
      ${stripe}
      ${danBars}
      <rect x="52" y="1" width="16" height="26" rx="4" fill="${belt.color}" stroke="rgba(0,0,0,0.35)" stroke-width="1"/>
    </svg>`;
  }

  function svg24(inner, size, color, extraAttr) {
    const sz = size || 24;
    const col = color || 'currentColor';
    return `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" style="color:${col};flex-shrink:0" ${extraAttr || 'aria-hidden="true"'}>${inner}</svg>`;
  }

  function categoryIconHtml(cat, color, size, sw) {
    const sz = size || 24;
    const w = sw || 2.1;
    const col = color || 'currentColor';
    if (cat === 'Zahlen') {
      const fs = Math.round(sz * 0.48);
      return `<span style="display:inline-flex;align-items:center;justify-content:center;width:${sz}px;height:${sz}px;color:${col};font-weight:900;font-size:${fs}px;line-height:1;flex-shrink:0">123</span>`;
    }
    const f30 = 'fill="currentColor" fill-opacity="0.30"';
    const st = `stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
    const map = {
      'Kommandos': `<path d="M4 9V15H8L16 19V5L8 9Z" ${f30} ${st}/><path d="M19 9Q22.2 12 19 15" ${st}/>`,
      'Dojang': `<path d="M2 9L12 4L22 9Z" ${f30} ${st}/><path d="M5 11V20M9 11V20M15 11V20M19 11V20M3 20H21" ${st}/>`,
      'Richtungen': `<circle cx="12" cy="12" r="9" ${f30} ${st}/><path d="M15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5Z" fill="currentColor" ${st}/>`,
      'Technikarten': `<rect x="5" y="9" width="14" height="10" rx="4" ${f30} ${st}/><path d="M9 9V6.5A1.5 1.5 0 0 1 12 6.5V9M12 9V5.5A1.5 1.5 0 0 1 15 5.5V9M7 13H17" ${st}/>`,
      'Angriff': `<path d="M12 2L14.6 8L21 8.6L16.1 12.8L17.6 19.2L12 15.9L6.4 19.2L7.9 12.8L3 8.6L9.4 8Z" ${f30} ${st}/>`,
      'Abwehr': `<path d="M12 3L20 6V12C20 16.5 16.8 19.6 12 21C7.2 19.6 4 16.5 4 12V6Z" ${f30} ${st}/><path d="M8.5 12L11 14.5L15.5 9.5" ${st}/>`,
      'Kicks': `<circle cx="8" cy="5" r="2.2" ${f30} ${st}/><path d="M8 8V14L5 20M8 11L12 9M8 14L19 12" ${st}/>`,
      'Stellungen': `<circle cx="12" cy="4.5" r="2.2" ${f30} ${st}/><path d="M12 7V13M7 10H17M12 13L7 16V20M12 13L17 16V20" ${st}/>`,
      'Hyong Bewegungen': `<path d="M3 18C8 18 7 6 12 6C17 6 16 18 21 18" ${st}/><circle cx="3" cy="18" r="1.8" fill="currentColor"/><circle cx="21" cy="18" r="1.8" fill="currentColor"/>`,
      'Hyong Bedeutung': `<path d="M4 5H10Q12 5 12 7V20Q12 18 10 18H4Z" ${f30} ${st}/><path d="M20 5H14Q12 5 12 7V20Q12 18 14 18H20Z" ${f30} ${st}/>`,
    };
    if (!map[cat]) {
      return `<span style="display:inline-flex;align-items:center;justify-content:center;width:${sz}px;height:${sz}px;color:${col};font-weight:900;font-size:${Math.round(sz * 0.55)}px">${esc((cat || '?')[0])}</span>`;
    }
    return svg24(map[cat], sz, col);
  }

  function iconHtml(name, color, size, sw) {
    const sz = size || 22;
    const col = color || 'currentColor';
    const w = sw || 2.2;
    const st = `stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
    const f25 = 'fill="currentColor" fill-opacity="0.25"';

    switch (name) {
      case 'lock':
        return svg24(`<rect x="5" y="11" width="14" height="9" rx="2.5" ${f25} ${st}/><path d="M8 11V8A4 4 0 0 1 16 8V11" ${st}/>`, sz, col);
      case 'trophy':
        return svg24(`<path d="M8 4H16V9A4 4 0 0 1 8 9Z" ${f25} ${st}/><path d="M8 6H4V7A4 4 0 0 0 8 11M16 6H20V7A4 4 0 0 1 16 11M12 13V17M8 20H16M10 17H14" ${st}/>`, sz, col);
      case 'flame':
        return svg24(`<path d="M12 3C13 7 18 9 18 14A6 6 0 0 1 6 14C6 11 8 10 9 7C10 8 11 9 12 10C12 7 11 5 12 3Z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>`, sz, col);
      case 'bolt':
        return svg24(`<path d="M13 2L5 14H11L10 22L18 10H12Z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>`, sz, col);
      case 'star':
        return svg24(`<path d="M12 3L15 9L21 10L16.5 14.5L17.5 21L12 18L6.5 21L7.5 14.5L3 10L9 9Z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>`, sz, col);
      case 'clock':
        return svg24(`<circle cx="12" cy="13" r="8" ${f25} ${st}/><path d="M9.5 2.5H14.5M12 2.5V5M12 13V8.8M12 13L15.2 14.5" ${st}/>`, sz, col);
      case 'target':
        return svg24(`<circle cx="12" cy="12" r="9" ${f25} ${st}/><circle cx="12" cy="12" r="5" ${st}/><circle cx="12" cy="12" r="2" fill="currentColor"/>`, sz, col);
      case 'medal':
        return svg24(`<path d="M7.5 3L10.5 9.5M16.5 3L13.5 9.5" ${st}/><circle cx="12" cy="15" r="6.2" ${f25} ${st}/><circle cx="12" cy="15" r="2.1" fill="currentColor"/>`, sz, col);
      case 'levelUp':
        return svg24(`<circle cx="12" cy="12" r="9.5" ${f25} ${st}/><path d="M12 16.5V7.5M8 11.2L12 7.2L16 11.2" ${st}/>`, sz, col);
      case 'check':
        return svg24(`<path d="M5 12.5L10 17.5L19 7" stroke="currentColor" stroke-width="${sw || 3.1}" stroke-linecap="round" stroke-linejoin="round"/>`, sz, col);
      case 'close':
        return svg24(`<path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="${sw || 2.8}" stroke-linecap="round"/>`, sz, col);
      case 'alert':
        return svg24(`<line x1="12" y1="5.5" x2="12" y2="13.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="18" r="1.7" fill="currentColor"/>`, sz, col);
      case 'chevronDown':
        return svg24(`<path d="M6.5 9.5L12 15L17.5 9.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`, sz, col);
      case 'search':
        return svg24(`<circle cx="10.5" cy="10.5" r="7" stroke="currentColor" stroke-width="2.3"/><line x1="15.8" y1="15.8" x2="20.5" y2="20.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`, sz, col);
      case 'sun':
        return svg24(`<circle cx="12" cy="12" r="4.5" ${f25} ${st}/><path d="M12 2.2V4.5M12 19.5V21.8M2.2 12H4.5M19.5 12H21.8M5.1 5.1L6.7 6.7M17.3 17.3L18.9 18.9M18.9 5.1L17.3 6.7M6.7 17.3L5.1 18.9" ${st}/>`, sz, col);
      case 'moon':
        return svg24(`<path d="M20 14.2C18.7 17.8 15.2 20.3 11.2 20C6.6 19.6 3.3 15.6 3.8 11C4.2 7.2 7.2 4.3 10.9 4C9.4 6.9 9.8 10.6 12.2 13C14.3 15.1 17.4 15.5 20 14.2Z" ${f25} ${st}/>`, sz, col);
      case 'forms':
        return svg24(`<path d="M5 5H19M12 5V19M5 19H19" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><circle cx="12" cy="5" r="2.4" fill="currentColor"/>`, sz, col);
      case 'back':
        return svg24(`<path d="M15 5L8 12L15 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`, sz, col);
      case 'forward':
        return svg24(`<path d="M9 5L16 12L9 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`, sz, col);
      case 'placeholder':
        return svg24(`<rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.9"/><circle cx="8.5" cy="9.2" r="1.8" fill="currentColor"/><path d="M4 18L9.5 12.8L13.2 16.2L16.2 13.5L20 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`, sz, col);
      case 'navHome':
        return svg24(`<path d="M3 11L12 4L21 11M5 10V20H19V10M10 20V14H14V20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`, sz, col);
      case 'navTrain':
        return svg24(`<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/>`, sz, col);
      case 'navVocab':
        return svg24(`<path d="M3.5 5.5H9.5Q12 5.5 12 8V19.5Q12 17.5 9.5 17.5H3.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M20.5 5.5H14.5Q12 5.5 12 8V19.5Q12 17.5 14.5 17.5H20.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`, sz, col);
      case 'navFacts':
        return svg24(`<path d="M9 15.5C6.5 14 6 11.5 6 9.5A6 6 0 0 1 18 9.5C18 11.5 17.5 14 15 15.5V17.5H9Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><line x1="9.5" y1="20.5" x2="14.5" y2="20.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`, sz, col);
      case 'navProfile':
        return svg24(`<circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/><path d="M4 21C4 16.5 7.5 14 12 14C16.5 14 20 16.5 20 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`, sz, col);
      case 'flag':
        return svg24(`<line x1="6" y1="4" x2="6" y2="20.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M6 5H18.5L15.5 9.5L18.5 14H6Z" ${f25} ${st}/>`, sz, col);
      case 'crown':
        return svg24(`<path d="M3.5 17.5L5 7.5L9.5 12L12 5.5L14.5 12L19 7.5L20.5 17.5Z" ${f25} ${st}/><line x1="4" y1="20" x2="20" y2="20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`, sz, col);
      default:
        return '';
    }
  }

  function starBadgeHtml(filled, size, fillCol, shadowCol, emptyCol) {
    const sz = size || 36;
    const fc = fillCol || '#FFC800';
    const sc = shadowCol || '#E5B400';
    const ec = emptyCol || 'var(--line)';
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = ((-90 + i * 36) * Math.PI) / 180;
      const r = i % 2 === 0 ? 44 : 20.24;
      pts.push((50 + Math.cos(a) * r).toFixed(1) + ',' + (50 + Math.sin(a) * r).toFixed(1));
    }
    const ptsShadow = [];
    for (let i = 0; i < 10; i++) {
      const a = ((-90 + i * 36) * Math.PI) / 180;
      const r = i % 2 === 0 ? 44 : 20.24;
      ptsShadow.push((50 + Math.cos(a) * r).toFixed(1) + ',' + (57 + Math.sin(a) * r).toFixed(1));
    }
    if (!filled) {
      return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" aria-hidden="true">
        <polygon points="${pts.join(' ')}" fill="${ec}" stroke="${ec}" stroke-width="7" stroke-linejoin="round"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 100 106" width="${sz}" height="${sz}" aria-hidden="true">
      <polygon points="${ptsShadow.join(' ')}" fill="${sc}" stroke="${sc}" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="${pts.join(' ')}" fill="${fc}" stroke="${fc}" stroke-width="7" stroke-linejoin="round"/>
      <polygon points="50,18 59,43 45,45" fill="rgba(255,255,255,0.32)"/>
    </svg>`;
  }

  function achievementGlyphHtml(icon, color, size) {
    const sz = size || 26;
    switch (icon) {
      case 'TARGET': return iconHtml('target', color, sz);
      case 'STREAK': return iconHtml('flame', color, sz);
      case 'LEVEL_UP': return iconHtml('levelUp', color, sz);
      case 'MASTER_STAR': return iconHtml('bolt', color, sz);
      case 'BOOK': return iconHtml('navVocab', color, sz);
      case 'MARATHON': return iconHtml('trophy', color, sz);
      case 'FIRST_STEP': return iconHtml('flag', color, sz);
      case 'CROWN': return iconHtml('crown', color, sz);
      default: return iconHtml('star', color, sz);
    }
  }

  function factIconHtml(icon, color, size) {
    const sz = size || 24;
    switch (icon) {
      case 'DOJANG': return categoryIconHtml('Dojang', color, sz, 2.2);
      case 'BELT': return iconHtml('medal', color, sz);
      case 'STANCE': return categoryIconHtml('Stellungen', color, sz, 2.2);
      case 'SHIELD': return categoryIconHtml('Abwehr', color, sz, 2.2);
      case 'ATTACK': return categoryIconHtml('Angriff', color, sz, 2.2);
      case 'KICK': return categoryIconHtml('Kicks', color, sz, 2.2);
      case 'HYONG': return iconHtml('forms', color, sz);
      default: return iconHtml('navFacts', color, sz);
    }
  }

  /* Full-Screen Confetti Burst Engine */
  let confettiRaf = null;
  function triggerConfetti(count, fromBottom) {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cols = ['#E03A32', '#2349B8', '#F6B93B', '#2FB36A', '#FFFFFF'];
    const particles = [];
    for (let i = 0; i < (count || 40); i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 140;
      particles.push({
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 70,
        rot: Math.random() * 720,
        color: cols[i % cols.length],
      });
    }

    const start = performance.now();
    const dur = 1750;
    if (confettiRaf) cancelAnimationFrame(confettiRaf);

    function frame(now) {
      const t = Math.min(1, (now - start) / dur);
      ctx.clearRect(0, 0, w, h);
      if (t >= 1) {
        confettiRaf = null;
        return;
      }
      const ease = 1 - Math.pow(1 - t, 3);
      const ox = w / 2;
      const oy = fromBottom ? h - 64 : h * 0.22;
      const alpha = t < 0.65 ? 1 : Math.max(0, (1 - t) / 0.35);
      const grav = 140 * t * t;

      ctx.globalAlpha = alpha;
      for (const p of particles) {
        ctx.save();
        ctx.translate(ox + p.dx * ease, oy + p.dy * ease + grav);
        ctx.rotate((p.rot * ease * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-4, -6.5, 8, 13, 3);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      confettiRaf = requestAnimationFrame(frame);
    }
    confettiRaf = requestAnimationFrame(frame);
  }

  /* Natural periodic Kiba blinking across all rendered Kiba SVGs */
  setInterval(() => {
    const groups = document.querySelectorAll('.kiba-eyes-open');
    if (!groups.length) return;
    groups.forEach(g => { g.style.transformOrigin = '50px 64px'; g.style.transform = 'scaleY(0.12)'; });
    setTimeout(() => {
      groups.forEach(g => { g.style.transform = 'scaleY(1)'; });
    }, 130);
  }, 3600);

  global.TkdVectors = {
    esc, darkenHex, hexToRgba,
    kibaMascotHtml, beltGraphicHtml, categoryIconHtml,
    iconHtml, starBadgeHtml, achievementGlyphHtml, factIconHtml,
    triggerConfetti,
  };
})(window);
