// written by build/gen.py
export default {
2:{hit(w,i,t){t.shake();t.mood('oh')},done(w){w.get('el').pose('up').hop(2)}},
3:{done(w){['k1','k2','k3'].forEach(k=>{const t=w.get(k);t.flyTo(1,.6,.4,.7,()=>t.show(false))});w.after(.8,()=>{const h=w.add({who:'healer',at:[1,.4],pose:'up',s:1.1});h.pop();h.hop(2);w.puff(h,'gold',30);w.snd.play('sparkle')})},pause:2},
5:{hit(w,i){const k=w.get('kirta');w.snd.play('munch');k.hop();if(i>0)k.mood('smile')},done(w){const k=w.get('kirta');k.mood('smile').pose('up');w.get('daughter').go(1.1,-1.8,2,t=>{t.pose('hug');w.puff(t,'heart',16)})},pause:1.6},
};
