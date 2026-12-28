// Ganesha is made of the clay, so he comes when the clay is ready
const own = { 1: { start(w) { w.get('gan').show(false); }, done(w) { const g = w.get('gan'); g.show(true); w.puff(g, 'gold', 30); } } };

// animal calls: one as the scene opens, and one from each animal that is helped
const CALL = {"oxwhite": "cow", "mouse": "mouse", "whale": "whale"}, OPEN = {"2": "mouse", "3": "whale"}, out = {};
for (let n = 1; n <= 4; n++) { const o = own[n] || {}; out[n] = { ...o,
  start(w, g) { o.start?.call(this, w, g); if (OPEN[n]) w.after(.25, () => w.snd.play(OPEN[n])); },
  hit(w, i, t, a) { o.hit?.call(this, w, i, t, a); const c = CALL[t?.o?.m]; if (c && w.clock - (this.last ?? -9) > 1.2) { this.last = w.clock; w.snd.play(c); } } }; }
export default out;
