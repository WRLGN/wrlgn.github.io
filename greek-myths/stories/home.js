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
  1: { done(w) { const b = w.get('bw'); w.get('odysseus').sleep(false).mood('oh'); for (let i = 0; i < 6; i++) { const c = w.add({ m: 'cloud', at: [0, 0], y: 2, s: .7, fix: true }); c.g.position.copy(b.mid()); c.flyTo(-7 + i * 3, 4 + (i % 3), -2 + (i % 2) * 3, 1.4 + i * .15); } w.puff(b, 'white', 40); b.size(.7, .6); w.time('storm'); } },
  3: { done(w) { w.puff(w.get('ag'), 'heart', 24); w.get('beggar').mood('smile'); } },
  4: { done(w) { w.get('odysseus').pose('up').hop(2); w.get('telemachus').pose('up').hop(3); } },
  5: { done(w) { each(w, ['penelope', 'odysseus'], t => { t.pose('hug'); w.puff(t, 'heart', 16); }); } },
};

export default withGrowing(H, {});
