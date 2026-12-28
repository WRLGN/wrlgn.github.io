// Small extras for this story. Each part also plays without them.
export default {
  2: { done(w) { const c = w.get('crow').show(true), p = w.spot(1.7, 1.6); c.flyTo(p.x, .1, p.z, 1.8, () => { c.wg?.forEach(m => { m.visible = false; }); c.hop(2); w.puff(c, 'gold', 20); }); w.snd.play('raven'); w.time('dawn'); w.after(1.6, () => { for (const n of ['lead', 't1', 't2']) w.get(n).sleep(false).mood('oh').hop(); }); }, pause: 2.2 },
  3: { hit(w, i) { const f = w.get('f' + i); if (f) { w.puff(f, 'gold', 8); f.size(.01, .3, q => q.show(false)); } const c = w.get('crow'); c.hop(); w.snd.play('raven'); }, done(w) { w.get('crow').hop(3); } },
  5: { done(w) { const c = w.get('crow'); c.hop(3); w.snd.play('raven'); ['lead', 't1', 't2'].forEach((n, i) => { const a = w.add({ who: n, at: [[-2.4, 2.0, 3.4][i], 4.4], r: 180 }), p = w.spot([-2.4, 2.0, 3.4][i], 1.0); a.goTo(p.x, p.z, 2.6, () => a.pose('up')); }); for (const n of ['v1', 'v2', 'k1']) w.get(n).pose('wave'); }, pause: 1.8 }
};
