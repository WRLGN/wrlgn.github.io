// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { start(w) { snd(w, 'wind'); }, hit(w, i) { snd(w, i % 2 ? 'steps' : 'wind'); }, done(w) { it(w, 'martin').mood('oh'); } },
  2: { start(w) { snd(w, 'wind'); it(w, 'cold').shake(); }, hit(w) { it(w, 'martin').pose('up'); snd(w, 'rub'); it(w, 'cold').shake(); }, done(w) { const c = it(w, 'cold'); c.wear('o_mantle', { mantle: '#c8323a' }); c.mood('smile').pose('hug').hop(2); w.puff(c, 'heart', 24); it(w, 'martin').mood('smile').pose('hug'); it(w, 'p1').mood('sad'); it(w, 'p2').mood('sad'); }, pause: 1.6 },
  3: { hit(w) { it(w, 'hc').hop(); }, done(w) { it(w, 'hc').glow('#ffd98a', 1.2); w.puff(it(w, 'hc'), 'gold', 40); snd(w, 'light'); } },
  4: { start(w) { snd(w, 'goose'); }, done(w) { snd(w, 'goose'); it(w, 'mo')?.mood('oh').pose('up'); ['p1', 'p2'].forEach(k => it(w, k).mood('smile').pose('up').hop(2)); snd(w, 'crowd'); } },
  5: { start(w) { ['k1', 'k2', 'k3', 'k4'].forEach((k, i) => it(w, k).glow(['#ffb45a', '#ffd06a', '#ff9f6a', '#ffe08a'][i], .35)); }, hit(w, i) { [67, 69, 71, 72, 74].slice(i, i + 3).forEach((m, k) => ring(w, m, k * .2)); }, done(w) { w.time('night'); cheer(w); chime(w); } }
};
