export default { 4: { hit(w) { w.get('si').hop(2); w.get('ki').hop(2); } }, 5: { hit(w, i, t) { w.get(['ma', 'ro', 'si', 'ki', 'ma'][i % 5]).hop(); w.snd.play('splash'); } } };
