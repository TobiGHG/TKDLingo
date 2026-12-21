/* ==========================================================================
   TKDLingo Web — AAA 5-Hit Interactive Kyek Pa (Bruchtest) Canvas Arena
   Exact 1:1 port of BoardBreakConfirmation.kt
   ========================================================================== */
(function (global) {
  'use strict';

  const V = global.TkdVectors;
  const REQUIRED_HITS = 5;

  function easeOutCinema(t) {
    const x = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - x, 3.4);
  }

  function stageColorFor(hits) {
    return ['#1CB0F6', '#FFB020', '#FF9600', '#FF6B00', '#FF4B4B', '#58CC02'][Math.min(5, hits)];
  }

  function statusTextFor(hits, userName) {
    switch (hits) {
      case 0: return 'Tippe mehrfach kräftig aufs Brett!';
      case 1: return 'Noch zu schwach – gib mehr Kraft!';
      case 2: return 'Das Holz knarzt! Weiter drauf!';
      case 3: return 'Starke Wucht! Tiefe Risse!';
      case 4: return 'Es bebt! Letzter Schlag – KIAP!';
      default: return 'BRETT DURCHBROCHEN! Willkommen, ' + userName + '!';
    }
  }

  function calloutFor(next) {
    return ['', 'ZU SCHWACH!', 'KNACK!', 'KRACH!', 'FAST DURCH!', 'KIAP!!'][Math.min(5, next)];
  }

  function makeDebris(seed, hits, isBroken) {
    let s = (seed * 104729) >>> 0;
    function rnd() {
      s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
      return s / 0x7fffffff;
    }
    const count = isBroken ? 48 : 8 + hits * 4;
    const woodCols = ['#F3D49C', '#E4B56C', '#C88B42', '#A66B2B'];
    const sparkCols = ['#FFE066', '#FF9600', '#FF4B4B', '#FFFFFF'];
    const out = [];
    for (let idx = 0; idx < count; idx++) {
      const angle = rnd() * Math.PI * 2;
      const speed = (isBroken ? 125 : 62) + rnd() * (isBroken ? 215 : 95);
      const spark = isBroken ? idx % 3 === 0 : idx % 4 === 0;
      const tri = !spark && idx % 2 === 0;
      out.push({
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isBroken ? 72 : 38),
        length: (spark ? 9 : 11) + rnd() * (isBroken ? 22 : 11),
        width: (spark ? 3.2 : 3.4) + rnd() * 4.2,
        rotSpeed: (rnd() - 0.5) * 820,
        initialAngle: rnd() * 360,
        isSpark: spark,
        isTriangleShard: tri,
        tint: spark ? sparkCols[idx % sparkCols.length] : woodCols[idx % woodCols.length],
      });
    }
    return out;
  }

  function mount(container, opts) {
    let hits = 0;
    let isBroken = false;
    let tapNorm = { x: 0.5, y: 0.5 };
    let burstSeed = 0;
    let debris = [];
    let rafId = null;

    let hitTime = -9999;
    let breakTime = -9999;
    let calloutText = '';
    let calloutStart = -9999;
    let calloutDur = 650;

    container.innerHTML = `<div class="break-card" id="bb-card">
      <div class="h-between" style="width:100%">
        <span class="muted" style="font-weight:900;font-size:11.5px;letter-spacing:1px">KYEK PA · BRUCHTEST</span>
        <span id="bb-pill" style="border-radius:8px;padding:3px 9px;font-weight:900;font-size:11.5px;letter-spacing:0.5px">SCHLAG 0 / 5</span>
      </div>
      <div class="break-arena" id="bb-arena" role="button" tabindex="0" aria-label="Brett zerschlagen">
        <canvas class="break-canvas" id="bb-canvas"></canvas>
        <div id="bb-callout" class="break-callout" style="display:none"></div>
        <div id="bb-kiap" class="break-kiap-overlay" style="display:none">
          <div class="break-kiap-stamp">KIAP!</div>
          <div class="break-kiap-sub">Profil bestätigt · Bereit für den Dojang!</div>
        </div>
      </div>
      <div class="break-gauge" id="bb-gauge">
        ${[1, 2, 3, 4, 5].map(() => `<div class="break-pip"></div>`).join('')}
      </div>
      <div id="bb-status" style="font-weight:900;font-size:15.5px;text-align:center"></div>
      <div id="bb-cta-slot" style="width:100%;display:none"></div>
    </div>`;

    const card = container.querySelector('#bb-card');
    const pill = container.querySelector('#bb-pill');
    const arena = container.querySelector('#bb-arena');
    const canvas = container.querySelector('#bb-canvas');
    const calloutEl = container.querySelector('#bb-callout');
    const kiapEl = container.querySelector('#bb-kiap');
    const gaugePips = container.querySelectorAll('.break-pip');
    const statusEl = container.querySelector('#bb-status');
    const ctaSlot = container.querySelector('#bb-cta-slot');

    function updateDomChrome() {
      const col = stageColorFor(hits);
      const isDark = document.documentElement.classList.contains('dark');
      pill.textContent = isBroken ? 'GESCHAFFT' : 'SCHLAG ' + hits + ' / ' + REQUIRED_HITS;
      pill.style.background = V.hexToRgba(col, isDark ? 0.25 : 0.14);
      pill.style.color = isDark ? '#FFFFFF' : col;
      statusEl.textContent = statusTextFor(hits, opts.userName);
      statusEl.style.color = col;
      arena.style.background = `radial-gradient(circle at center, ${V.hexToRgba(col, isBroken ? 0.28 : 0.12 + hits * 0.04)}, #0E161C 74%)`;
      arena.style.borderColor = isBroken ? '#58CC02' : hits >= 4 ? '#FF4B4B' : hits >= 2 ? V.hexToRgba(col, 0.55) : '#2B3E4A';
      if (isBroken) card.classList.add('broken');

      gaugePips.forEach((pip, idx) => {
        const i = idx + 1;
        const lit = hits >= i;
        pip.style.background = isBroken
          ? 'var(--green)'
          : !lit
            ? 'var(--line)'
            : i <= 2
              ? '#FFB020'
              : i === 3
                ? '#FF8800'
                : '#FF4B4B';
      });
    }

    updateDomChrome();

    function handleStrike(nx, ny) {
      if (isBroken) return;
      const now = performance.now();
      hits = Math.min(REQUIRED_HITS, hits + 1);
      tapNorm = { x: Math.max(0.24, Math.min(0.76, nx)), y: Math.max(0.24, Math.min(0.76, ny)) };
      burstSeed++;
      hitTime = now;
      calloutText = calloutFor(hits);
      calloutStart = now;
      calloutDur = hits === REQUIRED_HITS ? 950 : 650;

      if (hits < REQUIRED_HITS) {
        debris = makeDebris(burstSeed, hits, false);
        opts.onWoodHit(hits);
      } else {
        isBroken = true;
        breakTime = now;
        debris = makeDebris(burstSeed, hits, true);
        opts.onBoardBrokenSound();
        opts.onTriggerConfetti();
        setTimeout(() => {
          if (!container.isConnected) return;
          kiapEl.style.display = 'flex';
        }, 265);
        setTimeout(() => {
          if (!container.isConnected) return;
          ctaSlot.style.display = 'block';
          ctaSlot.innerHTML = global.TkdScreensCore.btnHtml({
            text: 'In den Dojang starten!',
            attrs: 'id="bb-confirm-btn"',
          });
          ctaSlot.querySelector('#bb-confirm-btn').addEventListener('click', () => opts.onConfirmed());
        }, 900);
      }
      updateDomChrome();
    }

    arena.addEventListener('pointerdown', (e) => {
      const rect = arena.getBoundingClientRect();
      handleStrike((e.clientX - rect.left) / Math.max(1, rect.width), (e.clientY - rect.top) / Math.max(1, rect.height));
    });
    arena.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleStrike(0.5, 0.5); }
    });

    function drawHolders(ctx, bLeft, bRight, cy, bH, w, recoil) {
      const hW = w * 0.095;
      const hH = bH + 26;
      // Left
      const lx = bLeft - hW * 0.68 - recoil;
      ctx.fillStyle = '#EDF3F8';
      ctx.beginPath(); ctx.roundRect(0, cy - hH * 0.34, Math.max(0, lx + 8), hH * 0.68, 6); ctx.fill();
      ctx.fillStyle = '#23323D'; ctx.strokeStyle = '#3A505F'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(lx, cy - hH / 2, hW, hH, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(28,176,246,0.7)';
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath(); ctx.roundRect(lx + hW * 0.25, cy + k * 14 - 4, hW * 0.45, 8, 4); ctx.fill();
      }
      // Right
      const rx = bRight - hW * 0.32 + recoil;
      ctx.fillStyle = '#EDF3F8';
      ctx.beginPath(); ctx.roundRect(rx + hW - 8, cy - hH * 0.34, Math.max(0, w - (rx + hW - 8)), hH * 0.68, 6); ctx.fill();
      ctx.fillStyle = '#23323D'; ctx.strokeStyle = '#3A505F'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(rx, cy - hH / 2, hW, hH, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(28,176,246,0.7)';
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath(); ctx.roundRect(rx + hW * 0.30, cy + k * 14 - 4, hW * 0.45, 8, 4); ctx.fill();
      }
    }

    function drawFracture(ctx, pts, hCount, emberGlow) {
      const segs = hCount === 1 ? 2 : hCount === 2 ? 4 : hCount === 3 ? 5 : pts.length - 1;
      function traceMain() {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i <= segs; i++) ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (hCount >= 3) {
        traceMain();
        ctx.strokeStyle = `rgba(255,107,0,${(hCount >= 4 ? 0.75 : 0.36) * emberGlow})`;
        ctx.lineWidth = hCount >= 4 ? 9 : 5.5;
        ctx.stroke();
        if (hCount >= 4) {
          traceMain();
          ctx.strokeStyle = `rgba(255,238,153,${0.72 * emberGlow})`;
          ctx.lineWidth = 3.2;
          ctx.stroke();
        }
      }
      traceMain();
      ctx.strokeStyle = '#2D1605';
      ctx.lineWidth = 1.8 + hCount * 0.7;
      ctx.stroke();

      function branch(p, dx, dy, col, lw) {
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + dx, p.y + dy);
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
      }
      if (hCount >= 2) branch(pts[1], -22, 8, '#3E1F08', 1.7);
      if (hCount >= 3) { branch(pts[2], 26, -8, '#3E1F08', 1.9); branch(pts[3], -20, 9, '#3E1F08', 1.7); }
      if (hCount >= 4) { branch(pts[4], 24, 7, '#2D1605', 2.0); branch(pts[5], -21, -5, '#2D1605', 1.8); }
    }

    function drawPineBoard(ctx, left, top, bw, bh, pts, emberGlow) {
      const depth = 11;
      const gEdge = ctx.createLinearGradient(left, 0, left + bw, 0);
      gEdge.addColorStop(0, '#8C5824'); gEdge.addColorStop(0.5, '#A96E32'); gEdge.addColorStop(1, '#7D4D1E');
      ctx.fillStyle = gEdge;
      ctx.beginPath(); ctx.roundRect(left, top + depth, bw, bh, 6); ctx.fill();

      const gFace = ctx.createLinearGradient(0, top, 0, top + bh);
      gFace.addColorStop(0, '#F6D8A4'); gFace.addColorStop(0.5, '#E5B46C'); gFace.addColorStop(1, '#C98B41');
      ctx.fillStyle = gFace;
      ctx.beginPath(); ctx.roundRect(left, top, bw, bh, 6); ctx.fill();

      ctx.strokeStyle = 'rgba(255,243,214,0.75)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(left + 8, top + 2); ctx.lineTo(left + bw - 8, top + 2); ctx.stroke();

      ctx.strokeStyle = 'rgba(156,99,43,0.25)'; ctx.lineWidth = 1.5;
      for (let i = 1; i <= 6; i++) {
        const gy = top + bh * (i / 7);
        ctx.beginPath(); ctx.moveTo(left + 6, gy);
        ctx.bezierCurveTo(left + bw * 0.28, gy - 5, left + bw * 0.66, gy + 5, left + bw - 6, gy - 2);
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(158,100,42,0.26)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(left + bw * 0.14 + 10, top + bh * 0.24 + 4.5, 10, 4.5, 0, 0, Math.PI * 2); ctx.stroke();

      const sx = left + bw * 0.78, sy = top + bh * 0.28;
      ctx.strokeStyle = 'rgba(107,61,20,0.28)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(sx, sy, 22, 22, 4); ctx.stroke();
      ctx.fillStyle = 'rgba(107,61,20,0.24)';
      ctx.beginPath(); ctx.arc(sx + 11, sy + 11, 5, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#7B4B1D'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(left, top, bw, bh, 6); ctx.stroke();
      if (hits >= 1) drawFracture(ctx, pts, hits, emberGlow);
    }

    function drawBoardHalf(ctx, isLeft, left, top, right, bottom, pts, alpha, showInner) {
      function traceHalf() {
        ctx.beginPath();
        if (isLeft) {
          ctx.moveTo(left, top);
          for (const p of pts) ctx.lineTo(p.x, p.y);
          ctx.lineTo(left, bottom);
        } else {
          ctx.moveTo(pts[0].x, pts[0].y);
          ctx.lineTo(right, top);
          ctx.lineTo(right, bottom);
          for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.closePath();
      }
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.save();
      ctx.translate(0, 11);
      traceHalf();
      ctx.fillStyle = '#8C5824';
      ctx.fill();
      ctx.restore();

      const gFace = ctx.createLinearGradient(0, top, 0, bottom);
      gFace.addColorStop(0, '#F6D8A4'); gFace.addColorStop(0.5, '#E5B46C'); gFace.addColorStop(1, '#C98B41');
      traceHalf();
      ctx.fillStyle = gFace;
      ctx.fill();

      ctx.strokeStyle = 'rgba(156,99,43,0.24)'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
      const bh = bottom - top, midX = pts[Math.floor(pts.length / 2)].x;
      for (let i = 1; i <= 4; i++) {
        const gy = top + bh * (i / 5);
        ctx.beginPath();
        if (isLeft) { ctx.moveTo(left + 6, gy); ctx.lineTo(midX - 8, gy - 2); }
        else { ctx.moveTo(midX + 8, gy + 2); ctx.lineTo(right - 6, gy); }
        ctx.stroke();
      }
      if (showInner) {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.strokeStyle = '#FFF0CA'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
      }
      traceHalf();
      ctx.strokeStyle = '#7B4B1D'; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.restore();
    }

    function renderFrame(now) {
      if (!container.isConnected) { rafId = null; return; }
      const rect = arena.getBoundingClientRect();
      const w = rect.width || 320;
      const h = rect.height || 254;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2, cy = h / 2;
      const stageCol = stageColorFor(hits);
      const targetPulse = easeOutCinema(((now % 1350) / 1350));
      const emberGlow = 0.72 + 0.28 * Math.abs(Math.sin((now / 550) * Math.PI));
      const sunAngle = (now / 18000) * 360;
      const tremble = Math.sin((now / 62) * Math.PI);

      // Compute animation channels from elapsed time
      const dtHit = now - hitTime;
      const fistFlash = dtHit >= 0 && dtHit < 270 ? 1 - easeOutCinema(dtHit / 270) : 0;
      const boardFlex = !isBroken && dtHit >= 0 && dtHit < 360
        ? Math.exp(-dtHit / 110) * Math.cos(dtHit / 35)
        : 0;

      let shakeX = 0, shakeY = 0;
      if (!isBroken && dtHit >= 0 && dtHit < 180) {
        const amp = (1.2 + hits * 0.48) * (1 - dtHit / 180);
        shakeX = Math.sin(dtHit * 0.14) * amp * 8.5;
        shakeY = Math.cos(dtHit * 0.16) * amp * 5.0;
      } else if (isBroken) {
        const dtB = now - breakTime;
        if (dtB < 55) { shakeX = 3.4 * 8.5; shakeY = 2.4 * 7.5; }
        else if (dtB < 310) {
          const dec = 1 - (dtB - 55) / 255;
          shakeX = Math.sin((dtB - 55) * 0.09) * 2.6 * 8.5 * dec;
          shakeY = Math.cos((dtB - 55) * 0.10) * 1.8 * 7.5 * dec;
        }
      }
      if (hits === 4 && !isBroken) {
        shakeX += tremble * 3.0;
        shakeY += tremble * 1.4;
      }

      const dtBreakPost = isBroken ? Math.max(0, now - breakTime - 55) : 0;
      const bp = isBroken ? easeOutCinema(Math.min(1, dtBreakPost / 1450)) : 0;
      const wt = isBroken
        ? easeOutCinema(Math.min(1, dtBreakPost / 1250))
        : (dtHit >= 0 && dtHit < 520 ? easeOutCinema(dtHit / 520) : 1);

      let screenFlash = 0;
      if (!isBroken && dtHit >= 0 && dtHit < 230) {
        screenFlash = (0.28 + hits * 0.11) * (1 - dtHit / 230);
      } else if (isBroken) {
        const dtB = now - breakTime;
        screenFlash = dtB < 55 ? 1 : dtB < 675 ? 1 - easeOutCinema((dtB - 55) / 620) : 0;
      }

      // Floating callout DOM update
      const dtCall = now - calloutStart;
      if (!isBroken && calloutText && dtCall >= 0 && dtCall < calloutDur) {
        const cp = easeOutCinema(dtCall / calloutDur);
        const cAlpha = cp < 0.2 ? cp / 0.2 : Math.max(0, 1 - (cp - 0.2) / 0.8);
        const sc = 0.86 + 0.24 * (1 - cp);
        calloutEl.style.display = 'block';
        calloutEl.textContent = calloutText;
        calloutEl.style.background = stageCol;
        calloutEl.style.opacity = cAlpha.toFixed(2);
        calloutEl.style.transform = `translate(-50%, ${(-cp * 22).toFixed(1)}px) scale(${sc.toFixed(2)})`;
      } else {
        calloutEl.style.display = 'none';
      }

      ctx.save();
      ctx.translate(shakeX, shakeY + Math.max(0, boardFlex) * 9);

      // 1. Floor spotlight
      const floorG = ctx.createRadialGradient(cx, h * 0.88, 2, cx, h * 0.88, w * 0.48);
      floorG.addColorStop(0, 'rgba(255,255,255,0.08)'); floorG.addColorStop(1, 'transparent');
      ctx.fillStyle = floorG;
      ctx.beginPath(); ctx.ellipse(cx, h * 0.88, w * 0.44, h * 0.12, 0, 0, Math.PI * 2); ctx.fill();

      // 2. Speed lines
      const speedAlpha = isBroken
        ? (1 - bp * 0.55) * 0.36
        : hits >= 4 ? 0.22 * emberGlow + fistFlash * 0.25 : fistFlash * 0.24;
      if (speedAlpha > 0.02) {
        for (let i = 0; i < 24; i++) {
          const deg = i * 15 + (isBroken ? sunAngle * 0.25 : 0);
          const rad = (deg * Math.PI) / 180;
          const rStart = w * 0.27 * (i % 2 === 0 ? 0.92 : 1.12);
          ctx.strokeStyle = V.hexToRgba(isBroken ? '#FFD026' : stageCol, speedAlpha);
          ctx.lineWidth = i % 3 === 0 ? 2.6 : 1.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(rad) * rStart, cy + Math.sin(rad) * rStart);
          ctx.lineTo(cx + Math.cos(rad) * w * 0.68, cy + Math.sin(rad) * w * 0.68);
          ctx.stroke();
        }
      }

      const bW = w * 0.74, bH = h * 0.42;
      const bLeft = cx - bW / 2, bTop = cy - bH / 2, bRight = cx + bW / 2, bBottom = cy + bH / 2;
      const recoil = isBroken ? Math.min(0.35, bp) * 20 : Math.max(0, boardFlex) * 4;
      drawHolders(ctx, bLeft, bRight, cy, bH, w, recoil);

      const pts = [
        { x: cx - 5, y: bTop },
        { x: cx + 11, y: bTop + bH * 0.17 },
        { x: cx - 13, y: bTop + bH * 0.36 },
        { x: cx + 15, y: bTop + bH * 0.55 },
        { x: cx - 11, y: bTop + bH * 0.75 },
        { x: cx + 9, y: bTop + bH * 0.89 },
        { x: cx - 3, y: bBottom },
      ];

      if (!isBroken) {
        const bowDeg = hits === 0 ? 0
          : hits === 1 ? 0.5 + boardFlex * 2.2
          : hits === 2 ? 1.8 + boardFlex * 3.0
          : hits === 3 ? 3.4 + boardFlex * 3.6
          : 5.4 + boardFlex * 4.2;

        if (hits <= 1) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(1 + boardFlex * 0.025, 1 - boardFlex * 0.08);
          ctx.translate(-cx, -cy);
          drawPineBoard(ctx, bLeft, bTop, bW, bH, pts, emberGlow);
          ctx.restore();
        } else {
          ctx.save();
          ctx.translate(bLeft, cy); ctx.rotate((bowDeg * Math.PI) / 180); ctx.translate(-bLeft, -cy);
          drawBoardHalf(ctx, true, bLeft, bTop, bRight, bBottom, pts, 1, false);
          ctx.restore();
          ctx.save();
          ctx.translate(bRight, cy); ctx.rotate((-bowDeg * Math.PI) / 180); ctx.translate(-bRight, -cy);
          drawBoardHalf(ctx, false, bLeft, bTop, bRight, bBottom, pts, 1, false);
          ctx.restore();
          drawFracture(ctx, pts, hits, emberGlow);
        }

        // Pulsing target
        const ringR = 16 + 26 * targetPulse;
        ctx.strokeStyle = V.hexToRgba(stageCol, (1 - targetPulse) * 0.72);
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(cx, cy, ringR, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = V.hexToRgba(stageCol, 0.20);
        ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = stageCol;
        ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = V.hexToRgba(stageCol, 0.8); ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 18, cy); ctx.lineTo(cx - 10, cy);
        ctx.moveTo(cx + 10, cy); ctx.lineTo(cx + 18, cy);
        ctx.moveTo(cx, cy - 18); ctx.lineTo(cx, cy - 10);
        ctx.moveTo(cx, cy + 10); ctx.lineTo(cx, cy + 18);
        ctx.stroke();
      } else {
        const sunG = ctx.createRadialGradient(cx, cy, 4, cx, cy, w * 0.44);
        sunG.addColorStop(0, 'rgba(255,208,38,0.34)'); sunG.addColorStop(1, 'transparent');
        ctx.fillStyle = sunG;
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx.fill();

        const halfAlpha = Math.max(0, 1 - Math.max(0, (bp - 0.62) / 0.38));
        const dx = bp * 145, dy = bp * bp * 105 - bp * 32, rot = (bp * 42 * Math.PI) / 180;
        if (halfAlpha > 0.01) {
          ctx.save();
          ctx.translate(-dx, dy);
          ctx.translate(bLeft + bW * 0.24, cy); ctx.rotate(-rot); ctx.translate(-(bLeft + bW * 0.24), -cy);
          drawBoardHalf(ctx, true, bLeft, bTop, bRight, bBottom, pts, halfAlpha, true);
          ctx.restore();
          ctx.save();
          ctx.translate(dx, dy);
          ctx.translate(bRight - bW * 0.24, cy); ctx.rotate(rot); ctx.translate(-(bRight - bW * 0.24), -cy);
          drawBoardHalf(ctx, false, bLeft, bTop, bRight, bBottom, pts, halfAlpha, true);
          ctx.restore();
        }
      }

      const ox = w * tapNorm.x, oy = h * tapNorm.y;
      if (fistFlash > 0.02) {
        const burstR = 20 + (1 - fistFlash) * 28;
        ctx.beginPath();
        for (let i = 0; i < 20; i++) {
          const r = i % 2 === 0 ? burstR : burstR * 0.42;
          const a = (i * Math.PI) / 10;
          const px = ox + Math.cos(a) * r, py = oy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = `rgba(255,244,194,${fistFlash * 0.85})`; ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${fistFlash * 0.92})`;
        ctx.beginPath(); ctx.arc(ox, oy, 10 * fistFlash, 0, Math.PI * 2); ctx.fill();
      }

      if (wt > 0.01 && wt < 0.99) {
        const maxR = isBroken ? w * 0.62 : w * 0.34;
        ctx.strokeStyle = V.hexToRgba(isBroken ? '#FFE066' : stageCol, (1 - wt) * 0.80);
        ctx.lineWidth = (isBroken ? 5.5 : 3.2) * (1 - wt) + 1;
        ctx.beginPath(); ctx.arc(ox, oy, 12 + maxR * wt, 0, Math.PI * 2); ctx.stroke();
        if (isBroken) {
          const wt2 = Math.max(0, (wt - 0.10) / 0.90);
          if (wt2 > 0) {
            ctx.strokeStyle = `rgba(255,107,0,${(1 - wt2) * 0.65})`;
            ctx.lineWidth = 4 * (1 - wt2) + 0.8;
            ctx.beginPath(); ctx.arc(cx, cy, 10 + w * 0.50 * wt2, 0, Math.PI * 2); ctx.stroke();
          }
          const wt3 = Math.max(0, (wt - 0.22) / 0.78);
          if (wt3 > 0) {
            ctx.strokeStyle = `rgba(88,204,2,${(1 - wt3) * 0.55})`;
            ctx.lineWidth = 3 * (1 - wt3) + 0.6;
            ctx.beginPath(); ctx.arc(cx, cy, 10 + w * 0.42 * wt3, 0, Math.PI * 2); ctx.stroke();
          }
        }
      }

      const pt = isBroken ? bp : wt;
      if (debris.length && pt > 0.01 && pt < 0.99) {
        const pAlpha = Math.max(0, 1 - Math.max(0, (pt - 0.48) / 0.52));
        const grav = (isBroken ? 210 : 95) * pt * pt;
        const origX = isBroken ? cx : ox, origY = isBroken ? cy : oy;
        ctx.save();
        ctx.globalAlpha = pAlpha;
        for (const d of debris) {
          ctx.save();
          ctx.translate(origX + d.vx * pt * 0.88, origY + d.vy * pt * 0.88 + grav);
          ctx.rotate(((d.initialAngle + d.rotSpeed * pt) * Math.PI) / 180);
          ctx.fillStyle = d.tint;
          if (d.isTriangleShard) {
            ctx.beginPath();
            ctx.moveTo(-d.length * 0.5, -d.width * 0.45);
            ctx.lineTo(d.length * 0.55, 0);
            ctx.lineTo(-d.length * 0.4, d.width * 0.55);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.roundRect(-d.length / 2, -d.width / 2, d.length, d.width, 2);
            ctx.fill();
          }
          ctx.restore();
        }
        ctx.restore();
      }

      if (screenFlash > 0.01) {
        ctx.fillStyle = `rgba(255,248,220,${screenFlash * 0.68})`;
        ctx.fillRect(-30, -30, w + 60, h + 60);
      }

      ctx.restore();
      rafId = requestAnimationFrame(renderFrame);
    }

    rafId = requestAnimationFrame(renderFrame);
    return () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  global.TkdBoardBreak = { mount };
})(window);
