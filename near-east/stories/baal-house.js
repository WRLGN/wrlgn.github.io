// written by build/gen.py
export default {
2:{start(w){this.f=w.add({m:'flame',at:[0,.2],y:.25,s:.4,idle:'flicker'});this.f.glow('#ffb45a',1)},hit(w,i){this.f.size(.55+.34*i,.4);w.puff(this.f,'fire',14)},done(w){w.after(.6,()=>{this.f.size(.01,.5,t=>t.show(false));[['#dfe5ee',-1],['#f2c14a',1]].forEach(([c,x])=>{const t=w.add({m:'ingots',at:[x,.9],s:1.3,c});t.pop();w.puff(t,'gold',20)})})},pause:1.6},
4:{hit(w,i){const b=w.get('baal');if(i<3){b.shake();b.pose(i%2?'up':'push')}else{b.mood('smile').pose('up');b.hop(2);w.puff(b,'heart',12)}},done(w){const t=w.add({m:'bigwindow',at:[0,-.75],y:3.3,s:.95});t.pop();w.puff(t,'gold',24)},pause:1.4},
5:{start(w){this.g=[];for(let i=0;i<12;i++){const t=w.add({m:i%3?'sheaf':'flowerp',at:[-5.2+i*.95,1.7+.7*(i%2)],s:.05});this.g.push(t)}},hit(w,i,t){for(let k=0;k<3;k++)w.after(k*.2,()=>w.puff(t,'water',10));[0,1].forEach(k=>{const q=this.g[(i*2+k)%12];q.size(q.o.m==='sheaf'?.75:1.3,.7)})},done(w){w.time('day')}},
};
