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
  1: { hit(w, i) { snd(w, 'steps'); }, done(w) { const a = it(w, 'sj'), b = it(w, 'sv'); snd(w, 'bump'); snd(w, 'clunk'); a.shake(); b.shake(); w.puff(b, 'dust', 26); snd(w, 'deer'); }, pause: 1.2 },
  2: { start(w) { w.after(.4, () => it(w, 'jouk').hop()); }, hit(w, i) { it(w, 'jouk').pose(i % 2 ? 'up' : 'point').hop(); if (i === 2) snd(w, 'splash'); }, done(w) { it(w, 'vain').mood('smile').pose('one'); it(w, 'jouk').mood('stern').shake(); } },
  3: { start(w) { snd(w, 'wind'); it(w, 'vain').pose('up'); }, hit(w, i) { const ch = (n, m, c, s, puff) => { const t = it(w, n); if (t.ch) return; t.ch = 1; t.become(m, c); if (s) t.size(s, .3); w.puff(t, puff, 28); snd(w, 'whoosh'); };
      const a = () => ch('m1', 'bush', undefined, 1.5, 'leaf'), b = () => { ch('m2', 'rainbow', undefined, .55, 'gold'); it(w, 'm2').rise(1.2, .6); }, c = () => { ch('m3', 'stone', undefined, 1.5, 'dust'); ch('m4', 'greyhorse', undefined, 1, 'dust'); };
      if (i === 0) a(); if (i === 1) b(); if (i === 2) { a(); b(); c(); } it(w, 'jouk').mood('oh').shake(); snd(w, 'thunder'); },
    done(w) { for (let i = 0; i < 6; i++) w.after(.2 * i, () => { const s = w.add({ m: 'star', at: [0, 0], fix: true, y: 0, s: .8, glow: true, idle: 'flicker' }); s.g.position.set((-2.5 + i) * k(w), 3.7 + .25 * Math.sin(i * 2), -2); s.pop(); snd(w, 'sparkle'); }); it(w, 'jouk').mood('oh').pose('up'); }, pause: 1.8 },
  4: { start(w) { snd(w, 'plop'); w.after(.6, () => snd(w, 'plop')); }, prog(w, p, i) { const j = it(w, 'jouk'); j.g.position.y = -1.0 + .2 * p + .16 * (i || 0); }, hit(w, i) { snd(w, 'plop'); it(w, ['g1', 'g2', 'vain'][i] || 'vain').shake(); },
    done(w) { const j = it(w, 'jouk'), v = it(w, 'vain'); v.pose('up').mood('smile'); tune(w, [81, 77, 74, 69, 65, 62], .14); w.after(.9, () => { snd(w, 'splash'); w.puff(j, 'water', 30); j.o.y = undefined; j.flyTo(1.2 * k(w), w.h(1.2 * k(w), 1.9), 1.9, .7, () => { j.mood('smile').pose('rest').hop(); }); }); }, pause: 2.2 },
  5: { start(w) { it(w, 'jouk').shake(); snd(w, 'dog'); }, done(w) { const j = it(w, 'jouk'); j.pose('wave').mood('smile').hop(2); it(w, 'vain').pose('wave'); it(w, 'dg').hop(2); snd(w, 'dog'); }, pause: 1.4 }
};
