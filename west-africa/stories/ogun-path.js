// Special moments for the West African stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const D = Math.PI / 180, it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x), K = w => w.portrait ? .6 : 1;
const folk = w => w.things.filter(t => t.cast);
const drum = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['drum', m])), beat = (w, L = [60, 60, 67, 60, 67], g = .17) => L.forEach((m, i) => drum(w, m, i * g));
const pluck = (w, L, g = .16) => L.forEach((m, i) => w.after(i * g, () => snd(w, 'note', ['harp', m])));
const cheer = (w, who) => { snd(w, 'crowd'); beat(w); (who || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const clouds = w => w.things.filter(t => /^c\d$/.test(t.id || ''));
// swap one thing for another in the same place, in a puff
const swap = (w, a, o, puff = 'white', n = 18) => { const p = a.g.position; w.puff(a, puff, n); a.show(false); const t = w.add({ at: [0, 0], fix: true, y: p.y, ...o }); t.g.position.copy(p); t.face = a.face; t.pop(); return t; };
const rain = (w, n = 26) => { for (let i = 0; i < n; i++) w.after(i * .09, () => { const t = w.add({ m: 'raindrop1', at: [0, 0], fix: true, s: .8 }), x = (Math.random() * 10 - 5) * K(w), z = Math.random() * 4 - 1.5; t.g.position.set(x, 5.5, z); t.flyTo(x, 0, z, .7, () => { w.puff(t, 'water', 3); t.show(false); }); }); };
export default {
  1: { hit(w, i, t) { t.shake(); folk(w)[i % 4]?.mood('oh').hop(); }, done(w) { folk(w).forEach(t => t.turn(20)); const o = w.add({ who: 'ogun', at: [0, 2.7], r: 0 }); o.pop(); o.pose('up'); beat(w, [60, 60, 60, 67], .22); w.puff(o, 'gold', 20); }, pause: 1.8 },
  2: { prog(w, p, i, q = 0) { const b = it(w, 'bl'); b.k = 1 + .12 * Math.sin(q * 18); it(w, 'ogun').pose(Math.sin(q * 18) > 0 ? 'push' : 'hold'); }, hit(w, i) { const f = it(w, 'fg'), o = it(w, 'fl1') || w.add({ id: 'fl1', m: 'flame', at: [0, 0], fix: true, idle: 'flicker', glow: '#ffb45a' }); o.g.position.set(f.x, .75, f.z); o.size(.9 + .5 * i, .4); w.puff(o, 'fire', 24); snd(w, 'fire'); }, done(w) { it(w, 'ogun').mood('smile').hop(2); it(w, 'titi').pose('up').hop(2); } },
  3: { start(w) { it(w, 'bar').glow('#ff9a3a', .9); it(w, 'titi').pose('up'); }, hit(w, i, t) { const o = it(w, 'ogun'); o.pose('one'); w.after(.18, () => o.pose('point')); w.puff(t, 'fire', 14); }, done(w) { const b = it(w, 'bar'), o = it(w, 'ogun'); w.puff(b, 'gold', 34); b.show(false); snd(w, 'light'); o.hold('cutlass').pose('one').mood('smile').hop(2); it(w, 'titi').mood('smile').hop(2); }, pause: 1.6 },
  4: { hit(w, i) { const b = it(w, 'b' + (i + 1)); if (!b) return; snd(w, 'whoosh'); snd(w, 'leaf'); w.puff(b, 'leaf', 34); b.goTo(b.x, b.z - 2.2 - .4 * (i % 2), 5, () => b.size(.75, .3)); it(w, 'ogun').goTo(b.x + .3, b.z + .5, 3.2); }, done(w) { const o = it(w, 'ogun'); o.turn(0).pose('one').mood('smile').hop(2); beat(w); ['titi', 'yo2', 'yo1'].forEach((q, i) => w.after(.3 + .3 * i, () => { const p = w.add({ who: q, at: [[-3.4, 1.6], [-1.6, 1.9], [.2, 1.3]][i] }); p.pop(); p.pose('up').mood('smile').hop(2); })); }, pause: 2 },
  5: { hit(w, i) { if (i < 4) snd(w, 'steps'); }, done(w) { cheer(w); it(w, 'ogun').turn(-20).mood('smile'); }, pause: 1.4 }
};
