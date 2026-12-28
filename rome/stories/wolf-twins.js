export default {
  2: { done(w) { const t = w.get('tub'); t.hop(2); w.puff(t, 'heart', 14); } },
  3: { rub(w) { w.get('wolf').hop(); }, done(w) { w.get('b1').hop(2); w.get('b2').hop(2); w.puff(w.get('wolf'), 'heart', 16); } },
  4: { hit(w) { w.get('bird').hop(); w.snd.play('bird'); } },
  5: { done(w) { w.get('acca').pose('up').hop(2); w.puff(w.get('tub'), 'heart', 16); } }
};
