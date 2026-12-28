// Small extras for this story. Each part also plays without them.
const nap = t => { t.become('orochiz'); t.idle = null; };
export default {
  1: { done(w) { const k = w.get('kushi'); w.after(1.2, () => { w.puff(k, 'heart', 22); k.show(false); const c = w.add({ m: 'jcomb', at: [0, 0], fix: true, y: 0, s: .9, glow: true }); c.g.position.copy(k.g.position).setY(1); const s = w.get('susanoo'); c.flyTo(s.x, 2.0, s.z + .1, 1.2, () => c.size(.45, .3)); s.hop(); }); }, pause: 1 },
  2: { hit(w, i, t) { t.become('tub'); t.pop(); }, done(w) { for (const q of w.things) if (q.o.m === 'tubempty') q.become('tub').pop(); } },
  4: { hit(w, i, t) { nap(t); w.snd.play('snore'); }, done(w) { for (const q of w.things) if (q.o.m === 'orochi' && !q.ok) { nap(q); } } }
};
