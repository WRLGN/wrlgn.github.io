export default {
  1: { done(w) { w.get('lehi').pose('up').hop(2); } },
  2: { done(w) { w.get('lehi').pose('up').hop(2); w.time('gold'); for (let i = 0; i < 5; i++) w.get('c' + i).goTo(i % 2 ? 9 : -9, -2, 3); }, pause: 1.3 },
  3: { prog(w, p) { for (let i = 0; i < 4; i++) { const m = w.get('m' + i); if (p > (i + .6) / 4 && !m.off) { m.off = true; w.puff(m, 'white', 16); m.size(.01, .7, q => q.show(false)); } } }, done(w) { w.time('gold'); for (let i = 0; i < 4; i++) w.get('m' + i).show(false); ['girl', 'f1', 'f2'].forEach(k => w.get(k).hop(3).pose('up')); w.puff(w.get('tree'), 'gold', 24); }, pause: 1.3 },
  4: { tick(w, t) { const k = Math.floor(t / 1.6); if (k !== this.k) { this.k = k; w.get('hall').shake(); } }, done(w) { ['girl', 'f1', 'f2'].forEach(k => w.get(k).pose('up').hop(2)); } },
  5: { hit(w, i, t) { const n = w.get(['girl', 'sam', 'lehi', 'sariah', 'nephi'][t.slot ? t.slot.i : i]); n.mood('smile').pose('hold').hop(2); w.puff(n, 'heart', 10); } }
};
