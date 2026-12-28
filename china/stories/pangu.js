export default {
  1: { hit(w, i) { w.get('egg').b.rotation.z = (i % 2 ? .05 : -.05); }, done(w) {
    const e = w.get('egg'), p = w.get('pangu'); e.show(false); w.puff(e, 'white', 30, { size: .5, speed: 3 });
    const bowl = w.add({ m: 'eggbowl', at: [0, 0], s: 1.15, y: 0 }), top = w.add({ m: 'eggtop', at: [0, 0], s: 1.15, y: 0 }); bowl.shake();
    top.flyTo(0, 7, -2, 1.6, t => t.size(.01, .5, q => q.show(false)));
    p.show(true).pop(); w.after(.9, () => { p.sleep(false).mood('smile').pose('up').hop(2); w.puff(p, 'gold', 24); }); w.time('dusk');
  }, pause: 1.6 },
  3: { prog(w, k) { const p = w.get('pangu'), s = 1 + 1.2 * k; p.s = p.cast.s ? s * p.cast.s : s; w.get('sky').g.position.y = 2.05 * p.s; }, done(w) { w.time('day'); w.get('pangu').mood('smile'); } },
  4: { done(w) { w.time('day'); w.get('sun').glow('#ffe08a', 1.2); w.get('pangu').hop(2); } },
  5: { done(w) { const p = w.get('pangu'); w.puff(p, 'white', 24, { size: .5 }); p.size(.01, 1.1, q => q.show(false)); w.after(.7, () => { const h = w.get('hill'); h.size(1.6, 1.4); w.puff(h, 'leaf', 24); }); w.add({ m: 'bird1', at: [-1.6, -1], y: 3.6, s: 1.1, fly: true, idle: 'float', r: 60 }); }, pause: 1.6 }
};
