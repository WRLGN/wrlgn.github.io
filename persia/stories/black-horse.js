// Made by build/stories.py: animal voices for every story, then this story's own special moments (build/hooks/).
import * as T from 'three'; import { Stage } from '../js/stage.js';
const CRY = { rooster: 'rooster', sheep: 'sheep', calf: 'cow', cow: 'cow', ox: 'cow', goat: 'sheep', dog: 'dog', cat: 'cat', camel: 'camel', bird1: 'dove', bird2: 'bird', bird3: 'bird', horse: 'hooves', horsew: 'hooves', starhorse: 'hooves', kinghorse4: 'hooves' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
// bright even at night: moon, stars, the letter of light
Stage.prototype.lit ||= function (t) { t.mesh.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); return t; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, hit(w, i, t, a) { if (!h.quiet) cry(w, t); h.hit && h.hit.call(this, w, i, t, a); } }; } return o; };
export default wrap({
  // as each hand is held a leg unfolds: tucked up, one leg out, sitting, nearly up, standing
  3: { quiet: 1, start(w) { for (let i = 1; i < 5; i++) w.get('l' + i).glow('#ffd98a', .8); }, hit(w, i) { const h = w.get('ho'); h.become('kinghorse' + Math.min(4, i + 1)); h.pop(); w.puff(h, 'gold', 24); w.snd.play('rise'); w.get(['ki', 'pr', 'qu', 'he'][i] || 'he').pose('hail').hop(); }, done(w) { w.snd.play('hooves'); for (const i of ['ki', 'pr', 'qu', 'he']) w.get(i).mood('smile').pose('up').hop(3); }, pause: 2.4 },
  4: { quiet: 1, hit(w, i) { w.snd.play(i % 3 === 2 ? 'hooves' : 'munch'); }, tick(w, t) { if (t - (w.hv || 0) > .4) { w.hv = t; w.snd.play('step'); } } },
  5: { done(w) { w.snd.play('hooves'); w.snd.play('crowd'); w.get('ho').hop(2); }, pause: 1.6 }
});
