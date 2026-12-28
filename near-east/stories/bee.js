// written by build/gen.py
export default {
1:{start(w){const t=w.get('telipinu');[[-.17,'#c4553f',-28],[.17,'#3f7fb0',28]].forEach(([x,c,r])=>{const a=w.add({m:'curlshoe',at:[0,0],s:.62,c});t.b.add(a.g);a.g.position.set(x,-.02,.08);a.g.rotation.y=r*Math.PI/180;w.things=w.things.filter(q=>q!==a)})}},
4:{hit(w,i,t){const b=w.get('bee');b.flyTo(t.x,1.5,t.z+.2,.6)},done(w){const t=w.add({who:'telipinu',at:[-.5,1.6],tip:-80,y:.25,r:80,sleep:true,s:1.05});t.pop();w.snd.play('snore');const b=w.get('bee');w.after(.8,()=>b.flyTo(-.2,1.3,1.8,.8))},pause:2.2},
5:{start(w){w.snd.play('bee')},hit(w,i){const t=w.get('telipinu');t.hop();if(i===2)t.mood('oh');if(i>=4)t.mood('smile')}},
6:{done(w){const l=w.add({m:'vatlid',at:[0,-.4],y:5,s:1.8});l.flyTo(0,1.88,-.4,.7,()=>{w.snd.play('hammer');w.get('pot').pop();w.puff(l,'gold',20)});[-1.8,1.8].forEach((x,i)=>{const s=w.add({m:'sheep',at:[x*1.5,1.6],r:-60*Math.sign(x)}),b=w.add({m:'sheep',at:[x*.75,1.9],s:.5,r:60*Math.sign(x)});s.pop();b.pop();b.hop(3);w.puff(b,'heart',10)});w.snd.play('sheep')},pause:2},
};
