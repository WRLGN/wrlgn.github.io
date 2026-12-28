// written by build/build.py from build/scenes.py
export default {1:{start(w){w.time('grey',true)},done(w){w.time('day')}},4:{start(w){for(let i=0;i<5;i++)w.get('r'+i).hold('tassel',['#3f7fd0','#e2473f','#3f9b5a','#f08a3a','#8a57c4'][i])},done(w){for(const k of['a','b','c'])w.get(k).hop(3)}}};
