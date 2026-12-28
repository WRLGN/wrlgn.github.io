// The rules of The Ark. No drawing and no sound in here, so tests can play it in Node.
export const TUNE = { nudgeFirst: 8, nudgeGrow: 1.7, nudgeMax: 40, afterPlay: 1.4, turn: 1.6, need: [0, 8, 8, 8, 8, 4, 7], bangs: 3, bangsLittle: 2 };
// room: which deck (0 bottom) and where along it. Food is what waits in that room.
export const PAIRS = [
  { id: 'elephant', a: 'elephant', b: 'elephant', deck: 0, x: -3.0 }, { id: 'giraffe', a: 'giraffe', b: 'giraffe', deck: 0, x: 3.0 },
  { id: 'bear', a: 'bear', b: 'bear', deck: 1, x: -3.45 }, { id: 'lion', a: 'lion', b: 'lioness', deck: 1, x: 0 }, { id: 'camel', a: 'camel', b: 'camel', deck: 1, x: 3.45 },
  { id: 'sheep', a: 'sheep', b: 'sheep', deck: 2, x: -3.5 }, { id: 'rabbit', a: 'rabbit', b: 'rabbit', deck: 2, x: 0 }, { id: 'deer', a: 'deer', b: 'doe', deck: 2, x: 3.5 }];
export const BYID = Object.fromEntries(PAIRS.map(p => [p.id, p]));
export const ORDER = ['lion', 'elephant', 'rabbit', 'giraffe', 'sheep', 'bear', 'deer', 'camel'];   // the order they come to their rooms
export const BIRDS = ['raven', 'dove1', 'dove2', 'dove3'];

export class Sim {
  // emit(name, data) tells the picture and the sound what happened. busy() says if the storyteller is talking.
  constructor(emit, busy = () => false) { this.emit = emit; this.busy = busy; this.little = false; this.part = 0; this.phase = 'title'; this.reset(1); }
  reset(p) { this.part = p; this.half = 1; this.count = 0; this.done = new Set(); this.idle = 0; this.wait = TUNE.nudgeFirst; this.t = 0; this.praised = 0; this.bang = 0; this.placed = false; this.hold = false; this.asleep = false; }
  key(k) { return `p${this.part}.` + (this.little ? 'little.' : '') + k; }
  say(...keys) { this.emit('say', keys); }
  start(p) {
    this.reset(p); this.phase = 'intro'; this.emit('part', p);
    if (p === 1) this.say('title.say', ...(this.little ? ['why.little'] : ['why', 'why2']), this.key('intro'), 'heb.1'); else this.say(this.key('intro'), 'heb.' + p);
  }
  get playing() { return this.phase === 'play' || this.phase === 'intro'; }
  get need() { return TUNE.need[this.part]; }
  touch() { this.idle = 0; this.wait = TUNE.nudgeFirst; }
  hit(id) {
    if (!this.playing || this.done.has(id) || this.count >= this.need) return false;
    this.done.add(id); this.count++; this.touch(); this.emit('count', { n: this.count, id });
    if (this.count >= this.need) { this.phase = 'done'; this.t = 0; }
    return true;
  }
  praise() { if (this.little) return this.key('praise'); this.praised++; return this.key('praise.' + ((this.praised - 1) % 3 + 1)); }
  // part 1: a plank goes in its place, then it is hammered
  place() { if (this.part !== 1 || !this.playing || this.placed) return false; this.placed = true; this.bang = 0; this.touch(); this.emit('placed', this.count); return true; }
  hammer() { if (this.part !== 1 || !this.playing || !this.placed) return 0; this.bang++; this.touch(); this.emit('bang', this.bang); if (this.bang >= (this.little ? TUNE.bangsLittle : TUNE.bangs)) { this.placed = false; this.hit('k' + this.count); } return this.bang; }
  // part 2
  match(a, b) { return this.part === 2 && a === b && this.hit(a); }
  // part 3: returns 'home' or 'back'
  get guest() { return this.part === 3 && this.count < 8 ? ORDER[this.count] : null; }
  room(id) { const g = this.guest; if (!g || !this.playing) return 'back'; if (id !== g && !this.little) { this.touch(); this.emit('back', g); return 'back'; } this.hit(g); return 'home'; }
  // part 4
  sleep(id) { return this.part === 4 && this.hit(id); }
  // part 5: hold while a bird is away
  get bird() { return this.part === 5 && !this.hold && this.count < 4 && this.playing ? BIRDS[this.count] : null; }
  send() { const b = this.bird; if (!b) return null; this.hold = true; this.touch(); this.emit('send', b); return b; }
  home(b) { if (!this.hold) return; this.hold = false; this.hit(b); }
  // part 6
  open() { if (this.part !== 6 || this.half !== 1 || !this.playing || this.opened) return false; this.opened = true; this.hold = true; this.touch(); this.emit('open'); return true; }
  outside() { if (this.half !== 1) return; this.half = 2; this.hold = false; this.phase = 'play'; this.touch(); this.emit('half'); this.say(this.key('how2')); }
  colour(share) { if (this.part !== 6 || this.half !== 2 || !this.playing) return false; this.touch(); return share >= (this.little ? .42 : .8) && this.hit('c' + this.count); }
  tick(dt) {
    this.t += dt; const quiet = !this.busy();
    if (this.phase === 'intro' && quiet && this.t > (this.part === 4 ? 8.6 : .8)) { this.phase = 'play'; this.t = 0; this.idle = 0; this.emit('play', this.part); if (!(this.part === 6 && this.half === 1 && this.opened)) this.say(this.key('how')); }
    else if (this.phase === 'play') {
      if (quiet && !this.hold) this.idle += dt;
      if (this.idle > this.wait) { this.idle = 0; this.wait = Math.min(TUNE.nudgeMax, this.wait * TUNE.nudgeGrow); this.emit('nudge', this.part); this.say(this.little ? this.key(this.half === 2 ? 'how2' : 'how') : `p${this.part}.nudge` + (this.half === 2 ? '2' : '')); }
    } else if (this.phase === 'done' && quiet && this.t > TUNE.afterPlay) {
      this.t = 0;
      if (this.part === 4 && !this.asleep) { this.asleep = true; this.emit('asleep'); this.say(this.key('sleep')); }
      else { this.phase = 'close'; this.emit('close', this.part); if (this.part === 6 && !this.little) this.say(this.key('close'), 'quote'); else this.say(this.key('close')); }
    } else if (this.phase === 'close' && quiet && this.t > 1.4) { this.t = 0; if (this.part === 6) { this.phase = 'free'; } else { this.phase = 'turn'; this.emit('turn', this.part); } }
    else if (this.phase === 'turn' && this.t > TUNE.turn) { this.opened = false; this.start(this.part + 1); }
    else if (this.phase === 'free' && !this.ended && this.t > 6) { this.ended = true; this.emit('end'); }
  }
}
