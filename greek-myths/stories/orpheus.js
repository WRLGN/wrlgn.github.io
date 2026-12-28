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
  2: { hit(w, i, t) { t && t.show(false); w.puff(w.get('cb'), 'white', 14); }, done(w) { const c = w.get('cb'); c.idle = null; w.tw(1, u => { c.b.scale.y = 1 - .18 * u; }); } },
  3: { done(w) { each(w, ['hades', 'persephone'], t => { t.mood('smile'); w.puff(t, 'heart', 10); }); } },
  // he turns too soon; she waves, and fades into soft light
  4: { pause: 2.4, done(w) { const o = w.get('orpheus'), e = w.get('eurydice'); o.look(e.x, e.z); w.after(.5, () => { o.mood('oh'); e.look(o.x, o.z); e.pose('wave'); e.glow('#fff6d8', 1.4); }); w.after(2, () => { w.puff(e, 'white', 40); e.show(false); o.mood('sad'); }); } },
  5: { done(w) { each(w, ['l1', 'l2', 'l3'], t => t.hop(2)); } },
};

export default withGrowing(H, {"2": ["z1", "z2", "z3"]});
