export default {
  3: { done(w) { const d = w.get('dk'); d.hop(3); w.get('bal').mood('oh'); }, pause: 1.3 },
  4: { done(w) { w.get('bal').pose('sad'); w.beam(1.7, -1, '#fff2c4', 1.8, 12); }, pause: 1.4 },
  5: { done(w) { w.get('bal').mood('smile').pose('up'); } }
};
