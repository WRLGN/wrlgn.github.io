// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
export default wrap({
  2: { quiet: 1, done(w) { const e = w.get('ed'); e.size(1.3, .6); w.puff(e, 'gold', 16); w.get('gi').pose('up').hop(2); w.get('he').pose('up').hop(2); } },
  4: { hit(w, i, t) { if (i === 0) w.snd.play('splash'); }, done(w) { w.get('gr').pose('hug').hop(2); w.get('gi').pose('up').hop(2); }, pause: 1.4 },
  5: { done(w) { w.snd.play('crowd'); for (let k = 0; k < 5; k++) w.after(k * .3, () => w.puff(new T.Vector3(-4 + 2 * k, 3.4, -.5), k % 2 ? 'heart' : 'gold', 16)); }, pause: 2.4 }
});
