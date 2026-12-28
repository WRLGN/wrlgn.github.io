// Made by build/make.py: animal voices for every story, then this story's own special moments (build/hooks/).
const CRY = { elephant: 'elephant', whiteelephant: 'elephant', lion: 'lion', lionmouth: 'lion', deer: 'deer', golddeer: 'deer', doe: 'deer', monkey: 'monkey', goldmonkey: 'monkey', goose: 'goose', goldgoose: 'goose', swan: 'goose', cow: 'cow', ox: 'cow', whiteox: 'cow', calf: 'cow', buffalo: 'buffalo', boar: 'boar', dog: 'dog', cat: 'cat', mouse: 'mouse', otter: 'otter', owl: 'owl', frog: 'frog', parrot: 'parrot', woodpecker: 'woodpecker', quail: 'bird', bird1: 'dove', bird2: 'bird', bird3: 'bird' };
const cry = (w, t) => { const n = t && t.o && CRY[t.o.m]; if (n) w.snd.play(n); return !!n; };
const wrap = H => { const o = {}; for (let k = 1; k < 9; k++) { const h = H[k] || {}; o[k] = { ...h, start(w, g) { h.start && h.start(w, g); const q = QUIET[k] ? null : w.things.find(t => t.o && CRY[t.o.m]); if (q) w.after(.4, () => cry(w, q)); }, hit(w, i, t, a) { if (!QUIET[k]) cry(w, t) || (a && a.bin && i % 2 === 0 && cry(w, a.bin)); h.hit && h.hit(w, i, t, a); } }; } return o; };
import * as T from 'three'; import { Stage } from '../js/stage.js';
Stage.prototype.lit ||= function (t) { const m = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); t.mesh.material = m; t.mesh.castShadow = false; return t; };   // for the moon and stars: bright even at night
const QUIET = {"4": 1};
const H = {
  1: { done(w) { w.time('night'); w.puff(w.get('g1'), 'white', 4); } },
  2: { tick(w, t, g) { const p = w.by.prince, k = w.by.kan; if (p && k) p.g.position.y = .95 + k.b.position.y; }, hit(w) { w.get('kan').hop(2); } },
  3: { done(w) { const L = ['kan', 'prince', 'channa'].map(i => w.get(i)), k = w.portrait ? 4.4 : 7; L.forEach(t => { const x = t.x, y = t.g.position.y; t.o.y = y; w.tw(1.7, u => { t.g.position.x = x + k * u; t.g.position.y = y + 2.1 * Math.sin(Math.PI * u); }, () => { w.puff(L[0], 'dust', 12); }); }); w.snd.play('whoosh'); }, pause: 2.2 }
};
export default wrap(H);
