// Small extras for this story. Each part also plays without them.
export default {
  1: { hit(w, i, t) { for (let k = 0; k < 4; k++) w.after(k * .18, () => { const p = t.mid(); p.y -= .4; w.puff(p, 'water', 6, { speed: .4, grav: 5 }); }); } },
  2: { done(w) { const c = w.get('cave'); for (const n of ['bear', 'tiger']) { const q = w.get(n); q.goTo(c.x + (n === 'bear' ? -.4 : .4), c.z + .7, 2.4, z => z.show(false)); } }, pause: 1.8 },
  3: { start(w) { this.b = w.beam(-5, .6, '#ffe9a8', 1.1, 9); this.b.k(.8); this.x = -5; this.out = false; }, prog(w, p) { const d = p * 4 % 1; if (this.b) { this.b.position.x = w.spot(-5 + 10 * d, 0).x; this.b.k(.95 * Math.sin(Math.PI * d)); } const t = w.get('tiger'); if (p > .3 && p < .62 && Math.random() < .03) t.hop(); if (p > .62 && !this.out) { this.out = true; w.snd.play('steps'); t.goTo(w.spot(9, 0).x, t.z, 3.4, q => q.show(false)); } }, done(w) { if (!this.out) { const t = w.get('tiger'); t.goTo(w.spot(9, 0).x, t.z, 3.4, q => q.show(false)); } w.get('bear').glow('#fff0b8', 1.2); }, pause: 1.4 },
  4: { start(w) { w.puff(w.get('woman'), 'gold', 30); } },
  5: { done(w) { const d = w.get('dangun'); w.puff(d, 'gold', 24); d.wear('o_mantle', { mantle: '#c8452f' }); d.size(1, .8); w.get('woman').pose('up'); w.get('hwanung').pose('up'); } }
};
