export default {
  2: { hit(w, i, t) { w.puff(t, 'gold', 8); }, done(w) { w.beam(2.6, -2.6, '#fff2c4', 1.8, 14); }, pause: 1.4 },
  4: { done(w) { w.beam(0, 0, '#fff2c4', 1.4, 12); w.get('jacob').pose('up'); } }
};
