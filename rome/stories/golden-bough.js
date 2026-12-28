export default {
  3: { done(w) { w.get('aeneas').mood('oh').hop(2); } },
  4: { tick(w, time) { const a = w.get('aeneas'), k = w.portrait ? .6 : 1; [['dv1', 1.7, 1.5, .3], ['dv2', 1.2, 2, -.5]].forEach(([n, dx, y, dz], i) => { const d = w.get(n), x = Math.min(5.2 * k, a.x + dx * k), z = a.z - .5 + dz; d.g.position.x += (x - d.x) * .06; d.g.position.z += (z - d.z) * .06; d.g.position.y = y + .22 * Math.sin(time * 2 + i * 2); }); } },
  5: { done(w) { const g = w.get('gold'), a = w.get('aeneas'); g.flyTo(a.x + .1, 1.3, a.z + .5, .9, () => { g.show(false); a.hold('goldbough'); a.glow('#ffe08a', .8); a.mood('smile').hop(2); w.puff(a, 'gold', 24); w.get('sibyl').pose('up'); }); }, pause: 1.7 }
};
