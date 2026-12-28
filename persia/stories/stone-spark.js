// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
const sparks = (w, t, n = 26) => { const p = t.mid(); p.z += .8; w.puff(p, 'fire', n); w.puff(p, 'gold', n); };
export default wrap({
  2: { hit(w, i, t) { if (t.o.m === 'darksnake') { w.get('hu').mood('oh').hop(); w.snd.play('leaf'); } }, done(w) { w.get('hu').mood('oh').hop(2); } },
  // the snake is well on its way home before the first stone is thrown
  3: { start(w) { const s = w.add({ m: 'darksnake', at: [-.3, 1.7], s: 1, r: 90 }); s.o.stiff = true; s.go(9, 2.4, 2.6, () => s.show(false)); }, hit(w, i, t) { sparks(w, t); w.snd.play('hammer'); t.glow('#ffb45a', .3 + .08 * i); }, done(w) { const t = w.get('fl'); sparks(w, t, 60); w.snd.play('fire'); w.get('hu').mood('smile').pose('up').hop(2); }, pause: 1.8 },
  4: { done(w) { for (const i of ['hu', 'f1', 'k1', 'k2']) w.get(i).pose('up').hop(3); w.snd.play('crowd'); }, pause: 1.6 },
  5: { done(w) { for (const i of ['m1', 'm2', 'm3', 'm4']) w.get(i).idle = 'dance'; w.snd.play('crowd'); }, pause: 2 }
});
