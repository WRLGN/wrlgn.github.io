// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {"4": 1};
const H = {
  2: { hit(w, i, t) { const p = t.mid(); p.y = t.box().max.y * t.s * .8; w.puff(p, 'leaf', 60, { speed: 2.2, life: 1.8, grav: .5 }); w.puff(p, 'gold', 20, { speed: 1.6 }); w.snd.play('leaf'); } },
  4: { tick(w, t, g) { const l = w.by.lf, a = g.act; if (!l) return; const p = g.st === 'after' ? 1 : a ? a.p || 0 : 0; l.o.y = 1; l.g.position.y = 2.5 * (1 - p) + .05; l.g.position.x = 1.5 + .5 * Math.sin(p * 14) * (1 - p); l.b.rotation.z = .35 * Math.sin(p * 14 + 1) * (1 - p); } }
};
export default wrap(H);
