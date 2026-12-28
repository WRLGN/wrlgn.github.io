// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
export default wrap({
  1: { hit(w, i, t) { t.glow('#ffffff', .8); }, pause: 1 },
  2: { quiet: 1, start(w) { w.get('si').fast = 3.2; }, hit(w) { w.snd.play('sparkle'); } },
  // Zal and two chicks ride in the nest and open their mouths for the fruit
  3: { quiet: 1, start(w) { const n = w.get('ne'); this.R = [['simchick', -.55, .1, .95], ['babyzal', 0, -.1, 1.05], ['simchick', .55, .1, .95]].map(([m, x, z, s]) => { const t = w.add({ m, at: [0, 0], s, y: 0, fix: true }); t.dx = x; t.dz = z; return t; }); this.n = n; }, tick(w) { const n = this.n; if (!n || !this.R) return; for (const t of this.R) t.g.position.set(n.x + t.dx * n.s, n.g.position.y + .22 * n.s, n.z + t.dz); }, hit(w, i) { const t = this.R[i % 3]; t.hop(); w.snd.play(i % 2 ? 'munch' : 'bird'); }, done(w) { this.R.forEach(t => t.hop(3)); w.snd.play('bird'); }, pause: 1.4 },
  4: { done(w) { w.get('sa').mood('smile').pose('hug'); const z = w.get('za'); z.pose('hug'); z.hop(2); w.puff(z, 'heart', 24); }, pause: 2 },
  5: { quiet: 1, done(w) { const s = w.get('si'); w.get('sa').mood('smile'); w.after(.8, () => { s.show(false); const f = w.add({ m: 'simurghfly', fly: true, at: [s.x, s.z], y: 1.6, s: .85, r: 60 }); f.fast = 3.4; w.snd.play('whoosh'); f.flyTo(5.6, 6.4, -6, 3.4); }); }, pause: 3.4 }
});
