export default {
  1: { hit(w) { w.get('pomona').hop(); } },
  2: { hit(w) { w.get('vertumnus').hop(); } },
  5: { done(w) { const o = w.get('oldver'), v = w.get('vertumnus'), p = w.get('pomona'); w.time('gold'); w.puff(o, 'leaf', 24); o.show(false); v.show(true); v.pop(); v.glow('#ffe08a', 1.1); w.puff(v, 'gold', 30); w.after(.9, () => { p.mood('oh'); }); w.after(1.8, () => { p.mood('smile').hop(2); p.pose('wave'); v.pose('wave'); w.puff(p, 'heart', 14); }); }, pause: 2.2 }
};
