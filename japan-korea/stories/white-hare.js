// Small extras for this story. Each part also plays without them.
const L = [[-3.9, .9], [-2.6, .2], [-1.3, .9], [0, .2], [1.3, .9], [2.6, .2], [3.9, .9]];
export default {
  1: { hit(w, i, t) { const k = this.k = (this.k ?? -1) + 1, p = w.spot(L[k][0], .6 + (k % 2 ? -.3 : .3)); t.o.y = -.12; t.face = 0; t.flyTo(p.x, -.12, p.z, .7); w.get('hare').hop(); }, start() { this.k = -1; } },
  2: { hit(w, i, t) { const h = w.get('hare'); h.turn(70); h.flyTo(t.x, .42, t.z + .1, .4); }, done(w) { const h = w.get('hare'), q = w.get('is2'); w.after(.5, () => h.flyTo(q.x - .7, .55, q.z + .6, .6)); } },
  3: { rub(w, t, p) { t.b.rotation.z = Math.sin(p * 30) * .06; }, done(w) { const h = w.get('hare'); h.b.rotation.z = 0; h.hop(2); w.get('bro1').show(false); w.get('bro2').show(false); } },
  5: { rub(w, t, p) { t.b.rotation.z = Math.sin(p * 18) * 1.1 * (1 - p); }, done(w) { const h = w.get('hare'); h.b.rotation.z = 0; h.o.live = 1; w.after(.3, () => { h.flyTo(0, .55, 1.6, .5); h.hop(3); w.puff(h, 'white', 30); }); w.get('yagami').goTo(w.spot(2.6, .2).x, .2, 2.2); w.get('onamuji').pose('up'); } }
};
