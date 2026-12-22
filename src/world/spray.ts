import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Points, ShaderMaterial } from 'three';
import { COMMON_GLSL } from './common.glsl';
import { DX, NX, X0 } from './bathymetry';
import { barrelPt, crestY } from './profile';
import type { SharedUniforms } from './uniforms';
import type { WaveField } from './waves';

const N = 9000;
/** Spray and mist: thrown off the lip, burst up on impact, boiling off whitewater, and kicked up by boards. */
export class Spray {
  readonly points: Points;
  private p = new Float32Array(N * 3); private v = new Float32Array(N * 3);
  private a = new Float32Array(N * 4); // size, alpha, life, maxLife
  private head = 0;
  private carry = 0;
  constructor(shared: SharedUniforms, private field: WaveField) {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.p, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('info', new BufferAttribute(this.a, 4).setUsage(DynamicDrawUsage));
    this.points = new Points(g, new ShaderMaterial({
      uniforms: { ...shared.u }, transparent: true, depthWrite: false,
      vertexShader: /* glsl */ `
        attribute vec4 info; varying float vA; varying float vS; varying vec3 vW; uniform vec2 uRes;
        void main(){ vec4 mv=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; vW=position;
          float t=info.z/max(info.w,.01); vA=info.y*smoothstep(0.,.12,t)*(1.-t); vS=fract(position.x*3.7+position.z);
          gl_PointSize=min(uRes.y*.35,info.x*(1.+t*1.6)*projectionMatrix[1][1]*uRes.y*.5/max(-mv.z,.3)); if(info.z>=info.w||-mv.z<.35) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: /* glsl */ `
        varying float vA,vS; varying vec3 vW; ${COMMON_GLSL}
        uniform vec3 uFoamCol;
        void main(){ vec2 q=gl_PointCoord-.5; float n=texture2D(uPuffs,gl_PointCoord*.17+vS).b,n2=texture2D(uNoise,gl_PointCoord*.3+vS*1.7).r; float r=length(q)*2.+(n2-.5)*.9; if(r>1.) discard;
          float al=vA*smoothstep(1.,.2,r)*smoothstep(.2,.8,n+.4*(1.-r));
          vec3 c=uFoamCol*(.55+.22*dot(uSun,vec3(.333)))*mix(uAmbient+.3,vec3(1.),.6);
          gl_FragColor=vec4(applyHaze(c,vW),al); }`,
    }));
    this.points.frustumCulled = false; this.points.renderOrder = 20;
  }
  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, alpha: number, life: number) {
    const i = this.head; this.head = (this.head + 1) % N;
    this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z;
    this.v[i * 3] = vx; this.v[i * 3 + 1] = vy; this.v[i * 3 + 2] = vz;
    this.a[i * 4] = size; this.a[i * 4 + 1] = alpha; this.a[i * 4 + 2] = 0; this.a[i * 4 + 3] = life;
  }
  private pt: [number, number] = [0, 0];
  private q = { s: 0, H: 0, st: 0, b: 0, hol: 0 };
  update(dt: number, focusX: number) {
    if (dt <= 0) return;
    const { p, v, a, field } = this, wind = field.session.wind, R = Math.random;
    for (let i = 0; i < N; i++) {
      const o = i * 4; if (a[o + 2] >= a[o + 3]) continue;
      a[o + 2] += dt; const j = i * 3;
      const drag = Math.exp(-dt * (a[o] > 0.5 ? 1.8 : 0.5));
      v[j] *= drag; v[j + 2] = v[j + 2] * drag - wind * 1.6 * dt; v[j + 1] = v[j + 1] * drag - (a[o] > 0.5 ? 2.2 : 8.5) * dt;
      p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * dt;
      if (p[j + 1] < -0.6) a[o + 2] = a[o + 3];
    }
    this.carry += dt * 60; const ticks = Math.floor(this.carry); this.carry -= ticks;
    for (let k = 0; k < ticks; k++) for (const w of field.waves) {
      if (w.H0 < 0.25) continue;
      for (let n = 0; n < 46; n++) {
        const g = (R() + R() + R() - 1.5) / 1.5;
        const x = focusX + g * 170; const i = Math.round((x - X0) / DX); if (i < 1 || i > NX - 2) continue;
        const b = w.b[i], H = w.H[i]; if (b <= 0 || H < 0.18) continue;
        field.slice(w, x, this.q); const c = field.speedAt(w, x), z = -this.q.s, yc = crestY(H), hs = Math.sqrt(H);
        if (b < 1) {
          if (R() < 0.55) { // off the lip
            barrelPt(0.3 + R() * 0.06, this.q, this.pt);
            this.emit(x, this.pt[1] + 0.05, z + this.pt[0], (R() - 0.5) * 1.2, (0.6 + R() * 1.6) * hs, c * 0.8 - wind * 1.5 * R(), 0.1 + R() * 0.22 * hs, 0.5, 0.5 + R() * 0.6);
          }
          if (wind > 0 && R() < wind * 0.5) this.emit(x, yc, z, (R() - 0.5), 1.4 * hs * R() + 0.4, c * 0.35 - wind * 3, 0.22 + R() * 0.4, 0.09, 0.7 + R());
        } else if (b < 1.12) { // impact
          const f = 0.8 + 0.5 * H;
          this.emit(x + (R() - 0.5), R() * 0.4, z + H * (0.8 + 0.5 * R()), (R() - 0.5) * 3, (1.5 + R() * 3.4) * hs, c + R() * 2.4 * hs, 0.14 + R() * 0.3 * hs, 0.55, 0.6 + R() * 0.7);
          if (R() < 0.6) this.emit(x, 0.4, z + H, (R() - 0.5) * 1.5, (1.2 + R() * 1.8) * hs, c, f * (0.5 + 0.7 * R()), 0.16, 0.9 + R() * 0.8);
        } else if (R() < 0.34) { // boiling whitewater
          this.emit(x, yc * (0.5 + R() * 0.6), z + R() * H, (R() - 0.5) * 1.6, (0.7 + R() * 2) * hs, c + R() * 1.5, 0.1 + R() * 0.24 * hs, 0.5, 0.35 + R() * 0.5);
          if (R() < 0.25) this.emit(x, yc, z, 0, 0.7 * hs, c * 0.7, 0.4 * hs + R() * 0.5, 0.10, 1 + R());
        }
      }
    }
    (this.points.geometry.attributes.position as BufferAttribute).needsUpdate = true;
    (this.points.geometry.attributes.info as BufferAttribute).needsUpdate = true;
  }
}
