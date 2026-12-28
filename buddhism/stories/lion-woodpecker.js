// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {};
const H = {
  2: { done(w) { w.get('wp').hop(2); } },
  3: { done(w) { const b = w.get('bn'), m = w.get('mouth'); b.flyTo(b.x + 3.2, .1, b.z + .6, .8); w.snd.play('plop'); w.after(1, () => { m.become('lion'); m.s = 1.5; m.g.position.z += .4; m.pop(); m.hop(2); w.puff(m, 'heart', 24); }); }, pause: 2.2 }
};
export default wrap(H);
