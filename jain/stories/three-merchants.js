// written by build/build.py from build/scenes.py
export default {1:{hit(w,i,t){const k=t.slot?t.slot.i:i;w.after(.45,()=>{t.show(false);const r=w.get('p'+k);r.hold('bag','#c9803f');r.hop(2)})}},5:{done(w){w.get('p2').mood('smile').hop(2)}}};
