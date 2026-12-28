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
  1: { start(w) { it(w, 'mo').glow('#eef4ff', .8); it(w, 'su').glow('#ffd84a', 1); }, prog(w, p) { if (Math.random() < .1) harp(w, 62 + [0, 3, 5, 7, 10, 12][Math.random() * 6 | 0]); }, hit(w, i) { const m = it(w, 'mo'), s = it(w, 'su'), b = it(w, 'bi'), f = it(w, 'fr'), q = [.35, .7, 1][i]; if (!m.p0) { m.p0 = m.g.position.clone(); s.p0 = s.g.position.clone(); } const go = (t, c, y) => t.flyTo(t.p0.x + (c.x - t.p0.x) * q, t.p0.y + (y - t.p0.y) * q, t.p0.z + (c.z + 1 - t.p0.z) * q, 1); go(m, b, 2.7); go(s, f, 2.7); },
    done(w) { tune(w, [62, 65, 69, 74], .2); w.after(1.8, () => { const l = w.add({ id: 'lo', who: 'louhi', at: [5.6, .6], r: -60 }); l.go(4.7, .6, 1.4, () => { l.mood('stern'); l.pose('point'); }); snd(w, 'steps'); }); }, pause: 2.8 },
  2: { start(w) { snd(w, 'owl'); }, hit(w, i) { if (i === 3) { it(w, 'va').mood('smile'); it(w, 'vf').mood('smile').hop(); } }, done(w) { snd(w, 'owl'); folk(w).forEach(t => t.hop()); } },
  3: { start(w) { snd(w, 'hammer'); }, rub(w) { if (Math.random() < .06) snd(w, 'sparkle'); }, hit(w, i, t) { t.hop(); it(w, i ? 'ilma' : 'vain').pose('up').hop(); }, done(w) { const a = it(w, 'gm'), b = it(w, 'ss'); w.after(.8, () => { a.rise(2.6, 1); b.rise(2.6, 1); snd(w, 'rise'); }); w.after(2.6, () => { [a, b].forEach(t => { t.glow(null); t.shake(); }); w.time('night'); snd(w, 'clunk'); folk(w).forEach(t => t.mood('sad').pose('rest')); }); }, pause: 3 },
  4: { hit(w, i, t) { const v = it(w, 'vain'); v.look(t.x, t.z); v.pose('point').hop(); }, done(w) { ['c1', 'c4'].forEach((n, i) => { const c = it(w, n); c.glow(i ? '#ffd84a' : '#eef4ff', 1.2); c.shake(); }); snd(w, 'bump'); it(w, 'vain').pose('push'); } },
  5: { hit(w, i) { it(w, 'ilma').pose(i % 2 ? 'up' : 'push'); w.puff(it(w, 'an'), 'fire', 10); if (i % 2 === 0) { const a = it(w, 'an'), q = w.add({ m: 'key', at: [0, 0], fix: true, y: 0, s: 1.1 }); const x = (-1.6 + .8 * (i >> 1)) * k(w); q.g.position.copy(a.g.position); q.flyTo(x, .1, 2.6, .5); } },
    done(w) { const e = it(w, 'eg'); w.after(.2, () => { e.show(true).pop(); snd(w, 'flap'); e.hop(); it(w, 'ilma').pose('one').look(e.x, e.z); }); w.after(5.4, () => { snd(w, 'whoosh'); snd(w, 'flap'); e.shake(); e.flyTo(6 * k(w), 4.5, -2.6, .9, () => e.show(false)); it(w, 'ilma').mood('smile').hop(2); }); }, pause: 3.2 },
  6: { start(w) { snd(w, 'dove'); it(w, 'dv').hop(2); }, hit(w, i, t) { if (t.o.m === 'sunball') { t.glow('#ffd84a', 1.3); w.time('dawn'); snd(w, 'light'); w.puff(t, 'gold', 40); cheer(w); } else { t.glow('#eef4ff', .8); if (t.o.m === 'star') t.idle = 'flicker'; } },
    done(w) { w.time('day'); const s = w.things.find(t => t.o.m === 'sunball'); s?.glow('#ffd84a', 1.3); cheer(w); cuckoo(w, .8); cuckoo(w, 1.8); snd(w, 'dove'); }, pause: 2 }
};
