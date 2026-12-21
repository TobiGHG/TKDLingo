/* ==========================================================================
   TKDLingo Web — 48 kHz Studio-Clean Procedural Audio Engine & Haptics
   1:1 port of TkdSoundManager.kt (zero hiss, zero DC clicks, iOS Safari unlock)
   ========================================================================== */
(function (global) {
  'use strict';

  const SAMPLE_RATE = 48000;
  const SILENCE_TAIL_MS = 30;
  const PI = Math.PI;

  const SFX_SPEC = {
    TAP:             { volume: 0.36, debounceMs: 45 },
    SWIPE:           { volume: 0.30, debounceMs: 55 },
    NEXT:            { volume: 0.32, debounceMs: 55 },
    CORRECT:         { volume: 0.72, debounceMs: 60 },
    NEAR:            { volume: 0.62, debounceMs: 60 },
    WRONG:           { volume: 0.66, debounceMs: 60 },
    COMPLETE:        { volume: 0.78, debounceMs: 120 },
    STREAK:          { volume: 0.76, debounceMs: 120 },
    ACHIEVEMENT:     { volume: 0.78, debounceMs: 120 },
    COMBO_MILESTONE: { volume: 0.82, debounceMs: 120 },
    WOOD_1:          { volume: 0.76, debounceMs: 35 },
    WOOD_2:          { volume: 0.80, debounceMs: 35 },
    WOOD_3:          { volume: 0.84, debounceMs: 35 },
    WOOD_4:          { volume: 0.88, debounceMs: 35 },
    BOARD_BREAK:     { volume: 0.90, debounceMs: 120 },
  };

  function synthCleanNote(freq, durationMs, weight, decay, h2, h3) {
    const count = Math.floor((SAMPLE_RATE * durationMs) / 1000);
    const out = new Float64Array(count);
    const attackSamples = Math.max(1, Math.floor(SAMPLE_RATE * 0.006));
    const releaseSamples = Math.max(1, Math.floor(SAMPLE_RATE * 0.022));
    for (let i = 0; i < count; i++) {
      const t = i / SAMPLE_RATE;
      const envA = i < attackSamples ? 0.5 * (1 - Math.cos((PI * i) / attackSamples)) : 1;
      const envR = i >= count - releaseSamples
        ? 0.5 * (1 - Math.cos((PI * (count - 1 - i)) / releaseSamples))
        : 1;
      const e1 = Math.exp(-decay * t);
      const e2 = Math.exp(-decay * 1.9 * t);
      const e3 = Math.exp(-decay * 3.0 * t);
      const w = Math.sin(2 * PI * freq * t) * e1
        + Math.sin(2 * PI * freq * 2 * t) * h2 * e2
        + Math.sin(2 * PI * freq * 3 * t) * h3 * e3;
      out[i] = w * weight * envA * envR;
    }
    return out;
  }

  function synthSoftDrop(freqStart, freqEnd, durationMs, weight, decay) {
    const count = Math.floor((SAMPLE_RATE * durationMs) / 1000);
    const out = new Float64Array(count);
    const attackSamples = Math.max(1, Math.floor(SAMPLE_RATE * 0.008));
    const releaseSamples = Math.max(1, Math.floor(SAMPLE_RATE * 0.024));
    let phase = 0;
    for (let i = 0; i < count; i++) {
      const t = i / SAMPLE_RATE;
      const frac = i / Math.max(1, count);
      const freq = freqStart + (freqEnd - freqStart) * frac;
      phase += (2 * PI * freq) / SAMPLE_RATE;
      const envA = i < attackSamples ? 0.5 * (1 - Math.cos((PI * i) / attackSamples)) : 1;
      const envR = i >= count - releaseSamples
        ? 0.5 * (1 - Math.cos((PI * (count - 1 - i)) / releaseSamples))
        : 1;
      const env = Math.exp(-decay * t);
      const w = Math.sin(phase) * 0.88 + Math.sin(phase * 2) * 0.12 * Math.exp(-18 * t);
      out[i] = w * weight * envA * envR * env;
    }
    return out;
  }

  function synthPureGlide(freqStart, freqEnd, durationMs, warm2nd) {
    const count = Math.floor((SAMPLE_RATE * durationMs) / 1000);
    const out = new Float64Array(count);
    let phase = 0;
    for (let i = 0; i < count; i++) {
      const frac = i / Math.max(1, count);
      const freq = freqStart + (freqEnd - freqStart) * frac;
      phase += (2 * PI * freq) / SAMPLE_RATE;
      const env = Math.sin(PI * frac) * Math.exp(-2.2 * frac);
      out[i] = (Math.sin(phase) + Math.sin(phase * 2) * warm2nd * Math.exp(-5 * frac)) * env;
    }
    return out;
  }

  function synthCleanWoodHit(stage) {
    const durationMs = 130 + stage * 18;
    const count = Math.floor((SAMPLE_RATE * durationMs) / 1000);
    const out = new Float64Array(count);
    let seed = (1337 + stage * 997) >>> 0;
    const subFreq = 98 - stage * 4;
    const woodFreq = 220 + stage * 24;
    const crackMix = 0.20 + stage * 0.06;
    const alpha = 0.16;
    let lp1 = 0;
    let lp2 = 0;
    for (let i = 0; i < count; i++) {
      const t = i / SAMPLE_RATE;
      seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
      const rawNoise = (seed / 0x7fffffff) * 2 - 1;
      lp1 += alpha * (rawNoise - lp1);
      lp2 += alpha * (lp1 - lp2);
      const filteredCrack = lp2 * 2.6;

      const subEnv = Math.exp(-22 * t);
      const bodyEnv = Math.exp(-30 * t);
      const crackEnv = Math.exp(-54 * t)
        + (stage >= 2 ? 0.45 * Math.exp(-46 * Math.abs(t - 0.018)) : 0)
        + (stage >= 3 ? 0.35 * Math.exp(-50 * Math.abs(t - 0.040)) : 0);

      const sub = Math.sin(2 * PI * subFreq * t) * subEnv * 0.58;
      const body = (Math.sin(2 * PI * woodFreq * t) * 0.70 + Math.sin(2 * PI * woodFreq * 2 * t) * 0.30) * bodyEnv * 0.52;
      out[i] = sub + body + filteredCrack * crackEnv * crackMix;
    }
    return out;
  }

  function synthCleanWoodSnap() {
    const durationMs = 260;
    const count = Math.floor((SAMPLE_RATE * durationMs) / 1000);
    const out = new Float64Array(count);
    let seed = 424242 >>> 0;
    const alpha = 0.22;
    let lp1 = 0;
    let lp2 = 0;
    for (let i = 0; i < count; i++) {
      const t = i / SAMPLE_RATE;
      seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
      const rawNoise = (seed / 0x7fffffff) * 2 - 1;
      lp1 += alpha * (rawNoise - lp1);
      lp2 += alpha * (lp1 - lp2);
      const filteredSnap = lp2 * 2.4;

      const snap1 = Math.exp(-56 * t);
      const snap2 = 0.78 * Math.exp(-62 * Math.abs(t - 0.015));
      const snap3 = 0.48 * Math.exp(-54 * Math.abs(t - 0.036));
      const subBoom = Math.sin(2 * PI * 82 * t) * Math.exp(-15 * t);
      const woody = Math.sin(2 * PI * 360 * t) * Math.exp(-32 * t);
      out[i] = filteredSnap * (snap1 + snap2 + snap3) * 0.55 + subBoom * 0.68 + woody * 0.28;
    }
    return out;
  }

  function mixFloatLayers(totalMs, layers) {
    const totalSamples = Math.floor((SAMPLE_RATE * totalMs) / 1000);
    const out = new Float64Array(totalSamples);
    for (const layer of layers) {
      const start = Math.floor((SAMPLE_RATE * layer.offsetMs) / 1000);
      const s = layer.samples;
      for (let i = 0; i < s.length; i++) {
        const idx = start + i;
        if (idx >= 0 && idx < totalSamples) out[idx] += s[i];
      }
    }
    return out;
  }

  function finalizeCleanFloat32(raw, targetPeak) {
    const n = raw.length;
    const tailSamples = Math.floor((SAMPLE_RATE * SILENCE_TAIL_MS) / 1000);
    const out = new Float32Array(n + tailSamples);
    if (n === 0) return out;

    const fadeIn = Math.max(1, Math.min(Math.floor(n / 4), Math.floor((SAMPLE_RATE * 3) / 1000)));
    const fadeOut = Math.max(1, Math.min(Math.floor(n / 2), Math.floor((SAMPLE_RATE * 22) / 1000)));
    const envArr = new Float64Array(n);
    const shaped = new Float64Array(n);
    let sumShaped = 0;
    let sumEnv = 0;

    for (let i = 0; i < n; i++) {
      let env = 1;
      if (i < fadeIn) env *= 0.5 * (1 - Math.cos((PI * i) / fadeIn));
      if (i >= n - fadeOut) env *= 0.5 * (1 - Math.cos((PI * (n - 1 - i)) / fadeOut));
      envArr[i] = env;
      const v = raw[i] * env;
      shaped[i] = v;
      sumShaped += v;
      sumEnv += env;
    }

    const dcAdjust = sumEnv > 1e-9 ? sumShaped / sumEnv : 0;
    let maxAbs = 0;
    for (let i = 0; i < n; i++) {
      const v = shaped[i] - envArr[i] * dcAdjust;
      shaped[i] = v;
      const a = Math.abs(v);
      if (a > maxAbs) maxAbs = a;
    }
    shaped[0] = 0;
    shaped[n - 1] = 0;

    const peak = Math.max(0.1, Math.min(0.90, targetPeak));
    const scale = maxAbs > 1e-9 ? peak / maxAbs : 0;
    for (let i = 0; i < n; i++) {
      out[i] = shaped[i] * scale;
    }
    return out;
  }

  function synthKey(key) {
    switch (key) {
      case 'TAP':
        return finalizeCleanFloat32(synthPureGlide(540, 680, 40, 0.14), 0.48);
      case 'SWIPE':
        return finalizeCleanFloat32(synthPureGlide(420, 520, 36, 0.08), 0.42);
      case 'NEXT':
        return finalizeCleanFloat32(synthPureGlide(490, 600, 42, 0.12), 0.44);
      case 'CORRECT':
        return finalizeCleanFloat32(mixFloatLayers(290, [
          { offsetMs: 0, samples: synthCleanNote(523.25, 135, 0.82, 10.5, 0.18, 0.04) },
          { offsetMs: 76, samples: synthCleanNote(783.99, 205, 1.00, 8.0, 0.16, 0.05) },
        ]), 0.72);
      case 'NEAR':
        return finalizeCleanFloat32(mixFloatLayers(230, [
          { offsetMs: 0, samples: synthCleanNote(440.00, 95, 0.85, 13.0, 0.14, 0.02) },
          { offsetMs: 100, samples: synthCleanNote(493.88, 125, 0.92, 11.0, 0.14, 0.02) },
        ]), 0.64);
      case 'WRONG':
        return finalizeCleanFloat32(mixFloatLayers(285, [
          { offsetMs: 0, samples: synthSoftDrop(293.66, 277.18, 115, 0.88, 11.5) },
          { offsetMs: 115, samples: synthSoftDrop(233.08, 220.00, 165, 0.96, 9.0) },
        ]), 0.68);
      case 'COMPLETE':
        return finalizeCleanFloat32(mixFloatLayers(680, [
          { offsetMs: 0, samples: synthCleanNote(523.25, 180, 0.72, 8.5, 0.16, 0.03) },
          { offsetMs: 90, samples: synthCleanNote(659.25, 190, 0.78, 8.0, 0.16, 0.03) },
          { offsetMs: 180, samples: synthCleanNote(783.99, 210, 0.84, 7.4, 0.15, 0.04) },
          { offsetMs: 275, samples: synthCleanNote(1046.50, 395, 0.94, 4.8, 0.12, 0.03) },
          { offsetMs: 275, samples: synthCleanNote(523.25, 385, 0.42, 5.2, 0.08, 0.0) },
          { offsetMs: 275, samples: synthCleanNote(659.25, 385, 0.36, 5.4, 0.06, 0.0) },
        ]), 0.78);
      case 'STREAK':
        return finalizeCleanFloat32(mixFloatLayers(600, [
          { offsetMs: 0, samples: synthCleanNote(587.33, 150, 0.74, 9.0, 0.14, 0.03) },
          { offsetMs: 84, samples: synthCleanNote(739.99, 160, 0.80, 8.4, 0.14, 0.03) },
          { offsetMs: 168, samples: synthCleanNote(880.00, 180, 0.86, 7.6, 0.13, 0.03) },
          { offsetMs: 256, samples: synthCleanNote(1174.66, 335, 0.96, 5.2, 0.10, 0.02) },
          { offsetMs: 256, samples: synthCleanNote(587.33, 320, 0.36, 5.6, 0.06, 0.0) },
        ]), 0.76);
      case 'ACHIEVEMENT':
        return finalizeCleanFloat32(mixFloatLayers(610, [
          { offsetMs: 0, samples: synthCleanNote(587.33, 150, 0.72, 9.0, 0.14, 0.02) },
          { offsetMs: 90, samples: synthCleanNote(783.99, 165, 0.80, 8.2, 0.14, 0.03) },
          { offsetMs: 180, samples: synthCleanNote(987.77, 185, 0.86, 7.4, 0.12, 0.03) },
          { offsetMs: 275, samples: synthCleanNote(1174.66, 325, 0.94, 5.2, 0.10, 0.02) },
          { offsetMs: 275, samples: synthCleanNote(783.99, 315, 0.40, 5.6, 0.06, 0.0) },
        ]), 0.76);
      case 'COMBO_MILESTONE':
        return finalizeCleanFloat32(mixFloatLayers(780, [
          { offsetMs: 0, samples: synthCleanNote(523.25, 160, 0.70, 8.6, 0.15, 0.03) },
          { offsetMs: 82, samples: synthCleanNote(659.25, 170, 0.76, 8.2, 0.15, 0.03) },
          { offsetMs: 164, samples: synthCleanNote(783.99, 185, 0.82, 7.6, 0.14, 0.03) },
          { offsetMs: 248, samples: synthCleanNote(987.77, 200, 0.88, 6.8, 0.12, 0.03) },
          { offsetMs: 336, samples: synthCleanNote(1046.50, 435, 1.00, 4.4, 0.12, 0.02) },
          { offsetMs: 336, samples: synthCleanNote(523.25, 420, 0.44, 4.8, 0.06, 0.0) },
          { offsetMs: 336, samples: synthCleanNote(783.99, 420, 0.38, 5.0, 0.06, 0.0) },
        ]), 0.80);
      case 'WOOD_1': return finalizeCleanFloat32(synthCleanWoodHit(1), 0.74);
      case 'WOOD_2': return finalizeCleanFloat32(synthCleanWoodHit(2), 0.78);
      case 'WOOD_3': return finalizeCleanFloat32(synthCleanWoodHit(3), 0.82);
      case 'WOOD_4': return finalizeCleanFloat32(synthCleanWoodHit(4), 0.86);
      case 'BOARD_BREAK':
        return finalizeCleanFloat32(mixFloatLayers(680, [
          { offsetMs: 0, samples: synthCleanWoodSnap() },
          { offsetMs: 200, samples: synthCleanNote(523.25, 160, 0.62, 8.5, 0.14, 0.02) },
          { offsetMs: 285, samples: synthCleanNote(659.25, 180, 0.68, 7.8, 0.14, 0.02) },
          { offsetMs: 370, samples: synthCleanNote(1046.50, 300, 0.82, 5.2, 0.10, 0.02) },
        ]), 0.86);
      default:
        return new Float32Array(0);
    }
  }

  let audioCtx = null;
  const bufferCache = {};
  const lastPlayedAt = {};

  function ensureContext() {
    if (!audioCtx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      try {
        audioCtx = new Ctx({ sampleRate: SAMPLE_RATE });
      } catch (_) {
        try { audioCtx = new Ctx(); } catch (__) { return null; }
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (_) {}
    }
    return audioCtx;
  }

  function unlockIOSAudio() {
    const ctx = ensureContext();
    if (!ctx) return;
    try {
      const buf = ctx.createBuffer(1, 1, ctx.sampleRate || SAMPLE_RATE);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch (_) {}
  }

  ['touchstart', 'pointerdown', 'keydown'].forEach(ev => {
    global.addEventListener(ev, unlockIOSAudio, { once: true, passive: true });
  });

  function getBuffer(ctx, key) {
    if (bufferCache[key]) return bufferCache[key];
    const samples = synthKey(key);
    const buf = ctx.createBuffer(1, samples.length, SAMPLE_RATE);
    buf.getChannelData(0).set(samples);
    bufferCache[key] = buf;
    return buf;
  }

  const TkdSound = {
    enabled: true,
    play(key) {
      if (!this.enabled) return;
      const spec = SFX_SPEC[key];
      if (!spec) return;
      const now = Date.now();
      if (spec.debounceMs && now - (lastPlayedAt[key] || 0) < spec.debounceMs) return;
      lastPlayedAt[key] = now;

      const ctx = ensureContext();
      if (!ctx) return;
      try {
        const buf = getBuffer(ctx, key);
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        gain.gain.value = spec.volume;
        src.buffer = buf;
        src.connect(gain);
        gain.connect(ctx.destination);
        src.start(0);
      } catch (_) {}
    },
    playTap() { this.play('TAP'); },
    playSwipe() { this.play('SWIPE'); },
    playNextQuestion() { this.play('NEXT'); },
    playCorrect() { this.play('CORRECT'); },
    playNear() { this.play('NEAR'); },
    playWrong() { this.play('WRONG'); },
    playComplete() { this.play('COMPLETE'); },
    playStreak() { this.play('STREAK'); },
    playAchievement() { this.play('ACHIEVEMENT'); },
    playComboMilestone() { this.play('COMBO_MILESTONE'); },
    playWoodHit(stage) {
      const s = Math.max(1, Math.min(4, stage | 0));
      this.play('WOOD_' + s);
    },
    playBoardBreak() { this.play('BOARD_BREAK'); },
    _synthKeyForTest: synthKey,
  };

  function vib(pattern) {
    try {
      if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
    } catch (_) {}
  }

  const TkdHaptics = {
    tap() { vib(10); },
    correct() { vib(16); },
    near() { vib([18, 35, 18]); },
    wrong() { vib([38, 40, 48]); },
    lessonComplete() { vib([20, 45, 25, 45, 50]); },
    streakUp() { vib([22, 40, 42]); },
    achievement() { vib([18, 35, 18, 35, 45]); },
    comboMilestone() { vib([28, 45, 28, 45, 70]); },
    woodHit() { vib(28); },
  };

  global.TkdSound = TkdSound;
  global.TkdHaptics = TkdHaptics;
})(window);
