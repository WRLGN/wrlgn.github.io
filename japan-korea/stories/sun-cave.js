// Small extras for this story. Each part also plays without them.
const up = t => t.w.tw(.5, u => { t.b.rotation.x = 1.257 * (1 - u); });
export default {
  1: { hit(w, i, t) { up(t); }, done(w) { for (const q of w.things) if (q.o.m === 'rice' && q.b.rotation.x > .1) up(q); w.get('amaterasu').mood('sad'); } },
  4: { hit(w, i, t, act) { const d = w.get('door'), x = d.x, k = .28; w.tw(.8, u => { d.g.position.x = x + k * u; }); if (!this.b) { this.b = w.beam(-.1, -1.2, '#fff0b0', .5, 6); } this.b.k((i + 1) * .35); for (const g of ['g1', 'g2', 'g3', 'g4']) w.get(g).mood('smile').hop(2); w.snd.play('people'); }, start() { this.b = null; } },
  5: { start(w) { this.b = null; }, prog(w, p) { const d = w.get('door'); d.g.position.x = .45 + 2.2 * p; d.b.rotation.z = -.5 * p; if (!this.b) this.b = w.beam(0, -1.4, '#fff0b0', 1.2, 9); this.b.k(p * 1.4); if (p > .3) w.get('amaterasu').show(true); }, done(w) { const a = w.get('amaterasu').show(true); a.goTo(0, .5, 2); a.pose('up'); w.time('day'); w.snd.play('rooster'); w.after(1, () => { w.add({ m: 'shimenawa', at: [0, -.75], y: .95, s: 1.05 }).pop(); a.pose('rest'); for (const g of ['g1', 'g3', 'uzume', 'strong']) w.get(g).pose('up').hop(2); }); }, pause: 2 }
};
