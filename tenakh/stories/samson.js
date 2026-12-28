// His hair grows back while the child rubs.
export default {
  3: { start(w) { this.n = 0; }, rub(w, t, p) { const n = p > .85 ? 2 : p > .4 ? 1 : 0; if (n > this.n) { this.n = n; const c = t.cast; t.cast = { ...c, parts: [...c.parts.filter(q => !q.startsWith('h_')), n === 2 ? 'h_long' : 'h_curl'] }; t.build(); t.pop(); } }, done(w) { w.get('sam').mood('smile').pose('up'); } },
  4: { start(w) { const k = w.get('kid'); k.goTo(-9, 3.4); }, prog(w, p) { const l = w.get('pl'), r = w.get('pr'); l.b.rotation.z = .16 * p; r.b.rotation.z = -.16 * p; if (Math.random() < .2) { l.shake(); r.shake(); w.puff(l, 'dust', 6); w.puff(r, 'dust', 6); } }, done(w) { w.time('dusk'); }, pause: 1.6 }
};
