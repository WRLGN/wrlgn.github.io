export default {
  1: { done(w) { const j = w.get('janus'); j.show(true); j.pop(); j.pose('hail'); w.puff(j, 'gold', 26); w.time('inside'); w.after(1.6, () => j.pose('rest')); }, pause: 1.3 },
  2: { hit(w, i) { const t = w.get('w' + i); const d = w.get('d' + i); w.after(.3, () => { t.show(true); t.pop(); t.flyTo(d.x + (w.portrait ? .74 : 1), i === 0 ? 1.1 : i === 3 ? .1 : .7, d.z + .5, .6); w.puff(t, 'gold', 10); }); w.get('janus').hop(); } },
  3: { tick(w, t, g) { if (g.act && g.act.cur) w.get('janus').pose('one'); }, done(w) { w.get('janus').pose('up').hop(2); w.time('dawn'); } },
  5: { prog(w, p) { const a = w.get('dl'), b = w.get('dr'), k = w.portrait ? .6 : 1; a.g.position.x = (-.62 - 1.05 * p) * k; b.g.position.x = (.62 + 1.05 * p) * k; }, done(w) { const s = w.get('sun'); w.time('dawn'); s.show(true); s.rise(1.5, 1.8); w.snd.play('door'); w.after(1.2, () => { w.time('gold'); ['janus', 'k1', 'k2'].forEach(k => w.get(k).hop(2)); w.get('k1').pose('up'); w.get('k2').pose('up'); }); }, pause: 2 }
};
