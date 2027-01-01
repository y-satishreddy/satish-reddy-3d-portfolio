// Procedural Web Audio API synthesizer — zero external audio assets.
// Muted by default and safe in environments without AudioContext support.

class SoundEngine {
  constructor() {
    this.enabled = false;
    this.ctx = null;
    this.masterGain = null;
    this.lastHoverAt = 0;
  }

  _ensureContext() {
    if (typeof window === 'undefined') return null;

    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.24;
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  isEnabled() {
    return this.enabled;
  }

  setEnabled(next) {
    this.enabled = Boolean(next);
    if (this.enabled) {
      this._ensureContext();
    }
    return this.enabled;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      const ctx = this._ensureContext();
      if (ctx) {
        this.playPortal();
      }
    }
    return this.enabled;
  }

  playHover() {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 65) return;
    this.lastHoverAt = nowMs;

    try {
      const ctx = this._ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, t);
      osc.frequency.exponentialRampToValueAtTime(990, t + 0.045);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.065);
    } catch {
      // Ignore audio failures gracefully
    }
  }

  playClick() {
    if (!this.enabled) return;
    try {
      const ctx = this._ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;

      // Crisp harmonic pluck
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, t);
      osc.frequency.exponentialRampToValueAtTime(260, t + 0.09);

      sub.type = 'sine';
      sub.frequency.setValueAtTime(1040, t);
      sub.frequency.exponentialRampToValueAtTime(780, t + 0.06);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.22, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);

      osc.connect(gain);
      sub.connect(gain);
      gain.connect(this.masterGain);

      osc.start(t);
      sub.start(t);
      osc.stop(t + 0.12);
      sub.stop(t + 0.12);
    } catch {
      // Ignore audio failures gracefully
    }
  }

  playBurst() {
    if (!this.enabled) return;
    try {
      const ctx = this._ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;

      // Sub impact + swept bandpass shimmer
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(150, t);
      subOsc.frequency.exponentialRampToValueAtTime(42, t + 0.34);

      subGain.gain.setValueAtTime(0.0001, t);
      subGain.gain.linearRampToValueAtTime(0.32, t + 0.015);
      subGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);

      subOsc.connect(subGain);
      subGain.connect(this.masterGain);
      subOsc.start(t);
      subOsc.stop(t + 0.4);

      // Luminous harmonic sweep
      const sweepOsc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const sweepGain = ctx.createGain();

      sweepOsc.type = 'sawtooth';
      sweepOsc.frequency.setValueAtTime(220, t);
      sweepOsc.frequency.exponentialRampToValueAtTime(660, t + 0.28);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, t);
      filter.frequency.exponentialRampToValueAtTime(2800, t + 0.12);
      filter.frequency.exponentialRampToValueAtTime(320, t + 0.45);
      filter.Q.value = 3.5;

      sweepGain.gain.setValueAtTime(0.0001, t);
      sweepGain.gain.linearRampToValueAtTime(0.14, t + 0.025);
      sweepGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.46);

      sweepOsc.connect(filter);
      filter.connect(sweepGain);
      sweepGain.connect(this.masterGain);
      sweepOsc.start(t);
      sweepOsc.stop(t + 0.48);
    } catch {
      // Ignore audio failures gracefully
    }
  }

  playPortal() {
    if (!this.enabled) return;
    try {
      const ctx = this._ensureContext();
      if (!ctx || !this.masterGain) return;

      const t = ctx.currentTime;
      // Ethereal major-9th arpeggio: C5, E5, G5, D6
      const notes = [523.25, 659.25, 783.99, 1174.66];

      notes.forEach((freq, idx) => {
        const start = t + idx * 0.045;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.008, start + 0.42);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.11, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.52);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(start);
        osc.stop(start + 0.55);
      });
    } catch {
      // Ignore audio failures gracefully
    }
  }
}

export const soundEngine = new SoundEngine();
export default soundEngine;
