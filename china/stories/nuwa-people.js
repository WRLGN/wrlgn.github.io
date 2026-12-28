const MOVES = ['dance', 'bob', 'spin', 'dance', 'float', 'dance'];
const wake = (w, t, i, s) => { t.become('claykid', t.o.c); t.size(s, .5); t.idle = MOVES[i % 6]; t.hop(2); w.puff(t, 'heart', 8); };
export default {
  3: { hit(w, i, t) { w.after(.4, () => { t.idle = MOVES[i % 6]; t.hop(2); w.puff(t, 'heart', 8); }); } },
  4: { hit(w, i, t) { t.woke = 1; wake(w, t, i, 1.15); }, done(w) { for (let i = 0; i < 8; i++) { const t = w.get('d' + i); if (t && !t.woke) w.after(.2 + i * .1, () => wake(w, t, i, 1.15)); } } },
  5: { done(w) { ['k1', 'k2', 'k3', 'k4'].forEach((k, i) => { const t = w.get(k); t.idle = 'dance'; t.pose('up'); w.after(i * .15, () => w.puff(t, 'heart', 8)); }); w.get('nuwa').pose('up').hop(2); } }
};
