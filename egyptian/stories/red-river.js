// Made by build/scenes.py. Small extras for this story; every part also plays without them.
const lie = (t, d = .42) => { t.low = d * t.s; t.g.position.y -= t.low; }, up = (w, t) => { const y = t.g.position.y, d = t.low || 0; t.low = 0; w.tw(.5, u => { t.g.position.y = y + d * u; }); };
const down = (w, t, d = .42) => { const y = t.g.position.y; w.tw(.9, u => { t.g.position.y = y - d * t.s * u; }); };
// people in a boat: x across the screen when the boat sails right, z along the boat
const ride = (w, boat, list) => { const b = w.get(boat); if (b.mesh) b.mesh.rotation.y = Math.PI / 2; for (const [id, along, y, r] of list) { const p = w.get(id); if (!p) continue; b.b.add(p.g); p.tx = null; p.g.position.set(0, y, along); p.face = r ?? -.5; } };
const tip = (w, t) => w.tw(.5, u => { t.b.rotation.x = 1.35 * u; });
export default {
  2: { hit(w,i){const v=w.get('vat');w.after(.4,()=>w.puff(v,'#d8402f',14))} },
  3: { start(w){this.p=w.add({m:'redpool',at:[0,2.2],y:.03,s:.01});this.p.o.flat=1},hit(w,i,t){tip(w,t);const n=(this.n=(this.n||0)+1);this.p.size(.9+n*.42,.8)},done(w){this.n=0} },
  4: { done(w){down(w,w.get('lio'),.45)} }
};
