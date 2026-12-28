// Small extras for this story. Each part also plays without them.
const over = (w, x, z) => { const s = w.get('spear'); s.goal = [x, z]; };
export default {
  2: { rub(w, t, p) { const s = w.get('spear'), a = p * 22; s.g.position.x += (t.x + .45 * Math.cos(a) - s.g.position.x) * .35; s.g.position.z += (t.z + .25 * Math.sin(a) - s.g.position.z) * .35; t.turn(p * 700); } },
  3: { start(w) { this.n = 0; const s = w.get('spear'); w.tw(5, u => { s.g.position.y = 2.9 + 1.1 * u; }); }, hit(w, i, d) { d.idle = null; const n = ++this.n; d.flyTo(0, 0, .6, .6, () => { w.puff(d, 'water', 16); d.show(false); w.get('ono').show(true).size(.3 * n, .6); }); }, done(w) { w.after(.6, () => w.get('ono').show(true).size(1.6, .8)); }, pause: 1.6 },
  4: { done(w) { for (const q of w.things) if (q.o.m === 'islet') q.hop(2); } }
};
