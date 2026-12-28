export default {
  1: { start(w) { w.m0 = ['mt', 'ba', 'bb'].map(k => w.get(k).g.position.y); }, prog(w, p) { ['mt', 'ba', 'bb'].forEach((k, i) => { w.get(k).g.position.y = w.m0[i] + 1.2 * p; }); }, done(w) { w.time('dawn'); ['ba', 'bb'].forEach(k => w.get(k).mood('smile').pose('up').hop(2)); } },
  3: { hit(w, i) { w.get(i % 2 ? 'ba' : 'bb').hop(); }, done(w) { ['ba', 'bb'].forEach(k => w.get(k).mood('smile').pose('up')); } },
  4: { hit(w, i, t) { if (t && t.o.m === 'macawlady') w.snd.play('macaw'); w.get('ba').mood('oh').hop(); }, done(w) { w.things.filter(t => t.o.m === 'macawlady').forEach(t => { t.hop(3); w.puff(t, 'petal', 16); }); } },
  5: { start(w) { const s = w.get('s2'); w.after(3, () => { w.snd.play('macaw'); s.o.fly = true; s.wings('macawlady'); s.flyTo(7, 7, -4, 2.4, () => s.show(false)); }); }, done(w) { w.snd.play('macaw'); ['ba', 'bb', 's1'].forEach(k => w.get(k).hop(3)); w.puff(w.get('s1'), 'heart', 16); } }
};
