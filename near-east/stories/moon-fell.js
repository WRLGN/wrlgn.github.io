// written by build/gen.py
export default {
1:{done(w){const m=w.get('mm');m.show(true);w.after(.9,()=>m.goTo(.6,1.6,3,t=>{t.turn(0);t.pose('wave');w.puff(t,'gold',20)}))},pause:2.4},
2:{tick(w,t){const m=w.get('moonman');if(m&&!this.d&&t-(this.l||0)>1.3){this.l=t;m.shake()}},done(w){this.d=1;w.get('moonman').mood('smile').hop(2);w.time('night')}},
3:{start(w){w.all(['c1','c2','c3']).forEach(c=>c.dim(.55,'#4a5270'));w.snd.play('thunder')},hit(w,i,t){t.dim(0);t.rise(t.g.position.y+.6,.8)},done(w){w.time('night')}},
5:{done(w){const m=w.get('moonman');m.hop();w.after(.4,()=>{const p=w.add({m:'phase5',at:[m.x,m.z],y:.4,s:1.1});m.show(false);p.glow('#fff3c8',.9);w.puff(p,'gold',30);p.size(2,1.6);p.flyTo(-1.6,3.4,-3,1.6,()=>w.puff(p,'gold',24));w.all(['hapantali','kamrusepa']).forEach(t=>t.pose('wave'))})}},
};
