// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w, i) { const p = it(w, 'p' + Math.min(3, i + 1)); if (i < 3) p.shake(); }, done(w) { it(w, 'anth').pose('wave'); snd(w, 'splash'); } },
  2: { hit(w) { it(w, 'anth').mood('smile').hop(); }, done(w) { for (let i = 0; i < 5; i++) it(w, 'f' + (i + 1)).show(true).hop(2); snd(w, 'splash'); } },
  3: { hit(w) { snd(w, 'splash'); }, done(w) { it(w, 'anth').pose('up').hop(2); } },
  4: { done(w) { w.things.filter(t => /^f\d/.test(t.id || '')).forEach((t, i) => w.after(i * .12, () => { w.puff(t, 'water', 8); })); it(w, 'anth').mood('smile').pose('up'); } },
  5: { hit(w, i) { if (i % 2) snd(w, 'splash'); }, done(w) { ['f1', 'f2'].forEach((k, i) => { const f = it(w, k); f.hop(2); w.after(1, () => { f.goTo(f.x + (i ? 5 : -5), 5, 2.4); snd(w, 'splash'); }); }); it(w, 'anth').pose('wave'); } }
};
