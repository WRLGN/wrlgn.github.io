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
  1: { start(w) { snd(w, 'wind'); }, hit(w, i) { if (i % 3 === 0) snd(w, 'duck'); if (i === 4) w.time('day'); }, done(w) { snd(w, 'duck'); } },
  2: { start(w) { snd(w, 'splash'); }, prog(w, p, i) { const n = it(w, 'kn'); n.y0 ??= n.g.position.y; n.g.position.y = n.y0 + .52 * ((i || 0) + p); if (Math.random() < .05) w.puff(n, 'water', 6); }, hit(w, i) { snd(w, 'splash'); it(w, 'sea').mood('smile'); },
    done(w) { const n = it(w, 'kn'), d = it(w, 'dk'); d.flyTo(n.x, n.g.position.y + 1.45, n.z, 1.2, () => { d.hop(2); snd(w, 'duck'); }); it(w, 'sea').pose('wave'); }, pause: 1.8 },
  3: { hit(w, i, t) { snd(w, t.o.c === '#8a93a0' ? 'hammer' : 'plop'); if (i % 2) { it(w, 'dk').hop(); snd(w, 'duck'); } }, done(w) { const d = it(w, 'dk'), n = it(w, 'ns'); w.after(.5, () => d.flyTo(n.x, 1.75, n.z + .1, .9, () => { d.turn(0).sleep(true); w.puff(d, 'heart', 14); })); w.after(2.2, () => w.time('dusk')); }, pause: 2.2 },
  4: { start(w) { snd(w, 'splash'); w.after(.4, () => snd(w, 'splash')); it(w, 'kn').shake(); }, hit(w, i) { snd(w, 'plop'); }, done(w) { it(w, 'bw').glow('#fff1c4', .8); snd(w, 'light'); snd(w, 'duck'); } },
  5: { hit(w, i, t) { if (t.o.m === 'sunball') { t.glow('#ffd84a', 1.2); w.time('gold'); } else if (t.o.m === 'moonball') t.glow('#eef4ff', .8); else if (t.o.m === 'star') { t.glow('#fff1c4', .8); t.idle = 'flicker'; } else t.idle = 'float'; snd(w, 'light'); },
    done(w) { w.time('day'); const d = it(w, 'dk'), l = it(w, 'ld'); d.flyTo(0, l.g.position.y + 1.5, -.5, 1.4, () => { d.hop(3); snd(w, 'duck'); w.puff(d, 'heart', 20); }); }, pause: 2.2 }
};
