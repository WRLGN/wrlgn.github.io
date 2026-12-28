export default {
  1: { start(w) { ['n0', 'n1', 'n2', 'n3'].forEach(k => w.get(k).mood('sad')); }, done(w) { w.time('day'); w.get('sun').hop(2); } },
  2: { hit(w, i, t) { const m = w.get('mc'); m.goTo(t.x - .9 * (w.portrait ? .7 : 1), t.z - .5, 6, () => { m.look(t.x, t.z + 3); m.hop(); }); }, done(w) { w.get('mo').hop(); } },
  3: { prog(w, p) { const s = w.get('st'); if (w.y0 == null) w.y0 = s.g.position.y; s.g.position.y = w.y0 - 2.1 * p; }, start(w) { w.y0 = null; }, done(w) { const s = w.get('st'); w.puff(s, 'gold', 40); w.snd.play('whoosh'); s.rise(-3, .4, () => s.show(false)); ['mc', 'mo'].forEach(k => w.get(k).pose('up').hop(3)); }, pause: 1.3 },
  4: { hit(w, i) { w.get(i < 3 ? 'mc' : 'mo').hop(); w.get(i < 3 ? 'n0' : 'n1').hop(); } },
  5: { hit(w) { w.get('mc').hop(); }, done(w) { w.get('mo').hop(3); w.get('ll').hop(3); w.time('gold'); } }
};
