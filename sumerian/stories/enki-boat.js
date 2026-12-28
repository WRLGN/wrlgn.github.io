export default { 1:{tick(w){const b=w.get('boat'),r=w.get('rider');if(b&&r){const p=b.g.position;b.turn(12);b.g.rotation.y=.2;r.g.position.set(p.x+.62,p.y+.32,p.z+.02);r.tx=null;r.face=1.2}}} };
