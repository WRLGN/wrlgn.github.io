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
  1: { hit(w, i) { const p = it(w, 'p' + (i + 1)); p.show(true).pop(); w.puff(p, 'gold', 14); snd(w, ['bee', 'leaf', 'purr'][i]); it(w, 'an').hop(); }, done(w) { it(w, 'an').hop(3); } },
  2: { start(w) { snd(w, 'bee'); }, hit(w, i) { it(w, 'an').hop(); }, done(w) { it(w, 'jar').shake(); snd(w, 'clunk'); snd(w, 'bee'); it(w, 'an').hop(3); } },
  3: { hit(w, i) { const b = it(w, 'boa'); if (i === 1) b.become('boastraight'); b.size(.8 + .06 * i, .25); it(w, 'an').hop(); }, done(w) { const b = it(w, 'boa'); it(w, 'st').show(false); b.become('boatied').size(1.05, .3); w.puff(b, 'gold', 20); it(w, 'an').hop(3); } },
  4: { hit(w, i) { if (i === 4) snd(w, 'purr'); if (i === 1) snd(w, 'bird'); }, done(w) { const l = w.things.find(t => t.o.m === 'spotleopard'); if (l) { l.hop(2); } it(w, 'an').hop(3); } },
  5: { start(w) { it(w, 'bx').shake(); }, hit(w, i) { pluck(w, [62, 67, 69, 74, 79, 81].slice(0, i + 2), .07); it(w, 'an').hop(); it(w, 'bx').hop(); },
    done(w) { w.puff(it(w, 'bx'), 'gold', 60); snd(w, 'light'); it(w, 'boa').become('boa').hop(2); it(w, 'leo').hop(3); const j = it(w, 'jar'); snd(w, 'bee'); [0, 1, 2, 3].forEach(i => { const b = w.add({ m: 'bee', at: [-4.6, -.6], y: 1.2, s: .7, fly: true }); b.flyTo(b.x + (i - 1.5) * .9 * K(w), 2.4 + (i % 2) * .7, b.z, .9 + .15 * i); }); w.after(4, () => { const l = it(w, 'leo'), b = it(w, 'boa'); l.goTo(9, l.z, 2.2); b.goTo(9, b.z, 2); }); void j; }, pause: 2 }
};
