export default {
  4: { start(w) { this.b = null; }, done(w) { w.beam(0, -.8, '#ffb14a', 1.5, 14); w.puff(w.get('al'), 'fire', 40); const f = w.add({ m: 'flame', at: [0, -.8], s: 1.5, idle: 'flicker', fix: true }); f.g.position.y = 1.15; f.glow('#ffb45a', 1.6); w.get('eli').pose('up'); }, pause: 2 },
  5: { done(w) { w.time('storm'); w.get('kid').hop(3); [[-3, 1.8, 'flowerp'], [-1, 2.4, 'flowerw'], [1.4, 1.6, 'flowerb'], [3.4, 2.3, 'flowerp']].forEach(([x, z, m], i) => w.after(.3 + i * .25, () => { const t = w.add({ m, at: [x, z], s: .1 }); t.size(1.6, .6); })); }, pause: 2 }
};
