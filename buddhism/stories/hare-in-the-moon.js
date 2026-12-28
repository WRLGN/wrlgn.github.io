// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {"3": 1};
const H = {
  2: { hit(w, i, t) { t.hop(); }, done(w) { const h = w.get('hare'); h.hop(2); w.puff(h, 'heart', 14); } },
  3: { start(w) { w.get('fl').glow('#bfe6ff', .8); }, prog(w, p) { if (Math.random() < .12) { const f = w.get('fl'); w.puff(f, 'white', 3, { speed: 1.1, life: 2, grav: -.3 }); } }, done(w) { w.puff(w.get('fl'), 'white', 40, { speed: 2, life: 2.4, grav: .3 }); w.get('hare').hop(2); }, pause: 1.6 },
  4: { start(w, g) { const d = w.get('disc'); w.lit(d); g.h = w.add({ m: 'moonhare', at: [0, 0], fix: true, s: .01, r: 38 }); g.h.o.live = true; const p = d.mid(); g.h.g.position.set(p.x, p.y - 1.25, p.z + .45); g.h.b.scale.z = .12; g.h.mesh.castShadow = false; w.lit(g.h); }, rub(w, t, p) { const h = this && 0; const q = w.things.find(z => z.o.m === 'moonhare'); if (q) q.s = .05 + 1.45 * p; }, done(w) { const q = w.things.find(z => z.o.m === 'moonhare'); q && q.size(1.5, .5); w.get('hare').hop(3); }, pause: 1.4 }
};
export default wrap(H);
