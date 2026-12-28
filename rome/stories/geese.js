const honk = w => w.snd.play('goose');
export default {
  1: { hit(w, i) { if (i % 2 === 0) honk(w); } },
  2: { done(w) { w.time('night'); } },
  3: { cue(w, i, t) { ['g1', 'g2'].forEach(k => w.get(k).look(t.x, t.z)); }, hit(w) { w.get('g1').hop(); w.get('g2').hop(); }, done: honk },
  4: { start: honk, hit: honk, done(w) { honk(w); ['q0', 'q1', 'q2', 'q3'].forEach((k, i) => w.after(i * .12, () => { w.get(k).hop(3); w.puff(w.get(k), 'white', 8); })); w.after(.8, () => honk(w)); } },
  5: { start: honk, hit(w, i, t) { if (t.cast) t.pose('hail'); }, done(w) { w.time('dawn'); honk(w); } }
};
