// the moon shines by itself: it borrows the star's bright paint
const lit = (w, id) => { const m = w.get(id).mesh, s = w.add({ m: 'star', at: [0, 0] }); m.material = s.mesh.material; m.castShadow = m.receiveShadow = false; w.drop(s); };
export default {
  1: { start(w) { lit(w, 's2'); }, tick(w, t) { w.get('s1').k = 1 + .04 * Math.sin(t * 4); w.get('s2').k = 1 + .04 * Math.cos(t * 4); } },
  2: { done(w) { ['ga', 'gb'].forEach(k => w.get(k).pose('up').hop(2)); } },
  3: { start(w) { lit(w, 'moon'); }, hit(w, i, t) { const r = w.get('rab'); r.look(t.x + .01, t.z + 2); r.flyTo(t.x, t.g.position.y + .45, t.z + .1, .45); }, done(w) { const r = w.get('rab'), m = w.get('moon'); w.after(.7, () => r.flyTo(m.x, 6, m.z + .8, .9, () => { r.show(false); m.become('rabbitmoon'); lit(w, 'moon'); m.pop(); w.puff(m, 'white', 30); w.snd.play('bump'); w.time('night'); })); }, pause: 2.6 },
  4: { start(w) { lit(w, 'moon'); w.get('moon').glow('#fff2a0', 1.7); }, prog(w, p) { w.get('moon').glow('#fff6d0', 1.7 - .7 * p); }, rub(w, t, p) { t.glow('#fff6d0', 1.7 - .8 * p); }, done(w) { w.get('moon').glow('#dfe8ff', .95); } },
  5: { start(w) { lit(w, 'moon'); }, hit(w, i, t) { w.tw(.8, u => { t.b.rotation.z = .28 * u; t.b.position.y = -.05 * u; }); }, done(w) { const m = w.get('moon'); w.puff(m, 'white', 20); m.hop(); w.after(.6, () => w.snd.play('snore')); }, pause: 1.6 }
};
