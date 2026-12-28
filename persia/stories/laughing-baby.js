// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
// a warm light in the door and the windows
const panes = (w, x, z, k) => { for (const [dx, y, sx, sy] of [[0, .01, .52, .95], [-.55, 1.42, .3, .3], [.55, 1.42, .3, .3]]) { const p = w.add({ m: 'lightpane', at: [x + dx * k, z], y: y * k, s: 1, fix: true, glow: '#ffd070', glowS: dx ? .7 : 1.3 }); p.mesh.scale.set(sx * k, sy * k, 1); w.lit(p); } };
export default wrap({
  1: { start(w) { const h = w.get('ho'), b = h.box(); panes(w, h.x, h.z + b.max.z * h.s + .02, h.s); }, done(w) { w.get('v2').pose('point'); w.snd.play('giggle'); } },
  2: { hit(w, i, t) { w.snd.play('giggle', i); w.get('ba').hop(); }, done(w) { w.snd.play('giggle'); w.get('ba').hop(4); }, pause: 1.4 },
  3: { done(w) { const m = w.get('ma'); m.hold('babysheep'); m.pop(); w.puff(m, 'heart', 14); w.snd.play('giggle'); }, pause: 1.6 },
  4: { hit(w, i, t) { w.snd.play('giggle', i); t.idle = t.id === 'g7' ? 'spin' : 'dance'; }, done(w) { w.time('gold'); w.snd.play('crowd'); }, pause: 2 },
  5: { start(w) { w.lit(w.get('st')); }, prog(w, p) { w.get('st').glow('#fff0b8', 1 + 1.3 * p); }, done(w) { w.time('night'); }, pause: 2 }
});
