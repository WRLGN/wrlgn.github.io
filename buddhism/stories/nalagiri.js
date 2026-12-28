// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {"2": 1};
const H = {
  1: { start(w) { w.after(.8, () => w.snd.play('elephant')); }, done(w) { w.snd.play('elephant'); } },
  2: { prog(w, p) { w.q = (w.q || 0) + 1; if (w.q % 9 === 0) { const a = w.get('buddha'), b = w.get('ele'), u = (w.q / 9 % 12) / 12, v = a.mid(); v.lerp(b.mid(), u); w.puff(v, 'heart', 3, { speed: .3, life: 1.2, grav: 0 }); } }, done(w) { const e = w.get('ele'); e.o.y = 1; const y = e.g.position.y; w.tw(1.4, u => { const k = u * u * (3 - 2 * u); e.b.rotation.x = .2 * k; e.g.position.y = y - .22 * k; }); w.snd.play('elephant'); }, pause: 2 }
};
export default wrap(H);
