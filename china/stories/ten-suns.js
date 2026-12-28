// a sleepy golden crow leaves each sun and flies home
const crow = (w, x, y, z, side = 1) => { const c = w.add({ m: 'goldcrow', at: [0, 0], y: 0, fix: true, fly: true, s: 1, r: side * 60 }); c.g.position.set(x, y, z); w.puff(c, '#ff9a86', 26, { size: .55, speed: 2 }); c.flyTo(side * 9, y + 2.5, z - 2, 2.2, q => w.drop(q)); };
export default {
  2: { hit(w) { const i = this.k = this.d === w.def ? this.k + 1 : 1; this.d = w.def; const f = w.get('f' + Math.min(4, i)); f?.mood('smile').hop(2); }, done(w) { ['f1', 'f2', 'f3', 'f4'].forEach(f => w.get(f).mood('smile')); } },
  4: { hit(w, i) { const t = w.get('target'), p = t.g.position; crow(w, p.x, p.y, p.z, i % 2 ? 1 : -1); const n = w.by['u' + (i + 1)]; if (n && n.g.visible) w.after(.3, () => { p.copy(n.g.position); n.show(false); t.pop(); }); else w.after(.2, () => t.show(false)); },
    done(w) { w.get('target').show(false); let k = 0; for (let i = 1; i < 9; i++) { const u = w.by['u' + i]; if (u && u.g.visible) { k++; w.after(k * .22, () => { const p = u.g.position; crow(w, p.x, p.y, p.z, i % 2 ? 1 : -1); u.show(false); }); } } w.after(1, () => { w.time('gold'); w.get('last').glow('#ffe08a', 1); }); w.get('yi').pose('up').hop(2); }, pause: 1 }
};
