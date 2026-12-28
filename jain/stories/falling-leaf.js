// written by build/build.py from build/scenes.py
export default {2:{hit(w,i,t){w.after(.9,()=>{const y=t.g.position.y;w.tw(.7,u=>{t.g.position.y=y-1.9*u*u},()=>{t.show(false)})})}},4:{hit(w,i,t){t.size(.8,.3);w.after(.5,()=>{const x0=t.x,z0=t.z;t.face=(i%2?1:-1)*1.4;w.tw(2,u=>{t.g.position.x=x0+(i%2?1:-1)*.9*u;t.walk=.1})})}},5:{prog(w,p){w.get('di').glow('#ffcf80',.7+1.2*p)}}};
