// At the very end all twenty-two letters rise into the sky like stars.
const L = 'אבגדהוזחטיכלמנסעפצקרשת';
export default { 5: { done(w) { [...L].forEach((c, i) => w.after(i * .09, () => { const t = w.add({ m: 'stone', letter: c, at: [5.5 - i % 11 * 1.1, -1], y: .4, s: .1, fix: true }); t.size(1.5, .4); t.rise(i < 11 ? 5.2 : 4.1, 1.2); w.puff(t, 'gold', 5); })); }, pause: 4 } };
