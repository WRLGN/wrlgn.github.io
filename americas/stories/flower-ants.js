const L = ['l0', 'l1', 'l2', 'l3'];
export default {
  1: { done(w) { [0, 1, 2, 3, 4, 5].forEach(i => w.after(i * .1, () => w.get('a' + i).hop(3))); } },
  2: { hit(w, i) { const o = w.get(i % 2 ? 'o2' : 'o1'); w.snd.play('owl'); o.hop(); }, done(w) { ['a0', 'a1', 'a2', 'a3'].forEach(k => w.get(k).hop(2)); } },
  3: { hit(w, i, q) { const a = w.get('f' + i % 3); if (!a.bl) { a.bl = a.add('bloom', q.o.c); a.bl.position.set(0, .5, -.1); a.bl.scale.setScalar(1.5); } } },
  4: { hit(w, i, t) { w.bl = (w.bl || []).concat(t); }, done(w) { w.after(.5, () => { (w.bl || []).forEach(t => t.show(false)); w.bl = []; [0, 1, 2, 3].forEach(i => { w.get('s' + i).show(false); const b = w.get('w' + i); b.become('fbowl', '#a8553a'); b.pop(); w.puff(b, 'petal', 18); }); }); }, pause: 1.4 },
  5: { hit(w, i) { w.get(L[i]).mood('oh').hop(2); w.puff(w.get('b' + i), 'petal', 14); }, done(w) { L.forEach(k => w.get(k).mood('oh').pose('up')); w.get('a0').hop(3); w.get('a1').hop(3); w.after(1, () => { w.get('a0').goTo(-9, 3, 2); w.get('a1').goTo(9, 3, 2); }); }, pause: 1.6 }
};
