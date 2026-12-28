export default {
  1: { prog(w, p) { if (p > .5 && !w.dawned) { w.dawned = 1; w.time('dawn'); } }, start(w) { w.dawned = 0; }, done(w) { const s = w.get('sun'); w.time('day'); s.show(true); s.rise(1.9, 1.5); [1.2, 1.9, 2.6].forEach(t => w.after(t, () => { w.snd.play('thunder'); w.get('numa').hop(); })); }, pause: 3 },
  2: { done(w) { const s = w.get('sh'), n = w.get('numa'); s.rise(2.35, 2.4, () => { w.puff(s, 'gold', 30); s.pop(); n.hop(2); w.snd.play('crowd'); }); }, tick(w, t) { const s = w.get('sh'); if (s.g.position.y < 8.9 && s.g.position.y > 2.4) s.b.rotation.z = .22 * Math.sin(t * 2.6); else s.b.rotation.z *= .9; }, pause: 2.7 },
  3: { hit(w) { w.get('mamurius').hop(); w.snd.play('hammer'); } },
  4: { hit(w) { const n = w.get('numa'); n.pose('up'); w.after(.5, () => n.pose('rest')); } },
  5: { done(w) { ['s0', 's1', 's2', 's3'].forEach((k, i) => w.after(i * .18, () => w.get(k).hop(3))); w.get('mamurius').hop(2); } }
};
