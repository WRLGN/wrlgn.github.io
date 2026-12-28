export default {
  1: { start(w) { this.set = w.parted(2.4); this.set(.02); }, prog(w, p) { this.set(.02 + .98 * p); }, done(w) { w.get('eli').goTo(-.4, -3); w.get('els').goTo(.5, -2); }, pause: 2.2 },
  3: { start(w) { const c = w.get('ch'), e = w.get('eli'); w.beam(0, 0, '#ffb060', 3.6, 16); this.y = 0; w.extra.push(t => { e.g.position.set(c.x, c.g.position.y + .35, c.z); e.face = c.face; }); }, prog(w, p) { w.get('ch').rise(p * 2.2, .8); w.puff(w.get('ch'), 'fire', 16); } }
};
