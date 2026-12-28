// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
export default wrap({
  1: { quiet: 1, start(w) { w.get('pr').wear('o_lightrobe'); }, done(w) { const p = w.get('pr'); w.after(.5, () => { const r = w.add({ m: 'o_lightrobe', at: [p.x, p.z], s: .88, glow: '#fff0b0' }); p.cast.parts = p.cast.parts.filter(q => q !== 'o_lightrobe'); p.build(); r.flyTo(-3.2, .1, -1.6, 1.2); p.pose('wave'); }); }, pause: 2.6 },
  2: { done(w) { const p = w.get('pr'); w.after(.7, () => { p.mood('sleep'); p.sleep(true); w.snd.play('snore'); w.time('dusk'); }); }, pause: 2.6 },
  3: { quiet: 1, start(w) { w.lit(w.get('le')); } },
  4: { quiet: 1, start(w) { w.lit(w.get('le')); }, tick(w, t) { const s = w.get('sn'); s.b.scale.setScalar(1 + .035 * Math.sin(t * 1.6)); if (t - (w.sn || -9) > 3.4) { w.sn = t; w.snd.play('snore'); } }, done(w) { const p = w.get('pe'); p.become('pearlshell'); w.get('pr').hold('pearl'); w.puff(p, 'gold', 30); w.snd.play('sparkle'); }, pause: 1.8 },
  5: { quiet: 1, start(w) { w.lit(w.get('le')); }, prog() {}, tick(w, t) { const p = w.get('pr'), l = w.get('le'); if (p && l) { const x = Math.max(-4.8, p.x - 2), z = p.z - .9; l.g.position.x += (x - l.x) * .03; l.g.position.z += (z - l.z) * .03; l.g.position.y = 2 + .15 * Math.sin(t * 2); l.turn(-90); } }, done(w) { for (const [n, x] of [['folk3', -5.4], ['folk7', -3.4]]) { const f = w.add({ who: n, at: [x, -.8], pose: 'up' }); f.pop(); f.hop(3); } }, pause: 1.6 },
  6: { quiet: 1, hit(w, i) { if (i === 0) w.get('pr').glow('#fff3c0', 1.2); }, done(w) { w.puff(w.get('pr'), 'gold', 50); w.get('ki').pose('hug'); w.get('qu').pose('hug'); w.snd.play('crowd'); }, pause: 2.4 }
});
