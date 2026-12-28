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
  1: { hit(w, i, t) { snd(w, 'clunk'); snd(w, 'leaf'); const v = it(w, 'vain'); v.look(t.x, t.z); v.hop(); w.after(1.6, () => t.size(.01, .5, q => q.show(false))); }, done(w) { const v = it(w, 'vain'); v.look(it(w, 'bi').x, -1.6); w.puff(it(w, 'bi'), 'leaf', 26); } },
  2: { start(w) { snd(w, 'flap'); }, hit(w, i, t) { const e = it(w, 'eg'); e.look(t.x, t.z); e.hop(2); w.add({ m: 'flame', at: [t.o.at[0], t.o.at[1]], s: 1.1, idle: 'flicker', glow: '#ffb45a' }); snd(w, 'fire'); }, done(w) { w.after(1.2, () => { w.things.filter(t => /flame|firewood/.test(t.o.m || '')).forEach(t => { w.puff(t, 'dust', 14); t.size(.01, .6, q => q.show(false)); }); snd(w, 'wind'); it(w, 'eg').hop(2); }); }, pause: 1.8 },
  3: { hit(w, i, t) { const v = it(w, 'vain'); for (let q = 0; q < 3; q++) { const s = w.add({ m: 'grainseed', at: [0, 0], fix: true, y: 0, s: .75, c: '#f0c45a' }); const x = v.x + (q - 1) * .42, z = v.z + .35 + .2 * (q % 2); s.g.position.set(x, w.h(x, z), z); s.pop(); } snd(w, 'plop'); } },
  4: { rub(w, t, p) { if (Math.random() < .35) { w.puff(t, 'water', 5); if (Math.random() < .3) snd(w, 'water'); } }, hit(w, i) { snd(w, 'splash'); }, done(w) { const L = w.things.filter(t => /^b\d/.test(t.id || '')); L.forEach((t, i) => w.after(.2 + i * .15, () => { t.show(true); t.s = .1; t.size(1.3, 1.1); })); snd(w, 'grow'); w.after(1.4, () => { w.time('day'); it(w, 'vain').pose('up').mood('smile').hop(2); }); }, pause: 2.4 },
  5: { start(w) { cuckoo(w, .3); }, hit(w, i) { cuckoo(w); it(w, 'vain').hop(); }, done(w) { cuckoo(w, .2); cuckoo(w, 1.2); const b = it(w, 'bi'); ['n1', 'n2', 'n3', 'n4'].forEach((n, i) => w.after(.3 * i, () => { const t = it(w, n); t.flyTo(b.x + (-1.35 + .9 * i) * k(w), 2.5 + .8 * (i % 2), b.z + .9, .9); snd(w, 'flap'); })); }, pause: 2.2 }
};
