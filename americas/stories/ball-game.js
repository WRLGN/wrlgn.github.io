const V = (w, id, y) => { const p = w.get(id).mid().clone(); p.y = y; return p; };
export default {
  2: { hit(w) { const r = w.get('rat'); r.hop(); }, done(w) { w.get('rat').hop(3); w.get('hun').mood('oh'); w.get('xba').mood('oh'); } },
  3: { start(w) { w.string = w.line(V(w, 'ball', 3.7), V(w, 'ball', 6.4), '#c9a45a', .035); }, prog(w, p) { w.get('rat').b.rotation.z = .12 * Math.sin(p * 60); },
    done(w) { const b = w.get('ball'), r = w.get('rat'); r.b.rotation.z = 0; w.string.visible = false; b.idle = null; const x = b.x, z = b.z; [[3.1, 0, .35], [0, 1.5, .3], [1.5, 0, .3], [0, .7, .2], [.7, 0, .2]].reduce((t, [a, c, s]) => { w.after(t, () => w.tw(s, u => { const e = c < a ? u * u : 1 - (1 - u) * (1 - u); b.g.position.y = a + (c - a) * e; }, () => { if (!c) { w.snd.play('bump'); w.puff(b, 'dust', 8); } })); return t + s + .02; }, 0); w.after(.6, () => ['hun', 'xba'].forEach(k => w.get(k).hop(3))); w.after(1.4, () => r.flyTo(x - 1.6, 0, z + 1, .8)); }, pause: 2.4 },
  4: { done(w) { ['hun', 'xba'].forEach(k => w.get(k).pose('up').hop(2)); } },
  5: { hit(w) { w.get('xba').hop(); w.get('rat').hop(); }, done(w) { ['hun', 'xba'].forEach(k => w.get(k).pose('up').hop(3)); w.get('rat').hop(3); w.snd.play('crowd'); } }
};
