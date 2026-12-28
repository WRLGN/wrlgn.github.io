// Special moments for the West African stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const D = Math.PI / 180, it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x), K = w => w.portrait ? .6 : 1;
const folk = w => w.things.filter(t => t.cast);
const drum = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['drum', m])), beat = (w, L = [60, 60, 67, 60, 67], g = .17) => L.forEach((m, i) => drum(w, m, i * g));
const pluck = (w, L, g = .16) => L.forEach((m, i) => w.after(i * g, () => snd(w, 'note', ['harp', m])));
const cheer = (w, who) => { snd(w, 'crowd'); beat(w); (who || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const clouds = w => w.things.filter(t => /^c\d$/.test(t.id || ''));
// swap one thing for another in the same place, in a puff
const swap = (w, a, o, puff = 'white', n = 18) => { const p = a.g.position; w.puff(a, puff, n); a.show(false); const t = w.add({ at: [0, 0], fix: true, y: p.y, ...o }); t.g.position.copy(p); t.face = a.face; t.pop(); return t; };
const rain = (w, n = 26) => { for (let i = 0; i < n; i++) w.after(i * .09, () => { const t = w.add({ m: 'raindrop1', at: [0, 0], fix: true, s: .8 }), x = (Math.random() * 10 - 5) * K(w), z = Math.random() * 4 - 1.5; t.g.position.set(x, 5.5, z); t.flyTo(x, 0, z, .7, () => { w.puff(t, 'water', 3); t.show(false); }); }); };
export default {
  1: { hit(w, i) { snd(w, ['clunk', 'leaf', 'hammer', 'water', 'giggle'][i]); }, done(w) { const o = it(w, 'oshu'); o.mood('sad'); w.after(2, () => { o.goTo(9, o.z + .2, 1.1); }); folk(w).forEach(t => t !== o && w.after(3, () => t.mood('oh').look(o.x, o.z))); }, pause: 2.6 },
  2: { hit(w, i) { const p = it(w, 'pd' + (i + 1)); w.after(.3, () => p.size(.01, .8, q => q.show(false))); it(w, 'ade').hop(); snd(w, 'splash'); }, done(w) { it(w, 'ade').pose('hold'); it(w, 'pot').hop(2); } },
  3: { start(w) { it(w, 'ade').sleep(true); }, prog(w, p) { if (Math.random() < .012) snd(w, 'plop'); }, done(w) { it(w, 'ade').sleep(false).mood('oh').hop(); const o = w.add({ who: 'oshu', at: [5.6, -.4], r: -40 }); o.mood('sad'); o.pop(); it(w, 'ade').look(o.x, o.z); }, pause: 1.8 },
  4: { hit(w, i, t) { t.pose('hold'); t.o.live = 1; w.tw(.9, u => { t.b.rotation.x = .38 * Math.sin(Math.PI * u); }); }, done(w) { const o = it(w, 'oshu'); w.after(2.2, () => { o.mood('smile').pose('hug'); w.puff(o, 'gold', 30); snd(w, 'light'); folk(w).forEach(t => t !== o && t.mood('smile').hop(2)); }); }, pause: 2 },
  5: { hit(w, i, t) { if (t.wet) return; t.wet = 1; t.become('fullwater'); t.glow('#bfeaff', .7); w.puff(t, 'water', 34); it(w, 'oshu').hop(); const f = w.add({ m: 'fish' + (i % 3 + 1), at: [0, 0], fix: true, s: .8 }); f.g.position.set(t.x, .15, t.z); f.hop(3); },
    done(w) { [1, 2, 3, 4].forEach(k => { const t = it(w, 'w' + k); if (!t.wet) { t.wet = 1; t.become('fullwater'); w.puff(t, 'water', 20); } t.size(1.75, 1); }); snd(w, 'splash'); w.snd.around(.35, 0, .6); cheer(w); w.puff(it(w, 'oshu'), 'gold', 40); }, pause: 2 }
};
