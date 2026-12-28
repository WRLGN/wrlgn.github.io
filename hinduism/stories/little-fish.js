// Manu rides in the boat, and the great fish swims ahead
const own = { 4: { tick(w, t) { const p = w.get('ship1').g.position; w.get('manu').g.position.set(p.x - .3, .55, p.z + .1); w.get('mat').g.position.set(p.x + 3 * (w.portrait ? .6 : 1), .05 + .08 * Math.sin(t * 2), p.z); } } };

// animal calls: one as the scene opens, and one from each animal that is helped
const CALL = {"calf": "cow", "rabbit": "rabbit", "goat": "sheep", "sheep": "sheep", "bird1": "dove"}, OPEN = {"3": "cow"}, out = {};
for (let n = 1; n <= 4; n++) { const o = own[n] || {}; out[n] = { ...o,
  start(w, g) { o.start?.call(this, w, g); if (OPEN[n]) w.after(.25, () => w.snd.play(OPEN[n])); },
  hit(w, i, t, a) { o.hit?.call(this, w, i, t, a); const c = CALL[t?.o?.m]; if (c && w.clock - (this.last ?? -9) > 1.2) { this.last = w.clock; w.snd.play(c); } } }; }
export default out;
