export default {
  3: { start(w) { this.b = w.beam(0, -7, '#ffc070', 2.6, 14); this.b.k && this.b.k(0); }, prog(w, p) { this.b.k && this.b.k(p); }, done(w) { w.time('gold'); }, pause: 1.6 },
  5: { done(w) { w.beam(0, -.3, '#fff2c4', 1.6, 12); } }
};
