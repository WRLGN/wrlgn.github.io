const door = (w, a) => w.get('door').turn(a);
export default {
  1: { start(w) { door(w, 0); w.get('neighbor').mood('stern'); }, prog(w, p) { door(w, 6 + 62 * p); }, hit(w) { w.snd.play('clunk'); }, done(w) { w.get('helper').hop(2); }, pause: 1.1 },
  2: { start(w) { w.get('neighbor').shake(); }, tick(w, t) { const n = w.get('neighbor'); if (!this.warm && Math.floor(t * 1.2) !== this.k) { this.k = Math.floor(t * 1.2); n.shake(); } }, done(w) { this.warm = true; const n = w.get('neighbor'); n.pose('hug'); w.after(1.6, () => n.goTo(4.4, 1.6, 1.5)); }, pause: 1.2 },
  3: { done(w) { w.get('neighbor').mood('smile').hop(); w.get('doc').pose('up'); } },
  4: { hit(w, i) { w.time(['gold', 'grey', 'dawn', 'day'][i % 4]); const g = w.add({ m: ['soupbowl', 'coatfold', 'bread', 'fig'][i % 4], at: [-1.2 + .8 * i, 1.5], s: .8, c: ['#3f7fb0', '#c4553f', '#ffffff', '#ffffff'][i % 4] }); g.pop(); w.puff(g, ['leaf', 'white', 'heart', 'gold'][i % 4], 16); } },
  5: { start(w) { door(w, 0); }, prog(w, p) { door(w, 85 * p); }, done(w) { door(w, 88); const n = w.get('neighbor'); n.goTo(.5, .1, 1.6, () => { n.turn(20); n.mood('smile').pose('up'); w.puff(n, 'heart', 22); w.get('helper').hop(3).pose('up'); }); }, pause: 2.2 }
};
