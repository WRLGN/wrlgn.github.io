// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { hit(w) { it(w, 'mum').hop(); }, done(w) { cheer(w); it(w, 'bc').glow('#ffb45a', .4); } },
  2: { done(w) { const t = it(w, 'teen'); t.pose('up').mood('smile').glow('#ffb45a', .4).hop(2); snd(w, 'fire'); w.puff(t, 'fire', 40); } },
  3: { done(w) { const g = it(w, 'girlc'); g.mood('smile').pose('pray').hop(2); chime(w); it(w, 'al').glow('#ffe9b0', .35); } },
  4: { done(w) { const k = it(w, 'kd'); k.mood('smile').pose('up').hop(3); it(w, 'ht').glow('#ff9fb8', .5); w.puff(it(w, 'ht'), 'heart', 50); it(w, 'priest').pose('wave'); } },
  5: { done(w) { ['bride', 'groom'].forEach(k => it(w, k).mood('smile').pose('hug')); cheer(w, [it(w, 'p1'), it(w, 'p2')]); w.puff(it(w, 'bride'), 'petal', 60); chime(w, [72, 76, 79, 84, 79, 84], .2); } },
  6: { done(w) { chime(w, [72, 74, 76, 77, 79, 81, 83, 84], .12); } }
};
