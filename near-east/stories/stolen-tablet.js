// written by build/gen.py
export default {
1:{done(w){const t=w.get('tab');w.all(['z1','z2','z3','z4','z5']).forEach(z=>z.show(false));const z=w.add({m:'zufly',at:[-5,-1],y:3.4,fly:1,r:90,s:1.1});z.flyTo(1.4,1.9,-1.4,.8,()=>{w.snd.play('whoosh');t.flyTo(6,4.6,-3,1.5);z.flyTo(6,5.6,-3,1.5,()=>{z.show(false);t.show(false)})});w.get('bel').mood('oh').pose('up')},pause:2.4},
2:{start(w){w.get('m3').g.position.y=2.0;w.get('m6').g.position.y=1.35;let k=0;this.c=w.get('m2')},tick(w,t){if(!this.f&&(t%4)<.05&&(this.l||0)<t-1){this.l=t;w.snd.play('dog');this.c.hop()}},hit(w,i,t){const n=+t.id[1];const up=(y)=>{const a=t.b.rotation.x,c=t.o.lean||0;t.o.lean=0;w.tw(.7,u=>{t.b.rotation.x=a*(1-u);t.b.rotation.z=c*Math.PI/180*(1-u);t.g.position.y=y*(1-u)})};if(n===1)t.flyTo(t.x+.6,-.05,-2.6,1,()=>{w.puff(t,'water',16);w.snd.play('splash')});if(n===2){this.f=1;w.snd.play('cow')}if(n===3)up(2);if(n===4)t.flyTo(t.x-.6,-.12,-2.5,1.1,()=>{w.puff(t,'water',16);w.snd.play('splash')});if(n===5)t.flyTo(1.3,5.2,-4,1.3,()=>t.glow());if(n===6){up(1.35);w.snd.play('sheep')}}},
3:{hit(w,i,t){if(t.id==='shamash'){t.pose('up').glow('#ffe08a');}else{t.shake();t.mood('oh').pose('up')}}},
5:{done(w){const z=w.get('zu'),t=w.get('tab');const n=w.add({m:'net',at:[3,-.6],y:.35,s:1.15});n.pop();w.after(.6,()=>{t.flyTo(-2.6,1.0,.8,1,()=>{t.glow();w.puff(t,'gold',20);w.get('shamash').pose('up')})})},pause:1.8},
};
