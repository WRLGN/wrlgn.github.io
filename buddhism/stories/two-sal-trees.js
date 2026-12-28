// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {"1": 1, "2": 1, "3": 1, "4": 1};
const petals = (w, t, g) => { if (t - (g.pt || 0) < .22) return; g.pt = t; const v = w.by.sa.mid(); v.set((Math.random() - .5) * (w.portrait ? 6 : 11), 4.6, -1.5 + Math.random() * 3); w.puff(v, 'white', 1, { speed: .25, life: 4.2, grav: .28, size: .2 }); };
const H = { 2: { tick: petals, hit(w, i, t) { const v = t.mid(); v.y = t.box().max.y * t.s * .85; w.puff(v, 'white', 26, { speed: .9, life: 3.2, grav: .5, size: .2 }); }, pause: 1.6 }, 3: { tick: (w, t, g) => { if (Math.random() < .2) petals(w, t, g); } } };
export default wrap(H);
