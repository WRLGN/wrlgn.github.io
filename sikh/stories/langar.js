// written by build/build.py from build/scenes.py
export default {3:{start(w){w.after(.6,()=>w.snd.play('elephant'))}},4:{hit(w,i,t){const q=w.get('q'+(t.slot?t.slot.i:i));if(q)w.after(.4,()=>{q.mood('smile').pose('hold').pop();w.puff(q,'heart',8)})}}};
