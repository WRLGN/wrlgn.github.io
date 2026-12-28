const own = {};

// animal calls: one as the scene opens, and one from each animal that is helped
const CALL = {"calf": "cow", "ox": "cow", "elephantw": "elephant", "rabbit": "rabbit", "goat": "sheep", "sheep": "sheep"}, OPEN = {"2": "cow", "3": "cow", "4": "elephant"}, out = {};
for (let n = 1; n <= 4; n++) { const o = own[n] || {}; out[n] = { ...o,
  start(w, g) { o.start?.call(this, w, g); if (OPEN[n]) w.after(.25, () => w.snd.play(OPEN[n])); },
  hit(w, i, t, a) { o.hit?.call(this, w, i, t, a); const c = CALL[t?.o?.m]; if (c && w.clock - (this.last ?? -9) > 1.2) { this.last = w.clock; w.snd.play(c); } } }; }
export default out;
