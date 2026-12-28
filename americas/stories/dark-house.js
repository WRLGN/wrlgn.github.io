const L = ['l0', 'l1', 'l2', 'l3'], fall = (w, t, k) => { t.mood('oh'); w.tw(.5, u => { t.b.rotation.x = -k * u * u; }); w.puff(t, 'dust', 10); w.after(2.4, () => w.tw(.5, u => { t.b.rotation.x = -k * (1 - u); }, () => { t.mood('smile').hop(); })); };
export default {
  1: { hit(w, i, t) { if (t.cast) { w.snd.play('giggle'); t.pose('wave'); } else w.snd.play('clunk'); }, done(w) { w.snd.play('giggle'); } },
  2: { hit(w, i, t) { w.fs = (w.fs || []).concat(t); }, done(w) { const s = w.get('p0'); w.after(.7, () => { (w.fs || []).forEach(t => t.show(false)); w.fs = []; s.become('featherpine'); s.pop(); s.glow('#ff8a4a', 1.1); w.puff(s, 'fire', 24); w.get('hun').hop(2); w.get('xba').hop(2); }); }, pause: 1.6 },
  3: { done(w) { w.get('hun').hop(2); w.get('xba').hop(2); } },
  4: { cue(w, i, t) { ['hun', 'xba'].forEach(k => w.get(k).mood('sleep')); t.mood('oh'); }, hit(w) { w.snd.play('giggle'); }, done(w) { L.forEach(k => { const t = w.get(k); t.show(true); t.mood('smile').hop(2); }); w.after(1, () => ['hun', 'xba'].forEach(k => w.get(k).mood('smile'))); } },
  5: { hit(w) { L.forEach(k => w.get(k).mood('oh').hop()); }, done(w) { w.time('gold'); L.forEach((k, i) => w.after(.3 + i * .15, () => fall(w, w.get(k), 1.2))); [0, 1, 2, 3, 4, 5].forEach(i => { const c = w.get(i % 2 ? 'c1' : 'c2'), f = w.add({ m: 'firefly', fly: true, at: [0, 0], fix: true, y: 1.2, s: 1, glow: '#fff27a' }); f.g.position.set(c.x, 1.2, c.z); w.after(i * .15, () => f.flyTo(c.x + (i - 2.5) * 1.6, 5.5 + i % 3, -2, 2.6)); }); }, pause: 3 }
};
