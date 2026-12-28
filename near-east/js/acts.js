// What small hands can do. Every activity has down/move/up, tells how far along it is, and can point at the next thing to touch.
import * as T from 'three';
import { V, clamp, lerp, ease, rnd, Thing } from './stage.js';
const NOTE = [60, 64, 67, 72, 76, 79, 84, 88];
class Act {
  constructor(w, o, cb) { this.w = w; this.o = o; this.cb = cb; this.little = cb.little; this.count = 0; this.made = []; this.over = false; this.init(); const all = o.n ?? this.size(); this.n = this.little && !o.keep ? Math.max(1, Math.min(all, o.nl ?? Math.ceil(all * .55))) : all; }
  init() { this.items = this.make(this.o.items || []); }
  size() { return this.items.length; }
  make(L) {
    if (!Array.isArray(L)) L = [L]; const out = []; let q = 0;
    for (const e of L) { if (e === null) { out.push(null); continue; } if (e instanceof Thing) out.push(e); else if (typeof e === 'string') { const t = this.w.by[e]; if (t) out.push(t); else { const k = L.indexOf(e), g = this.w.actor(e); if (g) { g.place([L.length > 1 ? -4.4 + 8.8 * k / (L.length - 1) : 0, 2.2]); out.push(g); this.made.push(g); } } }
      else if (e.n && e.area) { const [a, b, c, d] = e.area, ms = [].concat(e.m || e.who), pts = []; for (let i = 0; i < e.n; i++) { let best = null, bd = -1; for (let k = 0; k < 14; k++) { const s = this.rand(q++), s2 = this.rand(q++), p = [lerp(a, b, s), lerp(c, d, s2)], m = Math.min(9, ...pts.map(z => Math.hypot(z[0] - p[0], (z[1] - p[1]) * 1.3))); if (m > bd) { bd = m; best = p; } } pts.push(best); const m = ms[i % ms.length], t = this.w.add({ ...e, n: 0, area: 0, id: (e.id || 'it') + i, ...(e.who ? { who: m } : { m }), at: e.up ? [best[0], e.z ?? -3] : best, y: e.up ? best[1] : e.y, r: e.r ?? (e.who ? 0 : (this.rand(q++) - .5) * 90), c: Array.isArray(e.c) ? e.c[i % e.c.length] : e.c }); out.push(t); this.made.push(t); } }
      else { const t = this.w.add({ id: 'it' + this.w.things.length, ...e }); out.push(t); this.made.push(t); } }
    return out;
  }
  rand(k) { const s = Math.sin((k + 1) * 127.1 + (this.w.seed || 1) * 31.7) * 43758.5453; return s - Math.floor(s); }
  hit(i, t) { if (this.over) return; this.count++; if (this.count >= this.n) this.over = true; this.cb.hit(i, t); if (this.over) { this.finish && this.finish(); this.cb.done(); } }
  snd(n, x) { this.cb.snd(n, x); }
  down() {} move() {} up() {} tick() {}
  hint() { return null; }
  at(t) { const p = this.w.toS(t.isVector3 ? t : t.mid()); return { x: p.x, y: p.y }; }
  end() {}
}
// the look of "yes, that worked"
export function effect(w, t, fx, o = {}) {
  const c = o.color || '#ffe08a'; const p = t.mid();
  switch (fx) {
    case 'glow': t.glow(c, o.gs || 1); t.dk && t.dim(0); t.pop(); w.puff(p, 'gold', 12); break;
    case 'vanish': w.puff(p, o.puff || 'gold', 14); t.gone = true; t.size(.01, .28, q => q.show(false)); break;
    case 'grow': t.size(t.big ?? 1, .7); w.puff(p, o.puff || 'leaf', 12); break;
    case 'light': { t.pop(); const b = t.box(), f = w.add({ m: 'flame', at: [0, 0], s: o.fs || .45, idle: 'flicker', fix: true }); f.g.position.set(t.g.position.x + (o.dx || 0) * t.s, t.g.position.y + (b.max.y - (o.sink ?? .06)) * t.s, t.g.position.z); f.glow('#ffb45a', 1.6); w.puff(f.g.position, 'fire', 8); break; }
    case 'rise': t.rise((o.to ?? 2.2) + t.g.position.y, .9); w.puff(p, 'white', 10); break;
    case 'spin': t.idle = 'spin'; t.pop(); w.puff(p, 'gold', 10); break;
    case 'happy': t.mood('smile').pose(o.pose || 'up'); t.hop(2); w.puff(p, 'heart', 10); break;
    case 'wake': t.sleep(false); t.asleep = false; t.mood('smile'); t.o.lie && (t.b.rotation.x = 0); t.hop(2); w.puff(p, 'gold', 10); break;
    case 'sleep': t.sleep(true); t.o.live = true; w.puff(p, 'white', 8); break;
    case 'tint': t.dk && t.dim(0); t.pop(); w.puff(p, 'gold', 12); break;
    case 'open': t.turn((o.deg ?? 95) + t.face * 57.3); w.puff(p, 'dust', 8); break;
    case 'water': w.puff(p, 'water', 18); t.pop(); break;
    case 'bow': t.o.live = 1; w.tw(.6, u => { t.b.rotation.x = 1.15 * u * u * (3 - 2 * u); }); w.puff(p, o.puff || 'leaf', 10); break;
    case 'fall': t.shake(); w.tw(.8, u => { t.b.rotation.x = -1.5 * u * u; t.g.position.y -= .012; }); w.puff(p, 'dust', 16); break;
    case 'swap': { const m = t.mesh; if (o.to) { t.b.remove(m); t.bb = null; t.mesh = t.add(o.to, o.toc); t.pop(); } w.puff(p, 'gold', 14); break; }
    default: t.hop(); w.puff(p, o.puff || 'gold', 10);
  }
}
const START = { grow: t => { t.big = t.s; t.s *= .22; }, tint: t => t.dim(.8), glow: t => t.o.m && !t.o.keep && t.dim(.35), wake: t => t.sleep(true), happy: () => {} };
class Tap extends Act {
  init() { super.init(); const o = this.o; this.fx = o.fx || 'hop'; this.done = new Set(); this.many = o.n > this.items.length; this.items.forEach(t => { START[this.fx]?.(t); }); this.pts = []; }
  get live() { return this.items.filter(t => t && !this.done.has(t)); }
  down(x, y) {
    const L = this.o.order && !this.little ? this.live.slice(0, 1) : this.live, t = this.w.near(L, x, y); if (!t) { const z = this.w.near(this.o.order ? this.live : [...this.done], x, y, 10); if (z) { z.hop(); this.w.call?.(z) || this.snd('pick'); } return; }
    const i = this.many ? this.count : this.items.indexOf(t); if (!this.many || this.n - this.count <= this.items.length) this.done.add(t); this.snd(this.o.snd || 'count', this.count + 1); effect(this.w, t, this.fx, this.o); const p = t.mid(); if (this.o.join && this.pts.length) { const l = this.w.line(this.pts[this.pts.length - 1], p); l.material.opacity = 0; this.w.tw(.5, u => { l.material.opacity = .8 * u; }); } this.pts.push(p.clone()); this.hit(i, t);
  }
  hint() { const t = this.live[0]; return t && this.at(t); }
  tick(dt, t) { this.live.forEach((q, i) => { if (!this.o.order || i === 0) q.k = 1 + .045 * Math.sin(t * 3.4 + i); else q.k = 1; }); for (const q of this.done) q.k = 1; }
}
class Find extends Act {
  init() { this.covers = this.make(this.o.covers); this.items = this.make(this.o.items); this.items.forEach((t, i) => { if (!t) return; const c = this.covers[i], b = c.box(); t.o.fly = t.o.fly || 1; t.g.position.set(c.g.position.x, c.g.position.y + (this.o.peek ?? .1), c.g.position.z - .1); t.show(false); }); this.open = new Set(); }
  size() { return this.items.filter(Boolean).length; }
  get left() { return this.covers.filter(c => !this.open.has(c)); }
  down(x, y) { const c = this.w.near(this.left, x, y, 26); if (!c) return; const i = this.covers.indexOf(c), t = this.items[i]; c.shake(); this.open.add(c); this.w.puff(c, this.o.puff || 'leaf', 8); if (!t) { this.snd('leaf'); this.w.after(.9, () => {}); return; } this.snd(this.o.snd || 'count', this.count + 1); t.show(true); const b = c.box(), y0 = t.g.position.y; this.w.tw(.7, u => { t.g.position.y = y0 + (b.max.y * c.s * .75 + .15) * (1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2); t.g.position.z = c.g.position.z + .55 * u; }); t.hop(2); this.w.puff(c, 'gold', 12); this.hit(i, t); }
  hint() { const c = this.covers.find((c, i) => !this.open.has(c) && this.items[i]); return c && this.at(c); }
  tick(dt, t) { this.k = (this.k || 0) + dt; if (this.k > 1.7) { this.k = 0; const L = this.covers.filter((c, i) => !this.open.has(c) && this.items[i]); if (L.length) L[Math.random() * L.length | 0].shake(); } }
}
class Seek extends Act {
  init() { super.init(); this.fx = this.o.fx || 'glow'; this.pick(); if (this.o.peek) this.items.forEach(t => t.show(false)); }
  size() { return Math.min(6, this.items.length + 1); }
  pick() { const L = this.items.filter(t => t !== this.cur), old = this.cur; this.cur = L[Math.floor(this.rand(this.count * 7 + 3) * L.length)] || this.items[0]; const t = this.cur, i = this.items.indexOf(t); if (old && this.o.peek) this.w.after(.7, () => old !== this.cur && old.show(false)); const go = () => { if (this.over) return; if (this.o.peek) { t.show(true); t.pop(); } t.glow(this.o.color || '#ffe9a0', 1.15); t.hop(); this.snd(this.o.call || 'sparkle'); this.cb.cue && this.cb.cue(i, t); }; this.on = false; this.w.after(old ? .9 : .1, () => { go(); this.on = true; }); }
  down(x, y) { const t = this.w.near(this.items, x, y, 26); if (!t || !this.on) return; if (t !== this.cur) { t.shake(); this.snd('pick'); return; } this.on = false; this.snd(this.o.snd || 'count', this.count + 1); t.glow(null); t.hop(2); this.w.puff(t, this.o.puff || 'gold', 16); this.hit(this.items.indexOf(t), t); if (!this.over) this.pick(); }
  hint() { return this.on && this.at(this.cur); }
  tick(dt) { this.k = (this.k || 0) + dt; if (this.on && this.k > 2.2) { this.k = 0; this.cur.hop(); } }
}
class Carry extends Act {
  init() {
    super.init(); const o = this.o, w = this.w; this.free = [...this.items]; this.items.forEach(t => { t.home0 = t.g.position.clone(); t.s0 = t.s; });
    if (typeof o.to === 'string' || (o.to && !Array.isArray(o.to) && !o.to.at)) { this.bin = w.get(o.to.id || o.to); this.slots = null; }
    else this.slots = [].concat(o.to || []).map((s, i) => { const p = w.spot(s.at[0], s.at[1], s.fix), y = s.y ?? w.h(p.x, p.z), it = this.items[i] || this.items[0]; return { ...s, x: p.x, y, z: p.z, i, m: s.m || (it.o.m), sc: s.s ?? it.s, gh: null }; });
    if (this.slots) for (const s of this.slots) if (s.m && !o.noghost && !it_person(s)) { s.gh = w.ghost(s.m, s.x, s.y, s.z, s.sc, s.r || 0); s.gh.visible = !o.stack || s.i === 0; }
    this.rings = this.bin ? [w.ring(this.bin.x, this.bin.z, 1.3)] : (this.slots || []).filter(s => !s.gh).map(s => { const r = w.ring(s.x, s.z, 1.1); r.position.y = s.y + .06; s.rg = r; return r; });
  }
  key(t) { return t.o.key ?? null; }
  goals(t) { if (this.bin) return [{ x: this.bin.x, y: this.bin.g.position.y + .5, z: this.bin.z, bin: true }]; let L = this.slots.filter(s => !s.full && (s.key == null || this.key(t) == null || s.key === this.key(t))); if (this.o.stack) L = L.slice(0, 1); return L; }
  down(x, y) { const t = this.w.near(this.free.filter(q => !q.busy), x, y, 24); if (!t) return; this.cur = t; this.sx = x; this.sy = y; this.moved = 0; t.k = 1.12; this.snd(this.o.pick || 'pick'); t.tx = null; }
  move(x, y) { const t = this.cur; if (!t) return; this.moved = Math.max(this.moved, Math.hypot(x - this.sx, y - this.sy)); const w = this.w, gs = this.goals(t), lift = this.o.lift ?? .7; let p = w.onY(x, y + 10, lift); const zmax = 6; if (!p || p.z < -3.4) p = w.onZ(x, y, gs[0] ? Math.max(-3.2, gs[0].z) : -2); if (this.o.wall) p = w.onZ(x, y + 10, (gs[0]?.z ?? 0) + .4); p.z = Math.min(p.z, zmax); t.g.position.set(p.x, Math.max(this.o.wall ? .1 : lift, p.y) - (this.o.wall ? t.box().max.y * t.s * .5 : 0), p.z); this.best = null; let bd = 1e9; for (const g of gs) { const a = w.toS(V(g.x, g.y + .35, g.z)), d = Math.hypot(a.x - x, a.y - y); if (d < bd) { bd = d; this.best = g; } } this.bd = bd; }
  up() {
    const t = this.cur; if (!t) return; this.cur = null; t.k = 1; const reach = Math.max(70, 1.25 * this.w.px(t.g.position)) * (this.little ? 1.5 : 1), g = this.goals(t);
    if (this.moved < 14) { if (this.little || this.o.tap) return this.drop(t, g[0]); t.hop(); t.g.position.copy(t.home0); return; }
    if (this.best && this.bd < reach) this.drop(t, this.best); else { t.busy = true; this.snd('back'); t.flyTo(t.home0.x, t.home0.y, t.home0.z, .45, () => { t.busy = false; }); }
  }
  drop(t, s) { if (!s) return; const i = this.items.indexOf(t); this.free = this.free.filter(q => q !== t); s.full = !s.bin; if (s.gh) this.w.root.remove(s.gh); if (s.rg) this.w.root.remove(s.rg); const nx = this.slots?.find(q => !q.full && q.i > s.i); if (this.o.stack && nx?.gh) nx.gh.visible = true; t.slot = s; const g = this.o.give && this.w.get(this.o.give === true ? this.o.to : this.o.give); t.turn(s.r ?? (s.bin ? 0 : t.face * 57.3)); if (s.bin) t.size(t.s * (this.o.shrink ?? .5), .4); else t.size(s.sc, .3); const n = this.count, bx = s.bin ? rnd(.25, -.25) : 0; t.busy = true;
    t.flyTo(s.x + bx, s.bin ? this.bin.g.position.y + this.bin.box().max.y * this.bin.s * (this.o.sink ?? .55) + .05 * n : s.y, s.z + (s.bin ? rnd(.12, -.12) : 0), .4, () => { t.busy = false; if (s.bin && (this.o.hideIn || n > 7)) t.show(false); this.bin?.pop(); if (g) { g.pop(); g.pose('hold'); } }); this.snd(this.o.snd || 'clunk'); this.snd('count', n + 1); this.w.after(.32, () => this.w.puff(V(s.x, s.y + .4, s.z), this.o.puff || 'gold', 10)); this.hit(i, t); }
  finish() { if (this.little && this.slots) { const L = [...this.free]; L.forEach((t, k) => this.w.after(.25 * (k + 1), () => { const s = this.goals(t)[0]; if (!s) return; s.full = true; if (s.gh) this.w.root.remove(s.gh); if (s.rg) this.w.root.remove(s.rg); t.turn(s.r || 0); t.size(s.sc, .3); t.flyTo(s.x, s.y, s.z, .5); })); this.free = []; } for (const r of this.rings) this.w.root.remove(r); if (this.slots) for (const s of this.slots) if (!s.full) { s.gh && this.w.root.remove(s.gh); } }
  hint() { const t = this.free.find(q => !q.busy && this.goals(q).length); if (!t) return null; const g = this.goals(t)[0], a = this.at(t), b = this.w.toS(V(g.x, g.y + .35, g.z)); return { ...a, to: { x: b.x, y: b.y } }; }
  tick(dt, t) { this.rings.forEach(r => { const s = r.s0 * (1 + .06 * Math.sin(t * 4)); r.scale.setScalar(s); }); if (!this.cur) this.free.forEach((q, i) => { q.k = 1 + .035 * Math.sin(t * 3.2 + i); }); }
}
const it_person = s => false;
class Dress extends Carry {
  init() { const o = this.o; o.items = o.items.map(e => typeof e === 'string' ? e : { ...(e.m || e.who ? {} : { m: e.wear?.part || 'bag' }), ...e }); o.to = o.who; super.init(); this.who = this.w.actor(o.who); this.items.forEach(t => { const m = t.mesh, b = t.box(); if (t.o.wear?.part && t.o.m === t.o.wear.part) { m.position.y = -b.min.y; } }); }
  size() { return this.o.pick || this.items.length; }
  goals() { return [{ x: this.who.x, y: this.who.g.position.y + 1, z: this.who.z, bin: true }]; }
  drop(t) { const i = this.items.indexOf(t), e = t.o.wear || {}; this.free = this.free.filter(q => q !== t); t.busy = true; const p = this.who.mid(); t.flyTo(p.x, p.y - .5, p.z + .3, .35, () => { t.show(false); const { part, hold, ...c } = e; if (hold) this.who.hold(hold, e.c); else this.who.wear(part, c); this.w.puff(p, 'gold', 18); }); this.snd('leaf'); this.snd('count', this.count + 1); this.hit(i, t); }
}
class Stack extends Act {
  init() { const o = this.o; this.base = this.w.spot(...(o.at || [0, 0])); this.h = o.h ?? this.w.h(this.base.x, this.base.z); this.y = this.h + (o.y || 0); this.tops = [{ x: this.base.x }]; this.C = o.colors || ['#d98a5a', '#c9744a', '#e0a070']; this.sw = 0; this.next(); }
  size() { return this.o.n || 7; }
  next() { const o = this.o, i = this.tops.length - 1, s = (o.s ?? 1.6) * (o.taper ? 1 - o.taper * i : 1); const t = this.cur = this.w.add({ m: o.m || 'brick', at: [0, 0], s, fix: true, y: 0, c: this.C[i % this.C.length] }); this.hh = t.box().max.y * s; t.g.position.set(this.base.x, this.y + 2.6, this.base.z); t.swing = true; t.pop(); }
  down() { const t = this.cur; if (!t?.swing) return; t.swing = false; const top = this.tops[this.tops.length - 1], w = t.box().max.x * t.s, off = t.g.position.x - top.x, lim = this.little ? .12 : w * .45, x = top.x + clamp(off, -lim, lim), good = Math.abs(off) < w * .28, y0 = t.g.position.y, x0 = t.g.position.x, y1 = this.y; this.w.tw(.34, u => { t.g.position.y = lerp(y0, y1, u * u); t.g.position.x = lerp(x0, x, u); }, () => { this.snd('clunk'); this.snd('count', this.count + 1); t.pop(); this.w.puff(V(x, y1 + .1, this.base.z + .4), good ? 'gold' : 'dust', good ? 18 : 10); this.tops.push({ x: this.base.x + (x - this.base.x) * .82 }); this.y += this.hh; const V0 = this.w.view; if (this.o.rise !== false && this.y > 2.2) this.w.frame({ ...V0, y: V0.y + this.hh * .92 }); this.hit(this.tops.length - 2, t); if (!this.over) this.w.after(.35, () => this.next()); }); }
  tick(dt) { const t = this.cur; if (!t?.swing) return; this.sw += dt * (this.little ? .9 : 1.35); t.g.position.x = this.tops[this.tops.length - 1].x + Math.sin(this.sw) * (this.w.portrait ? 1.5 : 2.6); t.g.position.y = this.y + 2.3; }
  hint() { const t = this.cur; if (!t?.swing) return null; const p = this.at(t); return { ...p, wait: Math.abs(t.g.position.x - this.tops[this.tops.length - 1].x) > .3 }; }
}
// travelling: the world slides by, the finger moves the traveller up and down (or near and far)
class Steer extends Act {
  init() {
    const o = this.o, w = this.w; this.t = w.actor(o.who); this.air = o.on === 'sky' || o.on === 'sea'; this.v = 0; this.dir = 1; this.x0 = w.spot(-3.6, 0).x; this.lo = this.air ? (o.on === 'sea' ? .4 : 1.2) : -2.0 * (w.portrait ? 1.35 : 1); this.hi = this.air ? (o.on === 'sea' ? 4.6 : 4.6) : 2.3 * (w.portrait ? 1.35 : 1); this.pos = this.goal = (this.lo + this.hi) / 2; this.t.tx = null; this.t.face = Math.PI / 2; this.flock = [this.t, ...w.all(o.follow || [])]; this.trail = []; this.L = []; this.next = 1.5; this.dist = 0; this.k = 0; this.slow = 0; this.G = [].concat(o.get || ['star']); this.D = [].concat(o.dodge || []); this.deco = [].concat(o.pass || (o.on === 'sea' ? ['coral', 'seaweed', 'rock'] : o.on === 'water' ? ['reeds', 'reeds', 'rock'] : ['palm', 'bush', 'rock', 'tuft'])); const span = this.span = w.portrait ? 9 : 15; for (let i = 0; i < 12; i++) this.scen(-span + i * span * 2 / 12); this.wake = 0;
  }
  size() { return 8; }
  scen(x) { const w = this.w, m = this.deco[Math.random() * this.deco.length | 0], z = Math.random() < .55 && !this.air ? rnd(-4.6, -6.5) : this.air ? rnd(-2, -5) : rnd(4.6, 6); const t = w.add({ m, at: [0, 0], fix: true, y: this.o.on === 'water' ? -.15 : undefined, s: { palm: 1.5, oak: 1.6, pine: 1.6, tuft: .7, rock: .8, house1: 1.1, reeds: 1.2, coral: 1.2, seaweed: 1.6 }[m] || 1, r: rnd(180) }); t.g.position.set(x, this.o.on === 'water' ? -.15 : w.h(x, z), z); t.deco = 1; this.L.push(t); }
  spawn() { const w = this.w, get = !this.D.length || (this.k++ % (this.little ? 4 : 2)) === 0, e = get ? this.G[this.k % this.G.length] : this.D[this.k % this.D.length], d = typeof e === 'string' ? { m: e } : e, t = w.add({ ...d, at: [0, 0], fix: true, y: 0, id: undefined }), a = this.little && get ? clamp(this.goal + rnd(.6, -.6), this.lo, this.hi) : rnd(this.lo, this.hi); t.g.position.set(this.span, this.air ? a : this.o.on === 'water' ? -.08 : w.h(this.span, a), this.air ? 0 : a); t.kind = get ? 'get' : 'dodge'; if (get) t.idle = t.idle || 'bob'; this.L.push(t); }
  down(x, y) { this.move(x, y); this.on = true; }
  move(x, y) { if (this.air) { const p = this.w.onZ(x, y, 0); this.goal = clamp(p.y - .5, this.lo, this.hi); } else { const p = this.w.onY(x, y, .4); if (p) this.goal = clamp(p.z, this.lo, this.hi); } }
  tick(dt, t) {
    const w = this.w, T0 = this.t, sp = (this.o.speed || 3.1) * (this.little ? .75 : 1) * (this.slow > 0 ? .35 : 1) * (this.over ? .5 : 1); this.slow -= dt; this.dist += sp * dt; const d = this.goal - this.pos; this.pos += clamp(d * 5, -5.2, 5.2) * dt; this.trail.unshift(this.pos); if (this.trail.length > 240) this.trail.pop();
    this.flock.forEach((q, i) => { const a = this.trail[Math.min(this.trail.length - 1, Math.round(i * 14))] ?? this.pos, x = this.x0 - i * (w.portrait ? .75 : 1.25); if (q.tx != null) return; if (this.air) q.g.position.set(x, a, 0); else q.g.position.set(x, this.o.on === 'water' ? (q.o.y ?? 0) : w.h(x, a), a); if (this.o.on !== 'water' && !this.air) q.walk = .1; q.face = Math.PI / 2 - (this.air ? 0 : clamp(d * .25, -.5, .5)); if (this.air) q.b.rotation.x = clamp(-d * .25, -.4, .4); });
    if (!this.over && (this.next -= sp * dt) < 0) { this.next = this.little ? 5 : 3.6; this.spawn(); }
    for (const q of [...this.L]) { q.g.position.x -= sp * dt; if (!q.deco && !this.air && this.o.on !== 'water') q.g.position.y = w.h(q.x, q.z); if (q.kind && !q.hitd) { const dx = Math.abs(q.g.position.x - this.x0), da = Math.abs((this.air ? q.g.position.y : q.g.position.z) - this.pos); if (dx < (q.kind === 'get' ? .85 : .7) && da < (q.kind === 'get' ? 1.0 : .62)) { q.hitd = true; if (q.kind === 'get') { this.snd(this.o.snd || 'count', this.count + 1); const i = this.count; w.puff(q, this.o.puff || 'gold', 14); q.size(.01, .25); T0.hop(); this.hit(i, q); } else { this.slow = .8; T0.shake(); q.shake(); this.snd('bump'); w.puff(q, this.air || this.o.on === 'water' ? 'water' : 'dust', 10); } } } if (q.g.position.x < -this.span) { if (q.deco) { q.g.position.x += this.span * 2; } else { w.drop(q); this.L = this.L.filter(z => z !== q); } } }
    if (this.o.on === 'water' && (this.wake += dt) > .16) { this.wake = 0; w.bits.add(V(this.x0 - .7, .12, this.pos + rnd(.2, -.2)), V(-1.6, .1, rnd(.3, -.3)), { r: .95, g: 1, b: 1 }, .28, .9); }
  }
  hint() { const g = this.L.find(q => q.kind === 'get' && !q.hitd && q.x > this.x0), b = this.L.find(q => q.kind === 'dodge' && !q.hitd && q.x > this.x0 - .5 && q.x < this.x0 + 3.2); let a = g ? (this.air ? g.g.position.y : g.z) : this.pos; if (b && (!g || g.x > b.x)) { const ba = this.air ? b.g.position.y : b.z; if (Math.abs(ba - a) < .9) a = ba > (this.lo + this.hi) / 2 ? ba - 1.3 : ba + 1.3; } const p = this.w.toS(this.air ? V(this.x0 + .4, a + .5, 0) : V(this.x0 + .4, .4, a)), q = this.w.toS(this.air ? V(this.x0 + .4, this.pos + .5, 0) : V(this.x0 + .4, .4, this.pos)); return { x: q.x, y: q.y, to: { x: p.x, y: p.y }, steer: true }; }
}
class Path extends Act {
  init() { const o = this.o, w = this.w; this.t = w.actor(o.who); const P = o.pts.map(p => w.spot(p[0], p[1], o.fix)); this.loop = o.loops ? 1 : 0; if (this.loop) P.push(P[0].clone()); const c = new T.CatmullRomCurve3(P, false, 'centripetal'); this.N = 240; this.pts = c.getSpacedPoints(this.N); this.len = c.getLength(); this.s = 0; this.done = 0; this.F = w.all(o.follow || []); this.F.forEach((f, i) => { f.lag = (i + 1) * (o.gap || .95) / this.len * this.N; }); const g = this.dots = new T.Group(); const m = new T.MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity: .85 }), q = new T.CircleGeometry(.1, 12); for (let i = 0; i <= this.N; i += Math.max(4, Math.round(this.N * .42 / this.len))) { const e = new T.Mesh(q, m); e.rotation.x = -Math.PI / 2; const p = this.pts[i]; e.position.set(p.x, w.h(p.x, p.z) + .06, p.z); e.i = i; g.add(e); } w.root.add(g); if (!this.loop) this.flag = w.ring(this.pts[this.N].x, this.pts[this.N].z, 1.1); this.put(this.t, 0); this.goal = 0; }
  size() { return this.o.loops || this.o.n || 4; }
  put(t, s) { const i = clamp(s, 0, this.N), a = this.pts[Math.floor(i)], b = this.pts[Math.min(this.N, Math.floor(i) + 1)], f = i - Math.floor(i), x = lerp(a.x, b.x, f), z = lerp(a.z, b.z, f); const y = t.o.y ?? this.w.h(x, z); if (Math.hypot(x - t.x, z - t.z) > .002) { t.face = Math.atan2(b.x - a.x || .001, b.z - a.z); if (!t.o.stiff) t.walk = .12; } t.g.position.set(x, y, z); t.tx = null; }
  aim(x, y) { const p = this.w.onY(x, y, .3); if (!p) return; let best = this.s, bd = 1e9; const span = this.loop ? this.N * .3 : this.N * .6; for (let i = Math.floor(this.s) - 8; i <= this.s + span; i++) { if (i < 0 || (!this.loop && i > this.N)) continue; const q = this.pts[((i % this.N) + this.N) % this.N === 0 && i > 0 && !this.loop ? this.N : i % (this.N + (this.loop ? 0 : 1))], d = Math.hypot(q.x - p.x, q.z - p.z) + Math.abs(i - this.s) * .004; if (d < bd) { bd = d; best = i; } } if (bd < 2.4) this.goal = Math.max(this.s, best); }
  down(x, y) { const n = this.w.near([this.t], x, y, 60); this.on = true; if (this.little || n) this.aim(x, y); else this.aim(x, y); if (this.little) this.goal = Math.max(this.goal, this.s + this.N / this.n * .6); } move(x, y) { if (this.on) this.aim(x, y); } up() { this.on = false; if (!this.little) this.goal = this.s; }
  tick(dt, t) { if (this.over) { if (!this.loop) return; } const v = (this.o.speed || 4.2) / this.len * this.N * dt; if (this.goal > this.s + .3) { this.s = Math.min(this.goal, this.s + v); const S = this.loop ? this.s % this.N : Math.min(this.N, this.s); this.put(this.t, S); this.st = (this.st || 0) + dt; if (this.st > .34) { this.st = 0; this.snd('step'); } }
    this.F.forEach(f => { const z = this.s - f.lag; if (z > 0) this.put(f, this.loop ? z % this.N : z); }); const unit = this.loop ? this.N : this.N / this.n; if (!this.over && this.s >= unit * (this.done + 1) - (this.loop ? .5 : 1.6)) { this.done++; this.snd('count', this.done); this.w.puff(this.t, 'gold', 12); this.hit(this.done - 1, this.t); if (this.over) { this.w.root.remove(this.dots); this.flag && this.w.root.remove(this.flag); } }
    if (!this.loop) for (const e of this.dots.children) e.visible = e.i > this.s; if (this.flag) this.flag.scale.setScalar(this.flag.s0 * (1 + .08 * Math.sin(t * 4))); }
  hint() { const i = Math.min(this.loop ? 1e9 : this.N, Math.floor(this.s + this.N * .16)), p = this.pts[this.loop ? i % this.N : i], a = this.w.toS(this.t.mid()), b = this.w.toS(V(p.x, .3, p.z)); return { x: a.x, y: a.y, to: { x: b.x, y: b.y } }; }
}
class Lead extends Act {
  init() { const o = this.o, w = this.w; this.t = w.actor(o.who); this.F = w.all(o.flock); this.wait = [...this.F]; this.line = []; this.home = w.spot(...o.to); this.goal = null; this.tr = []; this.flag = w.ring(this.home.x, this.home.z, 1.5); this.flag.visible = false; }
  size() { return this.F.length + 1; }
  down(x, y) { this.on = true; this.move(x, y); } up() { this.on = false; }
  move(x, y) { const p = this.w.onY(x, y, .3); if (p) { const lx = this.w.portrait ? 3.7 : 6.4; this.goal = V(clamp(p.x, -lx, lx), 0, clamp(p.z, this.o.back ?? -3.4, 5.4)); } }
  tick(dt, t) { const w = this.w, a = this.t; if (this.goal && !this.over) { const dx = this.goal.x - a.x, dz = this.goal.z - a.z, d = Math.hypot(dx, dz); if (d > .08) { const s = Math.min(d, 3.6 * dt); a.g.position.x += dx / d * s; a.g.position.z += dz / d * s; a.g.position.y = a.o.y ?? w.h(a.x, a.z); a.face = Math.atan2(dx, dz); a.walk = .12; this.tr.unshift([a.x, a.z]); if (this.tr.length > 700) this.tr.pop(); this.st = (this.st || 0) + dt; if (this.st > .34) { this.st = 0; this.snd('step'); } } }
    for (const f of [...this.wait]) if (Math.hypot(f.x - a.x, f.z - a.z) < 1.25) { this.wait = this.wait.filter(q => q !== f); this.line.push(f); f.sleep && f.asleep && f.sleep(false); f.cast && f.mood('smile'); f.hop(); w.puff(f, 'heart', 10); this.snd(this.o.snd || 'count', this.count + 1); this.hit(this.F.indexOf(f), f); }
    this.line.forEach((f, i) => { const q = this.tr[Math.min(this.tr.length - 1, Math.round((i + 1) * 17))]; if (!q) return; const dx = q[0] - f.x, dz = q[1] - f.z, d = Math.hypot(dx, dz); if (d > .25) { const s = Math.min(d, 4.4 * dt); f.g.position.x += dx / d * s; f.g.position.z += dz / d * s; f.g.position.y = f.o.y ?? w.h(f.x, f.z); f.face = Math.atan2(dx, dz); f.walk = .12; } }); this.wait.forEach((f, i) => { f.k = 1 + .04 * Math.sin(t * 3.3 + i); });
    const all = this.count >= this.n - 1 && !this.over; this.flag.visible = all; if (all) { this.flag.scale.setScalar(this.flag.s0 * (1 + .08 * Math.sin(t * 4))); if (Math.hypot(this.home.x - a.x, this.home.z - a.z) < 1.0) { this.snd('done'); w.puff(a, 'gold', 20); [a, ...this.line].forEach((f, i) => w.after(i * .1, () => f.hop(2))); this.hit(this.F.length, a); } } }
  finish() { this.w.root.remove(this.flag); }
  hint() { const go = this.count >= this.n - 1 ? this.home : this.wait[0]?.g.position; if (!go) return null; const a = this.at(this.t), b = this.w.toS(V(go.x, .3, go.z)); return { ...a, to: { x: b.x, y: b.y } }; }
}
class Hold extends Act {
  init() { const o = this.o; this.items = o.items ? this.make(o.items) : null; this.spot = o.at && typeof o.at === 'string' ? this.w.get(o.at) : null; this.p = 0; this.secs = o.secs || 2.2; }
  size() { return this.items ? this.items.length : 1; }
  get cur() { return this.items ? this.items[this.count] : this.spot; }
  target() { const c = this.cur; if (c) return this.w.toS(c.mid()); const a = this.o.at || [0, 0]; return this.w.toS(this.w.spot(a[0], a[1]).setY(this.o.y ?? 1)); }
  down(x, y) { const p = this.target(); this.on = this.little || !this.items || Math.hypot(p.x - x, p.y - y) < 170; if (this.on) this.snd('pick'); } up() { this.on = false; }
  tick(dt, t) { if (this.over) return; const S = this.secs * (this.little ? .7 : 1); if (this.on) this.p = Math.min(1, this.p + dt / S); if (this.o.calm && !this.on) this.p = Math.max(0, this.p - dt * .05); const whole = (this.count + this.p) / this.n; if (this.on) { this.cb.prog && this.cb.prog(whole, this.count, this.p); this.st = (this.st || 0) + dt; if (this.st > (this.o.beat || .3)) { this.st = 0; this.snd(this.o.tick || (this.o.calm ? 'breath' : 'rub')); const c = this.cur; if (c && !this.o.quiet) this.w.puff(c, this.o.puff || 'gold', 4); } } if (this.items) this.items.forEach((q, i) => { q.k = i === this.count ? 1 + .05 * Math.sin(t * 4) : 1; });
    if (this.p >= 1) { const c = this.cur, i = this.count; this.p = 0; if (c) { this.o.fx ? effect(this.w, c, this.o.fx, this.o) : c.hop(); c.k = 1; } this.snd(this.o.snd || 'count', i + 1); if (this.items) this.on = this.on && !!this.little; this.hit(i, c); } }
  hint() { const p = this.target(); return { x: p.x, y: p.y, hold: true }; }
  meter() { if (this.over || this.o.nometer) return null; const p = this.target(); return { x: p.x, y: p.y, p: this.p, calm: !!this.o.calm }; }
}
class Rub extends Act {
  init() { super.init(); const o = this.o; this.fx = o.fx || 'clean'; this.need = o.need || 480; this.items.forEach(t => { t.rub = 0; if (this.fx === 'clean' || this.fx === 'tint') t.dim(.85, this.fx === 'clean' ? (o.dirt || '#8a7358') : '#b9b4c4'); }); }
  down(x, y) { this.lx = x; this.ly = y; this.move(x + 1, y); } up() { this.lx = null; }
  move(x, y) { if (this.lx == null) return; const d = Math.hypot(x - this.lx, y - this.ly); this.lx = x; this.ly = y; const t = this.w.near(this.items.filter(q => !q.ok), x, y, 14); if (!t) return; t.rub += d * (this.little ? 2 : 1) * 900 / Math.min(1100, Math.max(500, this.w.W)); const p = Math.min(1, t.rub / this.need); if (this.fx === 'clean' || this.fx === 'tint') t.dim(.85 * (1 - p), this.fx === 'clean' ? (this.o.dirt || '#8a7358') : '#b9b4c4'); this.cb.rub && this.cb.rub(t, p); this.dd = (this.dd || 0) + d; if (this.dd > 60) { this.dd = 0; this.snd('rub'); const q = this.w.onZ(x, y, t.z + .4); this.w.puff(q, this.o.puff || 'white', 3, { size: .16 }); } if (p >= 1) { t.ok = true; if (this.fx === 'glow') t.glow('#fff0b8'); else if (this.fx === 'sleep') t.sleep(true); else if (this.fx === 'gone') t.size(.01, .5, q => q.show(false)); const to = t.o.to || this.o.to, tc = t.o.toc || (this.fx === 'tint' && this.o.c); if (typeof to === 'string' || tc) t.become(typeof to === 'string' ? to : null, tc || null); t.pop(); this.w.puff(t, 'gold', 18); this.snd('count', this.count + 1); this.hit(this.items.indexOf(t), t); } }
  hint() { const t = this.items.find(q => !q.ok); return t && { ...this.at(t), rub: true }; }
  tick(dt, t) { this.items.forEach((q, i) => { q.k = q.ok ? 1 : (this.fx === 'gone' ? 1 - .45 * Math.min(1, q.rub / this.need) : 1) + .03 * Math.sin(t * 3 + i); }); }
}
class Echo extends Act {
  init() { super.init(); this.R = this.o.rounds || [2, 3, 3]; this.items.forEach((t, i) => { t.note = i; }); this.st = 'wait'; this.w.after(.6, () => this.play()); }
  size() { return this.R.length; }
  sound(i) { this.snd('note', [this.o.snd || 'bell', NOTE[i % 8], i]); const t = this.items[i]; t.hop(); if (t.arms) { t.pose('up'); this.w.after(.4, () => t.pose(t.o.pose || (t.held ? 'hold' : 'rest'))); } t.glow('#ffe9a0', 1.2); this.w.after(.42, () => t.glow(null)); const p = t.mid(); p.y += .7; this.w.puff(p, ['gold', 'heart', 'water', 'leaf', 'purple'][i % 5], 6); }
  play() { if (this.over) return; const n = Math.min(this.R[this.count] || 3, this.little ? 1 : 9); this.seq = []; for (let i = 0; i < n; i++) { let k; do k = Math.floor(this.rand(this.count * 17 + i * 5 + 2 + this.seq.length) * this.items.length); while (this.items.length > 2 && k === this.seq[i - 1] && (this.w.seed = (this.w.seed || 1) + 1)); this.seq.push(k); } this.replay(); }
  replay() { this.st = 'show'; this.pos = 0; this.seq.forEach((k, i) => this.w.after(.35 + i * .72, () => this.st === 'show' && this.sound(k))); this.w.after(.35 + this.seq.length * .72, () => { if (this.st === 'show') this.st = 'turn'; }); }
  down(x, y) { const t = this.w.near(this.items, x, y, 22); if (!t || this.over) return; const i = this.items.indexOf(t); if (this.st === 'show') { return; } if (this.st !== 'turn') return this.sound(i); this.sound(i); if (this.little || this.seq[this.pos] === i) { this.pos++; if (this.pos >= this.seq.length) { this.st = 'ok'; this.w.after(.55, () => { this.snd('done'); this.items.forEach((q, k) => this.w.after(k * .06, () => q.hop())); this.hit(this.count, t); if (!this.over) this.w.after(1.1, () => this.play()); }); } } else { this.st = 'oops'; this.w.after(.8, () => this.replay()); } }
  hint() { return this.st === 'turn' ? this.at(this.items[this.seq[this.pos]]) : null; }
}
class Fling extends Act {
  init() { const o = this.o, w = this.w; this.t = w.actor(o.who); this.g = w.get(o.target); this.load(); this.dots = [...Array(9)].map((_, i) => { const m = new T.Mesh(new T.SphereGeometry(.09 - i * .006, 8, 6), new T.MeshBasicMaterial({ color: '#fff3c4' })); m.visible = false; w.root.add(m); return m; }); }
  size() { return 3; }
  load() { const p = this.t.mid(); this.org = V(p.x + (this.g.x > p.x ? .6 : -.6), p.y + .35, p.z + .35); this.b = this.w.add({ m: this.o.m || 'stone', at: [0, 0], y: 0, fix: true, s: this.o.ms || .8, c: this.o.c }); this.b.g.position.copy(this.org); this.b.pop(); this.fly = false; this.pull = null; }
  down(x, y) { const p = this.w.toS(this.org); if (this.fly || Math.hypot(p.x - x, p.y - y) > Math.max(110, this.w.px(this.org) * 1.8)) return; this.pull = { x, y, dx: 0, dy: 0 }; this.snd('pick'); this.t.pose('one'); }
  move(x, y) { if (!this.pull) return; const m = Math.min(this.w.W, this.w.H) * .3; this.pull.dx = clamp(x - this.pull.x, -m, m); this.pull.dy = clamp(y - this.pull.y, -m, m); const s = 1 / this.w.px(this.org); this.b.g.position.set(this.org.x + this.pull.dx * s, this.org.y - this.pull.dy * s, this.org.z); const pw = Math.hypot(this.pull.dx, this.pull.dy) / m; this.dots.forEach((d, i) => { d.visible = pw > .12; const u = (i + 1) / 10 * .55; d.position.copy(this.arc(u)); }); }
  aimOK() { const { dx, dy } = this.pull, a = this.w.toS(this.org), b = this.w.toS(this.g.mid()), l = Math.hypot(dx, dy) || 1, bx = b.x - a.x, by = b.y - a.y, L = Math.hypot(bx, by); return (-dx * bx - dy * by) / l / L > (this.little ? .1 : .72) && l > 34; }
  arc(u) { const a = this.org, b = this.end(), p = a.clone().lerp(b, u); p.y += Math.sin(Math.PI * u) * 1.4; return p; }
  end() { const g = this.g.mid(); g.y += .4; if (this.aimOK()) return g; const { dx, dy } = this.pull, s = 1 / this.w.px(this.org) * 3; return V(this.org.x - dx * s, Math.max(.1, this.org.y + dy * s), this.g.z); }
  up() { if (!this.pull) return; const l = Math.hypot(this.pull.dx, this.pull.dy); this.dots.forEach(d => { d.visible = false; }); if (l < 24) { if (this.little) { this.pull.dx = this.g.x > this.org.x ? -60 : 60; } else { this.pull = null; this.b.g.position.copy(this.org); return; } } const ok = this.aimOK(), P = [...Array(20)].map((_, i) => this.arc(i / 19)); this.fly = true; const b = this.b; this.pull = null; this.snd('whoosh'); this.t.pose('point'); this.w.tw(.6, u => { const k = u * 19, i = Math.min(18, Math.floor(k)); b.g.position.lerpVectors(P[i], P[i + 1], k - i); b.b.rotation.x += .3; }, () => { if (ok) { this.snd('bump'); this.snd('count', this.count + 1); this.g.shake(); this.w.puff(this.g, 'gold', 20); b.show(false); this.hit(this.count, this.g); } else { this.w.puff(b, 'dust', 10); this.snd('clunk'); this.w.after(.3, () => b.show(false)); } this.t.pose('rest'); if (!this.over) this.w.after(.5, () => this.load()); }); }
  hint() { if (this.fly) return null; const a = this.w.toS(this.org), b = this.w.toS(this.g.mid()), l = Math.hypot(b.x - a.x, b.y - a.y), m = Math.min(this.w.W, this.w.H) * .22; return { x: a.x, y: a.y, to: { x: a.x - (b.x - a.x) / l * m, y: a.y - (b.y - a.y) / l * m } }; }
}
class Catch extends Act {
  init() { const o = this.o, w = this.w; this.t = o.who ? w.actor(o.who) : w.add({ m: o.m || 'basket', at: [0, 2], s: 1.7 }); this.gx = this.t.x; this.L = []; this.next = .3; this.k = 0; this.I = [].concat(o.items || ['manna']); this.R = w.portrait ? 2.7 : 5; }
  size() { return 10; }
  down(x, y) { this.move(x, y); } move(x, y) { const p = this.w.onZ(x, y, this.t.z); this.gx = clamp(p.x, -this.R, this.R); }
  tick(dt, t) { const w = this.w, a = this.t, d = this.gx - a.x; a.g.position.x += clamp(d * 9, -10, 10) * dt; if (a.cast && Math.abs(d) > .1) { a.walk = .1; } a.g.position.y = a.o.y ?? w.h(a.x, a.z); if (a.cast) a.face = 0; if (!this.over && (this.next -= dt) < 0) { this.next = this.little ? 1.5 : 1.0; const e = this.I[this.k++ % this.I.length], q = w.add({ ...(typeof e === 'string' ? { m: e } : e), at: [0, 0], y: 0, fix: true, id: undefined }); q.g.position.set(clamp((this.little ? this.gx : a.x) + rnd(this.little ? 1.2 : 4, this.little ? -1.2 : -4), -this.R, this.R), 7.2, a.z); q.idle = 'float'; this.L.push(q); }
    const top = a.g.position.y + a.box().max.y * a.s * .8; for (const q of [...this.L]) { if (q.got) continue; q.g.position.y -= (this.little ? 1.7 : 2.3) * dt; if (q.g.position.y < top + .3 && q.g.position.y > top - .7 && Math.abs(q.x - a.x) < (this.little ? 1.5 : 1.0)) { q.got = true; a.pop(); this.snd(this.o.snd || 'count', this.count + 1); w.puff(q, this.o.puff || 'gold', 10); q.size(.01, .2, z => w.drop(z)); this.L = this.L.filter(z => z !== q); this.hit(this.count, q); } else if (q.g.position.y < w.h(q.x, q.z) + .06) { q.got = true; q.idle = null; w.after(1.5, () => q.size(.01, .4, z => w.drop(z))); this.L = this.L.filter(z => z !== q); } } }
  hint() { const q = this.L.filter(q => !q.got).sort((a, b) => a.g.position.y - b.g.position.y)[0]; const a = this.at(this.t), b = this.w.toS(V(q ? q.x : this.t.x, this.t.mid().y, this.t.z)); return { x: a.x, y: a.y, to: { x: b.x, y: b.y }, steer: true }; }
}
export const ACTS = { tap: Tap, find: Find, seek: Seek, carry: Carry, dress: Dress, stack: Stack, steer: Steer, path: Path, lead: Lead, hold: Hold, rub: Rub, echo: Echo, fling: Fling, catch: Catch };
