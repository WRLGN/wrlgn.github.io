// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w) { it(w, 'dg').hop(); }, done(w) { snd(w, 'dog'); it(w, 'dg').hop(3); it(w, 'tobias').pose('up'); } },
  2: { hit(w, i) { if (i % 2) snd(w, 'dog'); }, done(w) { it(w, 'raph').mood('smile').pose('wave'); snd(w, 'dog'); } },
  3: { start(w) { snd(w, 'splash'); it(w, 'tobias').mood('oh'); }, prog(w) { it(w, 'tobias').pose('push'); }, hit(w, i) { snd(w, 'splash'); it(w, 'dg').hop(); }, done(w) { it(w, 'tobias').mood('smile').pose('up').hop(2); it(w, 'raph').pose('up'); snd(w, 'dog'); } },
  4: { start(w) { it(w, 'anna').mood('sad'); }, hit(w) { snd(w, 'dog'); }, done(w) { snd(w, 'dog'); cheer(w); } },
  5: { done(w) { const o = it(w, 'tobit'), r = it(w, 'raph'); o.mood('oh').pose('up').hop(2); w.after(.7, () => cheer(w, [it(w, 'tobias'), it(w, 'anna'), it(w, 'sara'), o])); w.after(1.8, () => { r.wear('o_awings', { robe: '#fffaf0', trim: '#f0c84a' }); r.wear('o_halo'); r.pose('up').glow('#ffe9a0', .6); w.puff(r, 'gold', 40); snd(w, 'light'); }); }, pause: 3 }
};
