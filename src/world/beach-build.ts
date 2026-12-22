import { BufferAttribute, BufferGeometry, Color, Euler, Matrix4, Quaternion, Vector3 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Paint = number | Color | ((p: Vector3, n: Vector3, uv: [number, number]) => Color);
const M = new Matrix4(), Q = new Quaternion(), E = new Euler();

/** Collects simple shapes into one mesh with vertex colours. */
export class Builder {
  private parts: BufferGeometry[] = [];
  add(g: BufferGeometry, paint: Paint, pos: [number, number, number] = [0, 0, 0], rot: [number, number, number] = [0, 0, 0], scale: number | [number, number, number] = 1): this {
    const s = typeof scale === 'number' ? [scale, scale, scale] : scale;
    return this.addM(g, paint, M.compose(new Vector3(...pos), Q.setFromEuler(E.set(rot[0], rot[1], rot[2])), new Vector3(s[0], s[1], s[2])));
  }
  addM(g0: BufferGeometry, paint: Paint, m: Matrix4): this {
    const g = g0.index ? g0.toNonIndexed() : g0.clone();
    g.applyMatrix4(m);
    const p = g.getAttribute('position') as BufferAttribute, n = g.getAttribute('normal') as BufferAttribute, c = new Float32Array(p.count * 3);
    if (!g.getAttribute('uv')) g.setAttribute('uv', new BufferAttribute(new Float32Array(p.count * 2), 2));
    const uv = g.getAttribute('uv') as BufferAttribute, flat = typeof paint === 'function' ? null : new Color(paint), a = new Vector3(), b = new Vector3();
    for (let i = 0; i < p.count; i++) {
      const k = flat ?? (paint as (p: Vector3, n: Vector3, uv: [number, number]) => Color)(a.fromBufferAttribute(p, i), b.fromBufferAttribute(n, i), [uv.getX(i), uv.getY(i)]);
      c[i * 3] = k.r; c[i * 3 + 1] = k.g; c[i * 3 + 2] = k.b;
    }
    g.setAttribute('color', new BufferAttribute(c, 3));
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(name)) g.deleteAttribute(name);
    this.parts.push(g);
    return this;
  }
  /** Paints whole faces, for hard edges between colours. */
  addFaces(g: BufferGeometry, paint: (p: Vector3) => Color, lead = 0): this { // lead = single triangles before the quads start
    this.add(g, 0xffffff); const q = this.parts[this.parts.length - 1], p = q.getAttribute('position') as BufferAttribute, c = q.getAttribute('color') as BufferAttribute, a = new Vector3(), b = new Vector3();
    for (let i = 0, n = 3; i < p.count; i += n) { n = i < lead * 3 || i >= p.count - lead * 3 ? 3 : 6; a.set(0, 0, 0); for (let j = 0; j < n; j++) a.addScaledVector(b.fromBufferAttribute(p, i + j), 1 / n); const k = paint(a); for (let j = 0; j < n; j++) c.setXYZ(i + j, k.r, k.g, k.b); }
    return this;
  }
  build(): BufferGeometry { return mergeGeometries(this.parts)!; }
}

/** Tube along a list of points with a radius at each. Rounded ends. */
export function tube(pts: Vector3[], rad: number[], sides = 8, cap = true): BufferGeometry {
  const P = pts.slice(), R = rad.slice();
  if (cap) {
    const a = pts[0].clone().sub(pts[1]).normalize(), n = pts.length - 1, b = pts[n].clone().sub(pts[n - 1]).normalize();
    P.unshift(pts[0].clone().addScaledVector(a, rad[0] * 0.45)); R.unshift(rad[0] * 0.6); P.unshift(pts[0].clone().addScaledVector(a, rad[0] * 0.6)); R.unshift(0.001);
    P.push(pts[n].clone().addScaledVector(b, rad[n] * 0.45)); R.push(rad[n] * 0.6); P.push(pts[n].clone().addScaledVector(b, rad[n] * 0.6)); R.push(0.001);
  }
  const N = P.length, v = new Float32Array(N * (sides + 1) * 3), uv = new Float32Array(N * (sides + 1) * 2), idx: number[] = [];
  const t = new Vector3(), side = new Vector3(), up = new Vector3(0.31, 0.2, 0.93).normalize();
  for (let i = 0; i < N; i++) {
    t.copy(P[Math.min(N - 1, i + 1)]).sub(P[Math.max(0, i - 1)]).normalize();
    side.crossVectors(t, up).normalize(); up.crossVectors(side, t).normalize();
    for (let j = 0; j <= sides; j++) {
      const a = (j / sides) * Math.PI * 2, c = Math.cos(a) * R[i], s = Math.sin(a) * R[i], o = i * (sides + 1) + j;
      v.set([P[i].x + side.x * c + up.x * s, P[i].y + side.y * c + up.y * s, P[i].z + side.z * c + up.z * s], o * 3); uv.set([j / sides, i / (N - 1)], o * 2);
      if (i < N - 1 && j < sides) idx.push(o, o + sides + 1, o + 1, o + 1, o + sides + 1, o + sides + 2);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(v, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.getAttribute('normal') as BufferAttribute;
  for (let i = 0; i < N; i++) { // no crease where the tube closes
    const a = i * (sides + 1), b = a + sides, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l);
  }
  return g;
}
