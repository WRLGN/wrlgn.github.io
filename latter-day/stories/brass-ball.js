const point = (w, s, t) => { const a = s.g.position, p = w.toS(a.clone()), q = w.toS(t.mid()), g = -Math.atan2(q.x - p.x, p.y - q.y) * 57.2958, o = s.o.lean || 0; let d = ((g - o + 540) % 360) - 180; w.tw(.45, u => { s.o.lean = o + d * (1 - (1 - u) ** 3); s.b.rotation.z = s.o.lean / 57.2958; }); };
export default {
  1: { done(w) { w.get('lehi').pose('up').hop(2); } },
  2: { cue(w, i, t) { point(w, w.get('sp'), t); } },
  4: { done(w) { const n = w.get('nephi'); n.mood('smile').hold('bowwood', '#c4553f'); n.hop(3); ['laman', 'lemuel', 'lehi'].forEach(k => w.get(k).mood('smile')); }, pause: 1.3 },
  5: { prog(w, p) { const s = w.get('sp'), a = 330 * (1 - p) * Math.sin(p * 16); s.o.lean = -58 + a; s.b.rotation.z = s.o.lean / 57.2958; }, done(w) { point(w, w.get('sp'), w.get('mt')); const n = w.get('nephi'); n.hold('basket'); n.goTo(2.3, .3, 2.4, () => { n.pose('hold').hop(2); const f = w.add({ m: 'grapes', at: [3.3, .6], s: 1 }), g = w.add({ m: 'fig', at: [4.1, .5], s: 1.2 }); f.pop(); g.pop(); w.puff(f, 'gold', 14); }); }, pause: 2.2 }
};
