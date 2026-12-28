// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {"4": 1};
const H = {
  2: { start(w, g) { g.v = null; }, tick(w, t, g) { const k = w.by.kg; if (!k || g.st === 'intro') return; const p = k.g.position.clone(); p.y -= .02; if (!g.v) { g.v = p; return; } if (p.distanceTo(g.v) > .32) { const l = w.line(g.v, p, '#5f9a3f', .07); l.material.opacity = 1; g.v = p; } } },
  3: { hit(w, i, t) { const y = 1.25, s = w.portrait ? .6 : 1; t.o.y = 1; t.idle = null; const seg = [[-1.6 * s, y], [0, y - .25], [1.6 * s, y]]; t.flyTo(seg[0][0], seg[0][1], .45, .45, () => t.flyTo(seg[1][0], seg[1][1], .45, .4, () => t.flyTo(seg[2][0], seg[2][1], .45, .4, () => t.flyTo((3.4 + (i % 3) * .8) * s, 0, 1 + (i % 4) * .55, .45)))); }, pause: 2 }
};
export default wrap(H);
