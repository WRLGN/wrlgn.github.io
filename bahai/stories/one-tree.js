const L = ['leafround', 'leaflong', 'leafheart', 'leafoak', 'leafstar', 'leafpoint'], C = ['#7cbf4a', '#e8b23a', '#e06a4a', '#c9743a', '#d9486a', '#4fa88a'];
export default {
  3: { done(w) { const T = w.get('tree').g.position, R = [[-1.9, 3.1], [1.5, 2.9], [-.6, 4.7], [.6, 4.8], [0, 5.4], [-1.5, 2.6], [1.45, 4.0], [-1.5, 3.95], [0, 3.9], [-.75, 3.3], [.75, 3.35], [-2.6, 3.1], [2.65, 3.2], [0, 4.7]]; R.forEach(([x, y], i) => w.after(.07 * i, () => { const l = w.add({ m: L[(i * 5 + 1) % 6], c: C[(i * 5 + 1) % 6], at: [0, 0], fix: true, y: 0, s: .01, lean: (i % 5 - 2) * 16 }); l.g.position.set(T.x + x, y - .3, T.z + .15 + .1 * (i % 3)); l.size(.85, .35); w.puff(l, 'leaf', 5); })); }, pause: 2 },
  5: { done(w) { for (let i = 0; i < 8; i++) w.after(i * .1, () => w.get('p' + i).hop(2)); } }
};
