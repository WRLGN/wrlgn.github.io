// Guha rows the raft across; everyone stands on it and rides along
const RIDE = { guha: [-1.1, 0], rama: [-.2, -.2], sita: [.5, .1], lakshmana: [1.1, -.2] };
const own = { 2: { start() { this.k = 0; }, hit() { this.k++; }, tick(w, t) { const b = w.get('bt'); b.g.position.x += (-3.4 + .85 * this.k - b.g.position.x) * .012; b.g.position.z = -.6; for (const k in RIDE) { const q = w.get(k), p = b.g.position; q.g.position.set(p.x + RIDE[k][0], .28, p.z + RIDE[k][1]); q.face = .5; } } } };

// animal calls: one as the scene opens, and one from each animal that is helped
const CALL = {}, OPEN = {}, out = {};
for (let n = 1; n <= 4; n++) { const o = own[n] || {}; out[n] = { ...o,
  start(w, g) { o.start?.call(this, w, g); if (OPEN[n]) w.after(.25, () => w.snd.play(OPEN[n])); },
  hit(w, i, t, a) { o.hit?.call(this, w, i, t, a); const c = CALL[t?.o?.m]; if (c && w.clock - (this.last ?? -9) > 1.2) { this.last = w.clock; w.snd.play(c); } } }; }
export default out;
