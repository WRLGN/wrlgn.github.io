const P = ['n0', 'n1', 'n2', 'n3'];
export default {
  1: { done(w) { w.get('he').pose('wave').hop(2); w.get('f1').hop(2); w.get('f2').hop(2); } },
  2: { hit(w, i) { [...P, 'he', 'wi', 'm1', 'm2'].forEach((k, j) => w.after(j * .05, () => w.get(k).hop(2))); if (i > 0) w.get('ri').mood('oh'); }, tick(w, t, g) { if (g.act?.count) ['m1', 'm2'].forEach((k, i) => { w.get(k).b.rotation.z = .05 * Math.min(2, g.act.count) * Math.sin(t * 5 + i * 3); }); }, done(w) { P.forEach(k => w.get(k).pose('up')); w.get('ri').hop(3); } },
  3: { hit(w) { const j = w.get('jar'); j.shake(); w.puff(j, 'gold', 8); }, done(w) { P.forEach(k => w.get(k).hop(2)); w.get('jar').glow('#ffe08a', 1); } },
  4: { hit(w) { w.puff(w.get('he'), 'white', 16); }, done(w) { const r = w.get('rb'); w.after(.5, () => { r.show(true); r.pop(); w.puff(r, 'gold', 24); w.snd.play('sparkle'); w.get('ri').mood('oh').pose('rest'); w.get('he').hop(2); }); }, pause: 1.6 },
  5: { hit(w, i, t) { w.st = (w.st || []).concat(t); w.get(['h1', 'b1', 'h2', 'sn', 'h1'][i % 5]).hop(2); }, done(w) { w.after(.6, () => { (w.st || []).forEach(t => t.show(false)); w.st = []; w.get('wall').show(false); const h = w.get('hs'); h.show(true); h.pop(); w.puff(h, 'gold', 40); w.time('dawn'); }); }, pause: 2 },
  6: { hit(w) { w.get('he').pose('up').hop(); w.get('ri').mood('oh'); }, done(w) { const r = w.get('ri'), d = w.get('dr'); w.after(.4, () => { r.show(false); d.show(true); d.pop(); d.hop(2); w.puff(d, 'purple', 30); w.after(.9, () => { w.snd.play('deer'); d.goTo(11, -3, 5); }); }); w.get('wi').hop(2); }, pause: 2.6 }
};
