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
  1: { start(w) { snd(w, 'cat'); }, hit(w, i, t) { t.mood('smile'); if (i === 2) { snd(w, 'cat'); it(w, 'ct').hop(); } snd(w, 'steps'); }, done(w) { const d = it(w, 'd2'); ['d1', 'd3', 'd4'].forEach(n => it(w, n).show(false)); d.show(true).pop(); d.goTo(.9 * k(w), .4, 1.8, () => { d.turn(0).pose('wave').mood('smile').hop(2); }); }, pause: 1.6 },
  2: { rub(w) { if (Math.random() < .1) { snd(w, 'plop'); w.puff(it(w, 'pt'), 'white', 4); } }, done(w) { const d0 = it(w, 'kida'), g = it(w, 'gran'); w.after(2.6, () => { [d0, g].forEach(t => t.goTo(t.x > 0 ? 9 : -9, t.z, 2.4, () => t.show(false))); snd(w, 'steps'); w.time('night'); }); w.after(5, () => { const d = w.add({ id: 'dd', who: 'dom', at: [-1.9, .4], r: 60, s: 1 }); d.pop(); d.mood('smile'); snd(w, 'steps'); w.after(1, () => { snd(w, 'munch'); d.hop(2); }); }); }, pause: 4 },
  3: { hit(w, i) { snd(w, 'fire'); w.puff(it(w, 'pt'), 'fire', 10); }, done(w) { const p = it(w, 'pt'), g = it(w, 'gran'); w.things.filter(t => /^e\d/.test(t.id || '')).forEach(t => t.show(false)); const n = w.add({ m: 'napkin', at: [0, 0], fix: true, y: 0, s: 1.0 }); n.g.position.set(p.x, p.g.position.y + 2.2, p.z); n.flyTo(p.x, p.g.position.y + 1.12, p.z, .6, () => snd(w, 'leaf')); w.after(1.2, () => { g.pose('hug').mood('smile').hop(); }); }, pause: 1.8 },
  4: { start(w) { snd(w, 'cat'); }, hit(w, i) { snd(w, 'steps'); if (i === 2) snd(w, 'cat'); }, done(w) { ['mama', 'papa'].forEach(n => it(w, n).mood('smile').hop(2)); it(w, 'papa').pose('wave'); snd(w, 'door'); it(w, 'hs').glow('#ffd27a', .35); } },
  5: { hit(w, i, t) { t.flyTo(t.x, 1, t.z, .22, () => t.flyTo(t.x, .05, t.z, .3)); const g = it(w, 'gran'); g.look(t.x, t.z); g.pose('up').hop(); }, done(w) { const p = it(w, 'pe'); w.after(4.6, () => { snd(w, 'fire'); p.glow('#ffb45a', .8); w.puff(p, 'fire', 40); it(w, 'gran').turn(0).pose('up').mood('smile'); }); w.after(7.4, () => { const d = w.add({ id: 'dd', who: 'dom', at: [1.7, -1.3], r: 20 }); d.pop(); d.pose('wave').hop(2); tune(w, [60, 64, 67, 64, 60], .25); it(w, 'kida').hop(2); }); }, pause: 4 }
};
