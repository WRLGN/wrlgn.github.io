// The fish breathes, slowly, all around him.
export default { 3: { start(w) { const v = w.vc, y0 = v.y; w.extra.push(t => { v.y = y0 + .06 * Math.sin(t * 1.1); }); this.b = w.beam(0, .6, '#ffd9a0', .4, 12); }, prog(w, p) { this.b.scale.set(1 + 5 * p, 1, 1 + 5 * p); } } };
