// Storyteller, music and sounds. The storyteller, the animals and most effects are recordings (sources in the README); the music and the chimes are made here as they play.
const N = m => 440 * 2 ** ((m - 69) / 12);
// how loud each recording plays, and which ones the storyteller politely waits for
const CLIPS = { lion: 1.25, elephant: 1.2, bear: 1.25, camel: 1.15, giraffe: 1.2, sheep: 1.1, deer: 1.05, rabbit: 1.2, dove: 1.1, raven: 1.1, bird: .9, whale: 1.2, fish: .9, hammer: 1.15, clunk: 1, door: 1.1, steps: 1.5, munch: 1, snore: 1.2, flap: 1.05, splash: 1, leaf: .9, light: .8, thunder: .8 }, CALLS = new Set(['lion', 'elephant', 'bear', 'camel', 'giraffe', 'sheep', 'deer', 'dove', 'raven', 'whale']);
export class Sound {
  constructor(save) { this.s = save; this.q = []; this.now = null; this.buf = {}; this.day = 0; this.talkUntil = 0; this.onLine = () => {}; }
  get talking() { return !!this.now || this.q.length > 0; }
  unlock() {
    if (this.c) { if (this.c.state !== 'running' && !document.hidden) this.c.resume().catch(() => {}); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const c = this.c = new A(), g = (v, to) => { const n = c.createGain(); n.gain.value = v; n.connect(to); return n; };
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; lim.connect(c.destination);
    this.master = g(1, lim); this.vo = g(1.15, this.master); this.fx = g(1, this.master); this.mu = g(1, this.master); this.duck = g(1, this.mu);
    // a soft room, so nothing sounds dry
    const len = c.sampleRate * 2.4, ir = c.createBuffer(2, len, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let y = 0; for (let i = 0; i < len; i++) { y += .35 * ((Math.random() * 2 - 1) - y); d[i] = y * Math.pow(1 - i / len, 2.6); } }
    const rv = c.createConvolver(); rv.buffer = ir; this.wetF = g(.3, rv); this.wetM = g(.45, rv); const o1 = g(1, this.master); rv.connect(o1); this.fxIn = g(1, this.fx); this.fx.connect(this.wetF); this.mu.connect(this.wetM);
    const nb = this.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.levels(); this.next = c.currentTime + .2; this.step = 0; if (c.state !== 'running') c.resume().catch(() => {});
    this.waves(); this.fetchClips();
  }
  levels() { if (!this.c) return; const t = this.c.currentTime, s = this.s; this.mu.gain.setTargetAtTime(s.music, t, .1); this.fx.gain.setTargetAtTime(s.effects, t, .1); this.vo.gain.setTargetAtTime(1.15 * s.voice, t, .1); }
  // ---- storyteller
  // all recorded lines travel in one file, so a slow connection can't drop one in the middle of the story
  fetchPack() { return this.pack ||= fetch('data/voice.json').then(r => { if (!r.ok) throw 0; return r.json(); }).catch(() => { this.pack = null; return {}; }); }
  load(k) { return this.buf[k] ||= this.fetchPack().then(p => this.open(p[k])).catch(() => { delete this.buf[k]; return null; }); }
  open(b64) { return this.c.decodeAudioData(Uint8Array.from(atob(b64), c => c.charCodeAt(0)).buffer); }
  // ---- recorded animals and effects
  async fetchClips() {
    if (this.clips) return; this.clips = {}; let p; try { const r = await fetch('data/sounds.json'); if (!r.ok) throw 0; p = await r.json(); } catch (e) { this.clips = null; return; }
    await Promise.all(Object.keys(p).map(async k => { try { const b = await this.open(p[k]), n = k.split('.')[0]; (this.clips[n] ||= []).push(b); } catch (e) {} }));
    for (const n of ['sea', 'rain', 'birds']) if (this.clips['~' + n]) { const c = this.c, s = c.createBufferSource(), g = c.createGain(); s.buffer = this.clips['~' + n][0]; s.loop = true; g.gain.value = 0; s.connect(g).connect(this.fx); s.start(); (this.bed ||= {})[n] = g; }
    this.ambient();
  }
  clip(n, v = 1, wait = 0) {
    const L = this.clips?.[n]; if (!L?.length) return 0; const c = this.c, k = this.turn ||= {}, i = k[n] = ((k[n] ?? (Math.random() * L.length | 0)) + 1) % L.length, s = c.createBufferSource(), g = c.createGain(), t = c.currentTime + .01 + wait, call = CALLS.has(n);
    s.buffer = L[i]; s.playbackRate.value = 1 + (Math.random() - .5) * .07; g.gain.value = CLIPS[n] * v * (this.now?.src && call ? .7 : 1); s.connect(g).connect(this.fxIn); s.start(t); const d = L[i].duration;
    if (call) { this.callEnd = Math.max(this.callEnd || 0, t + Math.min(d * .8, 1.5)); if (!this.now?.src) this.duckFor(d); } return d;
  }
  preload(keys) { if (this.c) keys.forEach(k => this.load(k)); }
  say(keys, cut) { if (cut) this.hush(); this.q.push(...keys); this.pump(); }
  hush() { this.q.length = 0; if (this.now) { const n = this.now; this.now = null; clearTimeout(n.timer); if (n.src) { try { n.src.onended = null; n.src.stop(); } catch (e) {} } this.onLine(null); } }
  async pump() {
    if (this.now || !this.q.length) return;
    const key = this.q.shift(), me = this.now = { key }; const end = () => { if (this.now !== me) return; clearTimeout(me.timer); this.now = null; this.onLine(null); this.pump(); };
    const text = this.lines[key] || ''; me.timer = setTimeout(end, 9000);
    const b = this.c ? await Promise.race([this.load(key), new Promise(r => setTimeout(r, 2500, null))]) : null; if (this.now !== me) return;
    const w = this.c && this.c.state === 'running' ? (this.callEnd || 0) - this.c.currentTime : 0; if (w > .05) { await new Promise(r => setTimeout(r, Math.min(w, 1.5) * 1000)); if (this.now !== me) return; }   // let the animal finish first
    this.onLine(key); clearTimeout(me.timer);
    if (b && this.c.state === 'running') { const s = me.src = this.c.createBufferSource(); s.buffer = b; s.connect(this.vo); s.onended = end; s.start(); me.timer = setTimeout(end, b.duration * 1000 + 700); this.duckFor(b.duration); }
    else me.timer = setTimeout(end, 900 + text.length * 62);   // no sound: leave the words up long enough to read
  }
  duckFor(d) { const g = this.duck.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(.45, t, .15); g.setTargetAtTime(1, t + d, .5); }
  // ---- little instruments
  tone(f, t, d, v, type = 'sine', to = this.fxIn, f2) { const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g).connect(to); o.start(t); o.stop(t + d + .05); return o; }
  bell(m, t, v = .12, to = this.fxIn) { const f = N(m); this.tone(f, t, 1.6, v, 'sine', to); this.tone(f * 2, t, .8, v * .3, 'sine', to); this.tone(f * 5.4, t, .16, v * .12, 'sine', to); }
  hiss(t, d, v, f1, f2, q = 1, type = 'bandpass', to = this.fxIn) { const c = this.c, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nb; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f1, t); b.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .25); g.gain.exponentialRampToValueAtTime(.0005, t + d); s.connect(b).connect(g).connect(to); s.start(t, Math.random()); s.stop(t + d + .05); }
  // a throat: buzzy source through two mouth shapes
  voice(pts, d, v, f1, f2, trem = 0, noise = 0, type = 'sawtooth') {
    const c = this.c, t = c.currentTime + .02, o = c.createOscillator(), g = c.createGain(), m = c.createGain(); o.type = type; o.frequency.setValueAtTime(pts[0], t); pts.forEach((p, i) => i && o.frequency.linearRampToValueAtTime(p, t + d * i / (pts.length - 1)));
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .06); g.gain.setValueAtTime(v, t + d * .6); g.gain.linearRampToValueAtTime(0, t + d); m.gain.value = 1;
    if (trem) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = trem; lg.gain.value = .45; l.connect(lg).connect(m.gain); l.start(t); l.stop(t + d); }
    for (const [f, k] of [[f1, 1], [f2, .55]]) { const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 3.5; const bg = c.createGain(); bg.gain.value = k; o.connect(b); b.connect(bg).connect(m); if (noise) { const s = c.createBufferSource(), ng = c.createGain(); s.buffer = this.nb; s.loop = true; ng.gain.value = noise; s.connect(ng).connect(b); s.start(t); s.stop(t + d); } }
    m.connect(g).connect(this.fxIn); o.start(t); o.stop(t + d + .05);
  }
  play(n, x = 0) {
    const c = this.c; if (!c || c.state !== 'running' || !this.s.effects) return; const t = c.currentTime + .01, S = [60, 62, 64, 67, 69, 72, 74, 76];
    if (n === 'fish1' || n === 'fish2' || n === 'fish3') this.clip('fish'); else if (n === 'light') this.clip('light');
    else if (n === 'munch' && this.clip('munch')) { this.clip('munch', .85, .55); return; }
    else if (CLIPS[n] && this.clip(n)) return;
    switch (n) {
      case 'count': this.bell(S[x - 1] + 12, t, .13); this.bell(S[x - 1] + 19, t + .09, .06); break;
      case 'done': [72, 76, 79, 84].forEach((m, i) => this.bell(m, t + i * .13, .1)); break;
      case 'sparkle': this.bell(84 + [0, 2, 4, 7, 9][Math.random() * 5 | 0], t, .06); break;
      case 'rub': this.hiss(t, .22, .05, 1800, 3400, .8); break;
      case 'whoosh': this.hiss(t, .7, .14, 400, 2200, 1); break;
      case 'rise': this.tone(70, t, 1.3, .22, 'triangle', this.fxIn, 180); this.hiss(t, 1.2, .16, 250, 900, .7, 'lowpass'); break;
      case 'splash': this.hiss(t, .5, .2, 2600, 700, .7); this.tone(420, t, .18, .08, 'sine', this.fxIn, 900); break;
      case 'plop': this.tone(300, t, .16, .16, 'sine', this.fxIn, 720); break;
      case 'grow': for (let i = 0; i < 6; i++) this.tone(320 + i * 90, t + i * .08, .14, .05, 'sine', this.fxIn, 520 + i * 130); break;
      case 'pick': this.tone(520, t, .1, .16, 'sine', this.fxIn, 780); break;
      case 'back': this.tone(520, t, .22, .06, 'sine', this.fxIn, 360); break;
      case 'leaf': this.hiss(t, .35, .09, 3200, 2400, .7); break;
      case 'whale': this.voice([150, 230, 170, 260], 1.8, .3, 260, 620, 0, 0, 'triangle'); this.hiss(t + .2, .9, .12, 1500, 3000, .6); break;
      case 'fish1': case 'fish2': case 'fish3': [0, .12, .22].forEach((d, i) => this.tone(380 + i * 120, t + d, .1, .1, 'sine', this.fxIn, 800 + i * 120)); break;
      case 'bird': for (let i = 0; i < 4; i++) { const f = 2300 + 500 * Math.random(); this.tone(f, t + i * .13, .09, .045, 'sine', this.fxIn, f * (i % 2 ? 1.35 : .8)); } break;
      case 'dove': this.tone(430, t, .3, .13, 'sine', this.fxIn, 500); this.tone(470, t + .36, .55, .13, 'sine', this.fxIn, 400); break;
      case 'sheep': this.voice([330, 360, 320], .85, .3, 750, 1500, 13); break;
      case 'lion': this.voice([95, 135, 80], 1.25, .42, 380, 900, 24, .9); break;
      case 'bear': this.voice([110, 95, 85], .8, .34, 300, 700, 20, .5); break;
      case 'elephant': this.voice([330, 520, 560, 420], .95, .26, 900, 1900, 28, .25); break;
      case 'camel': this.voice([160, 130, 150, 110], 1.1, .3, 420, 1000, 9, .15); break;
      case 'giraffe': this.voice([110, 120, 105], .9, .3, 260, 520, 0, .1, 'triangle'); break;
      case 'deer': this.voice([520, 640, 480], .35, .14, 1000, 2100, 0, .1, 'triangle'); break;
      case 'people': [67, 71, 74, 79].forEach((m, i) => this.bell(m, t + i * .1, .08)); break;
      case 'hammer': this.tone(190, t, .12, .3, 'triangle', this.fxIn, 90); this.hiss(t, .06, .3, 2600, 1200, .8); this.tone(1150, t, .05, .05, 'square', this.fxIn, 700); break;
      case 'clunk': this.tone(150, t, .2, .26, 'triangle', this.fxIn, 75); this.hiss(t, .09, .16, 900, 400, .8); break;
      case 'door': this.voice([70, 95, 80, 60], 1.2, .1, 420, 1100, 17, .2); this.tone(85, t + 1.25, .5, .42, 'triangle', this.fxIn, 42); this.hiss(t + 1.25, .3, .22, 500, 160, .7, 'lowpass'); break;
      case 'steps': for (let i = 0; i < 7; i++) this.tone(130 + 30 * (i % 2), t + i * .2, .1, .09, 'triangle', this.fxIn, 80); break;
      case 'munch': for (let i = 0; i < 4; i++) this.hiss(t + i * .22, .1, .14, 1500, 700, 1.4); break;
      case 'snore': this.hiss(t, .9, .05, 260, 520, 3); this.hiss(t + 1.1, 1.1, .035, 620, 300, 3); break;
      case 'purr': this.hiss(t, .25, .035, 900, 1500, .8); break;
      case 'flap': for (let i = 0; i < 7; i++) this.hiss(t + i * .13, .1, .11, 500, 900, .9); break;
      case 'raven': [0, .34].forEach(d => { const c0 = this.c; setTimeout(() => c0 === this.c && this.voice([420, 390, 330], .26, .2, 1100, 1900, 45, .5), d * 1000); }); break;
      case 'rabbit': [0, .13, .3, .43].forEach((d, i) => this.tone(620 + 90 * (i % 2), t + d, .07, .07, 'sine', this.fxIn, 900)); break;
      case 'band': this.bell(S[x] + 5, t, .1); this.bell(S[x] + 12, t + .12, .07); this.hiss(t, .6, .05, 900, 4200, .5); break;
      case 'light': [60, 67, 72, 76, 79, 84].forEach((m, i) => this.bell(m, t + i * .09, .09)); this.hiss(t, 1.8, .07, 600, 5000, .5); break;
    }
  }
  loop(type, f0, lfo) { const c = this.c, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), m = c.createGain(), l = c.createOscillator(), lg = c.createGain(); s.buffer = this.nb; s.loop = true; f.type = type; f.frequency.value = f0; f.Q.value = .5; g.gain.value = 0; m.gain.value = .75; l.frequency.value = lfo; lg.gain.value = .25; l.connect(lg).connect(m.gain); s.connect(f).connect(m).connect(g).connect(this.fx); s.start(); l.start(); return g; }
  waves() { this.sea = this.loop('lowpass', 460, .13); this.rain = this.loop('bandpass', 2900, .31); this.low = this.loop('lowpass', 900, .19); this.ambient(); }
  around(sea, rain, birds = 0) { this.amb = [sea, rain, birds]; this.ambient(); }
  ambient() { if (!this.c) return; let [sea, rain, birds] = this.amb || [0, 0, 0]; const B = this.bed; const t = this.c.currentTime; if (B) { B.sea?.gain.setTargetAtTime(sea * 1, t, 1.5); B.rain?.gain.setTargetAtTime(rain * .95, t, 1.5); B.birds?.gain.setTargetAtTime(birds * .5, t, 1.5); if (B.sea) sea = 0; if (B.rain) rain = 0; } this.sea.gain.setTargetAtTime(sea * .05, t, 1.5); this.rain.gain.setTargetAtTime(rain * .035, t, 1.5); this.low.gain.setTargetAtTime(rain * .05, t, 1.5); }
  setDay(d) { this.day = d; }
  // ---- music: one tune for the whole trip: a few notes at first, full when everyone is busy, almost nothing at bedtime
  tick() {
    const c = this.c; if (!c || c.state !== 'running') return; if (this.next < c.currentTime - .5) this.next = c.currentTime + .1;
    const beat = this.day === 7 ? .95 : .72, d = this.day, CH = [[41, 53, 57], [46, 53, 62], [41, 53, 60], [48, 55, 64], [41, 53, 57], [50, 57, 65], [46, 53, 62], [48, 55, 64]], TUNE = [72, 0, 77, 79, 81, 0, 79, 77, 81, 0, 77, 0, 79, 0, 0, 0, 72, 0, 77, 79, 81, 84, 82, 81, 79, 0, 81, 79, 77, 0, 0, 0];
    while (this.next < c.currentTime + .4) {
      const s = this.step++, t = this.next, bar = s >> 2, ch = CH[bar % 8], b = s & 3; this.next += beat;
      if (!this.s.music) continue;
      if (b === 0) for (const m of ch) this.pad(m + 12, t, beat * 4.6, d ? .035 : .028);
      if (d >= 2 && d < 7 || d === 7 && b % 2 === 0) this.pluck(ch[[0, 1, 2, 1][b]] + 12, t, .055);
      if (d >= 5 && d < 7) this.pluck(ch[[2, 0, 1, 2][b]] + 24, t + beat / 2, .025);
      const m = TUNE[s % 32]; if (m && (d >= 3 && d < 7 || bar % 4 < 2)) this.bell(m - (d < 3 ? 0 : 0), t + .01, d >= 4 ? .05 : .035, this.duck);
      if (d >= 6 && d < 7 && b === 0) this.tone(N(ch[0]), t, beat * 1.6, .09, 'triangle', this.duck);
    }
  }
  pad(m, t, d, v) { const c = this.c, g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .35); g.gain.linearRampToValueAtTime(0, t + d); f.connect(g).connect(this.duck); for (const k of [-4, 5]) { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = N(m); o.detune.value = k; o.connect(f); o.start(t); o.stop(t + d + .05); } }
  pluck(m, t, v) { this.tone(N(m), t, .9, v, 'triangle', this.duck); this.tone(N(m) * 2, t, .35, v * .3, 'sine', this.duck); }
}
