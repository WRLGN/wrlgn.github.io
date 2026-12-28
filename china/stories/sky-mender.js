export default {
  3: { hit(w, i) { const s = w.get('s' + i), p = w.get('pot'); if (!s) return; s.flyTo(p.x, 2.4, p.z, .7, t => { t.show(false); w.puff(t, ['water', 'fire', 'gold', 'white', 'purple'][i], 18); p.pop(); }); }, done(w) { w.after(.6, () => w.get('pot').glow('#ffe9a0', 1.2)); for (let i = 0; i < 5; i++) w.after(.7 + i * .16, () => w.get('s' + i)?.show(false)); } },
  4: { done(w) { w.after(.5, () => { w.get('hole').show(false); w.time('day'); w.puff(w.get('p1'), 'gold', 40, { speed: 3 }); ['kid1', 'kid2'].forEach(k => w.get(k).pose('up').mood('smile').hop(3)); }); for (let i = 0; i < 5; i++) w.after(1.6 + i * .1, () => w.get('p' + i).glow('#fff0b8', .8)); }, pause: 1.2 },
  5: { done(w) { const m = w.waterM; if (m) { const a = m.position.y; w.tw(2, u => { m.position.y = a - .55 * u; }); } ['kid1', 'kid3'].forEach(k => w.get(k).pose('up').hop(2)); }, pause: .8 }
};
