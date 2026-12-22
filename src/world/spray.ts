import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Points, ShaderMaterial } from 'three';
import { COMMON_GLSL } from './common.glsl';
import { DX, NX, X0 } from './bathymetry';
import { barrelPt, crestY } from './profile';
import type { SharedUniforms } from './uniforms';
import type { WaveField } from './waves';

const N = 26000;
/** Spray and mist: feathering off the crest, thrown by the lip, bursting on impact, boiling off whitewater, kicked up by boards. */
export class Spray {
  readonly points: Points;
  private p = new Float32Array(N * 3); private v = new Float32Array(N * 3);
  private a = new Float32Array(N * 4); // size, alpha, age, life
  private head = 0;
  constructor(shared: SharedUniforms, private field: WaveField) {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.p, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('info', new BufferAttribute(this.a, 4).setUsage(DynamicDrawUsage));
    g.setAttribute('seed', new BufferAttribute(new Float32Array(N).map(() => Math.random()), 1));
    this.points = new Points(g, new ShaderMaterial({
      uniforms: { ...shared.u }, transparent: true, depthWrite: false,
      vertexShader: /* glsl */ `
        attribute vec4 info; attribute float seed; varying float vA,vS,vBig; varying vec3 vW; uniform vec2 uRes;
        void main(){ vec4 mv=viewMatrix*vec4(position,1.); vW=position; vS=seed;
          // Mist is tested as if it sat in front of itself by its own radius, so water never slices it in half.
          float far=length(mv.xyz); gl_Position=projectionMatrix*vec4(mv.xyz*(1.-smoothstep(.12,.3,info.x)*min(.6,info.x*2.2/max(far,.1))),1.);
          float t=info.z/max(info.w,.01); vA=info.y*smoothstep(0.,.10,t)*(1.-t)*(1.-t*.3); vBig=smoothstep(.12,.3,info.x);
          float px=info.x*(1.+t*mix(.4,2.2,vBig))*projectionMatrix[1][1]*uRes.y*.5/max(-mv.z,.3);
          vA*=min(1.,px/1.6); gl_PointSize=clamp(px,1.6,uRes.y*.4); // tiny drops fade rather than flicker
          vA*=mix(1.,smoothstep(1.5,9.,-mv.z)*.8,vBig); // mist close to the lens would only grey the picture
          if(info.z>=info.w||-mv.z<.3) gl_Position=vec4(2.,2.,2.,1.); }`,
      fragmentShader: /* glsl */ `
        varying float vA,vS,vBig; varying vec3 vW; ${COMMON_GLSL}
        uniform vec3 uFoamCol;
        void main(){
          vec2 q=gl_PointCoord-.5; float ca=cos(vS*6.283),sa=sin(vS*6.283); q=mat2(ca,sa,-sa,ca)*q; q.y*=1.+.7*vBig;
          float r=length(q)*2.;
          float drop=smoothstep(1.,.3,r);
          // Mist: torn wisps cut from noise, never a visible disc.
          float n=texture2D(uNoise,q*.34+vS*vec2(7.3,3.1)).r*.6+texture2D(uNoise,q*.9+vS*vec2(1.7,9.1)).r*.4;
          float mist=smoothstep(.42,.78,n+.30*(1.-r))*smoothstep(1.,.25,r);
          float al=vA*mix(drop,mist,vBig); if(al<.004) discard;
          float k=.72+.24*dot(uSun,vec3(.333)); vec3 c=uFoamCol*k*mix(uAmbient*.6+.5,vec3(1.),.6);
          float back=pow(max(dot(normalize(vW-cameraPosition),uSunDir),0.),6.); c+=uSun*back*.5;
          gl_FragColor=vec4(applyHaze(c,vW),al); }`,
    }));
    this.points.frustumCulled = false; this.points.renderOrder = 20;
  }
  dispose() { this.points.geometry.dispose(); (this.points.material as ShaderMaterial).dispose(); this.points.removeFromParent(); }
  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, alpha: number, life: number) {
    const i = this.head; this.head = (this.head + 1) % N;
    this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z;
    this.v[i * 3] = vx; this.v[i * 3 + 1] = vy; this.v[i * 3 + 2] = vz;
    this.a[i * 4] = size; this.a[i * 4 + 1] = alpha; this.a[i * 4 + 2] = 0; this.a[i * 4 + 3] = life;
  }
  /** Splash from a body, board or hand. */
  burst(x: number, y: number, z: number, vx: number, vz: number, power: number, count: number) {
    const R = Math.random;
    for (let i = 0; i < count; i++) {
      const a = R() * 6.283, k = R() * power;
      this.emit(x + Math.cos(a) * 0.25, y, z + Math.sin(a) * 0.25, vx + Math.cos(a) * k, (0.5 + R()) * power * 1.3, vz + Math.sin(a) * k, 0.010 + R() * R() * 0.038, 0.85, 0.4 + R() * 0.5);
      if (R() < 0.12) this.emit(x, y, z, vx * 0.6, power * 0.5, vz * 0.6, 0.3 + R() * 0.3 * power, 0.18, 0.5 + R() * 0.5);
    }
  }
  /** Rooster tail off a turning board. (dx,dz) points where the water is thrown. */
  fan(x: number, y: number, z: number, dx: number, dz: number, vx: number, vz: number, power: number, dt: number) {
    const R = Math.random, n = Math.min(90, power * 900 * dt + R());
    for (let i = 0; i < n; i++) {
      const k = 0.4 + R() * 0.9;
      this.emit(x + (R() - 0.5) * 0.4, y + 0.02, z + (R() - 0.5) * 0.4, vx * 0.45 + dx * power * k * 3.2 + (R() - 0.5), power * k * (2.2 + R() * 1.6), vz * 0.45 + dz * power * k * 3.2 + (R() - 0.5), 0.010 + R() * R() * 0.034, 0.85, 0.45 + R() * 0.55);
      if (R() < 0.12) this.emit(x, y + 0.1, z, vx * 0.4 + dx * power * 1.5, power * 1.6, vz * 0.4 + dz * power * 1.5, 0.3 + R() * 0.4, 0.2 * Math.min(1, power), 0.5 + R() * 0.4);
    }
  }
  private pt: [number, number] = [0, 0];
  private q = { s: 0, H: 0, st: 0, b: 0, hol: 0 };
  update(dt: number, focusX: number) {
    if (dt <= 0) return;
    const { p, v, a, field } = this, wind = field.session.wind, R = Math.random;
    for (let i = 0; i < N; i++) {
      const o = i * 4; if (a[o + 2] >= a[o + 3]) continue;
      a[o + 2] += dt; const j = i * 3, mist = a[o] > 0.2;
      const drag = mist ? 1 - 1.7 * dt : 1 - 0.45 * dt;
      v[j] *= drag; v[j + 2] = v[j + 2] * drag - wind * (mist ? 3 : 0.8) * dt; v[j + 1] = v[j + 1] * drag - (mist ? 1.6 : 9.2) * dt;
      p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * dt;
      if (p[j + 1] < -0.7) a[o + 2] = a[o + 3];
    }
    // Emission per metre of breaking wave per second, thinner far from the viewer.
    const chance = (rate: number) => { const e = rate * dt; return Math.floor(e) + (R() < e % 1 ? 1 : 0); };
    for (const w of field.waves) {
      if (w.H0 < 0.3) continue;
      const i0 = Math.max(1, Math.round(focusX - 150 - X0)), i1 = Math.min(NX - 2, Math.round(focusX + 150 - X0));
      for (let i = i0; i < i1; i++) {
        const b = w.b[i], H = w.H[i];
        if (H < 0.25 || (b <= 0 && w.st[i] < 0.9)) continue;
        const x = X0 + i * DX, near = 1 / (1 + Math.abs(x - focusX) * 0.012), hs = Math.sqrt(H);
        field.slice(w, x, this.q); const c = field.speedAt(w, x), z = -this.q.s, yc = crestY(H);
        const X = () => x + R() * DX;
        if (b < 0.9 && wind > -0.2) // thin veil blown back off the crest
          for (let n = chance((3 + 16 * Math.max(0, wind)) * near * (b > 0 ? 1.6 : 1)); n > 0; n--) {
            this.emit(X(), yc + 0.05, z, (R() - 0.5) * 0.5, (0.5 + R() * 1.1) * hs, c * 0.55 - R() * 1.5, 0.025 + R() * 0.04, 0.7, 0.5 + R() * 0.7);
            if (R() < 0.3) this.emit(X(), yc + 0.1, z - 0.2, (R() - 0.5) * 0.4, (0.4 + R() * 0.6) * hs, c * 0.35 - wind * 2, 0.35 + R() * 0.5 * hs, 0.10, 0.8 + R() * 0.9);
          }
        if (b > 0.4 && b < 0.95) for (let n = chance(9 * b * near); n > 0; n--) { // soft mist that hides where the lip ends
          barrelPt(0.34 + R() * 0.03, this.q, this.pt); this.emit(X(), this.pt[1] - 0.1 * H * R(), z + this.pt[0] + 0.1 * H * R(), (R() - 0.5) * 0.8, (0.1 + R() * 0.6) * hs, c * 0.98, (0.3 + R() * 0.4) * hs, 0.20 * b, 0.4 + R() * 0.5);
        }
        if (b > 0.12 && b < 0.95) for (let n = chance((26 + 40 * b) * near); n > 0; n--) { // drops off the lip's edge
          barrelPt(0.33 + R() * 0.03, this.q, this.pt);
          this.emit(X(), this.pt[1] + 0.04, z + this.pt[0], (R() - 0.5) * 1.1, (0.2 + R() * 1.3) * hs, c * 0.95 + R() * 0.8, 0.025 + R() * 0.06, 0.8, 0.35 + R() * 0.45);
        }
        if (b >= 0.93 && b < 1.16) { // the lip lands: a wall of spray, heavier on bigger waves
          for (let n = chance((150 + 110 * H) * near); n > 0; n--) {
            const k = R();
            this.emit(X(), R() * 0.3 * H, z + H * (0.75 + 0.7 * R()), (R() - 0.5) * 2.6 * hs, (1.2 + 4.2 * k * k) * hs, c + (R() * 2.6 - 0.4) * hs, 0.025 + R() * 0.075, 0.85, 0.5 + R() * 0.75);
            if (R() < 0.22) this.emit(X(), 0.3 * H * R(), z + H * (0.6 + 0.6 * R()), (R() - 0.5) * 1.4, (0.8 + 2.4 * R()) * hs, c * 0.95, (0.35 + R() * 0.6) * hs, 0.26, 0.6 + R() * 0.9);
          }
        } else if (b >= 1.16) for (let n = chance((34 * (2.1 - b) + 10) * Math.min(1.5, H) * near); n > 0; n--) {
          this.emit(X(), yc * (0.45 + R() * 0.7), z + R() * H * 1.1, (R() - 0.5) * 1.3, (0.6 + R() * 1.9) * hs, c + R() * 1.4, 0.025 + R() * 0.06, 0.8, 0.3 + R() * 0.45);
          if (R() < 0.22) this.emit(X(), yc * 0.9, z + R() * 0.5, (R() - 0.5) * 0.5, (0.5 + R() * 0.7) * hs, c * 0.75, (0.3 + R() * 0.45) * hs, 0.15, 0.7 + R() * 0.8);
        }
      }
    }
    (this.points.geometry.attributes.position as BufferAttribute).needsUpdate = true;
    (this.points.geometry.attributes.info as BufferAttribute).needsUpdate = true;
  }
}
