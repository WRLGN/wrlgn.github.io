// written by build/gen.py
export default {
1:{start(w){const b=w.get('boat'),a=w.add({who:'adapa',at:[0,0],s:.75,y:0,face:'f_smile'});b.b.add(a.g);a.g.position.set(0,.15,.1);w.things=w.things.filter(q=>q!==a)}},
2:{done(w){const s=w.get('wind');s.fast=2;s.flyTo(3.4,.75,-.4,1.8,()=>{s.wg&&s.wg.forEach(q=>q.visible=false);s.become('swind');s.g.position.y=0;s.shake()});w.get('adapa').mood('sad')},pause:2.4},
4:{hit(w,i,t){const a=w.get('adapa'),n=+t.id[1];if(n<3){a.shake();t.shake()}else if(n===3){t.flyTo(a.x,1,a.z,.5,()=>{t.show(false);a.wear(null,{robe:'#4f9ad0',trim:'#f2c14a'});a.mood('smile');w.puff(a,'gold',18)})}else{t.flyTo(a.x,2.1,a.z+.2,.5,()=>{t.show(false);a.wear('c_flowers');a.pose('up');w.puff(a,'gold',18)})}}},
5:{done(w){const t=w.get('wind');t.show(false);const f=w.add({m:'swindfly',at:[0,.1],y:1.2,s:1.45,fly:1,r:20});w.snd.play('wind');w.puff(f,'white',24);f.flyTo(-1.5,4.2,-1.5,2.2);w.get('b1').goTo(-1.8,-2.4,1);w.get('b2').goTo(7.5,-2.8,1)},pause:2.2},
};
