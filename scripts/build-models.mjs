// Génère les modèles 3D de démonstration (public/models/*.glb), entièrement procéduraux.
// Usage : node scripts/build-models.mjs
// three est déjà installé (dépendance de @google/model-viewer). Unités : mètres, Y vers le haut.

import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { writeFileSync, mkdirSync } from "node:fs";

// --- Node : l'exporteur attend FileReader -------------------------------------------------
globalThis.FileReader ??= class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((r) => {
      this.result = r;
      this.onloadend?.();
    });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((r) => {
      this.result = `data:${blob.type || "application/octet-stream"};base64,${Buffer.from(r).toString("base64")}`;
      this.onloadend?.();
    });
  }
};

const V3 = THREE.Vector3;
const TAU = Math.PI * 2;
const col = (hex) => new THREE.Color(hex);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// --- Hasard reproductible + bruit ---------------------------------------------------------
function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed) {
  const r = rng(seed);
  const perm = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  const p = new Uint8Array(512);
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const val = Float32Array.from({ length: 256 }, () => r() * 2 - 1);
  const h = (x, y, z) => val[p[p[p[x & 255] + (y & 255)] + (z & 255)]];
  const f = (t) => t * t * (3 - 2 * t);
  const L = (a, b, t) => a + (b - a) * t;
  const n = (x, y, z) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = f(x - xi), yf = f(y - yi), zf = f(z - zi);
    return L(
      L(L(h(xi, yi, zi), h(xi + 1, yi, zi), xf), L(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), xf), yf),
      L(L(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), xf), L(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), xf), yf),
      zf,
    );
  };
  // fbm sur 3 octaves, résultat ~[-1, 1]
  return (x, y, z) => n(x, y, z) * 0.57 + n(x * 2.1, y * 2.1, z * 2.1) * 0.29 + n(x * 4.3, y * 4.3, z * 4.3) * 0.14;
}

// --- Outils de géométrie -------------------------------------------------------------------
/** Ajoute des couleurs par sommet. fn(position, normale, out) renvoie une THREE.Color. */
function paint(geo, fn) {
  if (geo.index === null) throw new Error("géométrie non indexée");
  for (const k of Object.keys(geo.attributes)) if (k !== "position" && k !== "normal") geo.deleteAttribute(k);
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const p = geo.attributes.position, n = geo.attributes.normal;
  const out = new Uint16Array(p.count * 3);
  const v = new V3(), nn = new V3(), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    nn.fromBufferAttribute(n, i);
    const r = typeof fn === "function" ? fn(v, nn, c) : fn;
    out[i * 3] = Math.round(clamp(r.r, 0, 1) * 65535);
    out[i * 3 + 1] = Math.round(clamp(r.g, 0, 1) * 65535);
    out[i * 3 + 2] = Math.round(clamp(r.b, 0, 1) * 65535);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(out, 3, true));
  return geo;
}

const lathe = (pts, segs = 160) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segs);

