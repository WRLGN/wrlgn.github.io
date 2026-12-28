// gulls come down when the hand is open and still; keep away when it is not
const P = [[-1.7, 1.2], [1.8, 1.1], [-1.4, 2.8], [1.5, 2.7], [-2.9, 2], [3, 1.9]], S = [[-2, .6], [2, .6], [-3.2, -.2], [3.2, -.2], [-1.1, .9], [1.2, .9]]; let down = 0;
const land = (w, i, at, y) => { const g = w.get('g' + i), p = w.spot(...at); g.idle = null; g.fast = 9; g.face = Math.atan2(-p.x, 1); g.flyTo(p.x, y, p.z, 1.1, () => { g.wg.forEach(q => { q.visible = false; }); g.become('gull'); g.hop(); }); w.snd.play('flap'); };
export default {
  2: { tick(w) { const a = w.get('bo').g, b = w.get('sa'); b.g.position.set(a.position.x, .25, a.position.z); b.face = a.rotation.y; } },
  3: { start() { down = 0; }, prog(w, p) { while (down < 6 && p * 6.2 > down + .8) { land(w, down, P[down], -.12); down++; } }, done(w) { while (down < 6) { land(w, down, P[down], -.12); down++; } w.get('sa').mood('smile').pose('up'); } },
  4: { hit(w, i, t) { w.snd.play('flap'); t.turn(t.face * 57.3 + 120); }, tick(w, t) { for (let i = 0; i < 6; i++) { const g = w.get('g' + i); g.b.position.x = .35 * Math.sin(t * .9 + i * 1.7); } } },
  5: { start() { down = 0; }, hit(w) { for (let k = 0; k < 2 && down < 6; k++, down++) { const p = w.spot(...S[down]); land(w, down, S[down], .3); } }, done(w) { while (down < 6) { const p = w.spot(...S[down]); land(w, down, S[down], .3); down++; } w.get('sa').pose('up'); } }
};
