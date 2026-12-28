const cup = (w, i) => { const c = w.get('c' + i), j = w.get('jug'), s = i < 2 ? 1 : -1; j.flyTo(c.x + .42 * s, c.g.position.y + .5, c.z, .45); j.lean = .95 * s; };
export default {
  1: { hit(w, i) { w.get('s1').hop(); if (i < 4) return; ['baucis', 'philemon'].forEach(k => { const p = w.get(k); p.show(true); p.pop(); p.pose('wave'); }); }, done(w) { w.puff(w.get('hut'), 'heart', 20); w.get('s1').hop(2); w.get('s2').hop(2); } },
  2: { hit(w, i, t, a) { w.get(a.count % 2 ? 's1' : 's2').hop(); } },
  3: { before(w) { cup(w, 0); }, tick(w) { const j = w.get('jug'); j.b.rotation.z += ((j.lean || 0) - j.b.rotation.z) * .08; }, hit(w, i) { const c = w.get('c' + i); const l = w.add({ m: 'winetop', at: [0, 0], y: 0, s: 1.25, fix: true }); l.g.position.set(c.x, c.g.position.y + .29, c.z); if (i < 3 && w.by['c' + (i + 1)]) w.after(.2, () => cup(w, i + 1)); w.get('philemon').mood('oh').hop(); },
    done(w) { const j = w.get('jug'); j.lean = 0; j.glow('#ffe08a', 1.2); ['s1', 's2'].forEach(k => { w.get(k).glow('#ffe9a0', 1.2); w.get(k).pose('hail'); }); w.get('baucis').mood('oh'); }, pause: 1.4 },
  4: { hit(w) { w.get('baucis').hop(); w.get('philemon').hop(); }, done(w) { w.get('s1').hop(2); w.get('s2').hop(2); w.puff(w.get('s1'), 'heart', 14); } },
  5: { hit(w, i, t) { const o = w.add({ m: i ? 'treelinden' : 'treeoak', at: [0, 0], y: 0, s: .2, fix: true }); o.g.position.set(t.x, 0, t.z - .1); w.puff(t, 'leaf', 24); t.show(false); o.size(1.12, 1.2); }, done(w) { const g = w.get('goose'); w.after(1, () => { g.hop(3); w.puff(g, 'heart', 14); }); }, pause: 1.6 }
};
