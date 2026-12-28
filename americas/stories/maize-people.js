export default {
  1: { done(w) { w.time('day'); ['b', 'r', 'd'].forEach((k, i) => w.after(i * .3, () => { w.get(k).hop(3); w.snd.call?.(w.get(k)); })); } },
  2: { hit(w) { w.snd.play('splash'); } },
  3: { done(w) { w.snd.play('monkey'); ['w0', 'w1', 'w2', 'w3'].forEach((k, i) => w.after(.4 + i * .3, () => { const t = w.get(k); w.puff(t, 'leaf', 16); t.become('monkey'); t.size(1.3, .3); t.hop(3); w.after(1.6, () => t.goTo(t.x * 1.6, -9, 5)); })); }, pause: 2.6 },
  4: { done(w) { w.puff(w.get('mt'), 'gold', 30); w.get('pr').hop(3); w.get('rv').hop(3); } },
  5: { hit(w, i, t) { t.show(false); const q = w.get(['ma', 'pa', 'mb', 'pb'][i]); q.show(true); q.pop(); w.puff(q, 'gold', 20); w.after(.5, () => q.pose('up')); w.after(1.6, () => q.pose('rest')); }, done(w) { ['ma', 'pa', 'mb', 'pb'].forEach((k, i) => w.after(.6 + i * .2, () => { const q = w.get(k); q.show(true); q.pose('pray'); q.hop(); w.puff(q, 'heart', 8); })); ['d0', 'd1', 'd2', 'd3'].forEach(k => w.get(k).show(false)); w.get('gran').pose('up').hop(2); }, pause: 1.6 }
};
