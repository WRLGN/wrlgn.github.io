// Made by build/scenes.py. Small extras for this story; every part also plays without them.
const lie = (t, d = .42) => { t.low = d * t.s; t.g.position.y -= t.low; }, up = (w, t) => { const y = t.g.position.y, d = t.low || 0; t.low = 0; w.tw(.5, u => { t.g.position.y = y + d * u; }); };
const down = (w, t, d = .42) => { const y = t.g.position.y; w.tw(.9, u => { t.g.position.y = y - d * t.s * u; }); };
// people in a boat: x across the screen when the boat sails right, z along the boat
const ride = (w, boat, list) => { const b = w.get(boat); if (b.mesh) b.mesh.rotation.y = Math.PI / 2; for (const [id, along, y, r] of list) { const p = w.get(id); if (!p) continue; b.b.add(p.g); p.tx = null; p.g.position.set(0, y, along); p.face = r ?? -.5; } };
const tip = (w, t) => w.tw(.5, u => { t.b.rotation.x = 1.35 * u; });
export default {
  1: { start(w){for(const i of ['a1','a3','a5','a6'])lie(w.get(i))},hit(w,i,t){up(w,t)} },
  2: { cue(w,i,t){t.rise(.15,.3)},hit(w,i,t){w.puff(t,'water',18);w.tw(.8,u=>{t.g.position.y=.15+1.8*Math.sin(Math.PI*u)-.7*u;t.b.rotation.x=-.8+1.8*u},()=>{t.b.rotation.x=0})} },
  5: { hit(w,i,t){down(w,t)},done(w){w.time('night')} }
};
