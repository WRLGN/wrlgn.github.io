// written by build/build.py from build/scenes.py
export default {1:{start(w){w.get('ct').b.rotation.y=-Math.PI/2},done(w){w.snd.play('cow')}},5:{done(w){const m=w.get('md');m.become(null,'#f2bd3a').pop();for(let i=0;i<5;i++)w.after(i*.15,()=>w.puff(m,'gold',22));w.get('a').pose('up').hop(2);w.get('b').pose('up').hop(2)},pause:1.6}};
