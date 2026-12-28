const R = [['pig', .95], ['dog', .95], ['rooster', .95], ['monkey', 1], ['goat', .8], ['horse', .7], ['snake', 1.35], ['tiger', .85]];
export default {
  2: { tick(w) { const o = w.by.ox, r = w.by.rat; if (o && r) { r.g.position.set(o.g.position.x - .1, o.g.position.y + (o.b.position.y || 0) + 1.42, o.g.position.z); r.face = o.face; } },
    hit(w, i) { const [m, s] = R[i % 8], q = w.add({ m, at: [0, 0], fix: true, y: -.35, s, r: 90, idle: 'bob' }), x = w.portrait ? 4.5 : 8; q.g.position.set(x, -.35, -4.4); w.tw(3.6, u => { q.g.position.x = x - 2 * x * u - 1; }, () => w.drop(q)); },
    done(w) { const r = w.get('rat'); r.size(r.s * 1.5, .4); r.hop(3); w.puff(r, 'gold', 20); } },
  3: { prog(w, p) { const x = w.spot(-3.6 + 7.2 * p, 1); for (const k of ['log', 'rab']) w.get(k).g.position.x = x.x; }, hit(w) { w.get('rab').hop(); }, done(w) { const r = w.get('rab'), q = w.spot(5.1, .6); r.flyTo(q.x, w.portrait ? .9 : 1, q.z, .8, t => { t.hop(3); t.turn(-30); w.puff(t, 'heart', 14); }); w.get('dra').hop(2); }, pause: .8 },
  4: { done(w) { const I = ['raft', 'g', 'mk', 'ro'].map(k => w.get(k)); w.after(.8, () => { I.forEach(t => { t.idle = 'bob'; t.t0 = 0; w.tw(2.2, u => { t.g.position.z += .02 * u; }); }); I.slice(1).forEach(t => t.hop(2)); w.puff(I[0], 'water', 24); }); }, pause: .8 },
  5: { done(w) { for (let i = 0; i < 12; i++) w.after(i * .07, () => { const t = w.get('z' + i); t.hop(2); w.puff(t, ['gold', 'heart', 'petal'][i % 3], 8); }); w.get('jade').hop(); } }
};
