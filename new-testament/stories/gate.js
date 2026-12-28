// written by build/build.py; own hooks live in build/hooks/
const lie=(w,id)=>{const t=w.get(id);if(!t)return;t.b.rotation.x=-1.5708;t.o.lie=1;t.sleep(true);t.mid=o=>{o=o||t.g.position.clone();return o.set(t.g.position.x-.95*t.s,t.g.position.y+.3,t.g.position.z);};t.face=1.5708;t.g.rotation.y=1.5708;t.g.position.x+=.95*t.s;};
const give=(w,id)=>{const p=w.get(id);if(!p)return;p.pop();if(p.cast)p.pose('hold').mood('smile');w.puff(p,'heart',8);if(callOf(p))w.snd.play(callOf(p));};
const out=(w,t)=>w.after(.75,()=>{const x=t.x,z=t.z+1.0,y=t.o.y>.2?t.o.y:w.h(x,z);t.flyTo(x,y,z,.5);});
const ride=(w,who,on)=>{const r=w.get(who),m=w.get(on);if(!r||!m)return;if(r.off==null){r.off=[r.x-m.x,r.g.position.y-m.g.position.y,r.z-m.z];}r.tx=null;r.g.position.set(m.x+r.off[0],m.g.position.y+r.off[1],m.z+r.off[2]);if(!r.o.lie)r.face=m.face;};
const CALL={sheep:'sheep',goat:'sheep',camel:'camel',bird1:'dove',bird2:'bird',bird3:'bird',quail:'bird',raven:'raven',ox:'cow',pig:'pig',rabbit:'rabbit',donkey:'hooves',horse:'hooves'};
const callOf=t=>CALL[t?.o?.m];
const animals=A=>{for(let n=1;n<=6;n++){const p=A[n]=A[n]||{},{start,hit,tick}=p;
p.start=(w,g)=>{start?.(w,g);const t=w.things.find(t=>callOf(t)&&t.g.visible&&!/donkey|horse/.test(t.o.m));if(t){w.snd.play(callOf(t));t.hop();}};
p.hit=(w,i,t,a)=>{hit?.(w,i,t,a);const c=callOf(t);if(c&&!a?.o.calm)w.snd.play(c);};
p.tick=(w,time,g)=>{tick?.(w,time,g);for(const t of w.things){if(!/^(donkey|horse|camel)$/.test(t.o?.m))continue;const x=t.x,z=t.z,d=Math.hypot(x-(t.px??x),z-(t.pz??z));t.px=x;t.pz=z;t.go=(t.go||0)*.9+(d>.004?.1:0);if(t.go>.5&&time>(w.hoof||0)&&w.snd.play){w.hoof=time+2.2;w.snd.play('hooves');}if(time<(w.hoof||0)-3)w.hoof=0;}};}};
const A={2:{hit(w,i,t){out(w,t);}}},O={1:{start(w){for(let i=0;i<6;i++){const p=w.get('p'+(i+1))||w.get('p'+i);if(!p)continue;p.g.position.x=[-1.25,-.42,.42][i%3]*1+(i%3===2?.0:0);p.g.position.x=[-.95,0,.95][i%3]*(w.portrait?.8:1);p.g.position.y=.55+.95*(i/3|0)}}}};
for(const k in O){A[k]=A[k]||{};for(const h in O[k]){const a=A[k][h],b=O[k][h];A[k][h]=a&&typeof b==="function"?(...x)=>{a(...x);b(...x)}:b}}
animals(A);
export default A;
