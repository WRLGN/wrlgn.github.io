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
  1: { hit(w, i, t) { const p = it(w, 'pot'), s = w.add({ m: 'star', at: [0, 0], fix: true, s: .7, c: ['#ffc93c', '#ff9db0', '#9fe0ff', '#c9f08a', '#ffb36a'][i % 5] }); s.g.position.copy(t.mid()); s.flyTo(p.x, 1.2, p.z, .6, () => { s.show(false); p.pop(); w.puff(p, 'gold', 14); snd(w, 'plop'); }); it(w, 'an').hop(); }, done(w) { it(w, 'pot').glow('#ffe28a', 1); it(w, 'an').hop(3); } },
  2: { tick(w) { const a = it(w, 'an'), p = it(w, 'pot'); if (!a || !p || p.off) return; p.tx = null; p.g.position.set(a.x - .1, a.g.position.y + .78, a.z); }, start(w) { snd(w, 'owl'); }, hit(w, i) { if (i === 2) it(w, 'kw').hop(2); }, done(w) { it(w, 'an').hop(2); w.after(.6, () => it(w, 'kw').hop(3)); } },
  3: { hit(w, i, t) { const a = it(w, 'an'), kw = it(w, 'kw'); kw.hop(2); if (i < 2) { a.shake(); w.after(.5, () => { snd(w, 'bump'); if (i === 1) w.tw(.7, u => { a.b.rotation.z = .5 * Math.sin(Math.PI * u); }); }); w.after(1.3, () => { t.show(false); w.puff(t, 'dust', 10); const q = it(w, 'q' + (i + 2)); if (q && !q.slot) { q.show(true); q.pop(); } }); } else a.hop(2); },
    done(w) { [1, 2, 3].forEach(i => { const q = it(w, 'q' + i); q.show(i === 3); }); it(w, 'an').hop(3); it(w, 'kw').hop(3); snd(w, 'giggle'); }, pause: 1.6 },
  4: { tick(w) { const a = it(w, 'an'), p = it(w, 'pot'); if (!a || !p || p.off) return; p.tx = null; p.g.position.set(a.x, a.g.position.y + .55, a.z + .6); }, hit(w, i) { it(w, 'an').rise(.52 * (i + 1), .35); it(w, 'kw').hop(); },
    done(w) { const p = it(w, 'pot'), r = it(w, 'rk'); it(w, 'an').turn(0); w.after(3, () => { p.off = true; snd(w, 'whoosh'); p.flyTo(r.x, .9, r.z, .7, () => { p.show(false); snd(w, 'clunk'); snd(w, 'light'); w.puff(p, 'dust', 26); w.puff(p, 'gold', 40); it(w, 'kw').hop(3); ['#ffc93c', '#ff9db0', '#9fe0ff', '#c9f08a', '#ffb36a', '#d9b0ff'].forEach((c, i) => { const s = w.add({ m: 'star', at: [0, 0], fix: true, s: .7, c }); s.g.position.set(r.x, 1, r.z); s.flyTo(r.x + (i - 3.4) * 1.1 * K(w), 2.4 + 1.2 * (i % 2), r.z - 1, 1.1); }); }); }); }, pause: 3.6 },
  5: { hit(w, i) { const k = ['ak1', 'ak3', 'kid1a', 'ak4', 'kid2a', 'ak5']; folk(w).forEach((t, j) => j === i % 6 && t.mood('smile').pose('up').hop(2)); void k; }, done(w) { cheer(w); it(w, 'an').hop(3); it(w, 'kw').hop(3); } }
};
