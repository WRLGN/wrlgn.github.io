// written by build/gen.py
export default {
2:{hit(w,i){const D=[[2.6,-1.2,.95],[1.5,-.5,.5],[3.8,-.4,.5]][i];if(!D)return;const t=w.add({m:'dragonslim',at:[D[0],D[1]],y:-1.6,s:D[2],r:-20});t.rise(.02,.7);w.puff(t,'dust',14);w.snd.play('bear')}},
3:{start(w){this.n=0},hit(w){const d=w.get('dragon');this.n++;d.size(1.25+.05*this.n,.3);if(this.n===5){d.become('dragonround');d.size(1.0,.1)}if(this.n>5)d.size(1.0+.09*(this.n-5),.3);w.all(['d2','d3']).forEach(q=>{q.hop();q.size(q.s+.02,.2)})},done(w){w.all(['d2','d3']).forEach(q=>{q.become('dragonround');q.pop()})}},
4:{hit(w,i){const d=w.get('dragon');d.shake();if(i===4)d.turn(180);if(i===5)d.turn(0);w.all(['d2','d3']).forEach(q=>q.shake())}},
5:{start(w){this.k=0},hit(w,i){const R=[.95,1.05,.9][i%3];const pts=24,g=w.get('dragon');for(let k=0;k<pts;k++){const a=k/pts*6.283,b=(k+1)/pts*6.283,y=.55+.42*i,q=(z)=>{const v=g.mid();v.set(g.x+Math.cos(z)*R*1.02,y,g.z+Math.sin(z)*R*1.12);return v};w.line(q(a),q(b),'#e8cf9a',.09)}g.pop();w.puff(g,'dust',12)},done(w){w.snd.play('thunder');const g=w.get('dragon');w.after(.5,()=>{w.all(['inara','storm','hupasiya']).forEach(t=>{t.pose('up');t.hop(2)})})}},
};
