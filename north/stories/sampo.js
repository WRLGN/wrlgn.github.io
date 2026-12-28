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
  1: { hit(w, i) { it(w, 'ilma').hop(); snd(w, ['goose', 'cow', 'leaf', 'sheep', 'clunk'][i % 5]); }, done(w) { it(w, 'louhi').pose('point'); it(w, 'ilma').pose('up').mood('smile').hop(2); } },
  2: { start(w) { snd(w, 'fire'); }, hit(w, i) { snd(w, 'fire'); w.puff(it(w, 'fg'), 'fire', 18); it(w, 'ilma').hop(); }, done(w) { it(w, 'fg').glow('#ff9a4a', 1).shake(); it(w, 'ilma').pose('push'); } },
  3: { hit(w, i, t, act) { snd(w, ['clunk', 'splash', 'cow', 'hammer'][i % 4]); w.puff(it(w, 'fg'), 'fire', 24); const L = [['goldboat', .6], ['cow', .8], ['plough', .95]], n = L[i % 3]; if (act) { act.o.m = n[0]; act.o.ms = n[1]; act.o.c = undefined; } }, done(w) { it(w, 'fg').shake(); it(w, 'ilma').pose('one').mood('smile').hop(); } },
  4: { prog(w, p) { if (Math.random() < .12) w.puff(it(w, 'fg'), 'fire', 4); }, hit(w, i, t) { snd(w, 'wind'); snd(w, 'fire'); it(w, 'fg').glow('#ff9a4a', .5 + .25 * i).shake(); w.after(.5, () => { const s = t.x > 0 ? 1 : -1; t.flyTo(s * (2.3 + 1.3 * (i % 2)) * k(w), 3.1 + .8 * (i % 2), -1, .8); }); },
    done(w) { const f = it(w, 'fg'); snd(w, 'rise'); w.after(1, () => { const s = w.add({ m: 'sampo', at: [0, .9], s: .2 }); s.size(1.35, .8); w.puff(s, 'gold', 50); snd(w, 'light'); s.glow('#ffe28a', .7); f.shake(); cheer(w); w.after(1, () => { s.idle = 'spin'; }); }); }, pause: 2.8 },
  5: { start(w) { const s = it(w, 'sm'); s.idle = 'spin'; snd(w, 'clunk'); }, hit(w, i) { if (i % 2) w.puff(it(w, 'sm'), i % 4 === 1 ? 'white' : 'gold', 14); if (i === 3) it(w, 'va').pose('up').hop(2); if (i === 5) it(w, 'vf').pose('up').hop(2); }, done(w) { cheer(w); }, pause: 1.4 }
};
