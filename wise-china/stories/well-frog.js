// the frog follows each tapped stone, and the view climbs with it
const V0 = { w: 10.5, h: 7.4, el: .2 };
export default { 
  2: { done(w) { w.get('tu').hop(2); w.get('fr').hop(3); } },
  4: { hit(w, i, t) { const p = t.g.position; w.get('fr').turn(p.x > w.get('fr').x ? 40 : -40).flyTo(p.x, p.y + .3, p.z + .1, .45); w.frame({ ...V0, y: Math.max(2.4, p.y + 1.1) }); },
    done(w) { w.after(.6, () => { w.get('fr').turn(0).flyTo(0, 8.85, -5.5 + .1, .9); w.time('day'); w.frame({ ...V0, w: 12, h: 8.4, y: 9.4 }); w.puff(w.get('fr'), 'gold', 20); }); } }
};
