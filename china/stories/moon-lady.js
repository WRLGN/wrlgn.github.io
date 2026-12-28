export default {
  2: { hit(w, i) { const c = w.get('change'), n = 7; c.rise(.35 + 3.9 * Math.min(1, (i + 1) / n), .9); w.puff(c, 'white', 10); }, done(w) { const c = w.get('change'); w.after(.9, () => { c.rise(4.6, .9); c.pose('wave'); }); w.get('yi').pose('wave'); } },
  4: { hit(w) { w.get('hare').hop(); w.puff(w.get('mor'), 'leaf', 6); }, done(w) { w.get('hare').hop(3); w.get('fr').hop(3); } },
  5: { done(w) { ['f1', 'f2', 'f4', 'k1', 'k2'].forEach((k, i) => w.after(i * .12, () => w.get(k).pose('up').hop(2))); } }
};
