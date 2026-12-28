// Made by build/scenes.py. Small extras for this story; every part also plays without them.
const lie = (t, d = .42) => { t.low = d * t.s; t.g.position.y -= t.low; }, up = (w, t) => { const y = t.g.position.y, d = t.low || 0; t.low = 0; w.tw(.5, u => { t.g.position.y = y + d * u; }); };
const down = (w, t, d = .42) => { const y = t.g.position.y; w.tw(.9, u => { t.g.position.y = y - d * t.s * u; }); };
// people in a boat: x across the screen when the boat sails right, z along the boat
const ride = (w, boat, list) => { const b = w.get(boat); if (b.mesh) b.mesh.rotation.y = Math.PI / 2; for (const [id, along, y, r] of list) { const p = w.get(id); if (!p) continue; b.b.add(p.g); p.tx = null; p.g.position.set(0, y, along); p.face = r ?? -.5; } };
const tip = (w, t) => w.tw(.5, u => { t.b.rotation.x = 1.35 * u; });
export default {
  2: { start(w){for(const i of ['l1','l2','l3'])w.get(i).glow('#ffb45a',1.2)} },
  3: { start(w){const A=(m,o)=>w.add({m,at:[0,.1],y:0,s:1.35,fix:true,...o});this.b=A('scalesbeam');this.L=A('scalespan');this.R=A('scalespan');this.h=A('heartred');this.a=this.to=.26;this.n=0;this.fs=[];this.tick(w)},
hit(w,i,t){this.n++;this.to=.26*(1-this.n/4);w.after(.5,()=>{this.fs.push(t)});if(w.little||this.n===4)this.to=0},done(w){this.to=0;w.after(.8,()=>{const a=w.get('am');down(w,a,.3);w.puff(a,'white',12)})},
tick(w){if(!this.b)return;this.a+=(this.to-this.a)*.06;const a=this.a,y=1.93*1.35,X=.95*1.35;this.b.b.rotation.z=a;this.b.g.position.set(0,y,.1);const P=(t,s,d)=>t.g.position.set(s*X*Math.cos(a),y+s*X*Math.sin(a)+d,.1);P(this.L,-1,-.1);P(this.R,1,-.1);P(this.h,-1,-.1-.97*1.35);(this.fs||[]).forEach((t,k)=>{P(t,1,-.1-.97*1.35);t.g.position.x+=(k-1.5)*.13;t.b.rotation.z=(1.5-k)*.18})} }
};
