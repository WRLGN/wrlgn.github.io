// written by build/build.py from build/scenes.py
export default {2:{hit(w,i,t){t.pop()}},3:{hit(w,i,t){t.become('cageopen');t.pop();const a=w.get('x'+i);a.o.y=null;w.after(.2,()=>{const x0=a.x,z0=a.z;w.tw(.8,u=>{a.g.position.set(x0-.25*u,.1*(1-u)+.7*Math.sin(Math.PI*u),z0+1.55*u)},()=>a.hop(2));a.size(a.s*1.15,.5)})}}};
