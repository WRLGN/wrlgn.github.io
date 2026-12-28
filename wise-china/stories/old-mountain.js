// the seasons turn and the mountains shrink; then two helpers from heaven carry them off
let s = null, y = null;
export default {
  3: { start(w) { s = [w.get('m1').s, w.get('m2').s]; }, prog(w, p) { ['m1', 'm2'].forEach((k, i) => { w.get(k).size(s[i] * (1 - .28 * p), .8); }); const n = Math.floor(p * 4), T = ['dawn', 'day', 'gold', 'grey', 'day'][n], C = ['petal', 'leaf', '#e8963c', 'white', 'gold'][n]; if (this.n !== n) { this.n = n; w.time(T); for (let i = 0; i < 6; i++) w.puff(w.get('m1').g.position.clone().set(-5 + i * 2, 4, 0), C, 10, { life: 2.2, grav: 1, size: .3 }); } } },
  5: { start(w) { y = [w.get('m1').g.position.y, w.get('m2').g.position.y]; w.get('k1').glow('#ffd98a', .7); w.get('k2').glow('#a8e8f0', .7); },
    prog(w, p, i) { const u = Math.min(1, p * w.actN - i), m = w.get('m' + (i + 1)), k = w.get('k' + (i + 1)); m.g.position.y = y[i] + 1.6 * u; k.pose('up'); k.g.position.y = w.h(k.x, k.z); },
    hit(w, i) { const sd = i ? 1 : -1, m = w.get('m' + (i + 1)), k = w.get('k' + (i + 1)); m.flyTo(sd * 17, 7, -14, 2.2, t => t.show(false)); k.flyTo(sd * 15, 5, -12, 2.2, t => t.show(false)); w.snd.play('whoosh'); },
    before(w, g) { w.actN = 2; } }
};
