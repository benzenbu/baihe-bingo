const MUTE_KEY = "p52-mute";

export const Juice = {
  muted: false,
  ctx: null,
  shake: 0,
  pops: [],

  boot() {
    try {
      this.muted = localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      this.muted = false;
    }
    this.syncMuteBtn();
  },

  setMuted(on) {
    this.muted = !!on;
    try {
      localStorage.setItem(MUTE_KEY, this.muted ? "1" : "0");
    } catch {
      /* ignore */
    }
    this.syncMuteBtn();
  },

  toggle() {
    this.setMuted(!this.muted);
    if (!this.muted) this.sfx("chime");
  },

  syncMuteBtn() {
    const btn = document.getElementById("gameHudMute");
    if (!btn) return;
    btn.textContent = this.muted ? "🔇" : "🔊";
    btn.setAttribute("aria-label", this.muted ? "Nyalakan suara" : "Bisukan suara");
    btn.classList.toggle("muted", this.muted);
  },

  audio() {
    if (this.muted) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!this.ctx) this.ctx = new AC();
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    return this.ctx;
  },

  tone(freq, dur, type = "sine", gain = 0.08, slide = 0) {
    const ctx = this.audio();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t0 + dur);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  },

  sfx(kind) {
    if (this.muted) return;
    if (kind === "pop") this.tone(520, 0.09, "triangle", 0.07, 180);
    else if (kind === "bounce") this.tone(240, 0.12, "sine", 0.07, -80);
    else if (kind === "chime") {
      this.tone(660, 0.16, "sine", 0.06, 80);
      this.tone(990, 0.2, "triangle", 0.04, 40);
    } else if (kind === "slash") this.tone(880, 0.08, "sawtooth", 0.04, -400);
    else if (kind === "strike") {
      this.tone(140, 0.22, "square", 0.06, -60);
      this.tone(90, 0.28, "sine", 0.07, -30);
    } else if (kind === "whoosh") this.tone(320, 0.14, "sine", 0.04, 220);
    else if (kind === "fanfare") {
      this.tone(523, 0.14, "triangle", 0.06);
      setTimeout(() => this.tone(659, 0.14, "triangle", 0.06), 90);
      setTimeout(() => this.tone(784, 0.22, "triangle", 0.07), 180);
    } else this.tone(440, 0.1, "sine", 0.05);
  },

  pop(text) {
    const layer = document.getElementById("juiceLayer");
    if (!layer || !text) return;
    const el = document.createElement("div");
    el.className = "juice-pop";
    el.textContent = text;
    el.style.left = 42 + Math.random() * 16 + "%";
    el.style.top = 28 + Math.random() * 10 + "%";
    layer.appendChild(el);
    setTimeout(() => el.remove(), 900);
  },

  addShake(n = 0.18) {
    this.shake = Math.min(0.55, this.shake + n);
  },

  tickShake(dt) {
    this.shake = Math.max(0, this.shake - dt * 1.8);
    return this.shake;
  },
};

window.addEventListener("p52-mute-toggle", () => Juice.toggle());
Juice.boot();
