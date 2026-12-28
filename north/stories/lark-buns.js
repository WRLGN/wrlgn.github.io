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
  1: { start(w) { snd(w, 'wind'); }, hit(w, i, t) { if (i === 1) [88, 93].forEach((m, q) => w.after(q * .18, () => snd(w, 'note', ['bell', m]))); if (i === 4) snd(w, 'raven'); it(w, i % 2 ? 'kida' : 'kidb').hop(); }, done(w) { cheer(w); } },
  2: { rub(w, t) { if (Math.random() < .1) snd(w, 'plop'); }, hit(w, i, t) { t.size(1.25, .2); lark(w); it(w, ['kida', 'kidc', 'gran', 'kida'][i]).hop(); }, done(w) { folk(w).forEach(t => t.pose('up').hop(2)); } },
  3: { hit(w, i, t) { t.become('honeylark'); t.size(1.25, .2); w.puff(t, 'gold', 24); snd(w, 'plop'); snd(w, 'light'); }, done(w) { cheer(w); lark(w, .4); }, pause: 1.2 },
  4: { hit(w, i, t) { tune(w, [67, 69, 71, 74].map(m => m + i), .16); t.hop?.(2); }, done(w) { cheer(w, folk(w)); tune(w, [67, 71, 74, 79, 74, 71, 67], .2); lark(w, 1.2); }, pause: 1.6 },
  5: { hit(w, i, t) { t.become(['flowerw', 'flowerp', 'flowerb'][i % 3]); t.size(1.9, .3); w.puff(t, 'leaf', 16); snd(w, 'grow'); flyIn(w, { m: 'larkfly', s: .95, fly: 1, idle: 'float' }, [-3.4, 2.6, -1.3, 1.1, -4.6, 4.3][i], [3.2, 3.6, 4.1, 3.1, 4.3, 4.5][i], -1.2, 1.4); lark(w, .3); },
    done(w) { cheer(w); lark(w, .2); lark(w, 1.1); w.time('gold'); for (let i = 0; i < 9; i++) w.after(.12 * i, () => { const f = w.add({ m: ['flowerp', 'flowerw', 'flowerb'][i % 3], at: [-4.8 + 1.2 * i, i % 2 ? .4 : 3.1], s: 1.4 }); f.pop(); }); }, pause: 2.2 }
};
