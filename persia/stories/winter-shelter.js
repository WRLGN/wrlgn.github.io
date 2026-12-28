// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
const flakes = (w, n = 60) => { for (let i = 0; i < n; i++) w.bits.add(new T.Vector3((Math.random() - .5) * 14, 3 + Math.random() * 4, -2 + Math.random() * 4), new T.Vector3(.1, -.7 - Math.random() * .5, 0), { r: 1, g: 1, b: 1 }, .16, 4); };
const snow = { tick(w, t) { if (t - (w.sf || 0) > .35) { w.sf = t; flakes(w, 6); } } };
export default wrap({
  1: { ...snow, quiet: 1, hit(w) { w.snd.play('bump'); }, done(w) { w.get('yima').mood('smile').pose('up'); } },
  2: { ...snow, start(w) { w.lit(w.get('lp')); }, done(w) { w.get('vara').glow('#ffe08a', .8); w.snd.play('door'); }, pause: 1.6 },
  3: { hit(w, i, t) { w.after(.5, () => { t.become('sprout'); t.size(1.15, .5); w.puff(t, 'leaf', 10); }); }, done(w) { w.get('girl').pose('up').hop(2); }, pause: 1.6 },
  4: { hit(w, i, t) { w.lit(t); }, done(w) { w.time('inside'); for (const i of ['girl', 'helper']) w.get(i).pose('up').hop(2); }, pause: 1.4 },
  5: snow
});
