// Materials, sky and little effects.
import * as T from 'three';
import { R0, DEEP } from './world.js';
export const U = { rise: { value: [0, 0, 0, 0, 0, 0, 0] }, grow: { value: [0, 0, 0, 0, 0, 0, 0] }, time: { value: 0 }, sun: { value: new T.Vector3(-.55, .6, .58).normalize() }, sunK: { value: 0 }, calm: { value: 0 }, warm: { value: 0 } };
const HEAD = `uniform float rise[7]; attribute vec4 la; attribute vec4 lb; varying float vH;
float H(){ return ${(-DEEP).toFixed(3)} + la.x*rise[0]+la.y*rise[1]+la.z*rise[2]+la.w*rise[3]+lb.x*rise[4]+lb.y*rise[5]+lb.z*rise[6]; }`;
export function landMat() {
  const m = new T.MeshLambertMaterial({ color: '#ffffff' });
  m.onBeforeCompile = s => {
    s.uniforms.rise = U.rise; s.uniforms.grow = U.grow;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${HEAD}\nuniform float grow[7]; attribute vec3 bare, green; varying vec3 vCol;`)
      .replace('#include <beginnormal_vertex>', `float h=H(); vH=h; float tot=la.x+la.y+la.z+la.w+lb.x+lb.y+lb.z+1e-4;
        float up=(la.x*rise[0]+la.y*rise[1]+la.z*rise[2]+la.w*rise[3]+lb.x*rise[4]+lb.y*rise[5]+lb.z*rise[6])/tot;
        float gr=(la.x*grow[0]+la.y*grow[1]+la.z*grow[2]+la.w*grow[3]+lb.x*grow[4]+lb.y*grow[5]+lb.z*grow[6])/tot;
        gr=smoothstep(0.,.35,gr*1.35-lb.w); vCol=mix(bare,green,gr); vec3 objectNormal=normalize(mix(position,normal,clamp(up,0.,1.)));`)
      .replace('#include <begin_vertex>', `vec3 transformed=position*(${R0.toFixed(1)}+h);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCol; varying float vH;').replace('#include <color_fragment>', `diffuseColor.rgb=vCol*(vH<0.03?mix(.82,1.,smoothstep(0.,.03,vH)):1.);`);
  };
  return m;
}
export function seaMat() {
  return new T.ShaderMaterial({
    uniforms: { rise: U.rise, time: U.time, sun: U.sun, sunK: U.sunK, calm: U.calm, warm: U.warm, fog: { value: 1 } },
    vertexShader: `${HEAD} varying vec3 vN,vD,vV; void main(){ vH=H(); vD=position; vec4 p=modelViewMatrix*vec4(position*${R0.toFixed(1)},1.); vN=normalize(normalMatrix*position); vV=normalize(-p.xyz); gl_Position=projectionMatrix*p; }`,
    fragmentShader: `uniform float time,sunK,calm,warm,fog; uniform vec3 sun; varying float vH; varying vec3 vN,vD,vV;
      float h3(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){ float sp=1.-.6*calm, t=time*sp; vec3 q=vD*7.; float a=n3(q+vec3(0,t*.25,t*.1)), b=n3(q*2.3-vec3(t*.3,0,0));
        vec3 N=normalize(vN+.10*vec3(a-.5,b-.5,0.)); float df=max(0.,dot(N,sun)), depth=smoothstep(-.105,0.,vH+.012*(a-.5));
        vec3 deep=vec3(.030,.235,.50), mid=vec3(.045,.42,.66), shal=vec3(.22,.75,.76); vec3 c=mix(mix(deep,mid,a*.55+.25),shal,depth*.9);
        c*=mix(vec3(.46,.52,.80),mix(vec3(1.06,1.02,.95),vec3(1.12,.92,.78),warm),df*.95);
        float foam=smoothstep(.02,.0,abs(vH+.026+.010*sin(t*.9)+.012*(b-.5))); foam=max(foam*.55,smoothstep(-.014,-.002,vH+.006*(b-.5))*.9); c=mix(c,vec3(.95,.99,1.)*(.55+.45*df),foam);
        float sl=pow(max(0.,dot(reflect(-sun,N),vV)),46.)*sunK; c+=vec3(1.,.93,.78)*sl*(.45+.55*smoothstep(.38,.66,b));
        c+=vec3(.95,1.,1.)*smoothstep(.77,.83,b*.65+a*.42)*.16*df;
        float fr=pow(1.-max(0.,dot(normalize(vN),vV)),3.); c=mix(c,vec3(.55,.80,.98)*(.35+.65*df),fr*.55);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}
// a soft blue ring of air around the world
export function airMesh() {
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.BackSide, blending: T.AdditiveBlending, uniforms: { k: { value: 0 }, sun: U.sun, warm: U.warm },
    vertexShader: `varying vec3 vN,vV; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-p.xyz); gl_Position=projectionMatrix*p; }`,
    fragmentShader: `uniform float k,warm; uniform vec3 sun; varying vec3 vN,vV; void main(){ float r=max(0.,-dot(vN,vV)); float a=pow(smoothstep(0.,.62,r),2.2)*k*(.35+.65*max(0.,.4+dot(vN,sun))); gl_FragColor=vec4(mix(vec3(.45,.78,1.),vec3(1.,.72,.5),warm*.5)*a*.8,a*.8); }` });
  return new T.Mesh(new T.SphereGeometry(R0 * 1.24, 48, 32), m);
}
// The whole sky: bright side and night side, stars, and the dark of the first day (a rubbed-away mask)
export function sky(mask) {
  const m = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { asp: { value: 1 }, light: { value: 0 }, split: { value: 0 }, blue: { value: 0 }, stars: { value: 0 }, eve: { value: 0 }, warm: U.warm, time: U.time },
    vertexShader: `varying vec2 v; void main(){ v=position.xy; gl_Position=vec4(position.xy,1.,1.); }`,
    fragmentShader: `uniform float asp,light,split,blue,stars,eve,warm,time; varying vec2 v;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float star(vec2 p,float s,float d){ vec2 g=p*s,i=floor(g),f=fract(g)-.5; float r=h(i); if(r>d) return 0.; vec2 o=vec2(h(i+3.1),h(i+7.7))-.5; float q=length(f-o*.6); return smoothstep(.09+.06*h(i+1.),.0,q)*(.65+.35*sin(time*(.8+2.*h(i+5.))+r*90.)); }
      void main(){ vec2 p=v*vec2(asp,1.); vec2 ax=normalize(vec2(min(asp,1.4),asp<1.?-1.1:-.25)); float s=dot(p,ax)/length(vec2(asp,1.)*abs(ax)); 
        float nt=smoothstep(-.12,.62,s+.05*sin(p.y*3.))*split; nt=max(nt,eve);
        vec3 glow=mix(vec3(1.,.93,.78),vec3(.98,.98,.94),.5)*(1.-.10*length(v)); vec3 day=mix(glow,mix(vec3(.70,.90,.98),vec3(.27,.62,.90),smoothstep(-.9,1.,v.y)),blue);
        day=mix(day,mix(vec3(1.,.76,.60),vec3(.62,.60,.90),smoothstep(-.8,1.,v.y)),warm*.85);
        vec3 night=mix(vec3(.17,.16,.40),vec3(.045,.055,.19),smoothstep(-.9,.8,v.y)); vec3 c=mix(day,night,nt);
        c=mix(c,vec3(.93,.66,.62),.42*nt*(1.-nt)*4.*(.3+.7*blue)*.6);
        float st=star(p,9.,.35)+star(p+3.,17.,.3)*.7+star(p+9.,5.,.16)*1.2; c+=vec3(1.,.96,.85)*st*stars*smoothstep(.25,.85,nt);
        c*=mix(0.,1.,light); gl_FragColor=vec4(pow(c,vec3(2.2)),1.);
        #include <colorspace_fragment>
      }` });
  const q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = -10; return q;
}
export function dark(mask) {
  const m = new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { t: { value: mask }, k: { value: 1 }, asp: { value: 1 }, time: U.time, hint: { value: new T.Vector3(0, 0, 0) } },
    vertexShader: `varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader: `uniform sampler2D t; uniform float k,time,asp; uniform vec3 hint; varying vec2 v;
      void main(){ float m=texture2D(t,v).r; vec2 p=v*vec2(asp,1.); float w=.5+.5*sin(p.x*5.+time*.35+2.*sin(p.y*4.-time*.25)); 
        float a=smoothstep(.92,.12,m)*k; vec3 c=mix(vec3(.004,.004,.013),vec3(.012,.010,.040),w*.75); float rim=smoothstep(.0,.45,m)*smoothstep(1.,.45,m); c+=vec3(1.,.72,.36)*rim*.75;
        float d=length((v-hint.xy)*vec2(asp,1.)); c+=vec3(1.,.75,.4)*hint.z*smoothstep(.17,.0,d)*(.32+.14*sin(time*3.)); gl_FragColor=vec4(c,a);
        #include <colorspace_fragment>
      }` });
  const q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = 90; return q;
}
// sparkles, splashes and dust: one pool, one draw call
export class Bits {
  constructor(n) {
    this.n = n; this.i = 0; this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 4); this.s = new Float32Array(n); this.v = new Float32Array(n * 3); this.l = new Float32Array(n); this.m = new Float32Array(n); this.g = new Float32Array(n); this.z = new Float32Array(n);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('col', new T.BufferAttribute(this.c, 4)); g.setAttribute('size', new T.BufferAttribute(this.s, 1));
    const m = this.mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { px: { value: 1 } }, vertexShader: `attribute vec4 col; attribute float size; uniform float px; varying vec4 vC; void main(){ vC=col; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=size*px/-p.z; }`,
      fragmentShader: `varying vec4 vC; void main(){ vec2 q=gl_PointCoord-.5; float r=length(q); if(r>.5||vC.a<.01) discard; float star=max(0.,1.-14.*abs(q.x*q.y)*4.)*smoothstep(.5,.0,r); float a=vC.a*max(smoothstep(.34,.12,r),star*.9); gl_FragColor=vec4(vC.rgb,a);
        #include <colorspace_fragment>
      }` });
    this.o = new T.Points(g, m); this.o.frustumCulled = false; this.o.renderOrder = 20;
  }
  add(pos, vel, col, size, life, grav = 0) { const i = this.i = (this.i + 1) % this.n; this.p.set([pos.x, pos.y, pos.z], i * 3); this.v.set([vel.x, vel.y, vel.z], i * 3); this.c.set([col.r, col.g, col.b, 1], i * 4); this.z[i] = size; this.l[i] = this.m[i] = life; this.g[i] = grav; }
  burst(pos, dir, col, n, o = {}) { const v = new T.Vector3(), sp = o.speed ?? 1; for (let k = 0; k < n; k++) { v.set(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize().multiplyScalar(sp * (.4 + .8 * Math.random())).addScaledVector(dir, sp * (o.up ?? .8) * (.5 + Math.random())); const c = Array.isArray(col) ? col[k % col.length] : col; this.add(pos, v, c, (o.size ?? .16) * (.6 + .8 * Math.random()), (o.life ?? 1) * (.6 + .7 * Math.random()), o.grav ?? 0); } }
  tick(dt, up) { for (let i = 0; i < this.n; i++) { if (this.l[i] <= 0) { this.s[i] = 0; this.c[i * 4 + 3] = 0; continue; } this.l[i] -= dt; const g = this.g[i]; for (let k = 0; k < 3; k++) { this.v[i * 3 + k] *= 1 - .9 * dt; this.p[i * 3 + k] += this.v[i * 3 + k] * dt; } if (g) { const x = this.p[i * 3] - up.x, y = this.p[i * 3 + 1] - up.y, z = this.p[i * 3 + 2] - up.z, r = Math.hypot(x, y, z) || 1; this.v[i * 3] -= x / r * g * dt; this.v[i * 3 + 1] -= y / r * g * dt; this.v[i * 3 + 2] -= z / r * g * dt; } const q = Math.max(0, this.l[i] / this.m[i]); this.c[i * 4 + 3] = Math.min(1, q * 2); this.s[i] = this.z[i] * (.5 + .5 * q); } for (const a of ['position', 'col', 'size']) this.o.geometry.attributes[a].needsUpdate = true; }
}
