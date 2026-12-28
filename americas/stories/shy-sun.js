export default {
  1: { hit(w, i, t) { if (t?.who === 'proud') t.pose('up'); }, done(w) { w.things.filter(t => t.who === 'proud').forEach(t => t.pose('up').hop(3)); w.things.filter(t => t.who === 'shy').forEach(t => t.pose('pray')); } },
  2: { hit(w) { w.get('shy').mood('smile'); }, done(w) { w.get('shy').hop(2); } },
  3: { hit(w) { const p = w.get('proud'); p.go(1.2, .2, 7, () => { p.mood('oh'); p.shake(); w.puff(w.get('fire'), 'fire', 12); w.after(.25, () => p.go(-2.6, .6, 7)); }); }, done(w) { w.after(1, () => { w.get('proud').mood('sad'); w.get('shy').hop(2); }); }, pause: 1.6 },
  4: { done(w) { const s = w.get('shy'), f = w.get('fire'), sun = w.get('sun'); s.pose('up'); w.snd.play('whoosh'); s.flyTo(f.x, 1.2, f.z, .9, () => { s.show(false); w.puff(f, 'gold', 40); f.size(.6, .6); w.get('ls').size(.7, .6); sun.show(true); sun.s = .3; sun.size(1.6, .8); w.time('dawn'); sun.rise(4.6, 2.4); w.after(1.4, () => { w.time('day'); f.show(false); w.get('ga').pose('up').hop(2); w.get('proud').pose('up'); }); }); }, pause: 3.4 },
  5: { start(w) { w.after(.2, () => { w.snd.play('wind'); }); }, tick(w) { const s = w.by.sun; if (s) { s.face = 0; s.b.rotation.x = 0; if (!s.gl) s.glow('#ffd75a', 1); } }, done(w) { w.time('day'); } }
};
