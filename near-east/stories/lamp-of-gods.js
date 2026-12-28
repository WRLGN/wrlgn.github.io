// written by build/gen.py
export default {
2:{done(w){w.get('el').show(false);const e=w.add({who:'el',at:[-.6,-.6],s:1.15});e.pop();e.mood('smile').pose('up');e.hop(2);w.puff(e,'gold',16)}},
4:{hit(w,i,t,a){if(t.id[0]!=='s'||t.id.length>3)return;a.line=a.line.filter(q=>q!==t);t.size(1.5,.7);w.after(.5,()=>{t.become(['sheaf','flowerp','bush'][i%3]);t.size([.9,1.4,.75][i%3],.4)});w.puff(t,'leaf',14)},done(w){const c=w.add({m:'cloud',at:[5,-3],y:4.6,s:1.6});c.dim(.6,'#4a5270');c.flyTo(1.5,4.4,-3,2)}},
5:{start(w){this.g=[];for(let i=0;i<14;i++)this.g.push(w.add({m:['sheaf','flowerp','flowerw'][i%3],at:[-5.4+i*.83,1.4+.8*(i%2)],s:.05}))},prog(w,p){this.g.forEach((q,i)=>{if(!q.up&&p>(i+1)/15){q.up=1;q.size([.8,1.3,1.3][i%3],.7);w.puff(q,'leaf',6)}})}},
};
