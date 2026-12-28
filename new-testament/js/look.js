// Sky, sea, rain, rainbow and little effects.
import * as T from 'three';
export const U = { time: { value: 0 }, top: { value: new T.Color() }, bot: { value: new T.Color() }, sunK: { value: 1 }, storm: { value: 0 }, sun: { value: new T.Vector3(-.5, .62, .6).normalize() } };
const full = (m, order) => { const q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = order; return q; };
export function sky() {
  return full(new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { top: U.top, bot: U.bot, hz: { value: 0 }, asp: { value: 1 }, sunK: U.sunK },
    vertexShader: 'varying vec2 v; void main(){ v=position.xy; gl_Position=vec4(position.xy,1.,1.); }',
    fragmentShader: `uniform vec3 top,bot; uniform float hz,asp,sunK; varying vec2 v;
      void main(){ float h=clamp((v.y-hz)/max(.3,1.05-hz),0.,1.); vec3 c=mix(bot,top,pow(h,.75)); vec2 p=v*vec2(asp,1.)-vec2(-asp*.9,1.); c+=vec3(1.,.86,.6)*sunK*.28*exp(-dot(p,p)*1.1)*smoothstep(0.,.35,h);
        c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/255.; gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }), -10);
}
export function sea() {
  const m = new T.ShaderMaterial({ transparent: true, uniforms: { time: U.time, bot: U.bot, sun: U.sun, sunK: U.sunK, storm: U.storm, far: { value: 120 }, eye: { value: 20 }, a: { value: 1 }, ark: { value: 1 } },
    vertexShader: 'varying vec3 p; varying float d; uniform float time; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz; vec4 q=viewMatrix*w; d=-q.z; gl_Position=projectionMatrix*q; }',
    fragmentShader: `uniform float time,sunK,storm,far,eye,a,ark; uniform vec3 bot,sun; varying vec3 p; varying float d;
      float h(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); } float n(vec2 x){ vec2 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 q=p.xz*vec2(.42,.95); float t=time*(.35+.35*storm); float A=n(q+vec2(t,t*.4)),B=n(q*2.2-vec2(t*.9,-t*.3)),C=n(q*5.+vec2(t*1.3,t)); float w=A*.55+B*.3+C*.15;
        vec3 deep=mix(vec3(.030,.27,.47),vec3(.035,.10,.19),storm), lit=mix(vec3(.10,.52,.68),vec3(.10,.22,.34),storm); vec3 c=mix(deep,lit,smoothstep(.25,.75,w));
        c=mix(c,vec3(.86,.97,1.)*mix(1.,.55,storm),smoothstep(.70,.76,w)*.5);
        vec2 e=p.xz/vec2(6.3,1.9); float r=length(e)-1.; float ring=smoothstep(.30,.0,abs(r-.10-.05*sin(time*1.1+p.x))-.03*C)*step(0.,r+.3); c=mix(c,vec3(.92,.99,1.)*mix(1.,.6,storm),ring*.7*ark);
        c+=vec3(1.,.9,.7)*sunK*.35*smoothstep(.62,.8,B*.6+C*.4)*exp(-pow((p.x+4.+p.z*.25)/9.,2.));
        c=mix(c,bot,smoothstep(eye*1.02,eye+far,d)); gl_FragColor=vec4(c,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const g = new T.PlaneGeometry(260, 200); g.rotateX(-Math.PI / 2); const o = new T.Mesh(g, m); o.position.z = -30; o.renderOrder = 2; return o;
}
export function rain(n) {
  const p = new Float32Array(n * 6), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const f = i % 6 === 0, x = (Math.random() - .5) * 60, y = Math.random() * 30, z = f ? 3 + Math.random() * 7 : -3 - Math.random() * 22; p.set([x, y, z, x, y, z], i * 6); e.set([0, 1], i * 2); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('e', new T.BufferAttribute(e, 1));
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: U.time, k: { value: 0 } }, vertexShader: 'attribute float e; uniform float time; varying float v; void main(){ vec3 q=position; q.y=mod(position.y-time*15.,30.)-6.+e*1.1; q.x+=e*.14; v=e; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }',
    fragmentShader: 'uniform float k; varying float v; void main(){ gl_FragColor=vec4(.78,.88,1.,k*(.12+.42*(1.-v))); }' });
  const o = new T.LineSegments(g, m); o.frustumCulled = false; o.renderOrder = 8; return o;
}
// seven bands on one flat square; each is drawn between two angles
export function rainbow() {
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: true, uniforms: { lo: { value: [0, 0, 0, 0, 0, 0, 0] }, hi: { value: [0, 0, 0, 0, 0, 0, 0] }, guide: { value: -1 }, time: U.time, a: { value: 1 }, col: { value: ['#ff4b52', '#ff9336', '#ffe14d', '#4fcf5f', '#3fa2ff', '#4b57d8', '#a557dd'].map(c => new T.Color(c)) } },
    vertexShader: 'varying vec2 v; void main(){ v=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float lo[7],hi[7]; uniform float guide,time,a; uniform vec3 col[7]; varying vec2 v;
      void main(){ float r=length(v), an=atan(v.y,v.x); if(an<-1.57) an+=6.2832; float x=(1.-r)/.30*7.; vec4 o=vec4(0.); 
        for(int i=0;i<7;i++){ float b=x-float(i); float w=smoothstep(-.16,.16,b)*smoothstep(1.16,.84,b); float s=smoothstep(lo[i]-.012,lo[i]+.012,an)*smoothstep(hi[i]+.012,hi[i]-.012,an)*step(.001,hi[i]-lo[i]); float k=w*s*.93; o.rgb+=col[i]*k; o.a+=k;
          if(abs(float(i)-guide)<.5){ float g=w*(1.-s)*(.26+.16*sin(time*3.-an*5.)); o.rgb+=mix(col[i],vec3(1.),.45)*g; o.a+=g; } }
        o.rgb/=max(o.a,.001); o.a=min(o.a,.95)*a*smoothstep(-.02,.10,v.y); o.rgb+=.10*smoothstep(.25,.0,abs(fract(x)-.4))*o.a; if(o.a<.004) discard; gl_FragColor=o;
        #include <colorspace_fragment>
      }` });
  const o = new T.Mesh(new T.PlaneGeometry(2.1, 2.1), m); o.renderOrder = 1; return o;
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
