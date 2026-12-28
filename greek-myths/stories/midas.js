// Shared helpers for the special moments in the Greek stories.
const each = (w, ids, f) => ids.forEach((id, i) => { const t = typeof id === 'string' ? w.by[id] : id; if (t) f(t, i); });
// turns a thing into plain gold or stone, and back
const solid = (t, c) => { t.b.traverse(m => { if (m.isMesh && !m.solid) { m.solid = m.material; m.material = m.material.clone(); m.material.vertexColors = false; m.material.color.set(c); } }); t.pop(); return t; };
const unsolid = t => { t.b.traverse(m => { if (m.solid) { m.material = m.solid; m.solid = null; } }); t.pop(); return t; };
const GOLD = '#f0b429', GREY = '#a9a59c';
const appear = (w, t, k = 'gold') => { if (!t) return; t.show(true); t.pop(); t.hop(2); w.puff(t, k, 16); };
const hopAll = (w, ids) => each(w, ids, (t, i) => w.after(i * .08, () => t.hop(2)));
const flowerAt = (w, x, z, m = 'flowerw', s = 1) => { const f = w.add({ m, at: [x, z], s: .1, r: x * 90 }); f.size(s, .6); w.puff(f, 'leaf', 6); return f; };
// things that are pulled up, grown or shaped start small and fill out
const withGrowing = (H, G) => { const O = { ...H }; for (const k in G) { const ids = G[k], h = O[k] || {}; O[k] = { ...h,
  start(w, g) { each(w, ids, t => { t.big = t.s; t.s *= .16; }); h.start?.(w, g); },
  prog(w, p, i, q) { if (q != null) { const t = w.by[ids[i]]; if (t?.big) t.s = t.big * (.16 + .84 * q); } h.prog?.(w, p, i, q); },
  rub(w, t, p) { if (t.big) t.s = t.big * (.16 + .84 * p); h.rub?.(w, t, p); },
  hit(w, i, t, a) { if (t?.big) { t.s = t.big; w.puff(t, 'leaf', 12); } h.hit?.(w, i, t, a); } }; } return O; };
const H = {
  2: { hit(w, i, t) { solid(t, GOLD); w.puff(t, 'gold', 20); w.get('midas').hop(1); }, done(w) { w.get('midas').hop(3); } },
  3: { hit(w, i, t, a) { if (a.over) { w.after(.5, () => w.puff(w.get('midas'), 'heart', 14)); return; } w.after(.45, () => { solid(t, GOLD); w.snd.play('clunk'); w.get('midas').mood('sad'); }); }, done(w) { w.after(.6, () => w.get('midas').mood('smile')); } },
  4: { start(w) { each(w, ['r1', 'r2', 'r3', 'r4', 'r5'], t => solid(t, GOLD)); }, hit(w, i, t) { unsolid(t); w.puff(t, 'water', 24); t.hop(2); }, done(w) { w.get('midas').mood('smile').pose('up').hop(3); } },
};

export default withGrowing(H, {});
