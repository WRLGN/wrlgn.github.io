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
  1: { hit(w, i) { snd(w, 'light'); w.puff(it(w, 'saule'), 'gold', 16); }, done(w) { const s = it(w, 'saule'); w.time('day'); s.glow('#ffe28a', 1.1).pose('up').mood('smile').hop(3); w.puff(s, 'gold', 50); snd(w, 'bird'); }, pause: 1.6 },
  2: { start(w) { it(w, 'sauleall').glow('#ffe28a', .9); tune(w, [60, 64, 67, 72, 67, 64], .22); }, hit(w, i) { tune(w, [60, 64, 67].map(m => m + [0, 2, 4, 5, 7, 9][i % 6]), .12); const s = it(w, 'sauleall'); s.pose(i % 2 ? 'up' : 'wave'); w.puff(s, 'white', 16); }, done(w) { const s = it(w, 'sauleall'); s.idle = 'spin'; w.after(1.6, () => { s.idle = null; s.turn(0).pose('up').hop(2); });  }, pause: 1.6 },
  3: { start(w) { it(w, 'sauleall').glow('#ffe28a', .9); }, hit(w, i, t) { const T = ['tl', 'to', 'wa', 'wb', 'wc'].map(n => it(w, n)).sort((a, b) => Math.hypot(a.x - t.slot.x, a.z - t.slot.z) - Math.hypot(b.x - t.slot.x, b.z - t.slot.z))[0]; T.hop(); w.puff(T, 'leaf', 16); t.glow('#ffe28a', .6); snd(w, 'light'); }, done(w) { w.time('dusk'); it(w, 'sauleall').pose('wave').hop(2); ['tl', 'to', 'wa', 'wb', 'wc'].forEach(n => it(w, n).glow('#ffd27a', .3)); }, pause: 1.6 },
  4: { start(w) { it(w, 'bs').glow('#ffe28a', .8); snd(w, 'splash'); }, hit(w, i) { snd(w, 'light'); if (i === 5) w.time('gold'); }, done(w) { w.puff(it(w, 'bs'), 'gold', 40); w.time('dusk'); } },
  5: { start(w) { const s = it(w, 'sauleall'); s.glow('#ffe28a', .7); tune(w, [72, 67, 64, 60], .7); }, hit(w, i, t) { w.puff(t, 'heart', 26); tune(w, [72, 69, 65].map(m => m - i), .4); snd(w, 'leaf'); }, done(w) { const s = it(w, 'sauleall'); for (let i = 0; i < 5; i++) w.after(i * .4, () => w.puff(s, 'heart', 12)); tune(w, [67, 64, 60], .8); }, pause: 2 }
};
