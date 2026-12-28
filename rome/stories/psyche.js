export default {
  1: { start(w) { const p = w.get('pile'); p.s = .7; }, hit(w, i, t, a) { w.get('pile').size(.7 + 1.5 * a.count / a.n, .5); }, done(w) { w.get('psyche').mood('sad'); } },
  2: { hit(w) { w.get('big').hop(2); }, done(w) { w.get('psyche').mood('smile').hop(); } },
  3: { hit(w, i, t) { const k = ['wheat', 'poppy', 'pea', 'lentil', 'bean'].indexOf(t.o.key), a = w.get('n' + k), h = w.get('h' + k); if (!a) return; const x = a.x, z = a.z; a.goTo(h.x, h.z + 1, 4, () => { h.pop(); a.goTo(x, z, 3); }); }, done(w) { w.get('psyche').pose('up').hop(2); } },
  4: { done(w) { w.time('night'); } },
  5: { done(w) { w.get('an').hop(); w.puff(w.get('psyche'), 'heart', 10); } }
};
