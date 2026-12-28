export default {
  1: { hit(w, i) { const b = w.get('bed'), s = w.add({ m: 'goodseed', at: [b.at[0] - .5 + .5 * i, b.at[1] + .1], y: .22, s: .55 }); s.pop(); }, done(w) { w.get('girl').pose('up').hop(2); } },
  2: { prog(w, p) { const s = w.get('seed'); s.s = .9 + .55 * p; s.b.rotation.z = Math.sin(p * 40) * .08 * p; }, done(w) { const s = w.get('seed'); s.become('seedling'); s.s = .3; s.size(1.7, .8); w.puff(s, 'leaf', 24); w.get('girl').pose('up').hop(2); }, pause: 1.3 },
  3: { prog(w, p) { w.get('plant').size(1.6 + .9 * p, .4); }, done(w) { const s = w.get('plant'); s.become('sapling'); s.s = .7; s.size(1.15, .7); w.puff(s, 'leaf', 24); w.time('day'); w.get('girl').pose('up').hop(2); }, pause: 1.3 },
  4: { hit(w, i, t) { w.time(['day', 'gold', 'grey', 'dawn'][i]); const p = w.get('plant'); if (i === 1) { p.become('youngtree'); p.s = .8; } p.size([1.25, .95, 1.1, 1.45][i], .6); w.puff(p, ['gold', 'fire', 'white', 'leaf'][i], 26); }, done(w) { w.time('day'); w.get('girl').hop(2).pose('up'); } },
  5: { done(w) { for (let i = 0; i < 4; i++) { const g = w.get('g' + i); g.hold('whitefruit'); w.after(i * .12, () => g.hop(2)); } w.get('girl').hold('whitefruit'); }, pause: 1.3 }
};
