// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {"2": 1, "4": 1};
const H = {
  1: { start(w, g) { g.sp = 0; g.tr = []; for (let i = 0; i < 9; i++) g.tr.push(w.add({ m: i % 3 ? 'oak' : 'bush', at: [-9 + i * 2.3, -2.6 - (i % 3) * .5], s: i % 3 ? 1.5 : 1.1, fix: true })); }, hit(w, i, t, a) { w.game = 1; a.sp = 1; t.hop(2); }, tick(w, t, g) { const a = g.act; if (!a || !g.tr) return; const dt = Math.min(.06, t - (g.lt || t)); g.lt = t; a.sp = Math.max(0, (a.sp || 0) - dt * .8); const r = w.by.robber; if (a.sp > .02 && r) r.walk = .12; if (w.by.buddha) w.by.buddha.g.position.y = Math.abs(Math.sin(t * 2)) * .03; for (const q of g.tr) { q.g.position.x -= dt * 4.5 * a.sp; if (q.g.position.x < -10.5) q.g.position.x += 20.7; } } },
  2: { start(w) { w.get('robber').hold('sword', '#c9ced6'); w.get('sw').show(false); }, done(w) { const r = w.get('robber'); r.hold(null); r.mood('sad'); r.pose('pray'); w.get('sw').show(true).pop(); w.after(.6, () => r.mood('smile')); }, pause: 1.6 },
  4: { start(w) { w.lit(w.get('mn')); } }
};
export default wrap(H);
