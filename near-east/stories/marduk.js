// written by build/gen.py
export default {
1:{start(w){this.c=[-1.6,0,1.6,3.2,4.6].map((x,i)=>w.add({m:'cloud',at:[x,-2],y:.2,s:1.1+.2*(i%2),idle:'float'}))},prog(w,p){this.c.forEach((c,i)=>{c.g.position.y=.2+p*(3.9+.5*(i%2))})},done(w){w.time('night');this.c.forEach(c=>w.puff(c,'water',10))}},
3:{hit(w,i,t){t.become('phase'+Math.min(5,i+2));t.pop();w.puff(t,'gold',14)},done(w){w.get('mo').glow('#fff3c8',1.1)}},
5:{done(w){const l=w.line(w.get('b1').mid(),w.get('b8').mid());w.all(['b1','b2','b3','b4','b5','b6','b7','b8']).forEach((t,i)=>w.after(i*.09,()=>{t.hop();w.puff(t,'gold',8)}))}},
};
