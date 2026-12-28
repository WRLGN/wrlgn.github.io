// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {};
const H = {
  1: { hit(w, i, t, a) { const y0 = t.g.position.y, last = a.count >= a.n; w.after(.2, () => w.tw(.42, u => { t.g.position.y = y0 * (1 - u * u) + .02; }, () => { w.snd.play('bump'); w.puff(t, 'leaf', 22); t.pop(); const h = w.get('hare'); if (last) { h.sleep(false); h.hop(4); w.snd.play('rabbit'); } else h.shake(); })); }, pause: 1.5 },
  3: { hit(w, i, t) { w.snd.play('lion'); t.pop(); w.things.filter(q => /^an/.test(q.id)).forEach((q, k) => { q.shake(); if (i === 2) w.after(.1 * k, () => { q.hop(); q.turn(-30); }); }); } }
};
export default wrap(H);
