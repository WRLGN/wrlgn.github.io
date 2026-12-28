// written by build/gen.py
export default {
2:{start(w){w.get('eagle').fast=3},prog(w,p){const e=w.get('eagle');e.fast=5+6*p;e.g.position.y=.55+p*2.2},done(w){const e=w.get('eagle');e.flyTo(2.6,1.2,.6,1.4);w.get('etana').mood('smile')}},
4:{hit(w,i,t){t.size(t.s*.55,1.2);w.puff(t,'white',10);const r=w.get('ride');r.rise(r.g.position.y+.35,.8)}},
5:{done(w){const r=w.get('ride');r.flyTo(.4,.75,-.4,2.6,()=>{w.puff(r,'dust',16);r.turn(20)})},pause:3},
};
