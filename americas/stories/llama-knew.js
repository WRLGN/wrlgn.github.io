export default {
  1: { hit(w, i, t) { const l = w.get('ll'), h = [-4, -1.4, 1.6, 4, 2.6][i % 5]; w.after(.45, () => { l.shake(); t.show(true); t.size(.9, .2); t.flyTo(l.x + h * (w.portrait ? .5 : .8) * .7, 0, l.z + 1.4, .6); }); }, done(w) { w.get('her').mood('oh'); }, pause: 1.5 },
  2: { hit(w) { w.get('ll').hop(); }, done(w) { w.get('her').hop(2); } },
  3: { done(w) { w.time('storm'); } },
  4: { prog(w, p) { const f = w.get('f'); f.g.position.y = f.o.y - .28 * p; f.b.rotation.x = -.2 * p; ['p', 'h', 'c', 'r'].forEach((k, i) => { w.get(k).b.rotation.z = .05 * Math.sin(p * 20 + i); }); }, done(w) { const f = w.get('f'); w.snd.play('splash'); w.puff(f, 'water', 30); f.become('foxtip'); f.b.rotation.x = 0; f.rise(.35, .4); f.hop(3); w.after(1, () => w.time('dawn')); }, pause: 1.6 },
  5: { done(w) { const l = w.get('ll'); w.time('day'); l.idle = 'eat'; [.3, .9, 1.5].forEach(s => w.after(s, () => { w.snd.play('munch'); w.puff(l, 'leaf', 10); })); }, pause: 2.2 }
};
