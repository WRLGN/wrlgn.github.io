// Special moments for the Celtic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const D = Math.PI / 180, it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const harp = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['harp', m]));
const tune = (w, L, gap = .28) => L.forEach((m, i) => harp(w, m, i * gap));
const cheer = (w, who) => { snd(w, 'crowd'); (who || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
// swap one thing for another in the same place, in a puff
const swap = (w, a, o, puff = 'white', n = 18) => { const p = a.g.position; w.puff(a, puff, n); a.show(false); const t = w.add({ at: [0, 0], fix: true, y: p.y, ...o }); t.g.position.copy(p); t.face = a.face; t.pop(); return t; };
// a child becomes a swan, and settles on the water
const lake = (w, t, i) => { const s = swap(w, t, { m: 'lirswan', s: [1.35, 1.2, 1.05, 1][i] }); s.flyTo(s.x, -.28 - .42 * [1.35, 1.2, 1.05, 1][i], 2 * (w.portrait ? 1.35 : 1), .8, () => snd(w, 'splash')); return s; };
export default {
  1: { start(w) { snd(w, 'dog'); }, hit(w, i) { snd(w, 'steps'); if (i === 2) snd(w, 'dog'); }, done(w) { const o = it(w, 'oisin'), n = it(w, 'ni'); o.mood('smile'); o.goTo(n.x + .9, n.z - .2, 2.6, () => { o.show(false); const r = swap(w, n, { m: 'ridetwo', s: 1.05 }, 'gold'); r.face = 60 * D; r.hop(); }); it(w, 'finnb').pose('wave'); }, pause: 2 },
  2: { start(w, g) { g.cs = [-6, 3, 12].map((x, i) => { const t = w.add({ m: 'wavecastle', at: [0, 0], fix: true, y: -.1, s: 1.5 + .25 * i, c: ['#ff9db0', '#ffc93c', '#8fc0ff'][i] }); t.g.position.set(x, -.1, -8 - i); return t; }); }, tick(w, t, g) { const a = g.act; const dt = Math.min(.05, t - (g.tt ?? t)); g.tt = t; if (a && a.dist != null) (g.cs || []).forEach(c => { c.g.position.x -= .8 * dt; if (c.g.position.x < -13) c.g.position.x = 14; }); }, hit(w, i) { if (i === 3) w.time('dusk'); if (i === 5) w.time('gold'); snd(w, 'splash'); } },
  3: { hit(w, i) { tune(w, [62, 66, 69].map(m => m + [0, 2, 5, 7][i % 4]), .1); }, done(w) { folk(w).forEach((t, i) => w.after(i * .1, () => t.pose('up').hop(3))); snd(w, 'crowd'); w.things.filter(t => /^b\d/.test(t.id || '')).forEach(t => w.puff(t, 'heart', 20)); } },
  4: { start(w) { snd(w, 'wind'); }, hit(w, i) { snd(w, i % 2 ? 'wind' : 'leaf'); }, done(w) { it(w, 'hs').shake(); snd(w, 'wind'); w.time('dusk'); } },
  5: { before(w) { const h = it(w, 'hs'); h.become('horsetack'); const p = w.spot(-1, .9); w.puff(h, 'dust', 14); it(w, 'oi') || w.add({ id: 'oi', who: 'oisin', at: [-1, .9], r: 60 }).hop(); void p; }, prog(w) { it(w, 'oi')?.pose('push'); },
    done(w) { const o = it(w, 'oi'); if (!o) return; o.show(false); w.puff(o, 'white', 40); snd(w, 'whoosh'); const n = w.add({ id: 'old', who: 'oisinold', at: [-1, .9], r: 40 }); n.pop(); n.mood('oh'); const p = it(w, 'patrick'); w.after(1.1, () => { p.go(.9, -.3, 2.6, () => { p.look(n.x, n.z); p.pose('hug'); n.mood('smile'); const f = it(w, 'fw'); f.show(true); f.pop(); w.add({ m: 'flame', at: [2.8, -.6], idle: 'flicker', glow: true }); snd(w, 'fire'); }); }); }, pause: 3 }
};