/** Interpolation linéaire dans une liste [[x, y], …] triée par x. */
function interp(table, x) {
  if (x <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) {
    const [x1, y1] = table[i];
    if (x <= x1) {
      const [x0, y0] = table[i - 1];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return table[table.length - 1][1];
}

/** Grille paramétrique u∈[0,1] × v∈[0,1] → position. wrapU : la grille se referme en u. */
function grid(nu, nv, fn, wrapU = false, flip = false) {
  const cu = wrapU ? nu : nu + 1;
  const pos = new Float32Array(cu * (nv + 1) * 3);
  const v3 = new V3();
  for (let i = 0; i < cu; i++)
    for (let j = 0; j <= nv; j++) {
      fn(i / nu, j / nv, v3);
      pos.set([v3.x, v3.y, v3.z], (i * (nv + 1) + j) * 3);
    }
  const idx = [];
  for (let i = 0; i < nu; i++) {
    const i2 = wrapU ? (i + 1) % nu : i + 1;
    for (let j = 0; j < nv; j++) {
      const a = i * (nv + 1) + j, b = i2 * (nv + 1) + j;
      if (flip) idx.push(a, a + 1, b, a + 1, b + 1, b);
      else idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/** Balaye une section le long d'une courbe. hints[i] oriente la section (normale locale). */
function sweep(pts, hints, section, scaleFn = () => 1) {
  const n = pts.length, K = section.length;
  const pos = new Float32Array(n * K * 3);
  const T = new V3(), N = new V3(), B = new V3(), q = new V3();
  for (let i = 0; i < n; i++) {
    T.subVectors(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]).normalize();
    N.copy(hints[i]).addScaledVector(T, -hints[i].dot(T)).normalize();
    B.crossVectors(T, N);
    const s = scaleFn(i / (n - 1));
    for (let k = 0; k < K; k++) {
      const [a, b] = section[k];
      q.copy(pts[i]).addScaledVector(N, a * s).addScaledVector(B, b * s);
      pos.set([q.x, q.y, q.z], (i * K + k) * 3);
    }
  }
  const idx = [];
  for (let i = 0; i < n - 1; i++)
    for (let k = 0; k < K; k++) {
      const k2 = (k + 1) % K;
      const a = i * K + k, b = i * K + k2, c = (i + 1) * K + k, d = (i + 1) * K + k2;
      idx.push(a, c, b, b, c, d);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

const ellipse = (halfA, halfB, K) =>
  Array.from({ length: K }, (_, k) => {
    const phi = (k / K) * TAU;
    return [halfA * Math.sin(phi), halfB * Math.cos(phi)];
  });

/** Feuille (basilic, menthe) le long de +X depuis l'origine. */
function leaf({ len, wid, fold = 0.25, droop = 0.2, serrate = 0, base, rib, seed = 1 }) {
  const nz = makeNoise(seed);
  const geo = grid(18, 8, (u, v, out) => {
    const w = wid * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.75)), 0.85) * (1 + serrate * Math.sin(u * 60));
    const s = v * 2 - 1;
    out.set(u * len, fold * Math.abs(s) * w + nz(u * 4, s * 2, 0) * len * 0.04 - droop * len * u * u, s * w);
  });
  return paint(geo, (p, _n, c) => {
    const s = Math.abs(p.z) / wid;
    return c.copy(base).lerp(rib, s < 0.08 ? 0.7 : 0).offsetHSL(0, 0, nz(p.x * 300, p.z * 300, 1) * 0.04);
  });
}

/** Rassemble les morceaux par matériau, fusionne et construit la scène. */
class Kit {
  parts = new Map();
  add(key, geo) {
    if (!this.parts.has(key)) this.parts.set(key, []);
    this.parts.get(key).push(geo);
  }
  build(name, materials) {
    const root = new THREE.Group();
    root.name = name;
    for (const [key, geos] of this.parts) {
      const mesh = new THREE.Mesh(mergeGeometries(geos), materials[key]);
      mesh.name = key;
      root.add(mesh);
    }
    return root;
  }
}

const M = (props) => new THREE.MeshPhysicalMaterial({ vertexColors: true, color: 0xffffff, ...props });
const at = (geo, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sx, sy, sz } = {}) => {
  const m = new THREE.Matrix4().compose(
    new V3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")),
    new V3(sx ?? s, sy ?? s, sz ?? s),
  );
  return geo.applyMatrix4(m);
};

// Glaçure crème + filet terracotta : la vaisselle de la marque.
const CERAMIC = col("#f4eee4");
const TERRA = col("#a8421f");

// =============================================================================================
// 1. Tagliatelles à la tomate, basilic et parmesan, dans une assiette creuse à large bord
// =============================================================================================
function pasta() {
  const r = rng(7), nz = makeNoise(11);
  const kit = new Kit();

  // Assiette creuse : profil fermé (dessous → bord → creux).
  const plateProfile = [
    [0, 0.004], [0.055, 0.004], [0.058, 0], [0.063, 0], [0.065, 0.005], [0.09, 0.015], [0.106, 0.026],
    [0.125, 0.0325], [0.1385, 0.0355], [0.1405, 0.038], [0.1385, 0.0412], [0.125, 0.0397], [0.104, 0.0362],
    [0.092, 0.031], [0.078, 0.0185], [0.06, 0.0115], [0.03, 0.0102], [0, 0.0100],
  ];
  kit.add("ceramique", paint(lathe(plateProfile, 128), CERAMIC));
  kit.add("filet", paint(at(new THREE.TorusGeometry(0.131, 0.0008, 6, 220), { rx: Math.PI / 2, y: 0.0402 }), TERRA));

  // Hauteur du fond de l'assiette, et dôme du nid de pâtes.
  const floor = (rr) => interp([[0, 0.0100], [0.03, 0.0102], [0.06, 0.0115], [0.078, 0.0185], [0.092, 0.031]], rr);
  const R = 0.078;
  const dome = (rr) => 0.05 * Math.pow(Math.max(0, 1 - (rr / R) ** 2), 0.62);
  const surf = (rr) => floor(rr) + dome(rr);
  // Le nid n'est pas un dôme parfait : quelques bosses selon l'angle.
  const lump = (rr, th) => 1 + 0.13 * nz(Math.cos(th) * 1.6 + 7, rr * 25, Math.sin(th) * 1.6);

  // Sauce étalée dans le creux, sous et autour du nid.
  const sauce = col("#a5301a"), sauceDark = col("#7c1f0f");
  kit.add(
    "sauce",
    paint(
      grid(200, 10, (u, v, out) => {
        const th = u * TAU;
        const edge = 0.081 + 0.007 * nz(Math.cos(th) * 2, Math.sin(th) * 2, 3);
        const rr = 0.03 + (edge - 0.03) * v;
        out.set(Math.cos(th) * rr, floor(rr) + 0.0004 + 0.0011 * (1 - v * v), Math.sin(th) * rr);
      }, true),
      (p, _n, c) => c.copy(sauce).lerp(sauceDark, clamp(nz(p.x * 90, 0, p.z * 90) + 0.3, 0, 1) * 0.6),
    ),
  );

  // Cœur du nid (masque les interstices entre les rubans).
  const pastaCol = col("#e8bd5c"), pastaDeep = col("#c99a3e"), tint = col("#b4391d");
  // Sauce : plus présente vers le sommet, en traînées.
  const coat = (p) => {
    const h = smooth(0.025, 0.06, p.y);
    return clamp(smooth(-0.15, 0.4, nz(p.x * 50, p.y * 50, p.z * 50)) * (0.6 + 0.4 * h) + h * 0.4, 0, 0.95);
  };
  kit.add(
    "pates",
    paint(
      lathe(Array.from({ length: 24 }, (_, i) => {
        const rr = R * 0.97 * (1 - i / 23);
        return [rr, floor(rr) + dome(rr) * 0.8];
      }), 96),
      (p, _n, c) => c.copy(pastaDeep).lerp(tint, coat(p) * 0.7),
    ),
  );

  // Les tagliatelles : rubans plats enroulés en nid, à la fourchette.
  const section = ellipse(0.0006, 0.0031, 4);
  for (let s = 0; s < 74; s++) {
    const layer = 0.8 + 0.24 * r();
    const th0 = r() * TAU, turns = 1.05 + r() * 1.2, dir = r() < 0.86 ? 1 : -1;
    const r0 = 0.048 + 0.028 * r(), r1 = 0.004 + 0.034 * r(), ph = r() * 20;
    // Chaque boucle est un peu penchée : les rubans se croisent au lieu de s'empiler.
    const tilt = 0.003 + 0.01 * r(), tiltPh = r() * TAU, wob = 6 + r() * 8;
    const pts = [], hints = [];
    const SEG = 64;
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG;
      const th = th0 + dir * turns * TAU * t;
      const rr = clamp(r0 + (r1 - r0) * smooth(0, 1, t) + 0.009 * Math.sin(t * wob + ph), 0.003, 0.077);
      const y = floor(rr) + dome(rr) * layer * lump(rr, th) + 0.0012 + 0.0018 * Math.sin(t * 23 + ph * 2)
        + tilt * Math.sin(th - tiltPh) * (dome(rr) / 0.05);
      pts.push(new V3(Math.cos(th) * rr, y, Math.sin(th) * rr));
      // Le ruban se couche sur le dôme, avec un peu de torsion.
      const slope = (dome(rr + 0.001) - dome(rr - 0.001)) / 0.002;
      const n = new V3(-slope * Math.cos(th), 1, -slope * Math.sin(th)).normalize();
      const tan = new V3(-Math.sin(th) * dir, 0, Math.cos(th) * dir);
      const a = 0.85 * Math.sin(t * 7 + ph);
      hints.push(n.multiplyScalar(Math.cos(a)).add(new V3().crossVectors(tan, n).multiplyScalar(Math.sin(a))));
    }
    const geo = sweep(pts, hints, section, (t) => Math.max(0.45, Math.min(1, t / 0.015, (1 - t) / 0.015)));
    kit.add("pates", paint(geo, (p, _n, c) => c.copy(pastaCol).lerp(tint, coat(p)).offsetHSL(0, 0, nz(p.x * 400, p.y * 400, p.z * 400) * 0.025)));
  }

  // Sauce tomate en dôme au sommet, avec des morceaux.
  const top = surf(0);
  const blob = new THREE.SphereGeometry(1, 56, 28);
  const bp = blob.attributes.position, v = new V3();
  for (let i = 0; i < bp.count; i++) {
    v.fromBufferAttribute(bp, i);
    const k = 1 + 0.2 * nz(v.x * 3.2, v.y * 3.2, v.z * 3.2) + 0.06 * nz(v.x * 9, v.y * 9, v.z * 9);
    v.multiplyScalar(k);
    if (v.y < 0) v.y *= 0.4;
    bp.setXYZ(i, v.x * 0.033, v.y * 0.013, v.z * 0.03);
  }
  blob.computeVertexNormals();
  at(blob, { y: top + 0.0012, x: 0.003 });
  const red = col("#9b2512"), redHi = col("#c8411d");
  kit.add("sauce", paint(blob, (p, _n, c) => c.copy(red).lerp(redHi, smooth(0.1, 0.6, nz(p.x * 160, p.y * 160, p.z * 160))).lerp(sauceDark, smooth(0.2, 0.7, -nz(p.x * 70, p.y * 70, p.z * 70)) * 0.7)));

  // Tomates cerises confites.
  for (const [th, rr] of [[2.1, 0.06], [2.62, 0.066]]) {
    const g = at(new THREE.SphereGeometry(0.0105, 32, 20), { x: Math.cos(th) * rr, z: Math.sin(th) * rr, y: surf(rr) + 0.004, sy: 0.86 });
    kit.add("tomate", paint(g, (p, _n, c) => c.set("#c42717").offsetHSL(0, 0, nz(p.x * 300, p.y * 300, p.z * 300) * 0.04)));
  }

  // Basilic au sommet.
  const basil = col("#3d7a2a"), basilRib = col("#7fae55");
  [[0.2, 0.036], [2.35, 0.031], [4.3, 0.034]].forEach(([ry, len], i) => {
    const g = leaf({ len, wid: len * 0.3, fold: 0.35, droop: 0.28, base: basil, rib: basilRib, seed: 30 + i });
    kit.add("feuille", at(g, { ry, rz: 0.2, x: 0.003 + Math.cos(-ry) * 0.003, y: top + 0.013, z: Math.sin(-ry) * 0.003 }));
  });

  // Copeaux de parmesan.
  const parm = col("#f0e2ae");
  for (let i = 0; i < 11; i++) {
    const th = r() * TAU, rr = 0.016 + r() * 0.042;
    const w = 0.012 + r() * 0.007, h = 0.006 + r() * 0.003, curl = (r() - 0.5) * 0.005;
    const g = grid(5, 3, (u, vv, out) => out.set((u - 0.5) * w, curl * Math.sin(u * Math.PI) + (r() - 0.5) * 0.0004, (vv - 0.5) * h * (0.6 + 0.4 * Math.sin(u * Math.PI))));
    const slope = (dome(rr + 0.001) - dome(rr - 0.001)) / 0.002;
    at(g, { ry: -th + r(), rz: Math.atan(slope) * 0.7, x: Math.cos(th) * rr, z: Math.sin(th) * rr, y: floor(rr) + dome(rr) * lump(rr, th) + 0.004 });
    kit.add("parmesan", paint(g, (p, _n, c) => c.copy(parm).offsetHSL(0, 0, nz(p.x * 500, p.y * 500, p.z * 500) * 0.05)));
  }

  // Poivre concassé.
  for (let i = 0; i < 45; i++) {
    const th = r() * TAU, rr = Math.sqrt(r()) * 0.07;
    const g = at(new THREE.SphereGeometry(0.00035 + r() * 0.0003, 5, 4), { x: Math.cos(th) * rr, z: Math.sin(th) * rr, y: floor(rr) + dome(rr) * lump(rr, th) + 0.0042, sy: 0.6 });
    kit.add("poivre", paint(g, col("#2a211c")));
  }

  return kit.build("Tagliatelles à la tomate", {
    ceramique: M({ roughness: 0.16, clearcoat: 0.7, clearcoatRoughness: 0.08 }),
    filet: M({ roughness: 0.3 }),
    sauce: M({ roughness: 0.32, clearcoat: 0.55, clearcoatRoughness: 0.2 }),
    pates: M({ roughness: 0.42, clearcoat: 0.3, clearcoatRoughness: 0.35, side: THREE.DoubleSide }),
    tomate: M({ roughness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.1 }),
    feuille: M({ roughness: 0.45, side: THREE.DoubleSide }),
    parmesan: M({ roughness: 0.75, side: THREE.DoubleSide }),
    poivre: M({ roughness: 0.8 }),
  });
}

// =============================================================================================
// 2. Tarte au chocolat : pâte sablée cannelée, ganache miroir, framboises, copeaux, feuille d'or
// =============================================================================================
function tart() {
  const r = rng(21), nz = makeNoise(5);
  const kit = new Kit();

  // Assiette à dessert, plus plate.
  const plateProfile = [
    [0, 0.003], [0.062, 0.003], [0.065, 0], [0.069, 0], [0.072, 0.004], [0.112, 0.012], [0.126, 0.017],
    [0.1278, 0.0192], [0.126, 0.0212], [0.112, 0.0168], [0.097, 0.0088], [0.05, 0.0076], [0, 0.0075],
  ];
  kit.add("ceramique", paint(lathe(plateProfile, 180), CERAMIC));
  kit.add("filet", paint(at(new THREE.TorusGeometry(0.1185, 0.0007, 6, 220), { rx: Math.PI / 2, y: 0.0186 }), TERRA));

  const Y0 = 0.0076; // la tarte repose sur l'assiette
  const FL = 30; // cannelures
  // Profil du fond de tarte : [rayon, hauteur, part de cannelure]
  const crust = [
    [0.0, 0.0, 0], [0.084, 0.0, 0.2], [0.0885, 0.0018, 0.7], [0.0902, 0.006, 1], [0.0904, 0.0195, 1],
    [0.0898, 0.0236, 0.9], [0.0882, 0.0262, 0.65], [0.0862, 0.0266, 0.45], [0.0845, 0.0254, 0.3],
    [0.0836, 0.0232, 0.15], [0.0833, 0.0195, 0.1],
  ];
  const flute = (th) => 0.0036 * Math.pow(0.5 + 0.5 * Math.cos(th * FL), 1.6);
  const crustCol = col("#c98a4b"), crustDark = col("#9c5f27"), crustLight = col("#ddb07a");
  const crustGeo = grid(FL * 12, crust.length - 1, (u, vv, out) => {
    const th = u * TAU;
    const k = Math.round(vv * (crust.length - 1));
    const [rr, y, f] = crust[k];
    const rad = rr + f * flute(th);
    out.set(Math.cos(th) * rad, Y0 + y + nz(Math.cos(th) * 6, y * 200, Math.sin(th) * 6) * 0.0004 * f, Math.sin(th) * rad);
  }, true, true);
  kit.add("pate", paint(crustGeo, (p, _n, c) => {
    const lip = smooth(0.021, 0.0262, p.y - Y0);
    c.copy(crustCol).lerp(crustDark, lip * 0.55).lerp(crustLight, smooth(0.2, 0.7, nz(p.x * 220, p.y * 220, p.z * 220)) * 0.45);
    return c.lerp(crustDark, smooth(0.35, 0.8, nz(p.x * 80, p.y * 80, p.z * 80)) * 0.35);
  }));

  // Ganache : disque légèrement bombé, ménisque contre la pâte.
  const GY = Y0 + 0.0212;
  const ganache = grid(180, 22, (u, vv, out) => {
    const th = u * TAU, rr = vv * 0.0838;
    out.set(Math.cos(th) * rr, GY + 0.0006 * (1 - vv * vv) + 0.0009 * smooth(0.9, 1, vv), Math.sin(th) * rr);
  }, true);
  kit.add("ganache", paint(ganache, (p, _n, c) => c.set("#3d1d10").lerp(col("#2a130a"), smooth(-0.2, 0.6, nz(p.x * 40, 0, p.z * 40)) * 0.5)));

  // Framboises : un croissant sur un côté.
  const rasp = col("#ad1238"), raspHi = col("#d8325a"), raspDeep = col("#7c0a26");
  const berries = [];
  // Framboises debout, ouverture vers le bas, en couronne sur un côté.
  for (let b = 0; b < 7; b++) {
    const th = -1.2 + b * 0.36 + (r() - 0.5) * 0.06;
    const rr = 0.064 + (b % 2) * 0.009 + (r() - 0.5) * 0.003;
    berries.push([th, rr]);
    const parts = [];
    parts.push(new THREE.SphereGeometry(0.0072, 16, 12).scale(1, 1.15, 1));
    const NB = 46;
    for (let i = 0; i < NB; i++) {
      const zz = 1 - (2 * (i + 0.5)) / NB;
      if (zz < -0.72) continue; // l'ouverture de la framboise
      const rad = Math.sqrt(1 - zz * zz), phi = i * 2.39996;
      const d = new THREE.SphereGeometry(0.0027 + r() * 0.0004, 7, 5);
      d.translate(Math.cos(phi) * rad * 0.0078, zz * 0.0092, Math.sin(phi) * rad * 0.0078);
      parts.push(d);
    }
    for (const g of parts) g.deleteAttribute("uv");
    const berry = mergeGeometries(parts);
    berry.computeVertexNormals();
    at(berry, { ry: r() * TAU, rx: (r() - 0.5) * 0.25, rz: (r() - 0.5) * 0.25, x: Math.cos(th) * rr, z: Math.sin(th) * rr, y: GY + 0.0069 });
    const tone = r();
    kit.add("framboise", paint(berry, (p, n, c) => c.copy(rasp).lerp(raspHi, smooth(0.6, 1, n.y) * 0.5 + tone * 0.15).lerp(raspDeep, smooth(0.2, 0.7, nz(p.x * 600, p.y * 600, p.z * 600)) * 0.4)));
  }

  // Menthe glissée entre les framboises.
  const mint = col("#4a8a35"), mintRib = col("#8fc06a");
  [[0.05, 0.022, 0.4], [0.15, 0.019, 2.2]].forEach(([dth, len, ry], i) => {
    const [th, rr] = berries[3];
    const g = leaf({ len, wid: len * 0.38, fold: 0.3, droop: 0.15, serrate: 0.06, base: mint, rib: mintRib, seed: 60 + i });
    kit.add("feuille", at(g, { ry: -th + ry, rz: 0.3, x: Math.cos(th + dth) * (rr - 0.006), z: Math.sin(th + dth) * (rr - 0.006), y: GY + 0.0135 }));
  });

  // Cigarettes de chocolat : une fine feuille enroulée sur elle-même.
  [[2.3, 0.03, 0.5, 0.034], [2.9, 0.045, 2.0, 0.028], [3.6, 0.028, 1.2, 0.03]].forEach(([th, rr, ry, L]) => {
    const pts = [], hints = [];
    const turns = 1.7;
    for (let k = 0; k <= 70; k++) {
      const t = k / 70, a = t * turns * TAU, rad = 0.0036 - t * 0.0016;
      pts.push(new V3(0, Math.cos(a) * rad, Math.sin(a) * rad));
      hints.push(new V3(0, Math.cos(a), Math.sin(a)));
    }
    const g = sweep(pts, hints, ellipse(0.00028, L / 2, 8));
    at(g, { ry: ry, x: Math.cos(th) * rr, z: Math.sin(th) * rr, y: GY + 0.0042 });
    kit.add("copeau", paint(g, (p, _n, c) => c.set("#4b2414").lerp(col("#6b3a20"), smooth(0, 0.7, nz(p.x * 300, p.y * 300, p.z * 300)) * 0.5)));
  });

  // Feuille d'or.
  for (let i = 0; i < 6; i++) {
    const [th, rr] = i < 3 ? berries[1 + i * 2] : [1.9 + r() * 1.4, 0.02 + r() * 0.04];
    const sz = 0.003 + r() * 0.002;
    const g = grid(3, 3, (u, vv, out) => out.set((u - 0.5) * sz, (r() - 0.5) * 0.0006, (vv - 0.5) * sz * (0.7 + r() * 0.3)));
    at(g, { ry: r() * TAU, rx: (r() - 0.5) * 0.6, x: Math.cos(th) * rr, z: Math.sin(th) * rr, y: GY + (i < 3 ? 0.0172 : 0.0012) });
    kit.add("or", paint(g, col("#d6a638")));
  }

  return kit.build("Tarte au chocolat", {
    ceramique: M({ roughness: 0.16, clearcoat: 0.7, clearcoatRoughness: 0.08 }),
    filet: M({ roughness: 0.3 }),
    pate: M({ roughness: 0.85 }),
    ganache: M({ roughness: 0.17, specularIntensity: 0.3 }),
    framboise: M({ roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
    feuille: M({ roughness: 0.45, side: THREE.DoubleSide }),
    copeau: M({ roughness: 0.5, side: THREE.DoubleSide }),
    or: M({ roughness: 0.25, metalness: 1, side: THREE.DoubleSide }),
  });
}

// =============================================================================================
// 3. Margarita : verre à gradins, bord givré au sel, rondelle de citron vert
// =============================================================================================
function margarita() {
  const r = rng(3), nz = makeNoise(9);
  const kit = new Kit();

  const outer = [
    [0, 0], [0.043, 0], [0.0455, 0.0015], [0.0448, 0.0035], [0.03, 0.005], [0.012, 0.0075], [0.0055, 0.014],
    [0.0042, 0.03], [0.0042, 0.084], [0.0068, 0.0915], [0.017, 0.0975], [0.0255, 0.1055], [0.029, 0.1155],
    [0.0312, 0.1235], [0.0405, 0.1302], [0.0525, 0.1425], [0.0602, 0.158], [0.0648, 0.1752],
  ];
  const inner = [
    [0.0632, 0.1752], [0.0585, 0.1585], [0.0507, 0.1442], [0.0392, 0.1325], [0.0293, 0.1262],
    [0.0272, 0.1165], [0.0238, 0.1072], [0.0158, 0.0998], [0.0055, 0.0948], [0, 0.0942],
  ];
  const glassProfile = [...outer, [0.0646, 0.1758], [0.0634, 0.1758], ...inner];
  kit.add("verre", paint(lathe(glassProfile, 160), col("#ffffff")));

  // Le cocktail : suit la paroi intérieure jusqu'au niveau.
  const LEVEL = 0.164;
  const wallR = (y) => interp([...inner].reverse().map(([rr, yy]) => [yy, rr]), y);
  const liq = [];
  for (let i = inner.length - 1; i >= 0; i--) {
    const [rr, y] = inner[i];
    if (y > LEVEL) break;
    liq.push([Math.max(0, rr - 0.0004), y + 0.0003]);
  }
  const rl = wallR(LEVEL) - 0.0004;
  liq.push([rl, LEVEL + 0.0006], [rl - 0.002, LEVEL], [0, LEVEL]);
  kit.add("cocktail", paint(lathe(liq, 120), col("#e2e8a6")));

  // Bord givré : cristaux de sel sur l'extérieur et la tranche du verre.
  const outerR = (y) => interp(outer.map(([rr, yy]) => [yy, rr]), y);
  for (let i = 0; i < 900; i++) {
    const th = r() * TAU;
    const low = 0.1625 + 0.0035 * nz(Math.cos(th) * 3, 0, Math.sin(th) * 3);
    const onTop = r() < 0.18;
    const y = onTop ? 0.1762 : low + (0.1755 - low) * Math.pow(r(), 0.7);
    const rr = onTop ? 0.0634 + r() * 0.0012 : outerR(y) + 0.0004;
    const s = 0.0007 + r() * 0.0009;
    const box = new THREE.BoxGeometry(s, s, s);
    box.deleteAttribute("normal");
    box.deleteAttribute("uv");
    const g = at(mergeVertices(box), { x: Math.cos(th) * rr, z: Math.sin(th) * rr, y, rx: r() * 3, ry: r() * 3, rz: r() * 3 });
    kit.add("sel", paint(g, col("#f6f4ef").offsetHSL(0, 0, -r() * 0.05)));
  }

  // Rondelle de citron vert, fendue et posée sur le bord.
  const LR = 0.026, LT = 0.006, SEGS = 10;
  const rind = col("#3d7c21"), pith = col("#eef0cf"), flesh = col("#9cc84b"), fleshHi = col("#c6e07c"), membrane = col("#e7eec0");
  const capColor = (x, z) => {
    const rr = Math.hypot(x, z) / LR;
    if (rr > 0.94) return rind.clone();
    if (rr > 0.86 || rr < 0.1) return pith.clone();
    const a = (Math.atan2(z, x) + TAU) % TAU;
    const f = (a * SEGS) / TAU - Math.floor((a * SEGS) / TAU);
    const edge = Math.min(f, 1 - f) * rr; // membranes entre quartiers
    if (edge < 0.035) return membrane.clone();
    return flesh.clone().lerp(fleshHi, smooth(0, 0.8, nz(rr * 30, a * 8, 0)) * 0.6);
  };
  const cap = (side) =>
    paint(
      grid(SEGS * 14, 16, (u, vv, out) => {
        const a = u * TAU * side;
        out.set(Math.cos(a) * vv * LR, Math.sin(a) * vv * LR, (side * LT) / 2 + side * 0.0005 * (1 - vv * vv));
      }, true, true),
      (p) => capColor(p.x, p.y),
    );
  const rindGeo = paint(
    grid(180, 3, (u, vv, out) => {
      const a = u * TAU;
      const bulge = 1 + 0.03 * Math.sin(vv * Math.PI);
      out.set(Math.cos(a) * LR * bulge, Math.sin(a) * LR * bulge, (vv - 0.5) * LT);
    }, true),
    (p, _n, c) => c.copy(rind).offsetHSL(0, 0, nz(p.x * 900, p.y * 900, p.z * 900) * 0.04),
  );
  const LTH = -0.26; // sur le côté du verre, de face pour la caméra par défaut
  const wheel = mergeGeometries([cap(1), cap(-1), rindGeo]);
  // Plan de la rondelle : contient l'axe radial et la verticale (fendue, glissée sur le bord).
  at(wheel, { ry: -LTH, rx: 0.08, x: Math.cos(LTH) * 0.0642, z: Math.sin(LTH) * 0.0642, y: 0.1755 + 0.003 });
  kit.add("citron", wheel);

  return kit.build("Margarita", {
    verre: M({ roughness: 0.04, transmission: 1, ior: 1.5, thickness: 0.002, transparent: true, opacity: 0.55, specularIntensity: 1 }),
    cocktail: M({ roughness: 0.12, transmission: 0.55, ior: 1.34, thickness: 0.03, attenuationColor: col("#c9d34f"), attenuationDistance: 0.06 }),
    sel: M({ roughness: 0.35 }),
    citron: M({ roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
  });
}

// --- Export ---------------------------------------------------------------------------------
const out = new URL("../public/models/", import.meta.url);
mkdirSync(out, { recursive: true });
const exporter = new GLTFExporter();
for (const [file, make] of [["tagliatelles.glb", pasta], ["tarte-chocolat.glb", tart], ["margarita.glb", margarita]]) {
  const scene = new THREE.Scene();
  scene.add(make());
  const glb = await exporter.parseAsync(scene, { binary: true });
  writeFileSync(new URL(file, out), Buffer.from(glb));
  console.log(file, `${(glb.byteLength / 1024).toFixed(0)} Ko`);
}
