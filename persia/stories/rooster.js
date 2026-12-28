// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
export default wrap({
  // he swells with air, then sings; three breaths bring the first light
  1: { quiet: 1, prog(w, p, i, q) { const r = w.get('roo'); r.b.scale.set(1 + .2 * q, 1 + .1 * q, 1 + .2 * q); }, hit(w, i) { const r = w.get('roo'); r.b.scale.setScalar(1); r.b.rotation.x = -.25; w.after(.8, () => { r.b.rotation.x = 0; }); if (i === 2) w.time('dawn'); else w.snd.play('puff'); }, done(w) { w.snd.play('rooster'); }, pause: 2.2 },
  2: { quiet: 1, hit(w, i, t) { w.snd.play('rooster'); const r = w.get('roo'); r.look(t.x, t.z).hop(2); if (!t.lit0) { t.lit0 = 1; const l = w.add({ m: 'lamp', at: [t.x, t.z + 1.4], s: 1.5, glow: '#ffcf70' }); l.pop(); } this.n = (this.n || 0) + 1; if (this.n === 3) w.time('dawn'); }, done(w) { w.time('gold'); }, pause: 1.4 },
  3: { hit(w, i) { const p = w.get(['p1', 'p2', 'p3'][i]); p.sleep(false); p.asleep = false; p.mood('smile').pose('up').hop(2); }, done(w) { w.time('inside'); w.snd.play('rooster'); }, pause: 1.6 },
  5: { quiet: 1, done(w) { const r = w.get('roo'); r.hop(3); w.snd.play('rooster'); }, pause: 2 }
});
