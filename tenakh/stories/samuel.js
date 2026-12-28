export default { 3: { start(w) { this.b = w.beam(0, 1.2, '#ffe6a8', .3, 12); }, prog(w, p) { this.b.scale.set(1 + 6 * p, 1, 1 + 6 * p); }, pause: 1.4 } };
