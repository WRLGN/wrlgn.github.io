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
  1: { start(w) { snd(w, 'splash'); }, hit(w, i) { snd(w, 'splash'); }, done(w) { const b = it(w, 'bo'); w.after(.8, () => { b.shake(); snd(w, 'bump'); w.puff(b, 'water', 30); }); }, pause: 1.6 },
  2: { start(w) { snd(w, 'splash'); }, prog(w, p, i) { const t = it(w, 'pk'); t.y0 ??= t.g.position.y; t.g.position.y = t.y0 + .3 * ((i || 0) + p); if (Math.random() < .08) w.puff(t, 'water', 6); }, hit(w) { snd(w, 'splash'); it(w, 'bo').shake(); }, done(w) { const p = it(w, 'pk'); snd(w, 'whoosh'); p.flyTo(p.x, 2.2, p.z - .8, .8, () => { snd(w, 'splash'); w.puff(p, 'water', 50); p.hop(2); }); }, pause: 1.8 },
  3: { hit(w, i, t) { if (t.o.key === 's') harp(w, 62 + [0, 3, 7, 12][i >> 1 & 3]); it(w, 'vain').hop(); }, done(w) { tune(w, [62, 65, 69, 74], .15); it(w, 'hp').pop(); w.puff(it(w, 'hp'), 'gold', 40); cheer(w); }, pause: 1.6 },
  4: { start(w) { it(w, 've').pose('up'); snd(w, 'door'); w.after(.8, () => it(w, 've').mood('oh').hop()); }, hit(w, i) { if (i === 0) it(w, 've').mood('oh').shake(); if (i === 1) it(w, 'va').hop(); if (i === 2) cheer(w); }, done(w) { const v = it(w, 'vain'); v.pose('hold').mood('smile'); tune(w, [62, 65, 69, 74, 72, 69, 65, 62], .3); w.after(1.2, () => folk(w).forEach(t => t.mood('smile'))); }, pause: 1.8 },
  5: { start(w) { tune(w, [62, 65, 69, 74, 72, 69, 65, 62, 60, 62], .32); }, hit(w, i) { tune(w, [62, 65, 69].map(m => m + i), .12); it(w, 'vain').mood('smile'); },
    done(w) { const v = it(w, 'vain'); tune(w, [62, 65, 69, 74, 77, 74, 69, 65, 62], .34); flyIn(w, { m: 'bird3', s: .8, fly: 1 }, 0, 2.02, v.z, 1.4, () => snd(w, 'bird')); w.after(6.2, () => { for (let i = 0; i < 6; i++) w.after(.25 * i, () => { const p = w.add({ m: 'pearl', at: [0, 0], fix: true, y: 0, s: .8 }); p.g.position.set(v.x + (i % 2 ? .25 : -.25), 1.6, v.z + .3); const x = (-1.5 + .6 * i) * k(w); p.flyTo(x, .12, .7, .7, () => { p.glow('#6fb0ff', .6); snd(w, 'plop'); }); }); }); }, pause: 3 }
};
