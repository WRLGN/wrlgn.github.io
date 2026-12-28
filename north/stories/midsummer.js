// Special moments for Songs of the North. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const D = Math.PI / 180, it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const harp = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['harp', m]));
const tune = (w, L, gap = .28) => L.forEach((m, i) => harp(w, m, i * gap));
const cuckoo = (w, d = 0) => { w.after(d, () => snd(w, 'note', ['voice', 76])); w.after(d + .38, () => snd(w, 'note', ['voice', 72])); };
const lark = (w, d = 0) => [84, 88, 86, 91, 88, 93].forEach((m, i) => w.after(d + i * .09, () => snd(w, 'note', ['bell', m])));
const cheer = (w, who) => { snd(w, 'crowd'); (who || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const k = w => w.portrait ? .6 : 1;
// something flies in from the side of the stage and settles
const flyIn = (w, o, x, y, z, sec = 1.2, then) => { const t = w.add({ fix: true, at: [0, 0], ...o }); t.g.position.set((x > 0 ? 8 : -8) * k(w), y + 2, z); t.look?.(x, z); t.flyTo(x * k(w), y, z, sec, then); return t; };
export default {
  1: { hit(w, i) { snd(w, 'leaf'); it(w, i % 2 ? 'girl' : 'boy').mood('smile').hop(); }, done(w) { cheer(w); w.time('gold'); } },
  2: { rub(w, t) { if (Math.random() < .1) { snd(w, 'leaf'); w.puff(t, 'leaf', 3); } }, hit(w, i, t) { t.pop(); }, done(w) { ['kidb', 'girl', 'boy', 'kida'].forEach((n, i) => w.after(.25 * i, () => { const r = it(w, 'r' + (i + 1)), c = it(w, n); r.size(.75, .6); r.flyTo(c.x, 1.5, c.z, .7, () => { r.show(false); c.wear('c_flowers'); c.pose('up').mood('smile').hop(2); w.puff(c, 'heart', 10); }); })); }, pause: 2.2 },
  3: { start(w) { snd(w, 'fire'); }, hit(w, i) { snd(w, 'fire'); w.puff(it(w, 'fl'), 'fire', 24); folk(w).forEach(t => t.pose('up').hop(2)); }, done(w) { cheer(w); const F = ['f1', 'f2', 'f3', 'f4'].map(n => it(w, n)), P = F.map(t => [t.x, t.z]); for (let r = 1; r < 5; r++) w.after(.9 * r, () => F.forEach((t, i) => { const p = P[(i + r) % 4]; t.goTo(p[0], p[1], 3.4); })); tune(w, [62, 65, 67, 69, 67, 65, 62, 65, 69, 74], .26); }, pause: 3 },
  4: { start(w) { snd(w, 'owl'); w.things.filter(t => t.o.m === 'glowworm').forEach(t => t.show(false)); }, hit(w, i) { snd(w, i % 2 ? 'leaf' : 'steps'); if (i === 2) { snd(w, 'owl'); it(w, 'ow').hop(); } }, done(w) { w.after(2.6, () => { w.things.filter(t => t.o.m === 'glowworm').forEach((t, i) => { t.show(true).pop(); t.glow('#d8ff7a', 1.1); }); for (let i = 0; i < 12; i++) w.after(.12 * i, () => { const q = w.add({ m: 'glowworm', at: [-5 + .9 * i, [-.9, 1.2, 2.4, .2][i % 4]], s: .9, r: 60 * i, glow: '#d8ff7a' }); q.pop(); snd(w, 'sparkle'); }); folk(w).forEach(t => t.mood('smile').pose('up').hop(2)); }); }, pause: 3.4 },
  5: { start(w) { snd(w, 'water'); }, hit(w, i) { snd(w, 'splash'); if (i === 5) w.time('dawn'); }, done(w) { w.time('dawn'); w.puff(it(w, 'wr'), 'gold', 30); snd(w, 'bird'); w.after(1, () => snd(w, 'bird')); }, pause: 1.6 }
};
