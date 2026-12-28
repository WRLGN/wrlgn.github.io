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
  1: { hit(w, i, t) { t.become(['flowerp', 'flowerw', 'flowerb'][i % 3]); t.size(1.5, .3); w.puff(t, 'petal', 14); }, done(w) { hopAll(w, ['dionysus']); } },
  3: { hit(w) { each(w, ['pirate1', 'pirate2', 'pirate3'], t => { t.mood('oh'); t.hop(2); }); } },
  4: { hit(w, i) { const p = w.by['q' + (3 - i)]; if (p) { p.flyTo(p.x + 3, .2, 1, .6, () => { w.puff(p, 'water', 30); p.show(false); }); } const d = w.add({ m: 'dolphin', at: [[-2, 1.4], [.4, 2], [2.6, 1.6], [4.4, .6], [-4, 1.8], [1.4, .6]][i % 6], y: .15, r: i * 60, idle: 'float', s: 1.1 }); w.after(.6, () => { d.hop(2); w.puff(d, 'water', 20); }); } },
};

export default withGrowing(H, {"2": ["g1", "g2", "g3", "g4", "g5"]});
