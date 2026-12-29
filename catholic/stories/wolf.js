// Special moments for the Catholic stories. stories.py cuts this into stories/<id>.js: everything above the first "//#" goes into each file.
const it = (w, i) => w.by[i], snd = (w, n, x) => w.snd.play(n, x);
const folk = w => w.things.filter(t => t.cast);
const ring = (w, m, d = 0) => w.after(d, () => snd(w, 'note', ['bell', m]));
const chime = (w, L = [72, 67, 69, 64, 72], gap = .3) => L.forEach((m, i) => ring(w, m, i * gap));
const cheer = (w, L) => { snd(w, 'crowd'); (L || folk(w)).forEach((t, i) => w.after(i * .07, () => { t.mood('smile').pose('up').hop(2); })); };
const swing = (w, t) => w.tw(1.1, u => { t.b.rotation.z = Math.sin(u * 12.6) * .45 * (1 - u); });

export default {
  1: { start(w) { snd(w, 'wolf'); }, hit(w, i) { const h = it(w, 'h' + (i + 1)), p = w.add({ who: ['gub1', 'gub2', 'gub3', 'kid1'][i], at: [h.x * .8, h.z + 1.5], fix: true }); p.pop(); p.mood('oh').shake(); }, done(w) { snd(w, 'wolf'); it(w, 'francis').pose('wave'); } },
  2: { start(w) { snd(w, 'wolf'); }, done(w) { const f = it(w, 'francis'), l = it(w, 'wf'); f.pose('hail'); w.after(.5, () => { l.hop(); l.sleep?.(false); w.puff(l, 'heart', 16); }); snd(w, 'purr'); } },
  3: { hit(w) { it(w, 'francis').pose('hug').mood('smile'); snd(w, 'purr'); }, done(w) { it(w, 'wf').hop(3); it(w, 'francis').pose('up').hop(2); w.puff(it(w, 'wf'), 'heart', 30); } },
  4: { start(w) { ['p1', 'p2', 'p3'].forEach(k => it(w, k).mood('oh')); }, hit(w, i) { snd(w, 'munch'); it(w, ['p1', 'p2', 'p3'][i % 3]).mood('smile').hop(); }, done(w) { snd(w, 'wolf'); cheer(w); } },
  5: { hit(w) { snd(w, 'dog'); }, done(w) { cheer(w); w.puff(it(w, 'wf'), 'heart', 30); } }
};
