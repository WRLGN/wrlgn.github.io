export default {
  1: { start(w) { [0, 1, 2, 3, 4].forEach(i => { const m = w.get('a' + i).add('kernel'); m.position.set(0, .2, .66); m.scale.setScalar(.9); }); }, cue(w, i, t) { w.get('qz').look(t.x, t.z); }, hit(w) { w.get('qz').hop(); }, done(w) { w.get('qz').pose('point'); } },
  2: { prog(w, p) { w.get('qz').s = 1.25 - 1.05 * p; }, done(w) { const q = w.get('qz'), a = w.get('blk'); q.show(false); a.show(true); a.pop(); a.hop(3); w.puff(a, 'purple', 30); w.after(.8, () => w.get('red').hop(2)); }, pause: 1.4 },
  4: { hit(w) { w.get('red').hop(); w.get('blk').hop(); }, done(w) { w.puff(w.get('bk'), 'gold', 24); } },
  5: { start(w) { ['m1', 'm2', 'm3', 'k1', 'k2'].forEach(k => w.get(k).mood('sad')); }, done(w) { ['qz', 'm1', 'm2', 'm3', 'k1', 'k2'].forEach((k, i) => w.after(i * .1, () => w.get(k).hop(3))); w.snd.play('crowd'); } }
};
