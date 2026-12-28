// The rules of Let There Be. No drawing and no sound in here, so tests can play it in Node.
export const TUNE = {
  seven: 7,            // every day has seven of something, so the child counts to seven
  rubPerPip: .11,      // share of the dark rubbed away for each count on day one (7 x .11 = 77%)
  nudgeFirst: 7, nudgeGrow: 1.7, nudgeMax: 40,   // seconds of no play before a gentle hint
  afterPlay: 1.6,      // pause between the last touch and the closing line
  nightfall: 3.4,      // evening and morning between days
  restBeforeEnd: 45,   // day seven: free play before the last line
};
// home = the land each pair likes best (index into LANDS)
export const LANDS = ['grass', 'plain', 'tall', 'hills', 'sand', 'forest', 'meadow'];
export const PAIRS = [
  { id: 'sheep', a: 'sheep', b: 'sheep', land: 3 }, { id: 'camel', a: 'camel', b: 'camel', land: 4 },
  { id: 'lion', a: 'lion', b: 'lioness', land: 0 }, { id: 'bear', a: 'bear', b: 'bear', land: 5 },
  { id: 'giraffe', a: 'giraffe', b: 'giraffe', land: 2 }, { id: 'elephant', a: 'elephant', b: 'elephant', land: 1 },
  { id: 'deer', a: 'deer', b: 'doe', land: 6 }];
export const LIGHTS = ['sun', 'moon', 'star', 'star', 'star', 'star', 'star'];
export const SEA = ['fish1', 'whale', 'fish2', 'fish3'];

export class Sim {
  // emit(name, data) tells the picture and the sound what happened. busy() says if the storyteller is talking.
  constructor(emit, busy = () => false) { this.emit = emit; this.busy = busy; this.little = false; this.day = 0; this.phase = 'title'; this.reset(1); }
  reset(day) {
    this.day = day; this.part = 1; this.count = 0; this.done = new Set(); this.idle = 0; this.wait = TUNE.nudgeFirst; this.t = 0; this.rub = 0; this.praised = 0; this.sea = 0; this.birds = 0;
  }
  key(k) { return `d${this.day}.` + (this.little ? 'little.' : '') + k; }
  say(...keys) { this.emit('say', keys); }
  start(day) {
    this.reset(day); this.phase = 'intro'; this.emit('day', day);
    if (day === 1 && !this.little) this.say(this.key('intro'), 'quote', 'heb.1'); else this.say(this.key('intro'), 'heb.' + day);
  }
  get playing() { return this.phase === 'play' || this.phase === 'intro'; }
  // One of the seven was helped along. id keeps the same thing from counting twice.
  hit(id) {
    if (!this.playing || this.done.has(id) || this.count >= TUNE.seven) return false;
    this.done.add(id); this.count++; this.touch(); this.emit('count', this.count);
    if (this.count >= TUNE.seven) {
      if (this.day === 3 && this.part === 1) { this.phase = 'part'; this.t = 0; } else { this.phase = 'done'; this.t = 0; }
    }
    return true;
  }
  touch() { this.idle = 0; this.wait = TUNE.nudgeFirst; }
  praise() {
    if (this.little) return 'little.praise';
    this.praised++; return 'praise.' + ((this.praised - 1) % 3 + 1);
  }
  // What each touch means today
  rubbed(share) { this.touch(); this.rub = share; let n = 0; while (this.day === 1 && this.playing && this.count < Math.min(7, Math.floor(share / TUNE.rubPerPip))) { if (!this.hit('r' + this.count)) break; n++; } return n; }
  liftCloud(i) { return this.day === 2 && this.hit('c' + i); }
  raiseLand(i) { return this.day === 3 && this.part === 1 && this.hit('l' + i); }
  growLand(i) { return this.day === 3 && this.part === 2 && this.hit('g' + i); }
  // bright = dropped on the bright side of the sky. Returns 'placed' or 'back'
  placeLight(i, bright) {
    if (this.day !== 4 || this.done.has('s' + i)) return 'back';
    const ok = this.little || LIGHTS[i] === 'star' || (LIGHTS[i] === 'sun') === bright;
    if (!ok) { this.touch(); this.emit('back', { i, sun: LIGHTS[i] === 'sun' }); return 'back'; }
    return this.hit('s' + i) ? 'placed' : 'back';
  }
  tapSea() { if (this.day !== 5 || this.sea >= SEA.length) return null; const k = SEA[this.sea]; return this.hit('f' + this.sea) ? (this.sea++, k) : null; }
  flick(i) { return this.day === 5 && !this.done.has('b' + i) && this.hit('b' + i); }
  get pair() { return this.day === 6 ? PAIRS[this.count] : null; }
  settle(land) {
    const p = this.pair; if (!p || !this.playing) return 'back';
    if (land !== p.land && !this.little) { this.touch(); this.emit('back', { land }); return 'back'; }
    this.hit('p' + this.count); return 'home';
  }
  tick(dt) {
    this.t += dt; const quiet = !this.busy();
    if (this.phase === 'intro' && quiet && this.t > .8) { this.phase = 'play'; this.t = 0; this.idle = 0; this.emit('play', this.day); this.say(this.key('how')); }
    else if (this.phase === 'part' && quiet && this.t > 1.2) { this.part = 2; this.count = 0; this.phase = 'play'; this.t = 0; this.touch(); this.emit('part', 2); this.say(this.key('how2')); }
    else if (this.phase === 'play') {
      if (this.day === 7) {
        this.idle += dt;
        if (this.t > TUNE.restBeforeEnd && this.idle > 6 && quiet && !this.ended) { this.ended = true; this.say(this.key('close')); this.emit('end'); }
        return;
      }
      if (quiet) this.idle += dt;
      if (this.idle > this.wait) {
        this.idle = 0; this.wait = Math.min(TUNE.nudgeMax, this.wait * TUNE.nudgeGrow); this.emit('nudge', this.day);
        this.say(this.little ? this.key(this.part === 2 ? 'how2' : 'how') : `d${this.day}.nudge` + (this.part === 2 ? '2' : ''));
      }
    } else if (this.phase === 'done' && quiet && this.t > TUNE.afterPlay) {
      this.t = 0;
      if (this.day === 6 && !this.people) { this.people = true; this.emit('people'); this.say(...(this.little ? ['d6.little.people'] : ['d6.people', 'd6.people2'])); }
      else { this.phase = 'close'; this.people = false; this.emit('close', this.day); this.say(this.key('close')); }
    } else if (this.phase === 'close' && quiet && this.t > 1.5) { this.phase = 'night'; this.t = 0; this.emit('night', this.day); }
    else if (this.phase === 'night' && this.t > TUNE.nightfall) { this.ended = false; this.start(this.day + 1); }
  }
}
