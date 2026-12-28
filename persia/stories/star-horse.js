// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
const green = w => { const g = w.ground; if (!g) return; const c = g.geometry.attributes.color, a = c.array.slice(), n = a.length / 3; w.tw(3, u => { for (let i = 0; i < n; i++) { const l = (a[i * 3] + a[i * 3 + 1] + a[i * 3 + 2]) / 3; c.array[i * 3] = a[i * 3] + (l * .52 - a[i * 3]) * u; c.array[i * 3 + 1] = a[i * 3 + 1] + (l * 1.12 - a[i * 3 + 1]) * u; c.array[i * 3 + 2] = a[i * 3 + 2] + (l * .36 - a[i * 3 + 2]) * u; } c.needsUpdate = true; }); };
export default wrap({
  1: { start(w) { for (let i = 0; i < 7; i++) w.lit(w.get('s' + i)); }, done(w) { const s = w.get('s6'); w.after(.5, () => { w.snd.play('sparkle'); const f = w.add({ m: 'star', at: [s.x, s.z], y: s.g.position.y, s: 1.1, glow: '#fff3c0', fix: true }); w.lit(f); f.flyTo(1, .4, .6, 1.1, () => { f.show(false); const h = w.add({ m: 'starhorse', at: [.6, .6], s: 1.05, r: -25, glow: '#fff3c0' }); h.pop(); w.puff(h, 'gold', 40); w.snd.play('hooves'); }); }); }, pause: 3.4 },
  2: { quiet: 1, hit(w) { w.snd.play('wind'); }, tick(w, t) { if (t - (w.hv || 0) > .42) { w.hv = t; w.snd.play('step'); } } },
  // each friend makes him a little bigger; the last one makes him shine
  3: { hit(w) { const h = w.get('ti'); h.size(h.s + .13, .5); w.puff(h, 'gold', 14); }, done(w) { w.get('ti').glow('#fff0b0', .4); w.snd.play('hooves'); }, pause: 1.4 },
  4: { quiet: 1, prog(w, p) { const a = w.get('ti'), b = w.get('dr'), d = 2.6 * p; a.g.position.x = -1.25 + d * .8 + Math.sin(p * 60) * .03; b.g.position.x = 1.55 + d; }, hit(w, i) { w.snd.play(i === 2 ? 'hooves' : 'bump'); }, done(w) { const b = w.get('dr'); b.turn(90); b.go(9, .2, 3.4); w.get('ti').hop(2); w.snd.play('splash'); }, pause: 2.2 },
  5: { quiet: 1, hit(w, i, t) { w.beam || 0; for (let k = 0; k < 5; k++) w.after(k * .18, () => w.puff(new T.Vector3(t.x + (Math.random() - .5), t.g.position.y, t.z + .4), 'water', 8)); }, done(w) { w.time('storm'); green(w); const d = w.get('dt'); w.after(1.2, () => { d.become('apple'); d.pop(); w.puff(d, 'leaf', 20); }); for (const i of ['k1', 'k2', 'go', 'ti']) w.get(i).hop(4); w.after(2.6, () => w.time('day')); }, pause: 4 }
});
