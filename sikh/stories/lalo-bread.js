// written by build/build.py from build/scenes.py
export default {4:{hit(w,i,t){t.size(1.7,.4);w.tw(.5,u=>{t.b.scale.y=1+3.2*u});w.puff(t,'white',10)}},5:{hit(w,i,t){const q=w.get('q'+(t.slot?t.slot.i:i));if(q)w.after(.45,()=>{t.show(false);q.hold('roti');q.mood('smile').hop()})}}};
