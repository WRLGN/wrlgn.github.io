// Made by build/scenes.py. Small extras for this story; every part also plays without them.
const lie = (t, d = .42) => { t.low = d * t.s; t.g.position.y -= t.low; }, up = (w, t) => { const y = t.g.position.y, d = t.low || 0; t.low = 0; w.tw(.5, u => { t.g.position.y = y + d * u; }); };
const down = (w, t, d = .42) => { const y = t.g.position.y; w.tw(.9, u => { t.g.position.y = y - d * t.s * u; }); };
// people in a boat: x across the screen when the boat sails right, z along the boat
const ride = (w, boat, list) => { const b = w.get(boat); if (b.mesh) b.mesh.rotation.y = Math.PI / 2; for (const [id, along, y, r] of list) { const p = w.get(id); if (!p) continue; b.b.add(p.g); p.tx = null; p.g.position.set(0, y, along); p.face = r ?? -.5; } };
const tip = (w, t) => w.tw(.5, u => { t.b.rotation.x = 1.35 * u; });
export default {
  2: { prog(w,p){const h=w.get('hill');h.s=.4+.95*p} },
  3: { hit(w,i){if(this.up)return;this.up=1;const a=w.get('atum');a.show(true);a.pop();a.pose('up');w.puff(a,'gold',24)},start(){this.up=0} },
  5: { prog(w,p){const s=w.get('sun');s.g.position.y=.5+2.4*p},done(w){w.time('day')} }
};
