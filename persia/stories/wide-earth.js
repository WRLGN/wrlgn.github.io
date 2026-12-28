// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
export default wrap({
  // the hills begin as little bumps; the ring goes with the finger, and each hill swells as it is stroked
  2: { quiet: 1, start(w) { for (const i of ['h1', 'h2', 'h3']) { const t = w.get(i); t.full = t.s; t.s *= .38; } }, rub(w, t, p) { t.s = t.full * (.38 + .8 * p); const r = w.get('ring'); r.g.position.x += (t.x - r.x) * .12; if (r.g.position.z < t.z + 1.7) r.g.position.z = t.z + 1.9; }, hit(w) { w.snd.play('rise'); }, done(w) { w.frame({ w: 14, h: 7.4, y: 1.9, el: .3 }); }, pause: 1.4 },
  // everything slides outward, and we step back to see how wide it is
  4: { quiet: 1, start(w) { this.X = w.things.filter(t => /^x\d/.test(t.id || '')).map(t => [t, t.x, t.z]); }, prog(w, p) { for (const [t, x, z] of this.X) { const k = 1 + 1.05 * p; t.g.position.set(x * k, w.h(x * k, z * (1 + .35 * p)), z * (1 + .35 * p)); } w.frame({ w: 9 + 6.5 * p, h: 5.2 + 2.6 * p, y: 1.5 + .3 * p, el: .28 }); }, hit(w) { w.snd.play('rise'); }, pause: 1.3 },
  5: { quiet: 1, done(w) { for (const i of ['k1', 'k2']) w.get(i).pose('up').hop(3); w.get('zz').hop(2); } }
});
