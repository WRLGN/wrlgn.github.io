// the flowers catch him; and out of the pillar comes Narasimha
const own = {
  3: { done(w) { const p = w.spot(-1.2, .6); w.get('prahlada').flyTo(p.x, .35, p.z, 1.3); } },
  4: { done(w) { const n = w.get('narasimha'); n.show(true); w.puff(n, 'gold', 30); } },
};

// animal calls: one as the scene opens, and one from each animal that is helped
const CALL = {"elephant": "elephant"}, OPEN = {"2": "elephant"}, out = {};
for (let n = 1; n <= 4; n++) { const o = own[n] || {}; out[n] = { ...o,
  start(w, g) { o.start?.call(this, w, g); if (OPEN[n]) w.after(.25, () => w.snd.play(OPEN[n])); },
  hit(w, i, t, a) { o.hit?.call(this, w, i, t, a); const c = CALL[t?.o?.m]; if (c && w.clock - (this.last ?? -9) > 1.2) { this.last = w.clock; w.snd.play(c); } } }; }
export default out;
