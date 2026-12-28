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
const RED = '#d1495b';
const thread = (w, pts) => { for (let i = 1; i < pts.length; i++) { const a = w.spot(...pts[i - 1]), b = w.spot(...pts[i]); a.y = b.y = .07; w.line(a, b, RED, .035); } };
const H = {
  2: { tick(w) { const t = w.by.theseus; if (!t) return; const p = t.g.position.clone(); p.y = .07; if (!this.p) this.p = p; else if (p.distanceTo(this.p) > .3) { w.line(this.p, p, RED, .035); this.p = p; } }, start() { this.p = null; } },
  3: { hit(w) { w.puff(w.get('minotaur'), 'white', 12); }, done(w) { const m = w.get('minotaur'); m.idle = null; w.tw(1, u => { m.b.scale.y = 1 - .3 * u; m.b.position.y = 0; }); w.puff(m, 'heart', 18); } },
  4: { start(w) { thread(w, [[5, -1.2], [2.4, -1.4], [2, .6], [.2, 1], [0, -1.4], [-2.6, -1.8], [-2, .4], [-3, 2.4], [-5, 2.6]]); }, done(w) { hopAll(w, ['theseus', 'k1', 'k2']); } },
  5: { hit(w, i, t) { t.show(false); const s = w.get('sh'); s.become(null, '#ffffff'); w.puff(s, 'white', 24); }, done(w) { const s = w.get('sh'); s.become(null, '#ffffff'); w.get('aegeus').pose('up').hop(4); } },
};

export default withGrowing(H, {});
