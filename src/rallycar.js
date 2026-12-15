// === rallycar.js ===
// Item 5: Refined Rally Coupe Proportions (wider haunches, grounded stance, sculpted wing),
// Rain-Streaked Reflective Glass, Shaped Specular Paint Highlight Band, Controlled Non-Blowout Roof Scoops
(function (global) {
  'use strict';

  const PV = (global.PV = global.PV || {});
  const GRAVITY = 9.81;
  const mergeParts = (parts) => PV.mergeParts(parts, 'attrs');

  // Garage swatches are sRGB. The body shader works in linear light.
  PV.CAR_PAINTS = ['#22aab8', '#f34b25', '#ebf0ed', '#323941', '#ffc51b', '#4247c7', '#1354da', '#e1182e'];
  const linearColor = hex => hex.slice(1).match(/../g).map(pair => Math.pow(parseInt(pair, 16) / 255, 2.2));
  const paintColors = PV.CAR_PAINTS.map(linearColor);
  const stripeColors = [
    [0.98, 0.44, 0.06],
    ...['#232c3c', '#d03226', '#ffc347', '#1f2835', '#f7efa0', '#ffcf20', '#fafafa'].map(linearColor),
  ];

  function computeSmoothNormals(pos, idx) {
    const nrm = new Float32Array(pos.length);
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i]*3, b = idx[i+1]*3, c = idx[i+2]*3;
      const ux=pos[b]-pos[a], uy=pos[b+1]-pos[a+1], uz=pos[b+2]-pos[a+2];
      const vx=pos[c]-pos[a], vy=pos[c+1]-pos[a+1], vz=pos[c+2]-pos[a+2];
      const nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
      nrm[a]+=nx; nrm[a+1]+=ny; nrm[a+2]+=nz;
      nrm[b]+=nx; nrm[b+1]+=ny; nrm[b+2]+=nz;
      nrm[c]+=nx; nrm[c+1]+=ny; nrm[c+2]+=nz;
    }
    for (let i = 0; i < nrm.length; i += 3) {
      const l = Math.hypot(nrm[i], nrm[i+1], nrm[i+2]) || 1;
      nrm[i]/=l; nrm[i+1]/=l; nrm[i+2]/=l;
    }
    return Array.from(nrm);
  }

  function makeBox(cx, cy, cz, sx, sy, sz, matId, tiltX) {
    const hx = sx*0.5, hy = sy*0.5, hz = sz*0.5;
    const ct = Math.cos(tiltX || 0), st = Math.sin(tiltX || 0);
    const xf = (x, y, z) => [cx + x, cy + y*ct - z*st, cz + y*st + z*ct];
    const faces = [
      { n:[0,0,1],  v:[[-hx,-hy,hz],[hx,-hy,hz],[hx,hy,hz],[-hx,hy,hz]] },
      { n:[0,0,-1], v:[[hx,-hy,-hz],[-hx,-hy,-hz],[-hx,hy,-hz],[hx,hy,-hz]] },
      { n:[1,0,0],  v:[[hx,-hy,hz],[hx,-hy,-hz],[hx,hy,-hz],[hx,hy,hz]] },
      { n:[-1,0,0], v:[[-hx,-hy,-hz],[-hx,-hy,hz],[-hx,hy,hz],[-hx,hy,-hz]] },
      { n:[0,1,0],  v:[[-hx,hy,hz],[hx,hy,hz],[hx,hy,-hz],[-hx,hy,-hz]] },
      { n:[0,-1,0], v:[[-hx,-hy,-hz],[hx,-hy,-hz],[hx,-hy,hz],[-hx,-hy,hz]] },
    ];
    const pos = [], nrm = [], uv = [], attrs = [], idx = [];
    let b = 0;
    for (const f of faces) {
      const fn = [f.n[0], f.n[1]*ct - f.n[2]*st, f.n[1]*st + f.n[2]*ct];
      for (let i = 0; i < 4; i++) {
        const p = xf(f.v[i][0], f.v[i][1], f.v[i][2]);
        pos.push(p[0], p[1], p[2]); nrm.push(fn[0], fn[1], fn[2]);
        uv.push((2.24 - p[2]) / 4.48, 1.0 - (p[1] - 0.16) / 1.18);
        attrs.push(matId, 0, 0);
      }
      idx.push(b, b+1, b+2, b, b+2, b+3);
      b += 4;
    }
    return { positions: pos, normals: nrm, uvs: uv, attrs, indices: idx };
  }

  function makeRearNumberPlate() {
    // Dead-center #22 rear rally plate proudly mounted in front of trunk cove
    const x0 = 0.25, x1 = -0.25, y0 = 0.53, y1 = 0.77, z = -2.132;
    return {
      positions: [x0,y0,z,  x1,y0,z,  x1,y1,z,  x0,y1,z],
      normals:   [0,0,-1,   0,0,-1,   0,0,-1,   0,0,-1],
      uvs:       [0,1,      1,1,      1,0,      0,0],
      attrs:     [8,0,0,    8,0,0,    8,0,0,    8,0,0],
      indices:   [0,1,2, 0,2,3],
    };
  }

  function makeCylZ(cx, cy, cz, r, len, segs, matId, capFront = false) {
    const pos = [], nrm = [], uv = [], attrs = [], idx = [];
    for (let ring = 0; ring <= 1; ring++) {
      const z = cz + (ring - 0.5) * len;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        pos.push(cx + ca*r, cy + sa*r, z); nrm.push(ca, sa, 0);
        uv.push(i / segs, ring); attrs.push(matId, 0, 0);
      }
    }
    const stride = segs + 1;
    for (let i = 0; i < segs; i++) { const a = i, b = i + stride; idx.push(a, a+1, b, a+1, b+1, b); }
    if (capFront) {
      const base = pos.length / 3;
      for (let i=0; i<segs; i++) {
        const j = (stride+i)*3;
        pos.push(pos[j],pos[j+1],pos[j+2]);
        nrm.push(0,0,1); uv.push(0,0); attrs.push(matId,0,0);
        if (i >= 2) idx.push(base,base+i-1,base+i);
      }
    }
    return { positions: pos, normals: nrm, uvs: uv, attrs, indices: idx };
  }

  function makeTube3D(a, b, r, segs, matId) {
    const dx = b[0]-a[0], dy = b[1]-a[1], dz = b[2]-a[2];
    const up = Math.abs(dy) > Math.hypot(dx, dz) * 0.9 ? [1,0,0] : [0,1,0];
    let sx = dy*up[2]-dz*up[1], sy = dz*up[0]-dx*up[2], sz = dx*up[1]-dy*up[0];
    const sl = Math.hypot(sx, sy, sz) || 1; sx/=sl; sy/=sl; sz/=sl;
    let tx = dy*sz-dz*sy, ty = dz*sx-dx*sz, tz = dx*sy-dy*sx;
    const tl = Math.hypot(tx, ty, tz) || 1; tx/=tl; ty/=tl; tz/=tl;
    const pos = [], nrm = [], uv = [], attrs = [], idx = [];
    for (let ring = 0; ring <= 1; ring++) {
      const p = ring === 0 ? a : b;
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * Math.PI * 2, ca = Math.cos(ang), sa = Math.sin(ang);
        const nx = sx*ca + tx*sa, ny = sy*ca + ty*sa, nz = sz*ca + tz*sa;
        pos.push(p[0] + nx*r, p[1] + ny*r, p[2] + nz*r);
        nrm.push(nx, ny, nz); uv.push(i/segs, ring); attrs.push(matId, 0, 0);
      }
    }
    const stride = segs + 1;
    for (let i = 0; i < segs; i++) { const k = i, m = i + stride; idx.push(k, k+1, m, k+1, m+1, m); }
    return { positions: pos, normals: nrm, uvs: uv, attrs, indices: idx };
  }

  // Sculpted Cambered Airfoil GT Rear Wing Blade (smooth 12-point airfoil x 12 span stations)
  function makeAirfoilWing(yC, zC, spanW, chord, thick, matId, arch = 0.025) {
    const spanSegs = 12, profPts = 12;
    const pos = [], uv = [], attrs = [], idx = [];
    for (let si = 0; si <= spanSegs; si++) {
      const u = (si / spanSegs) * 2 - 1; // -1..1
      const x = u * spanW * 0.5;
      const droop = -arch * u * u;
      const sweepZ = -0.035 * u * u;
      for (let pi = 0; pi < profPts; pi++) {
        const ang = (pi / profPts) * Math.PI * 2;
        const cU = 0.5 * (1.0 - Math.cos(ang)); // 0 = leading edge, 1 = trailing edge
        const side = Math.sin(ang);
        const camber = Math.sin(cU * Math.PI) * thick * 0.65;
        const halfT = Math.sin(Math.pow(cU, 0.68) * Math.PI) * thick * 0.55;
        const ly = camber + side * halfT + (cU - 0.5) * 0.055; // pitched nose-down for downforce
        const lz = (0.5 - cU) * chord;
        pos.push(x, yC + ly + droop, zC + lz + sweepZ);
        uv.push(u * 0.5 + 0.5, pi / profPts);
        attrs.push(matId, 0, 0);
      }
    }
    for (let si = 0; si < spanSegs; si++) {
      for (let pi = 0; pi < profPts; pi++) {
        const np = (pi + 1) % profPts;
        const a = si*profPts + pi, b = si*profPts + np, c = (si+1)*profPts + pi, d = (si+1)*profPts + np;
        idx.push(a, c, b, b, c, d);
      }
    }
    return { positions: pos, normals: computeSmoothNormals(pos, idx), uvs: uv, attrs, indices: idx };
  }

  // Chiseled RALLY widebody polygonal wheel-arch flare (1:1 matches 车.png & 车2.jpg — crisp mechanical bevels, zero LEGO blocks!)
  function makeFenderFlare(side, zCenter, yCenter, archR, flareW, matBody, matDark, length, wide) {
    const segs = 18;
    const pos = [], nrm = [], uv = [], attrs = [], idx = [];
    const innerX = side * 0.90;
    const outerX = side * (0.90 + flareW);
    const lipX = side * (0.90 + flareW * 0.78);
    const pushQuad = (a, b, c, d, mat) => {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
      const base = pos.length / 3;
      // The arch travels from the nose to the rear. The positive-X side
      // needs reversed winding so the outer bevel survives backface culling.
      const verts = side < 0 ? [a, b, c, d] : [a, d, c, b];
      if (side > 0) { nx = -nx; ny = -ny; nz = -nz; }
      for (const p of verts) {
        pos.push(p[0], p[1], p[2]);
        nrm.push(nx, ny, nz);
        uv.push(Math.max(0, Math.min(1, (2.14 - p[2]) / 4.24)), Math.max(0, Math.min(1, 1.0 - (p[1] - 0.24) / 1.14)));
        attrs.push(mat, 0, 0);
      }
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    };
    const rIn = archR;
    const rMid = archR + 0.13;
    const rTop = archR + 0.22;
    const ring = (t) => {
      const ang = (-0.08 + t * 1.16) * Math.PI;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const box = 1.0 + (wide === 2 ? 0.16 : 0.08) * Math.pow(Math.abs(Math.sin(ang * 2.0)), 1.5);
      const dzIn = ca * rIn * 1.04 / length, dyIn = Math.max(-0.14, sa * rIn);
      const dzMid = ca * rMid * 1.08 * box / length, dyMid = Math.max(-0.14, sa * rMid * box);
      const dzTop = ca * rTop * 1.14 * box, dyTop = Math.max(-0.12, sa * rTop * 0.94);
      const tipFade = Math.sin(Math.max(0.05, Math.min(0.95, t)) * Math.PI);
      const ox = innerX + (outerX - innerX) * (0.45 + 0.55 * tipFade);
      const lx = innerX + (lipX - innerX) * (0.45 + 0.55 * tipFade);
      return {
        well: [innerX - side * 0.16, yCenter + dyIn, zCenter + dzIn],
        lip:  [lx,                   yCenter + dyIn, zCenter + dzIn],
        outer:[ox,                   yCenter + dyMid, zCenter + dzMid],
        root: [innerX,               yCenter + dyTop, zCenter + dzTop],
        seat: [side * 0.815,         yCenter + dyTop * 0.66, zCenter + dzTop * 0.97],
      };
    };
    let prev = ring(0);
    for (let i = 1; i <= segs; i++) {
      const cur = ring(i / segs);
      pushQuad(prev.seat, cur.seat, cur.root, prev.root, matBody);
      pushQuad(prev.root, cur.root, cur.outer, prev.outer, matBody);
      pushQuad(prev.outer, cur.outer, cur.lip, prev.lip, wide === 1 ? matDark : matBody);
      pushQuad(prev.lip, cur.lip, cur.well, prev.well, matDark);
      prev = cur;
    }
    return { positions: pos, normals: nrm, uvs: uv, attrs, indices: idx };
  }

  // The original widebody coupe has a long flat deck and tall wing stays.
  function rallyAero(wing) {
    if (wing === 1) return [
      makeAirfoilWing(0.959, -2.01, 1.61, 0.22, 0.052, 2),
      makeBox(0, 0.986, -2.10, 1.43, 0.034, 0.042, 0, 0.28),
    ];
    const high = wing === 2, top = high ? 1.49 : 1.24, half = high ? 0.94 : 0.83;
    const kit = [
      makeAirfoilWing(0.955, -2.01, 1.44, 0.11, 0.026, 2),
      makeAirfoilWing(top, -1.86, half * 2, 0.28, 0.044, 2),
      makeBox(0, top + 0.045, -1.98, half * 2 - 0.02, 0.022, 0.06, 2, -0.28),
    ];
    if (high) kit.push(makeAirfoilWing(top - 0.17, -1.815, half * 2, 0.24, 0.04, 2));
    for (const s of [-1, 1]) {
      kit.push(
        makeTube3D([s * 0.46, 0.92, -1.78], [s * 0.46, top + 0.02, -1.88], 0.028, 8, 2),
        makeTube3D([s * 0.46, top + 0.02, -1.88], [s * 0.46, top - 0.01, -1.76], 0.022, 6, 7),
        makeBox(s * (half + 0.02), top - 0.05, -1.84, 0.042, high ? 0.42 : 0.32, 0.40, 0, -0.24)
      );
    }
    return kit;
  }

  const exhaustKits = [
    { outlets: [0.54, 0.40, -0.40, -0.54], radius: 0.058 },
    { outlets: [-0.60], radius: 0.11 },
    { outlets: [-0.105, 0.105], radius: 0.085 },
  ];
  const outletZ = -2.298;
  // Both the mesh and the flame instances use the same transformed lip.
  function exhaustMount(model, exhaust) {
    const { outlets, radius } = exhaustKits[exhaust];
    const body = competition[model];
    const x = new Float32Array(4);
    outlets.forEach((pos, i) => { x[i] = pos * (body ? 0.828 : 1); });
    const y = body ? (model === 2 ? 0.281 : 0.237) : 0.29;
    const z = body ? (outletZ + 2.20) * 0.76 - body.rear + 0.018 : outletZ;
    return { x, y, z, radius: radius * (body ? 0.78 : 1), count: outlets.length };
  }

  function addExhaust(parts, exhaust) {
    const { outlets, radius } = exhaustKits[exhaust];
    for (const x of outlets) {
      const pipe = makeCylZ(x, 0.29, -2.16, radius, 0.26, 16, 15);
      // Front-facing bevel on the open end of the pipe, recessed dark bore.
      const rim = pipe.positions.length / 3;
      for (let i = 0; i <= 16; i++) {
        const a = i * Math.PI / 8;
        pipe.positions.push(x + radius * 0.78 * Math.cos(a), 0.29 + radius * 0.78 * Math.sin(a), outletZ);
        pipe.normals.push(0, 0, -1);
        pipe.uvs.push(i / 16, 0);
        pipe.attrs.push(15, 0, 0);
        if (i > 0) pipe.indices.push(i - 1, rim+i - 1, i, i, rim+i - 1, rim+i);
      }
      const bore = makeCylZ(x, 0.29, -2.248, radius * 0.78, 0.10, 16, 2);
      bore.indices.reverse();
      bore.normals = bore.normals.map(n => -n);
      parts.push(pipe, bore);
    }
  }

  // Body stations, axles, tread and tyre dimensions in metres.
  // A roof station gives the longitudinal position and height of the roof
  // rail, its half-width, and the matching station at the window sill.
  const competition = [
    null, // Rally 22 retains its separate widebody loft.
    { // Long bonnet, low two-seat canopy and a pinched fastback tail.
      front: 2.366, rear: 2.203, fw: 1.357, rw: -1.376, tire: 0.332, tread: 0.281,
      width: 0.952, corner: 0.325, nose: 0.659, hood: 0.823, belt: 0.928, tail: 0.858, plateY: 0.493,
      roof: [[-0.134,1.169,0.598,0.742], [-0.36,1.221,0.632,0.182],
             [-0.792,1.215,0.633,-0.692], [-1.148,1.137,0.590,-1.274],
             [-1.314,1.077,0.586,-1.784]],
      pillars: [0,2,3], doors: [2], flare: 0.048,
    },
    { // High squarish wagon, short overhangs, separate cargo windows.
      front: 2.125, rear: 2.068, fw: 1.312, rw: -1.353, tire: 0.392, tread: 0.278, clearance: 0.21,
      width: 0.933, corner: 0.166, nose: 0.959, hood: 1.048, belt: 1.103, tail: 1.084, plateY: 0.665,
      roof: [[0.495,1.574,0.749,0.984], [0.318,1.633,0.763,0.662],
             [-0.213,1.645,0.769,-0.202], [-1.105,1.641,0.766,-1.126],
             [-1.625,1.618,0.756,-1.725], [-1.751,1.59,0.736,-1.871]],
      pillars: [0,2,3,4], doors: [2,3], flare: 0.021,
    },
    { // Three-door supermini, upright hatch, short rear overhang.
      front: 1.99, rear: 1.99, fw: 1.20, rw: -1.28, tire: 0.318, tread: 0.225,
      width: 0.857, corner: 0.215, nose: 0.746, hood: 0.902, belt: 0.966, tail: 0.94, plateY: 0.612,
      roof: [[0.19,1.351,0.646,0.874], [-0.21,1.402,0.669,0.38],
             [-0.69,1.397,0.674,-0.56], [-1.30,1.36,0.651,-1.38], [-1.58,1.333,0.616,-1.75]],
      pillars: [0,2,3], doors: [2], flare: 0.035,
    },
    { // Longer wheelbase, five doors, third side light and shallow roof fall.
      front: 2.16, rear: 2.16, fw: 1.285, rw: -1.35, tire: 0.327, tread: 0.234,
      width: 0.888, corner: 0.288, nose: 0.711, hood: 0.878, belt: 0.975, tail: 0.931, plateY: 0.604,
      roof: [[0.125,1.325,0.657,0.863], [-0.14,1.378,0.679,0.49],
             [-0.46,1.397,0.692,-0.268], [-1.09,1.376,0.686,-1.139],
             [-1.452,1.329,0.661,-1.63], [-1.585,1.299,0.633,-1.91]],
      pillars: [0,2,3,4], doors: [2,3], flare: 0.018,
    },
    { // Three-box saloon. Long bonnet, narrow pillars, nearly level boot lid.
      front: 2.175, rear: 2.175, fw: 1.21, rw: -1.31, tire: 0.316, tread: 0.222,
      width: 0.843, corner: 0.207, nose: 0.708, hood: 0.845, belt: 0.913, tail: 0.902, plateY: 0.694,
      roof: [[0.114,1.295,0.613,0.70], [-0.16,1.349,0.645,0.34],
             [-0.432,1.357,0.647,-0.284], [-0.802,1.314,0.628,-1.047],
             [-0.94,1.258,0.607,-1.438]],
      pillars: [0,2,3], doors: [2,3], flare: 0.024,
    },
    { // Rising shoulder, broad rear quarter, steeply raked hatch.
      front: 2.00, rear: 2.00, fw: 1.224, rw: -1.336, tire: 0.326, tread: 0.241,
      width: 0.868, corner: 0.274, nose: 0.733, hood: 0.922, belt: 1.025, tail: 0.983, plateY: 0.568,
      roof: [[0.151,1.337,0.612,0.904], [-0.17,1.405,0.646,0.40],
             [-0.677,1.386,0.639,-0.562], [-1.197,1.304,0.586,-1.27],
             [-1.336,1.272,0.566,-1.711]],
      pillars: [0,2,3], doors: [2], flare: 0.057,
    },
  ];

  // A faceted surface can be sampled in either direction, including mirrored
  // parts. Choose the outward winding per triangle, keeping hard panel seams.
  function surface() {
    const mesh = { positions: [], normals: [], uvs: [], attrs: [], indices: [] };
    const tri = (a, b, c, mat, axis) => {
      const ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2];
      const vx=c[0]-a[0], vy=c[1]-a[1], vz=c[2]-a[2];
      let x=uy*vz-uz*vy, y=uz*vx-ux*vz, z=ux*vy-uy*vx;
      const len = Math.hypot(x, y, z);
      if (len < 1e-8) return;
      const flip = (Math.abs(axis) === 1 ? x : Math.abs(axis) === 2 ? y : z) * axis < 0;
      const inv = (flip ? -1 : 1) / len;
      const i = mesh.positions.length / 3;
      for (const p of [a,b,c]) {
        mesh.positions.push(...p);
        if (mat === 0 && p.skinNormal) mesh.normals.push(...p.skinNormal);
        else mesh.normals.push(x*inv, y*inv, z*inv);
        mesh.uvs.push((2.14 - p[2]) / 4.24, 1 - (p[1] - 0.24) / 1.14);
        mesh.attrs.push(mat, 0, 0);
      }
      mesh.indices.push(i, i + (flip ? 2 : 1), i + (flip ? 1 : 2));
    };
    const face = (pts, mat, axis) => {
      for (let i = 2; i < pts.length; i++) tri(pts[0], pts[i-1], pts[i], mat, axis);
    };
    const strip = (a, b, mat, axis) => {
      for (let i = 1; i < a.length; i++) face([a[i-1], a[i], b[i], b[i-1]], mat, axis);
    };
    return { mesh, face, strip };
  }

  // The loft splits vertices along UV seams, livery boundaries and moving
  // panels. Weld only their shading normals, weighted by the corner angle
  // so a diagonal through a quad doesn't bias the highlight toward one side.
  function smoothPanels({ positions: p, normals: n, attrs, indices }) {
    const clusters = new Map();
    const crease = Math.cos(42 * Math.PI / 180);
    // Rally 22 shares two corners across each pair of triangles.
    for (let corner = 0; corner < indices.length; corner++) {
      const base = corner - corner % 3;
      const i = 3 * indices[corner];
      if (attrs[i] !== 0 && attrs[i] !== 1) continue;
      const j = 3 * indices[base + (corner + 1) % 3];
      const k = 3 * indices[base + (corner + 2) % 3];
      const ax=p[j]-p[i], ay=p[j+1]-p[i+1], az=p[j+2]-p[i+2];
      const bx=p[k]-p[i], by=p[k+1]-p[i+1], bz=p[k+2]-p[i+2];
      const angle = Math.atan2(Math.hypot(ay*bz-az*by, az*bx-ax*bz, ax*by-ay*bx), ax*bx+ay*by+az*bz);
      const key = [attrs[i], Math.round(p[i]*1e5), Math.round(p[i+1]*1e5), Math.round(p[i+2]*1e5)].join(',');
      let groups = clusters.get(key);
      if (!groups) clusters.set(key, groups = []);
      let g = groups.find(v => v.nx*n[i] + v.ny*n[i+1] + v.nz*n[i+2] >= crease);
      if (!g) {
        g = { nx:n[i], ny:n[i+1], nz:n[i+2], x:0, y:0, z:0, corners:[] };
        groups.push(g);
      }
      g.x += n[i]*angle; g.y += n[i+1]*angle; g.z += n[i+2]*angle;
      g.corners.push(i);
    }
    for (const groups of clusters.values()) for (const g of groups) {
      if (g.corners.length < 2) continue;
      const length = Math.hypot(g.x,g.y,g.z);
      if (length < 1e-8) continue;
      for (const i of g.corners) {
        n[i] = g.x/length; n[i+1] = g.y/length; n[i+2] = g.z/length;
      }
    }
  }

  const lerpPoint = (a,b,t) => a.map((x,i) => x + (b[i]-x)*t);
  const sat = t => Math.max(0, Math.min(1, t));

  // Cut each lamp or vent along the folds of the bumper before projecting
  // it, so the bezels sweep round the corners and cannot disappear inside.
  function cutPanel(poly, axis, bound, sign) {
    const result = [];
    let a = poly[poly.length - 1];
    for (const b of poly) {
      const ca = sign * (a[axis] - bound), cb = sign * (b[axis] - bound);
      if ((ca < 0) !== (cb < 0)) result.push(lerpPoint(a,b,ca/(ca-cb)));
      if (cb >= 0) result.push(b);
      a = b;
    }
    return result;
  }

  function bumper(shape, spec, front) {
    const sign = front ? 1 : -1;
    const length = front ? spec.front : spec.rear;
    const width = spec.width - 0.016;
    const top = front ? spec.nose : spec.tail;
    const corner = front ? spec.corner : spec.corner * 0.575;
    const xSteps = [0, 0.37, 0.61, 0.78, 0.904, 0.969, 1];
    const roll = [0, 0.039, 0.118, 0.225, 0.407, 0.66, 1];
    const xs = xSteps.map(x => x * width);
    const bottom = spec.clearance || 0.145;
    const ys = [bottom, bottom + 0.042, 0.284, 0.412, 0.548, top - 0.06, top];
    const rake = front ? [0.014,0,0.019,0.01,0.021,0.061,0.092] : [0.10,0.083,0.016,0,0.013,0.049,0.066];
    const sample = (x, steps, values) => {
      let i = 1;
      while (i < steps.length - 1 && x > steps[i]) i++;
      const t = (x - steps[i-1])/(steps[i] - steps[i-1]);
      return values[i-1] + (values[i] - values[i-1]) * t;
    };
    const point = (x,y,lift=0) => [x, y, sign * (length - corner * sample(Math.abs(x), xs, roll) - sample(y, ys, rake) + lift)];
    for (const side of [-1,1]) {
      let prev;
      for (const [i,y] of ys.entries()) {
        const row = xs.map(x => point(side*x,y));
        if (prev) shape.strip(prev,row, i === 1 || (!front && i === 2) ? 2 : 0, 3*sign);
        prev = row;
      }
    }
    const grid = xs.slice(1).reverse().map(x => -x).concat(xs);
    function layer(points, mat, lift = 0.009, mirror = false) {
      for (const side of mirror ? [-1,1] : [1]) {
        const poly = points.map(([x,y]) => [x*side,y]);
        for (let i = 1; i < grid.length; i++) {
          const xPoly = cutPanel(cutPanel(poly,0,grid[i-1],1),0,grid[i],-1);
          if (xPoly.length < 3) continue;
          for (let j = 1; j < ys.length; j++) {
            const part = cutPanel(cutPanel(xPoly,1,ys[j-1],1),1,ys[j],-1);
            if (part.length >= 3) shape.face(part.map(([x,y]) => point(x,y,lift)),mat,3*sign);
          }
        }
      }
    }
    const bar = (x0,x1,y0,y1,mat,h,mirror=false) =>
      layer([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],mat,h,mirror);
    return { xs, ys, point, layer, bar, width, top, z: point(width,top)[2] };
  }

  function raceDimensions(model, wide) {
    const spec = competition[model];
    const extension = [0, 0.036, 0.071][wide];
    const shoulder = spec.width + extension;
    return {
      spec, shoulder, frontTrack: shoulder - 0.5 * spec.tread - 0.016,
      rearTrack: shoulder + spec.flare - 0.5 * spec.tread - 0.021,
    };
  }

  // Give opaque panels a dark inner surface wherever they can be seen
  // through a window. Reverse both winding and normals, leaving glass open.
  function cabinLining(panel) {
    return {
      positions: panel.positions, uvs: panel.uvs,
      normals: panel.normals.map(n => -n), indices: panel.indices.slice().reverse(),
      attrs: panel.attrs.map((_, i) => i % 3 === 0 ? 2 : 0),
    };
  }

  function bonnetDimensions(model) {
    const s = competition[model];
    const z = s ? s.roof[0][3] + 0.03 : 0.54;
    const nose = s ? s.front - 0.13 : 2.0;
    return {
      z, depth: nose - z, width: s ? (s.width - 0.061) * 0.78 : 0.8,
      y: s ? s.hood + 0.012 : 0.94, tip: s ? s.nose : 0.8,
    };
  }

  // Keep the moving panel last in the index buffer. Closed cars still submit
  // one body draw. The panel, scoop, pins and frame share the same hinge.
  function finishBody(parts, lid, model) {
    const d = bonnetDimensions(model);
    const inner = cabinLining(lid.mesh);
    inner.positions = inner.positions.map((v,i) => i % 3 === 1 ? v - 0.012 : v);
    const moving = [lid.mesh, inner, ...lid.trim];
    const rib = (x,t) => [x*d.width, d.y + (d.tip-d.y)*t - 0.026, d.z+d.depth*t];
    for (const side of [-1,1]) {
      moving.push(makeTube3D(rib(side*0.87,0.05),rib(side*0.86,0.91),0.022,6,2),
        makeTube3D(rib(side*0.84,0.12),rib(side*0.16,0.86),0.018,6,7));
    }
    for (const t of [0.1,0.88]) moving.push(makeTube3D(rib(-0.86,t),rib(0.86,t),0.023,6,2));
    return { body:mergeParts(parts.concat(moving)), hoodCount:moving.reduce((n,p)=>n+p.indices.length,0) };
  }

  // Local coordinates span the space between the firewall and the radiator.
  // The same drivetrain fits each body's own cowl, fender rails and nose height.
  function buildEngineBay(model, engine, gearbox) {
    const d = bonnetDimensions(model);
    const parts = [];
    const box = (...a) => parts.push(makeBox(...a));
    const tube = (a,b,r,id) => parts.push(makeTube3D(a,b,r,8,id));
    const pipe = (points,r,id) => {
      for (let i=1; i<points.length; i++) tube(points[i-1],points[i],r,id);
    };
    const axle = (x,y,z,r,len,id) => parts.push(makeCylZ(x,y,z,r,len,12,id,true));
    const cap = (x,y,z,r,id) => {
      tube([x,y-0.036,z],[x,y,z],r,id);
      const disk = surface();
      disk.face(Array.from({length:8},(_,i)=>[x+r*Math.cos(i*Math.PI/4),y,z+r*Math.sin(i*Math.PI/4)]),id,2);
      parts.push(disk.mesh);
    };

    box(0,-0.44,0.6,1.45,0.08,1.25,2);
    box(0,-0.26,0.04,1.42,0.44,0.09,2);
    box(0,-0.33,1.13,1.32,0.26,0.095,2);
    box(0,-0.2,1.13,1.23,0.024,0.065,7);
    for (const k of [-1,1]) {
      // Sloping inner wings, strut towers and cross-brace mounts.
      box(k*0.675,-0.29,0.59,0.12,0.345,1.16,2,Math.atan((d.y-d.tip)/1.2));
      cap(k*0.536,-0.126,0.24,0.105,7);
      cap(k*0.536,-0.10,0.24,0.06,2);
      cap(k*0.536,-0.084,0.24,0.029,11);
      tube([k*0.54,-0.103,0.24],[k*0.28,-0.078,0.161],0.019,9);
      for (const z of [0.35,0.74,1.03]) cap(k*0.627,-0.079-z*0.13,z,0.012,11);
    }
    tube([-0.28,-0.078,0.161],[0.28,-0.078,0.161],0.019,9);

    // Transverse four-cylinder, cam covers, ignition coils and intake runners.
    box(-0.133,-0.292,0.572,0.595,0.275,0.434,7);
    box(-0.133,-0.152,0.56,0.622,0.046,0.408,2);
    const cover = [19,9,20][engine];
    for (const z of [0.414,0.633]) {
      box(-0.133,-0.126,z,0.548,0.064,0.136,cover);
      box(-0.133,-0.091,z,0.48,0.009,0.018,11);
    }
    for (let i=0; i<4; i++) {
      const x = -0.327+i*0.129;
      cap(x,-0.098,0.523,0.039,2);
      cap(x,-0.088,0.523,0.015,7);
      pipe([[x,-0.226,0.701],[x,-0.183,0.815],[x,-0.207,0.889],[x*0.62,-0.331,0.969]],engine===1?0.055:0.042,19);
    }
    cap(-0.348,-0.072,0.629,0.046,2);
    box(-0.348,-0.068,0.629,0.053,0.009,0.011,11);
    // Ribbed bellhousing, stepped gear case and selector linkage.
    const housing = [0.33,0.291,0.362][gearbox];
    const ribCount = [5,7,4][gearbox];
    const y = -0.279, z = 0.626;
    const barrel = (x1,x2,r,id) => tube([x1,y,z],[x2,y,z],r,id);
    barrel(0.132,0.248,0.164,19);
    barrel(0.234,0.21+housing,0.131,19);
    barrel(0.183,0.207,0.174,7);
    barrel(0.218,0.24,0.168,[2,9,20][gearbox]);
    for (let i=0; i<ribCount; i++) {
      const x=0.254+(housing-0.063)*i/(ribCount-1);
      barrel(x,x+0.015,0.143,7);
    }
    box(0.226+housing,-0.279,z,0.039,0.231,0.234,7);
    box(0.366,-0.147,0.587,0.115,0.058,0.096,19);
    cap(0.366,-0.096,0.587,0.035,2);
    tube([0.366,-0.106,0.587],[0.44,-0.155,0.308],0.013,7);

    // Airbox, pressure piping, battery, header tank and turbo option.
    box(0.412,-0.26,0.95,0.301,0.146,0.201,2);
    for (let i=0; i<6; i++) box(0.308+i*0.041,-0.182,0.95,0.018,0.022,0.18,7);
    box(-0.528,-0.235,0.577,0.158,0.17,0.314,2);
    box(-0.528,-0.145,0.577,0.17,0.019,0.032,19);
    for (const k of [-1,1]) cap(-0.53,-0.127,0.58+k*0.112,0.026,k>0?9:7);
    box(0.212,-0.213,0.281,0.175,0.122,0.142,11);
    cap(0.21,-0.132,0.28,0.043,2);
    pipe([[-0.19,-0.195,0.345],[-0.19,-0.129,0.261],[-0.406,-0.127,0.255],
          [-0.562,-0.13,0.366],[-0.569,-0.172,0.782],[-0.439,-0.199,0.875]],0.036,2);
    if (engine===2) {
      axle(-0.387,-0.238,0.903,0.13,0.14,19);
      axle(-0.387,-0.238,0.988,0.088,0.047,7);
      axle(-0.387,-0.238,1.014,0.066,0.012,2);
      axle(-0.387,-0.238,1.022,0.021,0.012,11);
      pipe([[-0.473,-0.205,0.895],[-0.521,-0.201,1.048],[0.304,-0.211,1.054],[0.346,-0.235,0.98]],0.039,19);
      for (const x of [-0.267,0.19]) tube([x,-0.208,1.05],[x+0.06,-0.208,1.05],0.045,20);
    } else {
      box(-0.461,-0.246,0.895,0.223,0.104,0.189,2);
      for (let i=0; i<4; i++) box(-0.46,-0.184,0.835+0.043*i,0.193,0.021,0.018,7);
    }
    const mesh = mergeParts(parts);
    const sx = d.width/0.65, sz = d.depth/1.2;
    for (let i=0; i<mesh.positions.length; i+=3) {
      mesh.positions[i] *= sx;
      mesh.positions[i+1] += d.y;
      mesh.positions[i+2] = d.z + mesh.positions[i+2]*sz;
      mesh.normals[i] /= sx;
      mesh.normals[i+2] /= sz;
    }
    return mesh;
  }

  function buildRaceShell(model, wing, wide, exhaust, interior) {
    const {spec: s, shoulder} = raceDimensions(model,wide);
    const shape = surface(), glass = surface(), parts = [shape.mesh];
    const lid = surface();
    lid.trim = [];
    const nose = bumper(shape,s,true), tail = bumper(shape,s,false);
    const roof = s.roof, last = roof.length - 1;
    const a = roof[0][3], d = roof[last][3];
    const sill = (z, side) => {
      const t = sat((a - z) / (a - d));
      const x = s.width - 0.061 + 0.014 * Math.sin(Math.PI * t);
      const rise = model === 6 ? t*t : t;
      return [side*x, s.hood + (s.belt - s.hood)*rise, z];
    };
    const deck = (z, side) => {
      if (z < a && z > d) return sill(z,side);
      const f = z >= a, end = f ? nose : tail;
      const b = f ? a : d;
      const t = sat((z-b) / (end.z-b));
      const p = lerpPoint(sill(b,side),end.point(side*end.width, end.top),t);
      p[1] += (f ? 0.026 : 0.012) * Math.sin(t*Math.PI);
      return p;
    };

    // The cutout, lip, shoulder and door skin share a cross-section at every
    // station. The wheel well is closed at the back, leaving actual tyre clearance.
    const r = s.tire + 0.036;
    const stations = [tail.z, nose.z, 0, ...roof.map(row=>row[3])];
    for (const hub of [s.fw, s.rw]) {
      for (let i = 0; i <= 14; i++) stations.push(hub + r*Math.cos(i*Math.PI/14));
      for (const side of [-1,1]) stations.push(hub + side*(r+0.034), hub + side*(r+0.126));
    }
    const zs = stations.filter(z=>z>=tail.z && z<=nose.z).sort((x,y)=>x-y).filter((z,i,arr)=>!i || z-arr[i-1]>0.0001);
    const cross = (z, side) => {
      const end = z === nose.z ? nose : z === tail.z ? tail : null;
      if (end) return end.ys.map(y => end.point(end.width*side,y));
      const top = deck(z,side);
      const hub = z > 0 ? s.fw : s.rw, dz = Math.abs(z - hub);
      const arch = dz < r+0.001;
      const low = arch ? s.tire + Math.sqrt(Math.max(0, r*r-dz*dz)) : s.clearance || 0.145;
      const flare = sat(1 - (dz-r)/(wide === 2 ? 0.23 : 0.16));
      const wheel = shoulder + (z < 0 ? s.flare : 0);
      const door = s.width - 0.007;
      const w = door + (wheel-door)*flare;
      const y = top[1], gap = y-low;
      const hip = z < 0 && (model === 1 || model === 6) ? 0.026 * flare : 0;
      return [
        [side*(w - (arch ? 0.011 : 0.022)),low,z],
        [side*(w + 0.004),low+Math.min(0.039,0.13*gap),z],
        [side*(w + 0.006),low+Math.min(0.07,0.26*gap),z],
        [side*(w - 0.009 + flare*0.013),low+0.49*gap,z],
        [side*(door + hip + (w-door)*0.71),y-0.25*gap,z],
        [side*(door + hip + (w-door)*0.51),y-Math.min(0.051,0.122*gap),z],
        top,
      ];
    };
    for (const side of [-1,1]) {
      const rows = zs.map(z => cross(z,side));
      // Derive shared normals along the curved wheel shoulders. The crown
      // and cut edges keep their crease, with no diagonal specular seams.
      for (let i=1; i<rows.length-1; i++) {
        for (let j=1; j<=5; j++) {
          const up = rows[i][j+1], down = rows[i][j-1];
          const fore = rows[i+1][j], aft = rows[i-1][j];
          const slope = (up[0]-down[0])/(up[1]-down[1]);
          const sweep = (fore[0]-aft[0]-slope*(fore[1]-aft[1]))/(fore[2]-aft[2]);
          const ny = Math.max(-1.3,Math.min(1.3,-slope*side));
          const nz = Math.max(-1,Math.min(1,-sweep*side));
          const len = Math.hypot(1,ny,nz);
          rows[i][j].skinNormal = [side/len,ny/len,nz/len];
        }
      }
      let prev;
      for (const row of rows) {
        if (prev) {
          for (let j=1;j<row.length;j++) {
            const opening = prev[0][1] >= s.tire || row[0][1] >= s.tire;
            const carbon = model === 2 ? j<=2 : j===1 && (!opening || wide === 1);
            shape.face([prev[j-1],row[j-1],row[j],prev[j]],carbon ? 2 : 0,side);
          }
          const p = prev[0], q = row[0];
          shape.face([p,q,[side*0.51,q[1],q[2]],[side*0.51,p[1],p[2]]],2,-2);
          const floor = s.clearance || 0.15;
          if (p[1] > floor || q[1] > floor) {
            shape.face([[side*0.51,p[1],p[2]],[side*0.51,q[1],q[2]],[side*0.51,floor,q[2]],[side*0.51,floor,p[2]]],2,side);
          }
        }
        prev = row;
      }
      const archInnerF = s.fw-r-0.038, archInnerR = s.rw+r+0.038;
      parts.push(makeBox(side*(s.width-0.018),model===2 ? 0.253 : 0.181,(archInnerF+archInnerR)/2,
                         0.086 + wide*0.016,0.075,archInnerF-archInnerR+0.019,2));
      if (model === 2 || model === 3 || model === 5) {
        for (const hub of [s.fw,s.rw]) parts.push(makeBox(side*(shoulder-0.12),0.154,hub-r-0.053,0.236,0.167,0.019,2,0.082));
      }
    }
    parts.push(makeBox(0,(s.clearance || 0.145)+0.027,-0.04,1.15,0.063,s.front+s.rear-0.48,2));

    // Fold the hood and deck lid into the same perimeter as the bumpers.
    // The width stations continue over both windscreens and across the roof.
    const canopy = surface(), lining = surface();
    const screens = {};
    const floor = p => [p[0] * 0.94, 0.45, p[2]];
    const fractions = nose.xs.map(x=>x/nose.width);
    const row = (p, crown, bend) => fractions.map(t => [p[0]*t, p[1]+crown*(1-t*t), p[2]+bend*(1-t*t)]);
    const rail = (idx,side) => [side*roof[idx][2],roof[idx][1],roof[idx][0]];
    const roofRow = (i,side) => row(rail(i,side),0.035,i===0 ? 0.035 : i===last ? -0.023 : 0);
    for (const side of [-1,1]) {
      for (const end of [nose,tail]) {
        const front = end === nose, sign = front ? 1 : -1;
        const b = front ? a : d;
        const stations = zs.filter(z=>sign*(z-b)>0.00001).sort((x,y)=>sign*(y-x));
        let prev = end.xs.map(x=>end.point(x*side,end.top));
        for (const z of stations.slice(1).concat(b)) {
          const t = sat((z-end.z)/(b-end.z));
          const next = row(deck(z,side),0.022*t,(1-t)*sign*(front?s.corner:s.corner*0.575) + sign*0.044*t);
          if (front) {
            const ridge = Math.sin(Math.PI*t);
            next[2][1] += ridge*0.016;
            next[3][1] += ridge*0.021;
          }
          if (front) {
            lid.strip(prev.slice(0,4),next.slice(0,4),0,2);
            shape.strip(prev.slice(3),next.slice(3),0,2);
          } else shape.strip(prev,next,0,2);
          prev = next;
        }
        // Close the bulkheads under both screens down to the cabin floor.
        lining.strip(prev, prev.map(floor), 2, -sign*3);
        const roofEnd = roofRow(front ? 0 : last,side);
        const sheet = t => prev.map((p,i)=>lerpPoint(p,roofEnd[i],t));
        const lower = sheet(front ? 0.054 : 0.07), upper = sheet(0.92);
        if (side === 1) screens[front ? 'front' : 'rear'] = [lower[0], upper[0], lower[4]];
        canopy.strip(prev,lower,2,sign*3);
        glass.strip(lower.slice(0,5),upper.slice(0,5),1,sign*3);
        canopy.strip(lower.slice(4,6),upper.slice(4,6),2,sign*3);
        canopy.strip(lower.slice(5),upper.slice(5),0,sign*3);
        canopy.strip(upper,roofEnd,2,sign*3);
      }
      for (let i = 1; i <= last; i++) {
        canopy.strip(roofRow(i-1,side),roofRow(i,side),0,2);
      }

      // Inset side glazing, black frit, painted roof gutter and body-color
      // rear pillar. Door handles and reveals follow each model's B/C pillars.
      for (let i = 1; i <= last; i++) {
        const b0 = sill(roof[i-1][3],side), b1 = sill(roof[i][3],side);
        const t0 = rail(i-1,side), t1 = rail(i,side);
        lining.face([b0,b1,floor(b1),floor(b0)], 2, -side);
        lining.face([floor(b0),floor(b1),[0,0.45,b1[2]],[0,0.45,b0[2]]], 2, 2);
        if (i === last) {
          canopy.face([b0,b1,t1,t0],0,side);
          continue;
        }
        const l = s.pillars.includes(i-1) ? (i===1 ? 0.11 : 0.049) : 0;
        const r = s.pillars.includes(i) ? (i===last-1 ? 0.101 : 0.048) : 0;
        const pt = (u,v) => lerpPoint(lerpPoint(b0,b1,u),lerpPoint(t0,t1,u),v);
        const area = (u0,u1,v0,v1,m) => (m===1 ? glass : canopy).face(
          [pt(u0,v0),pt(u1,v0),pt(u1,v1),pt(u0,v1)],m,side);
        area(0,1,0,0.061,2);
        area(0,1,0.853,0.918,2);
        area(0,1,0.918,1,0);
        if (l) area(0,l,0.061,0.853,i===1 ? 0 : 2);
        if (r) area(1-r,1,0.061,0.853,2);
        area(l,1-r,0.061,0.853,1);
      }
      for (const i of s.doors) {
        const z = roof[i][3]+0.159, y = sill(z,side)[1]-0.112;
        const handleX = cross(z,side)[4][0];
        parts.push(makeBox(handleX,y,z,0.052,0.036,0.147,2),
                   makeBox(handleX+side*0.015,y+0.006,z,0.044,0.019,0.127,model===4?7:0));
        const seam = cross(roof[i][3],side).slice(1);
        for (const p of seam) p[0] += side*0.003;
        shape.strip(seam,seam.map(p=>[p[0],p[1],p[2]+0.009]),2,side);
      }
      const mz = a - 0.228;
      const mirrorX = model <= 2 ? s.width + 0.086 : 0.96;
      parts.push(makeTube3D([side*(s.width-0.105),s.hood+0.058,mz+0.051],[side*(mirrorX-0.046),s.hood+0.095,mz],0.022,6,2));
      const mirror = [[-0.093,0.015],[-0.057,0.048],[0.063,0.044],[0.093,0.022],
                      [0.084,-0.027],[0.042,-0.049],[-0.075,-0.036]];
      const bezel = (t,z) => mirror.map(([x,y])=>[side*(mirrorX+x*t),s.hood+0.118+y*t,mz+z-x*0.193]);
      const lip = bezel(1,-0.041), cap = bezel(0.72,0.048);
      shape.face(lip,2,-3);
      shape.face(bezel(0.86,-0.046),7,-3);
      shape.face(cap,model===4?7:0,3);
      for(let i=0;i<lip.length;i++) {
        const j = (i+1)%lip.length;
        const axis = i===0 || i===1 ? 2 : i===2 || i===3 ? side : i===6 ? -side : -2;
        shape.face([lip[i],lip[j],cap[j],cap[i]],i>=4?2:0,axis);
      }
    }
    // Keep the hood, windows and roof separate even when their seams touch.
    for (const panel of [shape, canopy, lid, glass]) smoothPanels(panel.mesh);
    parts.push(canopy.mesh);
    interior.push(cabinLining(canopy.mesh), lining.mesh);
    addRaceTrim(parts,shape,s,model,wing,exhaust,nose,tail,lid);
    return { ...finishBody(parts,lid,model), screens, glass:mergeParts([glass.mesh]), chaseInterior:mergeParts(interior) };
  }

  function addRaceTrim(parts, shape, s, model, wing, exhaust, front, rear, lid) {
    const grille = points => front.layer(points, 2, 0.012);
    const lamps = points => front.layer(points, 2, 0.013, true);
    const beam = points => front.layer(points, 6, 0.028, true);
    const cluster = points => rear.layer(points, 2, 0.012, true);
    const red = points => rear.layer(points, 4, 0.022, true);
    const reverse = points => rear.layer(points, 18, 0.022, true);
    const circle = (x,y,r) => Array.from({length:12},(_,i)=>[x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6)]);
    const projector = (x,y,r) => {
      front.layer(circle(x,y,r+0.015),7,0.021,true);
      front.layer(circle(x,y,r),6,0.029,true);
    };
    if (model === 1) {
      // Deep splitter, low central intake, slim blade lights and brake ducts.
      grille([[-0.345,0.512],[0.345,0.512],[0.539,0.262],[0.416,0.207],[-0.416,0.207],[-0.539,0.262]]);
      for (let i=0;i<4;i++) {
        const w = 0.457-i*0.045;
        front.bar(-w,w,0.262+i*0.063,0.271+i*0.063,7,0.018);
      }
      lamps([[0.367,0.539],[0.862,0.657],[0.835,0.529],[0.513,0.471]]);
      beam([[0.413,0.541],[0.836,0.639],[0.812,0.599],[0.486,0.521]]);
      beam([[0.603,0.519],[0.803,0.566],[0.798,0.546],[0.632,0.506]]);
      lamps([[0.538,0.448],[0.866,0.492],[0.777,0.223],[0.644,0.242]]);
      parts.push(makeAirfoilWing(0.152,2.297,1.88,0.312,0.043,2));
      for (const k of [-1,1]) {
        parts.push(makeBox(k*0.965,0.155,0,0.102,0.063,1.94,2));
        for (let i=0;i<4;i++) {
          parts.push(makeBox(k*0.492,0.819-0.007*i,1.259+0.099*i,0.284,0.026,0.055,2,0.19));
        }
      }
      // One continuous red blade with two short returns at each corner.
      rear.layer([[-0.897,0.812],[0.897,0.812],[0.829,0.626],[-0.829,0.626]],2,0.012);
      rear.bar(-0.855,0.855,0.738,0.777,4,0.022);
      red([[0.645,0.707],[0.843,0.707],[0.809,0.662],[0.592,0.662]]);
      reverse([[0.362,0.702],[0.552,0.702],[0.513,0.675],[0.36,0.675]]);
    } else if (model === 2) {
      // Upright grille with round projectors, skid guard, rails and rack.
      grille([[-0.848,0.897],[0.848,0.897],[0.829,0.57],[-0.829,0.57]]);
      for (let i=-3;i<=3;i++) {
        const x = i*0.116;
        front.bar(x-0.021,x+0.021,0.594,0.87,7,0.022);
      }
      projector(0.655,0.731,0.122);
      front.bar(-0.852,0.852,0.331,0.536,2,0.011);
      front.bar(0.579,0.768,0.409,0.465,6,0.021,true);
      front.layer([[-0.493,0.418],[0.493,0.418],[0.395,0.227],[-0.395,0.227]],7,0.025);
      for (let i=-2;i<=2;i++) front.bar(i*0.14-0.026,i*0.14+0.026,0.258,0.367,2,0.034);
      for (const k of [-1,1]) {
        parts.push(makeTube3D([k*0.972,0.244,-0.835],[k*0.972,0.244,0.796],0.049,8,7),
                   makeTube3D([k*0.601,1.741,0.333],[k*0.601,1.741,-1.426],0.031,8,2));
        for (const z of [0.217,-1.297]) {
          parts.push(makeBox(k*0.601,1.682,z,0.069,0.126,0.122,2));
        }
      }
      for (const z of [0.217,-0.541,-1.297]) parts.push(makeBox(0,1.743,z,1.351,0.048,0.071,2));
      parts.push(makeBox(0,1.739,0.298,1.157,0.095,0.132,2));
      for (let i=0;i<8;i++) parts.push(makeBox((i-3.5)*0.134,1.741,0.365,0.117,0.052,0.018,6));
      cluster([[0.644,0.907],[0.888,0.907],[0.871,0.526],[0.644,0.526]]);
      for (const y of [0.559,0.784]) rear.bar(0.674,0.848,y,y+0.088,4,0.022,true);
      rear.bar(0.675,0.845,0.684,0.745,18,0.022,true);
      rear.bar(-0.882,0.882,0.282,0.473,2,0.01);
      rear.bar(-0.484,0.484,0.323,0.372,7,0.019);
    } else if (model === 3) {
      // Narrow upper grille and swept twin projectors over a two-level intake.
      grille([[-0.447,0.736],[0.447,0.736],[0.36,0.582],[-0.36,0.582]]);
      front.bar(-0.396,0.396,0.653,0.669,7,0.019);
      front.bar(-0.36,0.36,0.585,0.599,9,0.019);
      lamps([[0.355,0.728],[0.797,0.746],[0.824,0.633],[0.708,0.577],[0.424,0.586]]);
      beam([[0.418,0.712],[0.782,0.727],[0.776,0.698],[0.432,0.681]]);
      projector(0.534,0.64,0.041);
      projector(0.686,0.642,0.052);
      grille([[-0.445,0.524],[0.445,0.524],[0.607,0.237],[-0.607,0.237]]);
      for (let i=0;i<4;i++) {
        const w = 0.551-i*0.032;
        front.bar(-w,w,0.286+i*0.060,0.296+i*0.060,7,0.019);
      }
      lamps([[0.544,0.519],[0.805,0.47],[0.761,0.284],[0.68,0.259]]);
      front.bar(0.634,0.758,0.384,0.404,7,0.02,true);
      // Two even rails wrap around the corner, leaving the reverse lens clear.
      cluster([[0.414,0.771],[0.819,0.789],[0.808,0.588],[0.476,0.565]]);
      red([[0.452,0.749],[0.789,0.764],[0.746,0.717],[0.467,0.705]]);
      red([[0.487,0.636],[0.745,0.647],[0.782,0.609],[0.499,0.594]]);
      red([[0.746,0.717],[0.789,0.764],[0.782,0.609],[0.745,0.647]]);
      reverse([[0.501,0.683],[0.685,0.691],[0.685,0.663],[0.51,0.655]]);
      // Raised roof intake with a tapered carbon mouth.
      parts.push(makeBox(0,1.434,-0.264,0.345,0.074,0.351,0,-0.082),
                 makeBox(0,1.457,-0.086,0.298,0.044,0.026,2,-0.082));
      for (const side of [-1,1]) {
        for(let i=0;i<4;i++) parts.push(makeBox(0.426*side,0.907-0.0115*i,1.123+0.090*i,0.226,0.020,0.047,2,0.118));
      }
    } else if (model === 4) {
      // Hexagonal single-frame grille, horizontal brightwork and hooked DRLs.
      front.layer([[-0.417,0.702],[0.417,0.702],[0.551,0.52],[0.421,0.227],[-0.421,0.227],[-0.551,0.52]],7,0.007);
      grille([[-0.404,0.683],[0.404,0.683],[0.529,0.52],[0.407,0.249],[-0.407,0.249],[-0.529,0.52]]);
      for (let i=0;i<7;i++) {
        const w = 0.502-Math.abs(i-4)*0.025;
        front.bar(-w,w,0.294+0.055*i,0.305+0.055*i,7,0.021);
      }
      lamps([[0.448,0.686],[0.844,0.711],[0.83,0.604],[0.565,0.544]]);
      beam([[0.483,0.665],[0.827,0.696],[0.793,0.659],[0.511,0.636]]);
      beam([[0.485,0.669],[0.532,0.657],[0.603,0.565],[0.568,0.578]]);
      projector(0.698,0.624,0.038);
      lamps([[0.592,0.489],[0.831,0.493],[0.788,0.264],[0.506,0.279]]);
      for (const y of [0.328,0.389,0.45]) front.bar(0.59,0.773,y,y+0.014,7,0.019,true);
      // The three segments meet along shared edges inside the swept housing.
      cluster([[0.288,0.735],[0.851,0.806],[0.806,0.612],[0.405,0.555]]);
      red([[0.334,0.716],[0.817,0.775],[0.755,0.719],[0.372,0.674]]);
      red([[0.817,0.775],[0.785,0.634],[0.732,0.670],[0.755,0.719]]);
      red([[0.409,0.619],[0.732,0.670],[0.785,0.634],[0.433,0.586]]);
      reverse([[0.421,0.664],[0.629,0.69],[0.622,0.669],[0.439,0.643]]);
    } else if (model === 5) {
      // Recessed rectangular lights, oversized round fog lamps and hood scoop.
      grille([[-0.338,0.696],[0.338,0.696],[0.28,0.548],[-0.28,0.548]]);
      grille([[-0.39,0.445],[0.39,0.445],[0.43,0.237],[-0.43,0.237]]);
      front.bar(-0.30,0.30,0.612,0.63,7,0.022);
      front.bar(-0.393,0.393,0.326,0.348,7,0.021);
      lamps([[0.315,0.699],[0.813,0.705],[0.792,0.549],[0.36,0.543]]);
      beam([[0.351,0.67],[0.693,0.679],[0.671,0.565],[0.382,0.57]]);
      front.bar(0.702,0.795,0.562,0.678,11,0.022,true);
      front.layer(circle(0.612,0.343,0.139),2,0.014,true);
      projector(0.612,0.343,0.103);
      cluster([[0.322,0.829],[0.819,0.854],[0.808,0.66],[0.355,0.626]]);
      red([[0.36,0.721],[0.797,0.748],[0.783,0.666],[0.38,0.649]]);
      reverse([[0.363,0.807],[0.573,0.818],[0.564,0.75],[0.375,0.739]]);
      rear.layer([[0.581,0.819],[0.797,0.833],[0.798,0.76],[0.578,0.748]],9,0.021,true);
      const scoop = [[-0.251,0.838,0.872],[0.251,0.838,0.872],[0.297,0.929,1.431],[-0.297,0.929,1.431]];
      lid.face(scoop,0,2);
      lid.face([scoop[2],scoop[3],[-0.295,0.796,1.421],[0.295,0.796,1.421]],0,3);
      lid.face([[-0.251,0.825,1.440],[0.251,0.825,1.440],[0.26,0.905,1.445],[-0.26,0.905,1.445]],2,3);
      for (const k of [-1,1]) {
        lid.face([[k*0.251,0.838,0.872],[k*0.297,0.929,1.431],[k*0.317,0.787,1.431],[k*0.281,0.79,0.872]],0,k);
        for(let i=0;i<3;i++) lid.trim.push(makeBox(0.476*k,0.857-0.008*i,1.12+0.105*i,0.197,0.021,0.052,2,0.15));
      }
    } else {
      // Deep flared mouth, corner air curtains, swept headlight whiskers.
      grille([[-0.407,0.634],[0.407,0.634],[0.60,0.291],[0.525,0.221],[-0.525,0.221],[-0.60,0.291]]);
      for (let i=-5;i<=5;i++) {
        const x = i*0.091;
        front.bar(x-0.008,x+0.008,0.265,Math.abs(i)===5?0.492:0.587,7,0.018);
      }
      front.bar(-0.385,0.385,0.661,0.688,2,0.009);
      lamps([[0.599,0.496],[0.829,0.569],[0.764,0.249],[0.676,0.265]]);
      lamps([[0.384,0.668],[0.841,0.733],[0.781,0.616],[0.509,0.563]]);
      beam([[0.418,0.657],[0.816,0.714],[0.77,0.677],[0.454,0.623]]);
      beam([[0.467,0.612],[0.591,0.60],[0.760,0.648],[0.699,0.603],[0.514,0.58]]);
      projector(0.666,0.65,0.032);
      rear.bar(-0.837,0.837,0.706,0.847,2,0.011);
      cluster([[0.447,0.706],[0.837,0.706],[0.813,0.529],[0.654,0.529]]);
      rear.bar(-0.432,0.432,0.733,0.768,4,0.022);
      red([[0.432,0.768],[0.814,0.821],[0.754,0.759],[0.432,0.733]]);
      red([[0.754,0.759],[0.814,0.821],[0.786,0.562],[0.717,0.562]]);
      rear.bar(0.61,0.706,0.675,0.707,18,0.022,true);
    }
    // Licence panel, lower reflectors, tapered diffuser and exhaust.
    const plateY = s.plateY;
    rear.bar(-0.258,0.258,plateY-0.116,plateY+0.116,2,0.009);
    const plate = makeRearNumberPlate();
    for (let i=0; i<plate.positions.length; i+=3) {
      plate.positions[i] *= 0.93;
      plate.positions[i+1] = plateY + (plate.positions[i+1]-0.65)*0.82;
      plate.positions[i+2] = rear.point(0,plateY-0.105,0.019)[2];
    }
    parts.push(plate);
    rear.bar(0.57,0.744,0.413,0.445,9,0.013,true);
    if (model !== 2) {
      rear.layer([[-0.688,0.283],[-0.52,0.335],[0.52,0.335],[0.688,0.283],[0.60,0.18],[-0.60,0.18]],2,0.011);
      for (const x of [-0.36,-0.179,0.179,0.36]) {
        if (exhaust === 0 && Math.abs(x) === 0.36) continue;
        parts.push(makeBox(x,0.206,-s.rear+0.029,0.017,0.117,0.158,2,-0.17));
      }
    }
    const pipes = [], mount = exhaustMount(model, exhaust);
    addExhaust(pipes,exhaust);
    for (const p of pipes) {
      for(let i=0; i<p.positions.length; i+=3) {
        p.positions[i] *= 0.828;
        p.positions[i+1] = mount.y + (p.positions[i+1]-0.29)*0.74;
        p.positions[i+2] = mount.z + (p.positions[i+2]-outletZ)*0.76;
      }
      parts.push(p);
    }
    if (PV.CAR_SPECS[model].hatch) {
      addHatchWing(parts,shape,s,wing);
    } else {
      // Boot-mounted stays on the saloon and the long, low GT.
      const gt = model === 1;
      const z = -s.rear + (gt ? 0.166 : 0.288);
      const y = gt ? s.tail + 0.048 : s.tail + 0.014;
      const lift = wing === 1 ? 0.018 : 0.215 + (wing === 2 ? 0.096 : 0);
      const half = gt ? 0.858 : wing === 1 ? 0.686 : 0.716;
      const mat = gt ? 2 : 0;
      parts.push(makeAirfoilWing(y+lift,z,2*half,wing===1?0.189:0.236,0.041,mat));
      if (wing === 1) parts.push(makeBox(0,y-0.019,z+0.069,half*1.82,0.066,0.141,mat,-0.10));
      if (wing === 2) parts.push(makeAirfoilWing(y+lift-0.092,z+0.034,2*half,0.19,0.027,2));
      if (wing !== 1) {
        for (const k of [-1,1]) {
          const x = k*(gt ? 0.46 : 0.61);
          const a = [x,y-0.056,z+0.135], b = [x,y+lift+0.015,z];
          parts.push(makeTube3D(a,b,gt?0.028:0.051,8,mat));
          parts.push(makeTube3D([x,y-0.068,z-0.045],b,gt?0.023:0.039,8,mat));
          parts.push(makeBox(k*half,y+lift-0.01,z-0.011,0.027,wing===2?0.173:0.107,0.281,mat,-0.23));
        }
      }
    }
  }

  // Follow the two painted borders of the backlight. The attachment points
  // move with the glass rake, even on the short, steep tailgate of the wagon.
  function addHatchWing(parts, shape, s, wing) {
    const [roofZ, roofY, roofW, sillZ] = s.roof[s.roof.length-1];
    const pillar = t => lerpPoint([s.width-0.061,s.belt,sillZ],[roofW,roofY,roofZ],t);
    const crown = Math.max(...s.roof.map(row=>row[1])) + 0.035;
    const twin = wing === 2;
    const half = pillar(0.47)[0] + 0.018;
    const tip = half - 0.054;
    const top = crown - (twin ? 0.024 : 0.044);
    const lower = top - Math.min(0.225, (top-s.belt)*0.46);
    // The lower foil reaches 142 mm forward of its mount. Keep its leading
    // edge clear of the blade at the centre of the curved hatch glass.
    const paneT = sat((lower-0.028 - (s.belt+0.022)) / (roofY+0.035 - (s.belt+0.022)));
    const paneZ = (sillZ-0.044)*(1-paneT) + (roofZ-0.023)*paneT;
    const z = Math.min(-s.rear+0.148, roofZ-0.254, twin ? paneZ-0.142-0.055 : Infinity);

    // Short roof lip, also the leading fairing for the raised wings.
    const lip = wing === 1;
    const depth = lip ? 0.179 : 0.088;
    const row = (dy,dz,w) => Array.from({length:9},(_,i)=>{
      const f = (i-4)/4;
      return [f*w,roofY+dy+0.035*(1-f*f),roofZ+dz-0.023*(1-f*f)];
    });
    const fairing = [row(0.002,0.033,roofW),row(lip?0.022:-0.01,-depth,roofW+0.018),
      row(lip?-0.018:-0.039,-depth+0.006,roofW+0.018),row(-0.058,0.004,roofW)];
    shape.strip(fairing[0],fairing[1],2,2);
    shape.strip(fairing[1],fairing[2],2,-3);
    shape.strip(fairing[2],fairing[3],2,-2);
    for (const k of [-1,1]) shape.face(fairing.map(r=>r[k<0?0:8]),2,k);
    if (lip) return;

    parts.push(makeAirfoilWing(top,z,2*tip,0.24,0.052,2,0.043));
    if (twin) parts.push(makeAirfoilWing(lower,z+0.042,2*half,0.20,0.047,2,0.034));

    for (const side of [-1,1]) {
      // A swept carbon cheek rises from the pillar and doubles as the
      // end plate. The bevel runs all the way around the trailing corner.
      const foot = pillar(twin ? 0.16 : 0.33);
      const shoulder = pillar(0.62);
      const heel = twin ? lower : top-0.084;
      const profile = [
        foot, shoulder,
        [tip+0.012,top-0.082,z+0.12], [tip,top-0.008,z+0.071],
        [tip,top+0.024,z-0.113], [tip,top+0.011,z-0.165],
        [tip+0.011,top-0.042,z-0.163],
        [half,heel-0.036,z-0.099],
        [half,heel-0.071,z+0.078],
      ];
      const rim = dx => profile.map(([x,y,z])=>[side*(x+dx),y,z]);
      const inside = rim(-0.022), outside = rim(0.013);
      shape.face(inside,2,-side);
      shape.face(outside,2,side);
      const axes = [3,2,3,2,2,-3,-3,-2,-2];
      for (let i=0; i<profile.length; i++) {
        const j = (i+1)%profile.length;
        shape.face([inside[i],inside[j],outside[j],outside[i]],2,axes[i]);
      }
      // Two narrow vertical fences tie the elements together while
      // leaving the middle of the glass open for the rear wiper.
      if (twin) {
        const x = side*half*0.51;
        parts.push(makeBox(x,(top+lower)*0.5+0.012,z+0.021,0.013,top-lower+0.011,0.093,2,-0.19));
      }
    }
  }

  function buildRallyBodyGeo(model, wing, wide, exhaust) {
    const chaseInteriorParts = [

      // === DARK CABIN INTERIOR FLOOR, REAR PARCEL SHELF, DASHBOARD & HEADLINER ===
      makeBox(0.00, 0.56, -0.45, 1.56, 0.08, 1.90, 2, 0),
      makeBox(0.00, 0.85, -1.24, 1.48, 0.10, 0.62, 2, 0),
      // Full-width carbon dashboard & front firewall bulkhead (meets inner door panels seamlessly — ZERO gap!)
      makeBox(0.00, 0.86,  0.42, 1.74, 0.16, 0.26, 2, -0.12),
      makeBox(0.00, 0.66,  0.54, 1.74, 0.44, 0.08, 2, 0),
      // Complete Left & Right Interior Door Cards, Painted Door Beltlines, Armrests, Pull Straps, Mirror Gussets & Side Roll-Cage Bars
      ...[-1, 1].flatMap((s) => [
        makeBox(s * 0.87, 0.68, -0.02, 0.10, 0.54, 1.42, 2, 0),       // Carbon interior door card (eliminates missing door in cockpit!)
        makeBox(s * 0.86, 0.915, -0.02, 0.13, 0.065, 1.42, 0, 0),     // Painted upper door beltline sill (connects cleanly to mirror stalk)
        makeBox(s * 0.81, 0.77, -0.04, 0.055, 0.055, 0.78, 2, 0),     // Sculpted interior door armrest rail
        makeBox(s * 0.80, 0.79,  0.16, 0.026, 0.032, 0.14, 9, 0),     // Motorsport red nylon door pull strap
        makeBox(s * 0.86, 0.96,  0.44, 0.08, 0.11, 0.18, 2, 0),       // A-pillar mirror base gusset triangle (no floating mirror!)
        makeTube3D([s * 0.77, 0.62, 0.46], [s * 0.75, 0.88, -0.44], 0.024, 8, 11), // RALLY side-impact door roll-cage bar
      ]),
      // Compact Carbon Dashboard Glare Lip, Center Switch Console & Rally Shifter / Handbrake
      // Sculpted Multi-Segment Curved Arched Carbon Instrument Binnacle Cowl (ZERO flat boxy dash hood!)
      ...[0, 1, 2, 3, 4, 5].map((bi) => {
        const a = (bi / 5) * Math.PI;
        const bx = -0.34 - Math.cos(a) * 0.175;
        const by = 0.975 + Math.sin(a) * 0.078;
        return makeBox(bx, by, 0.34, 0.075, 0.020, 0.16, 2, 0.06);
      }),
      // Co-Driver Digital Rally Tripmeter / Pace-Note Pod on Passenger Dash
      makeBox( 0.36, 0.995, 0.36, 0.24, 0.075, 0.09, 2, -0.18),
      makeBox( 0.36, 0.998, 0.312, 0.19, 0.048, 0.010, 5, 0),
      makeBox( 0.30, 0.978, 0.310, 0.022, 0.012, 0.012, 4, 0),
      makeBox( 0.36, 0.978, 0.310, 0.022, 0.012, 0.012, 9, 0),
      // Twin Angled Auxiliary Turbo-Boost & Oil-Temp Gauges on Center Dash Pod (vivid in 1st-person cockpit!)
      makeCylZ(-0.10, 1.005, 0.34, 0.036, 0.055, 16, 2),
      makeCylZ(-0.10, 1.005, 0.311, 0.029, 0.008, 16, 5),
      makeCylZ(-0.02, 1.005, 0.34, 0.036, 0.055, 16, 2),
      makeCylZ(-0.02, 1.005, 0.311, 0.029, 0.008, 16, 4),
      // Welded Motorsport Roll-Cage A-Pillar Gusset Plates + STAGE Black Roll-Bar Foam Padding
      ...[-1, 1].flatMap((s) => [
        makeTube3D([s * 0.72, 1.06, 0.32], [s * 0.64, 1.24, 0.16], 0.036, 10, 2), // STAGE black protective foam sleeve on A-pillar bar
        makeBox(s * 0.78, 0.97, 0.38, 0.018, 0.09, 0.11, 9, 0.35),               // Red welded gusset reinforcement bracket
        makeBox(s * 0.78, 0.66, 0.12, 0.025, 0.14, 0.14, 7, 0),                  // Brushed aluminum door speaker / intercom grille
      ]),
      makeBox( 0.00, 0.952, 0.44, 1.66, 0.024, 0.16, 2, -0.06), // Upper matte Alcantara dash pad
      makeBox(-0.68, 0.92,  0.34, 0.12, 0.055, 0.04, 7, 0),     // Driver side air vent bezel
      makeBox( 0.68, 0.92,  0.34, 0.12, 0.055, 0.04, 7, 0),     // Co-driver air vent bezel
      // Motorsport Sun-Strip Windshield Header Visor + Tubular A-Pillar Gusset Struts
      makeBox( 0.00, 1.305, 0.14, 1.32, 0.075, 0.025, 2, -0.42),
      makeTube3D([-0.34, 0.90, 0.34], [-0.34, 0.955, 0.185], 0.024, 10, 2), // Steering column
      // Center Console Switch Stack (Carbon Bezel + Illuminated Toggle Switches + Red Engine Start Button — no duplicate dash!)
      makeBox( 0.00, 0.74,  0.14, 0.18, 0.24, 0.54, 2, 0),
      makeBox( 0.04, 0.935, 0.31, 0.22, 0.105, 0.04, 2, -0.24),
      makeBox(-0.02, 0.955, 0.292, 0.022, 0.022, 0.018, 9, 0),  // Red Engine Start button
      makeBox( 0.02, 0.955, 0.292, 0.016, 0.024, 0.016, 4, 0),  // Amber ALS toggle
      makeBox( 0.06, 0.955, 0.292, 0.016, 0.024, 0.016, 5, 0),  // White Fan/Wiper toggle
      makeBox( 0.10, 0.955, 0.292, 0.016, 0.024, 0.016, 7, 0),  // Brushed aluminum breaker
      makeBox( 0.04, 0.915, 0.292, 0.16, 0.012, 0.012, 7, 0),   // Switch guard bar
      // Sequential Rally Shifter + Hydraulic Handbrake Lever
      makeTube3D([-0.04, 0.76, 0.18], [-0.04, 0.96, 0.14], 0.012, 6, 7),
      makeCylZ(-0.04, 0.97, 0.14, 0.022, 0.05, 8, 9),
      makeTube3D([ 0.05, 0.76, 0.04], [ 0.05, 0.95, -0.02], 0.011, 6, 7),
      makeCylZ( 0.05, 0.96, -0.02, 0.018, 0.045, 8, 2),
      // Interior Rearview Mirror + Windshield Header Trim + Tubular Interior A-Pillar Roll-Cage Gussets
      makeBox( 0.00, 1.325, 0.10, 1.24, 0.045, 0.08, 2, 0),
      makeTube3D([0.00, 1.32, 0.24], [0.00, 1.275, 0.27], 0.008, 6, 2),
      makeBox( 0.00, 1.270, 0.27, 0.175, 0.042, 0.020, 2, 0),
      makeBox( 0.00, 1.270, 0.258, 0.162, 0.034, 0.005, 7, 0),    // Sleek panoramic rearview mirror
      ...[-1, 1].flatMap((s) => [
        makeTube3D([s * 0.80, 0.90, 0.46], [s * 0.60, 1.32, 0.08], 0.024, 8, 9), // Red RALLY A-pillar roll-cage tube
        makeTube3D([s * 0.85, 0.89, 0.51], [s * 0.63, 1.34, 0.09], 0.036, 8, 2), // Matte dark Alcantara interior A-pillar liner
      ]),
      // Digital RALLY Driver Instrument Cluster Screen (facing -Z toward driver, U flipped so left->right reads unmirrored!)
      {
        positions: [-0.46,0.925,0.31, -0.22,0.925,0.31, -0.22,1.020,0.33, -0.46,1.020,0.33],
        normals:   [0,0.25,-0.97, 0,0.25,-0.97, 0,0.25,-0.97, 0,0.25,-0.97],
        uvs:       [1,1, 0,1, 0,0, 1,0],
        attrs:     [12,0,0, 12,0,0, 12,0,0, 12,0,0],
        indices:   [0,2,1, 0,3,2],
      },
      makeBox(0.00, 1.32, -0.29, 1.24, 0.03, 0.76, 2, 0),
      makeBox(0.00, 0.92, -1.18, 0.54, 0.16, 0.34, 11, 0),
      ...(model === 0 ? [
      // === SQUARE RALLY SIDE MIRRORS (chase-only; CockpitV4 renders high-detail mirrors in 1st-person) ===
      makeTube3D([-0.86, 0.92, 0.42], [-1.00, 0.96, 0.40], 0.022, 6, 2),
      makeTube3D([ 0.86, 0.92, 0.42], [ 1.00, 0.96, 0.40], 0.022, 6, 2),
      makeBox(-1.04, 0.97, 0.40, 0.17, 0.10, 0.12, 0, 0),
      makeBox( 1.04, 0.97, 0.40, 0.17, 0.10, 0.12, 0, 0),
      ] : []),
      // === CHASE-ONLY INTERIOR ROLL-CAGE & BUCKET SEATS (prevents blocking 1st-person CockpitV4 camera!) ===
      makeTube3D([-0.50, 0.62, -0.42], [-0.48, 1.28, -0.44], 0.032, 8, 11),
      makeTube3D([ 0.50, 0.62, -0.42], [ 0.48, 1.28, -0.44], 0.032, 8, 11),
      makeTube3D([-0.48, 1.28, -0.44], [ 0.48, 1.28, -0.44], 0.032, 8, 11),
      makeTube3D([-0.48, 1.26, -0.44], [ 0.48, 0.90, -1.32], 0.028, 8, 9),
      makeTube3D([ 0.48, 1.26, -0.44], [-0.48, 0.90, -1.32], 0.028, 8, 9),
      makeTube3D([-0.48, 1.26, -0.44], [-0.52, 0.90, -1.32], 0.026, 8, 11),
      makeTube3D([ 0.48, 1.26, -0.44], [ 0.52, 0.90, -1.32], 0.026, 8, 11),
      makeTube3D([-0.50, 0.92, -0.44], [ 0.50, 0.92, -0.44], 0.026, 8, 9),
      makeBox(-0.34, 0.96, -0.14, 0.36, 0.48, 0.14, 2, 0.16),
      makeBox( 0.34, 0.96, -0.14, 0.36, 0.48, 0.14, 2, 0.16),
      makeBox(-0.34, 1.18, -0.18, 0.24, 0.12, 0.12, 9, 0.10),
      makeBox( 0.34, 1.18, -0.18, 0.24, 0.12, 0.12, 9, 0.10),
      // Exterior cabin A-pillars & roof scoops (chase-only so 1st-person CockpitV4 A-pillars & header sky stay 100% clean)
      ...(model === 0 ? [-1, 1].flatMap((s) => [
        makeTube3D([s * 0.89, 0.89,  0.54], [s * 0.66, 1.35,  0.10], 0.048, 8, 0),
        makeTube3D([s * 0.66, 1.35,  0.10], [s * 0.65, 1.35, -0.68], 0.052, 8, 0),
      ]) : []),
    ];
    if (model === 0) {
      chaseInteriorParts.push(
        makeBox( 0.00, 1.405, -0.02, 0.44, 0.080, 0.42, 11, -0.06),
        makeBox( 0.00, 1.395,  0.19, 0.38, 0.058, 0.04, 2,   0.00),
        makeBox( 0.00, 1.395, -0.52, 0.38, 0.066, 0.30, 11, -0.05),
        makeBox( 0.00, 1.388, -0.37, 0.32, 0.048, 0.04, 2,   0.00)
      );
    }
    if (competition[model]) {
      // Fit the cage and seats between the belt and roof, including the
      // low GT headliner. The top of the front screen follows the A pillar.
      const spec = competition[model];
      const shoulder = spec.hood - 0.035;
      const roofScale = model < 3 ? (spec.roof[1][1] - shoulder - 0.038)/0.41 : shoulder/0.94 + 0.17;
      const scaleX = model < 3 ? (spec.width-0.119)/0.929 : 0.80;
      for (const p of chaseInteriorParts) {
        for (let i=0;i<p.positions.length;i+=3) {
          p.positions[i] *= scaleX;
          const y = p.positions[i+1];
          p.positions[i+1] = y < 0.94 ? y * shoulder/0.94 : shoulder + (y-0.94)*roofScale;
          if (model >= 3 && y > 1.1 && p.positions[i+2] > 0) p.positions[i+2] *= 0.55;
          if (model < 3 && y>0.98 && p.positions[i+2]>0) {
            const t = sat((y-0.98)/0.3);
            p.positions[i+2] += (spec.roof[0][0]-0.19)*t;
          }
        }
      }
      return buildRaceShell(model,wing,wide,exhaust,chaseInteriorParts);
    }
    const flare = [0, 0.104, 0.195][wide];
    const sections = [
      // 13-station sculpted RALLY fastback profile (smoother aero nose, arched roofline, muscular rear haunches — 1:1 车.png & 车2.jpg!)
      { z:  2.16, yB: 0.27, yM: 0.54, yT: 0.60, wB: 0.85, wM: 0.89, wT: 0.77, g: 0, tg: 0 },
      { z:  2.00, yB: 0.25, yM: 0.75, yT: 0.80, wB: 0.90, wM: 0.93, wT: 0.82, g: 0, tg: 0 },
      { z:  1.42, yB: 0.25, yM: 0.83, yT: 0.87, wB: 0.91, wM: 0.94, wT: 0.84, g: 0, tg: 0 },
      { z:  0.72, yB: 0.25, yM: 0.87, yT: 0.90, wB: 0.90, wM: 0.93, wT: 0.82, g: 0, tg: 0 },
      { z:  0.54, yB: 0.25, yM: 0.88, yT: 0.93, wB: 0.90, wM: 0.93, wT: 0.80, g: 1, tg: 1 },
      { z:  0.10, yB: 0.25, yM: 0.89, yT: 1.34, wB: 0.90, wM: 0.93, wT: 0.65, g: 1, tg: 1 },
      { z: -0.28, yB: 0.25, yM: 0.90, yT: 1.37, wB: 0.90, wM: 0.94, wT: 0.64, g: 1, tg: 0 },
      { z: -0.68, yB: 0.25, yM: 0.91, yT: 1.34, wB: 0.91, wM: 0.95, wT: 0.64, g: 1, tg: 2 },
      { z: -1.16, yB: 0.255,yM: 0.925,yT: 1.15, wB: 0.93, wM: 0.97, wT: 0.72, g: 1, tg: 2 },
      { z: -1.56, yB: 0.26, yM: 0.93, yT: 0.96, wB: 0.94, wM: 0.98, wT: 0.80, g: 1, tg: 2 },
      { z: -1.96, yB: 0.27, yM: 0.91, yT: 0.94, wB: 0.93, wM: 0.96, wT: 0.83, g: 0, tg: 0 },
      { z: -2.09, yB: 0.29, yM: 0.88, yT: 0.91, wB: 0.91, wM: 0.93, wT: 0.81, g: 0, tg: 0 },
      { z: -2.12, yB: 0.31, yM: 0.74, yT: 0.80, wB: 0.88, wM: 0.90, wT: 0.78, g: 0, tg: 0 },
    ];

    const pos = [], nrm = [], uv = [], attrs = [], idx = [];
    const gPos = [], gNrm = [], gUv = [], gAttrs = [], gIdx = [];
    const ringPts = 12;
    const makeRing = (s) => {
      const y1 = s.yB + (s.yM - s.yB) * 0.48;
      return [
        [ 0.0,       s.yB,        s.z, 2],
        [ s.wB,      s.yB + 0.02, s.z, 0],
        [ s.wM*1.01, y1,          s.z, 0],
        [ s.wM,      s.yM,        s.z, 0],
        [ s.wT,      s.yT,        s.z, 0],
        [ s.wT*0.46, s.yT + 0.022,s.z, 0],
        [-s.wT*0.46, s.yT + 0.022,s.z, 0],
        [-s.wT,      s.yT,        s.z, 0],
        [-s.wM,      s.yM,        s.z, 0],
        [-s.wM*1.01, y1,          s.z, 0],
        [-s.wB,      s.yB + 0.02, s.z, 0],
        [-s.wB*0.5,  s.yB,        s.z, 2],
      ];
    };
    const pushQuadTo = (tPos, tNrm, tUv, tAttrs, tIdx, a, b, c, d, matOverride) => {
      const ux = c[0]-a[0], uy = c[1]-a[1], uz = c[2]-a[2];
      const vx = b[0]-a[0], vy = b[1]-a[1], vz = b[2]-a[2];
      let nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx;
      const l = Math.hypot(nx, ny, nz) || 1; nx/=l; ny/=l; nz/=l;
      const base = tPos.length / 3;
      const verts = [a, c, d, b];
      for (const p of verts) {
        tPos.push(p[0], p[1], p[2]);
        tNrm.push(nx, ny, nz);
        tUv.push(Math.max(0, Math.min(1, (2.14 - p[2]) / 4.24)), Math.max(0, Math.min(1, 1.0 - (p[1] - 0.24) / 1.14)));
        tAttrs.push(matOverride !== undefined ? matOverride : p[3], 0, 0);
      }
      tIdx.push(base, base+1, base+2, base, base+2, base+3);
    };

    const lid = surface(), panel = lid.mesh;
    lid.trim = [];
    const rings = sections.map(makeRing);
    const paneCenter = ring => lerpPoint(ring[5], ring[6], 0.5);
    const screens = { front: [paneCenter(rings[4]), paneCenter(rings[5]), rings[4][4]] };
    for (let si = 0; si < rings.length - 1; si++) {
      const r0 = rings[si], r1 = rings[si + 1];
      const s0 = sections[si], s1 = sections[si + 1];
      for (let pi = 0; pi < ringPts; pi++) {
        const np = (pi + 1) % ringPts;
        const isWinFace = (pi === 3 || pi === 7) && s0.g && s1.g;
        const isTopGlassFace = (pi === 4 || pi === 5 || pi === 6) && ((s0.tg === 1 && s1.tg === 1) || (s0.tg === 2 && s1.tg === 2));
        if (si >= 1 && si < 4 && pi >= 4 && pi <= 6) {
          pushQuadTo(panel.positions,panel.normals,panel.uvs,panel.attrs,panel.indices,r0[pi],r0[np],r1[pi],r1[np],0);
        } else if (isWinFace || isTopGlassFace) {
          pushQuadTo(gPos, gNrm, gUv, gAttrs, gIdx, r0[pi], r0[np], r1[pi], r1[np], 1);
        } else {
          const matOvr = (pi === 0 || pi === 10 || pi === 11) ? 2 : 0;
          pushQuadTo(pos, nrm, uv, attrs, idx, r0[pi], r0[np], r1[pi], r1[np], matOvr);
        }
      }
    }
    const pushCap = (ring, zOff, nyDir) => {
      const cx = 0, cy = 0.56, cz = ring[0][2] + zOff;
      for (let pi = 0; pi < ringPts; pi++) {
        const np = (pi + 1) % ringPts;
        const a = ring[pi], b = ring[np];
        const base = pos.length / 3;
        pos.push(cx, cy, cz, a[0], a[1], a[2], b[0], b[1], b[2]);
        for (let k = 0; k < 3; k++) { nrm.push(0, 0, nyDir); attrs.push(0, 0, 0); }
        uv.push(nyDir > 0 ? 0 : 1, 0.72, nyDir > 0 ? 0 : 1, 0.72, nyDir > 0 ? 0 : 1, 0.72);
        if (nyDir > 0) idx.push(base, base+1, base+2); else idx.push(base, base+2, base+1);
      }
    };
    pushCap(rings[0], 0.01, 1);
    pushCap(rings[rings.length - 1], -0.01, -1);

    const shell = { positions: pos, normals: nrm, uvs: uv, attrs, indices: idx };
    smoothPanels(shell);
    smoothPanels(panel);
    smoothPanels({ positions: gPos, normals: gNrm, attrs: gAttrs, indices: gIdx });
    chaseInteriorParts.push(cabinLining(shell));
    const parts = [shell];
    parts.push(

      // === SCULPTED CHISELED RALLY WIDEBODY FENDER ARCHES + CRISP A/B/C PILLAR CABIN FRAMING ===
      ...[-1, 1].flatMap((s) => [
        makeFenderFlare(s,  1.42, 0.39, 0.41, 0.115 + flare, 0, 2, 1, wide),
        makeFenderFlare(s, -1.26, 0.40, 0.43, 0.145 + flare, 0, 2, 1, wide),
        makeBox(s * 0.955, 0.52,  0.88, 0.09, 0.34, 0.12, 2, 0),
        makeBox(s * 0.99, 0.58, -1.78, 0.10, 0.28, 0.10, 2, 0),
        ...[-1.94, -1.88, -1.82].map(z => makeBox(s * 0.98, 0.74, z, 0.10, 0.14, 0.028, 2)),
        makeBox(s * (0.95 + flare * 0.26), 0.27, 0.08, 0.14 + flare * 0.52, 0.10, 1.72, 2, 0),
        ...(wide === 2 ? [
          makeBox(s * 1.055, 0.34, 0.08, 0.10, 0.056, 1.59, 0, 0),
          makeBox(s * 1.03, 0.49, -0.73, 0.20, 0.33, 0.095, 2, 0.17),
        ] : []),
        makeTube3D([s * 0.82, 0.90, -0.44], [s * 0.70, 1.34, -0.46], 0.032, 6, 2),
      ]),
      ...[-1, 1].flatMap((s) => [
        makeTube3D([s * 0.65, 1.35, -0.68], [s * 0.83, 0.96, -1.52], 0.072, 8, 0),
        makeTube3D([s * 0.60, 1.33, -0.70], [s * 0.76, 0.96, -1.50], 0.024, 6, 2),
        makeBox(s * 0.76, 1.13, -0.84, 0.05, 0.14, 0.032, 2, 0),
        makeBox(s * 0.76, 1.13, -0.91, 0.05, 0.14, 0.032, 2, 0),
        makeBox(s * 0.76, 1.13, -0.98, 0.05, 0.14, 0.032, 2, 0),
      ]),
      makeBox(0, 1.34, -0.70, 1.24, 0.035, 0.045, 2),
      makeBox(0, 0.96, -1.52, 1.56, 0.035, 0.05, 2),

      // === HANGING BLACK RUBBER RALLY MUDFLAPS BEHIND ALL 4 WHEELS ===
      ...[-1, 1].flatMap(s => [
        makeBox(s * (0.86 + flare * 0.22), 0.22, -1.78, 0.32 + flare, 0.27, 0.034, 2, 0.08),
        makeBox(s * (0.84 + flare * 0.22), 0.21, 0.94, 0.29 + flare, 0.23, 0.030, 2, 0.08),
      ]),
    );

    parts.push(
      // Shared intake, light housings and heat-extractor vents.
      makeBox( 0.00, 0.56, 2.13, 0.86, 0.19, 0.07, 2, 0),
      makeBox(-0.68, 0.40, 2.14, 0.28, 0.14, 0.07, 2, 0),
      makeBox( 0.68, 0.40, 2.14, 0.28, 0.14, 0.07, 2, 0),
      makeBox(-0.52, 0.40, 2.16, 0.06, 0.11, 0.06, 4, 0),
      makeBox( 0.52, 0.40, 2.16, 0.06, 0.11, 0.06, 4, 0),
      makeBox(-0.66, 0.65, 2.12, 0.42, 0.18, 0.07, 2, 0),
      makeBox( 0.66, 0.65, 2.12, 0.42, 0.18, 0.07, 2, 0),
      makeBox(-0.46, 0.865, 1.24, 0.28, 0.04, 0.42, 2, 0.06),
      makeBox( 0.46, 0.865, 1.24, 0.28, 0.04, 0.42, 2, 0.06),
      ...[-1,1].map(s=>makeTube3D([s*0.42,0.28,2.22],[s*0.38,0.46,2.15],0.012,6,7)),
      makeBox(0.36, 0.34, 2.24, 0.075, 0.045, 0.055, 9, 0),

      // === HERO REAR FASCIA (1:1 车.png REAR & 车2.jpg!) ===
      // Recessed dark carbon taillight clusters + multi-layer 3D glowing red LED blades + crystalline reverse prisms + brushed aluminum trim!
      makeBox(-0.64, 0.79, -2.095, 0.52, 0.17, 0.07, 2, 0),
      makeBox( 0.64, 0.79, -2.095, 0.52, 0.17, 0.07, 2, 0),
      makeBox(-0.64, 0.842, -2.132, 0.46, 0.024, 0.032, 4, 0),
      makeBox(-0.64, 0.738, -2.132, 0.46, 0.024, 0.032, 4, 0),
      makeBox(-0.855, 0.79, -2.132, 0.032, 0.128, 0.032, 4, 0),
      makeBox(-0.425, 0.79, -2.132, 0.032, 0.128, 0.032, 4, 0),
      makeBox(-0.71, 0.79, -2.136, 0.18, 0.030, 0.028, 9, 0), // Inner red brake bar
      makeBox(-0.50, 0.79, -2.136, 0.11, 0.030, 0.028, 18, 0),
      makeBox( 0.64, 0.842, -2.132, 0.46, 0.024, 0.032, 4, 0),
      makeBox( 0.64, 0.738, -2.132, 0.46, 0.024, 0.032, 4, 0),
      makeBox( 0.855, 0.79, -2.132, 0.032, 0.128, 0.032, 4, 0),
      makeBox( 0.425, 0.79, -2.132, 0.032, 0.128, 0.032, 4, 0),
      makeBox( 0.71, 0.79, -2.136, 0.18, 0.030, 0.028, 9, 0),
      makeBox( 0.50, 0.79, -2.136, 0.11, 0.030, 0.028, 18, 0),
    );
    parts.push(
      // Keep the rain light clear of the optional central exhaust.
      makeBox(0, exhaust === 2 ? 0.415 : 0.36, -2.19, 0.085, 0.068, 0.025, 2),
      makeBox(0, exhaust === 2 ? 0.415 : 0.36, -2.205, 0.056, 0.044, 0.014, 4),
      makeBox(-0.74, 0.50, -2.11, 0.16, 0.035, 0.04, 9, 0),
      makeBox( 0.74, 0.50, -2.11, 0.16, 0.035, 0.04, 9, 0),
      makeBox( 0.00, 0.65, -2.095, 0.54, 0.26, 0.06, 2, 0),
      makeRearNumberPlate(),
      // Aggressive 7-fin sculpted carbon rear aero diffuser + brushed aluminum lower splitter trim
      makeBox( 0.00, 0.30, -2.10, 1.78, 0.24, 0.20, 2, 0),
      makeBox( 0.00, 0.20, -2.18, 1.66, 0.018, 0.06, 7, 0),
      ...[-0.72, -0.48, -0.24, 0.0, 0.24, 0.48, 0.72]
        .filter(x => exhaust === 1 ? x > -0.47 : exhaust !== 2 || x !== 0)
        .map(x => makeBox(x, 0.27, -2.16, 0.028, 0.21, 0.20, 2, -0.14)),
      makeBox(exhaust === 2 ? 0.34 : 0, 0.24, -2.20, 0.065, 0.055, 0.05, 9),
    );
    addExhaust(parts, exhaust);
    // Rally 22 bull bar and four-lamp bonnet pod.
    parts.push(
      makeTube3D([-0.52, 0.56, 2.22], [0.52, 0.56, 2.22], 0.030, 8, 2),
      makeTube3D([-0.68, 0.30, 2.22], [0.68, 0.30, 2.22], 0.030, 8, 2),
      makeBox(0.00, 0.27, 2.18, 1.18, 0.14, 0.12, 2, 0.28),
      ...[-1, 1].flatMap(s => [
        makeTube3D([s * 0.68, 0.30, 2.22], [s * 0.52, 0.56, 2.22], 0.030, 8, 2),
        makeCylZ(s * 0.74, 0.65, 2.14, 0.074, 0.06, 16, 6, true),
        makeCylZ(s * 0.56, 0.65, 2.14, 0.062, 0.06, 16, 6, true),
      ]),
      makeCylZ(0.00, 1.375, -0.58, 0.032, 0.04, 8, 2),
      makeTube3D([0.00, 1.38, -0.58], [0.00, 1.84, -0.72], 0.009, 6, 2),
      makeTube3D([0.18, 1.38, -0.54], [0.22, 1.72, -0.66], 0.007, 6, 2),
      ...rallyAero(wing)
    );
    for (const k of [-1,1]) {
      for (let i=0; i<3; i++) lid.trim.push(makeBox(k*0.46,0.897-i*0.005,1.12+i*0.12,0.24,0.016,0.045,2,-0.22));
      lid.trim.push(makeBox(k*0.62,0.845,1.78,0.05,0.018,0.06,7,0));
    }
    lid.trim.push(
      makeBox(0.00, 0.84, 1.88, 0.88, 0.14, 0.26, 2, 0.08),
      ...[-0.31, -0.105, 0.105, 0.31].flatMap(lx => [
        makeCylZ(lx, 0.85, 1.98, 0.088, 0.10, 16, 2, true),
        makeCylZ(lx, 0.85, 2.02, 0.070, 0.04, 16, 6, true),
      ]),
    );
    const glass = { positions: gPos, normals: gNrm, uvs: gUv, colors: gAttrs, indices: gIdx };
    return {
      ...finishBody(parts,lid,model),
      screens,
      chaseInterior: mergeParts(chaseInteriorParts),
      glass,
    };
  }

  // Fit to the real lower/upper centreline and lower corner of the glass.
  // A half-turn about Y on the hatch keeps the spindle facing outwards.
  const WIPER_LENGTH = 0.53;
  function fitWipers([base, top, edge], rear = false) {
    const side = rear ? -1 : 1;
    const dy = top[1]-base[1], dz = top[2]-base[2];
    const height = Math.hypot(dy,dz);
    const pitch = Math.atan2(side*dz,dy);
    const ny = -Math.sin(pitch), nz = side*Math.cos(pitch);
    const bow = ((base[1]-edge[1])*ny + (base[2]-edge[2])*nz) / (edge[0]*edge[0]);
    const reach = rear ? Math.min(0.39, height*0.80) : Math.min(0.55, height*0.86, edge[0]*0.80);
    const pivots = (rear ? [0] : [-reach-0.024, 0.026]).map(x => {
      const lift = 0.016 - bow*x*x;
      // At the curved outer corner the arm must still clear the scuttle.
      const inset = Math.max(0.012, (0.014 - ny*lift)/dy);
      return [x, base[1]+ny*lift+dy*inset, base[2]+nz*lift+dz*inset];
    });
    return { base, pivots, pitch, yaw: rear ? Math.PI : 0, reach, bow, ny, nz };
  }

  function buildWiperGeo() {
    // Articulated RALLY aero wiper arm + curved blade + central pressure bridge (vivid in 1st-person rainy cockpit!)
    return mergeParts([
      makeBox(0.16, 0.0, 0.008, 0.34, 0.015, 0.014, 2, 0),      // Primary forged steel wiper arm
      makeBox(0.32, 0.012, 0.002, 0.42, 0.018, 0.016, 2, 0),    // Rubber aero squeegee blade
      makeBox(0.32, 0.006, 0.014, 0.16, 0.010, 0.008, 7, 0),    // Metallic tension spoiler clip
      makeCylZ(0, 0, -0.005, 0.022, 0.05, 10, 2, true),         // Pivot spindle cap
    ]);
  }

  // Deep-Dish RALLY Suede Steering Wheel with 3 Anodized Spokes & Top Center Marker (rotates around local Z!)
  function buildSteerWheelGeo() {
    const parts = [];
    // Seamless closed 3D torus rim (zero gaps, zero clipping spikes)
    const uSegs = 32, vSegs = 10, R = 0.150, rTube = 0.0165, zOff = 0.032;
    const tPos = [], tNrm = [], tUv = [], tAttr = [], tIdx = [];
    for (let i = 0; i <= uSegs; i++) {
      const u = (i % uSegs) / uSegs * Math.PI * 2;
      const cu = Math.cos(u), su = Math.sin(u);
      const isTopStripe = (i >= 7 && i <= 9); // 12 o'clock red rally centering stripe
      const matId = isTopStripe ? 9 : 2;
      for (let j = 0; j <= vSegs; j++) {
        const v = (j % vSegs) / vSegs * Math.PI * 2;
        const cv = Math.cos(v), sv = Math.sin(v);
        const rad = R + rTube * cv;
        tPos.push(cu * rad, su * rad, zOff + rTube * sv);
        tNrm.push(cu * cv, su * cv, sv);
        tUv.push(i / uSegs, j / vSegs);
        tAttr.push(matId, 0, 0);
      }
    }
    const stride = vSegs + 1;
    for (let i = 0; i < uSegs; i++) {
      for (let j = 0; j < vSegs; j++) {
        const a = i * stride + j, b = (i + 1) * stride + j;
        tIdx.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
    parts.push({ positions: tPos, normals: tNrm, uvs: tUv, attrs: tAttr, indices: tIdx });
    // 3 sculpted brushed-aluminum spokes + cylindrical central hub + rally horn cap + metallic shift paddles + rotary thumb dials!
    parts.push(makeTube3D([0, 0, 0.016], [-R * 0.92, -0.018, 0.032], 0.013, 8, 7));
    parts.push(makeTube3D([0, 0, 0.016], [ R * 0.92, -0.018, 0.032], 0.013, 8, 7));
    parts.push(makeTube3D([0, 0, 0.016], [0, -R * 0.92, 0.032], 0.013, 8, 7));
    parts.push(makeCylZ(0, 0, 0.016, 0.044, 0.032, 16, 2));   // Cylindrical suede/carbon center hub
    parts.push(makeCylZ(0, 0, 0.000, 0.024, 0.010, 16, 9));   // Circular red RALLY horn emblem
    parts.push(makeCylZ(-0.078, -0.012, 0.022, 0.010, 0.012, 10, 4)); // Left amber rotary map dial
    parts.push(makeCylZ( 0.078, -0.012, 0.022, 0.010, 0.012, 10, 5)); // Right white diff-bias dial
    // Brushed aluminum sequential shift paddles behind spokes
    parts.push(makeBox(-0.095, 0.022, 0.046, 0.032, 0.075, 0.006, 7, 0));
    parts.push(makeBox( 0.095, 0.022, 0.046, 0.032, 0.075, 0.006, 7, 0));
    return mergeParts(parts);
  }

  // 3x Precision RALLY Gravel Rally Wheel (32-segment beveled tire, 12-spoke twin-alloy rim, slotted brake rotor & red caliper)
  function buildWheelGeo(compound = 0) {
    const pos = [], nrm = [], uv = [], attrs = [], idx = [];
    const segs = 32, rOut = 0.38, rShoulder = 0.362, rRim = 0.235, w = 0.31;
    const addRing = (x, r, mat, nx, nyScale) => {
      const st = pos.length / 3;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        pos.push(x, sa * r, ca * r); nrm.push(nx, sa * nyScale, ca * nyScale);
        uv.push(i / segs, 0.5); attrs.push(mat, 0, 0);
      }
      return st;
    };
    // Duplicate the edge at each material change. Interpolating two numeric
    // IDs across a bevel used to flash unrelated emissive materials at speed.
    const rings = (mat, profile) => {
      let prev;
      for (const [x,r,nx,nr] of profile) {
        const next = addRing(w*x,r,mat,nx,nr);
        if (prev !== undefined) for (let i=0;i<segs;i++) {
          idx.push(prev+i,next+i,prev+i+1, prev+i+1,next+i,next+i+1);
        }
        prev = next;
      }
      return prev;
    };
    // Preserve the rolling radius and rim seats. Sport tires carry a wider
    // flat contact band, rain tires have round shoulders and deeper channels.
    const sport = compound === 1, rain = compound === 2;
    const half = sport ? 0.428 : rain ? 0.345 : 0.37;
    const tread = [[-0.48,rRim,-1,0],[-0.50,0.29,-1,0],
      [-0.47,sport ? 0.371 : rain ? 0.35 : rShoulder,-0.70,0.72],[-half,rOut,-0.12,1]];
    const grooves = sport ? [-0.2,0.2] : rain ? [-0.251,0,0.251] : [-0.148,0.148];
    const depth = rain ? 0.012 : sport ? 0.004 : 0.007;
    for (const x of grooves) {
      const gap = rain ? 0.028 : 0.018;
      tread.push([x-gap,rOut,0,1],[x,rOut-depth,0,1],[x+gap,rOut,0,1]);
    }
    for (let i=3; i>=0; i--) {
      const [x,r,nx,nr] = tread[i];
      tread.push([-x,r,-nx,nr]);
    }
    rings(16,tread);
    const rim = [[0.48,rRim,1,0],[0.50,rRim*0.97,1,0],[0.47,rRim*0.91,0.6,-0.8],[0.28,rRim*0.88,0,-1]];
    rings(10,rim);
    rings(10,rim.map(([x,r,nx,nr])=>[-x,r,-nx,nr]).reverse());
    // 6-twin-spoke (12-spoke) sculpted RALLY rally alloy spokes
    for (let sp = 0; sp < 12; sp++) {
      const pairAng = Math.floor(sp / 2) * (Math.PI * 2 / 6) + (sp % 2 === 0 ? -0.14 : 0.14);
      const ca = Math.cos(pairAng), sa = Math.sin(pairAng);
      const ty = -ca * 0.019, tz = sa * 0.019;
      for (const sgn of [1, -1]) {
        const sx = sgn * w * 0.46;
        const bIdx = pos.length / 3;
        pos.push(
          sx, sa*0.042 - ty, ca*0.042 - tz,
          sx, sa*0.042 + ty, ca*0.042 + tz,
          sx, sa*rRim*0.94 + ty*0.78, ca*rRim*0.94 + tz*0.78,
          sx, sa*rRim*0.94 - ty*0.78, ca*rRim*0.94 - tz*0.78
        );
        for (let k = 0; k < 4; k++) { nrm.push(sgn,0,0); uv.push(0.5,0.5); attrs.push(10,0,0); }
        if (sgn > 0) idx.push(bIdx, bIdx+2, bIdx+1, bIdx, bIdx+3, bIdx+2);
        else idx.push(bIdx, bIdx+1, bIdx+2, bIdx, bIdx+2, bIdx+3);
      }
    }
    // Recessed rotor. The shader holds the caliper still as the hub spins.
    for (const side of [-1,1]) {
      const ring = addRing(side*w*0.28,rRim*0.88,17,side,0);
      const center = pos.length / 3;
      pos.push(side*w*0.28,0,0); nrm.push(side,0,0); uv.push(0.5,0.5); attrs.push(17,0,0);
      for (let i=0;i<segs;i++) {
        if (side>0) idx.push(center,ring+i+1,ring+i);
        else idx.push(center,ring+i,ring+i+1);
      }
    }
    return { positions: pos, normals: nrm, uvs: uv, colors: attrs, indices: idx };
  }

  // Relative wheel torque in each forward gear, before final drive and engine tuning.
  const GEAR_TORQUE = [0, 1.14, 1.02, 0.90, 0.79, 0.69, 0.60];
  // Minimum longitudinal speed to pull each new gear with the stock final drive.
  const MANUAL_MIN_KMH = [0, 0, 20, 35, 50, 70, 90];
  const CLUTCH_OPEN = 0.05, SELECT_GEAR = 0.10, CLUTCH_BITE = 0.13;

  // Multipliers relative to the original rally setup. Rain resistance
  // attenuates grip loss without ever reversing its response to water.
  // Game specifications and factory kits. Stable indices preserve saved cars.
  // Engine output sets the drive force relative to the original 360 PS coupe.
  PV.CAR_SPECS = [
    { name: 'RALLY 22',     no: 22, ps: 360,   dry: 1,    wet: 1,    paint: 0, wing: 0, wide: 0, exhaust: 0 },
    { name: 'APEX GT',      no: 22, ps: 388.8, dry: 1.03, wet: 0.80, paint: 1, wing: 1, wide: 0, exhaust: 0 },
    { name: 'TRAIL X',      no: 22, ps: 345.6, dry: 0.99, wet: 1.35, paint: 4, wing: 2, wide: 0, exhaust: 0, hatch: true },
    { name: 'POLO R',       no: 1,  ps: 450,   dry: 1.04, wet: 0.94, paint: 2, wing: 2, wide: 2, exhaust: 2, hatch: true },
    { name: 'A3 SPORTBACK', no: 20, ps: 405,   dry: 1.06, wet: 1.03, paint: 7, wing: 0, wide: 1, exhaust: 1, hatch: true },
    { name: 'GC8 RALLY',    no: 5,  ps: 320,   dry: 1.08, wet: 1.44, paint: 6, wing: 0, wide: 1, exhaust: 1 },
    { name: 'GR YARIS',     no: 69, ps: 380,   dry: 1.09, wet: 1.14, paint: 2, wing: 2, wide: 2, exhaust: 2, hatch: true },
  ];
  const compounds = [[1, 1], [1.07, 0.66], [0.96, 1.50]];
  const engines = [[1, 1], [1.10, 0.96], [0.96, 1.17]];
  // Exhaust tuning at launch and at full flow. Rated PS already includes
  // each car's factory exhaust, so apply only the change from that system.
  const exhausts = [
    { launch: 1, peak: 1 },
    { launch: 1.075, peak: 0.965 },
    { launch: 0.95, peak: 1.065 },
  ];
  // Change in axle load relative to the GT wing at 40 m/s, and drag area.
  const wings = [
    { load: 0, drag: 1 },
    { load: -0.075, drag: 0.88 },
    { load: 0.125, drag: 1.16 },
  ];
  const bodyKits = [
    { mass: 1280, grip: 1, drag: 1 },
    { mass: 1320, grip: 1.05, drag: 1.05 },
    { mass: 1368, grip: 1.10, drag: 1.11 },
  ];

  PV.RallyCar = class RallyCar {
    fitParts(model, tires, engine, exhaust = 0, gearbox = 0, wing = 0, wide = 0) {
      const changedRatio = this.setup && this.setup.gearbox !== gearbox;
      const body = PV.CAR_SPECS[model], tire = compounds[tires], motor = engines[engine];
      const pipe = exhausts[exhaust], stock = exhausts[body.exhaust];
      const aero = wings[wing], kit = bodyKits[wide], ratios = PV.GEARBOXES[gearbox];
      const launch = pipe.launch / stock.launch, peak = pipe.peak / stock.peak;
      const output = body.ps / PV.CAR_SPECS[0].ps;
      const massRatio = kit.mass / bodyKits[0].mass;
      const drag = kit.drag * aero.drag;
      const dry = body.dry * tire[0] * kit.grip;
      const downforce = aero.load / massRatio;
      // Power consumed by aerodynamic drag rises with speed cubed. Compute
      // both limits on fit, including the transmission's sixth-gear ceiling.
      const top = (limit, power) => Math.min(ratios.redlineLimit, limit * Math.cbrt(output * power * peak / drag));
      this.setup = {
        engine, tires, exhaust, gearbox, wing, wide,
        ps: Math.round(body.ps * Math.max(motor[0], motor[1]) * peak),
        drive: output * motor[0] * launch / massRatio,
        peakDrive: output * motor[0] * peak / massRatio,
        boost: output * motor[1] * peak / massRatio,
        baseLimit: top(ratios.baseLimit, motor[0]),
        boostLimit: top(ratios.boostLimit, motor[1]),
        dry, wet: body.wet * tire[1], highGrip: dry * (1 + downforce),
        mass: kit.mass, inertia: 1480 * massRatio * (1 + 0.035 * wide),
        downforce, drag, dragAccel: drag / massRatio,
      };
      if (changedRatio) this.resetGearbox();
    }

    constructor(gl, textures) {
      this.fitParts(0, 0, 0);
      this.gl = gl;
      this.tex = textures;
      this.setAppearance(0, 0, 0);
      this.wheelMeshes = [PV.createMesh(gl, buildWheelGeo())];
      this.hoodMat = PV.M4.create();
      this.wiperMesh = PV.createMesh(gl, buildWiperGeo());
      const bounds = makeBox(0, 0, -0.5, 2, 2, 1, 2);
      this.jetMesh = PV.createMesh(gl, { positions: bounds.positions, indices: bounds.indices });
      this.steerWheelMesh = PV.createMesh(gl, buildSteerWheelGeo());
      this.cockpitV4 = PV.CockpitV4 ? new PV.CockpitV4(gl) : null;
      this.cabinWipers = this.cockpitV4 && fitWipers(this.cockpitV4.windshield);

      this.modelMat = PV.M4.create();
      this.wheelMat = PV.M4.create();
      this.wiperMat = PV.M4.create();
      this.steerWheelMat = PV.M4.create();
      this._tmpMat = PV.M4.create(); // Pre-allocated scratch matrix (zero per-frame GC churn!)
      this.wheelFrame = PV.M4.create();
      this.dashCanvas = document.createElement('canvas');
      this.dashCanvas.width = 512; this.dashCanvas.height = 256;
      this.dashCtx = this.dashCanvas.getContext('2d');
      this.dashTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, this.dashTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this._dashFrame = 0;
      this._initShaders();
      this.reset();
    }

    setAppearance(model, paint, wing, wide = 0, exhaust = 0) {
      model = Number.isInteger(model) && model >= 0 && model < competition.length ? model : 0;
      wing = wing === 1 || wing === 2 ? wing : 0;
      wide = wide === 1 || wide === 2 ? wide : 0;
      exhaust = exhaust === 1 || exhaust === 2 ? exhaust : 0;
      this.paintId = Number.isInteger(paint) && paint >= 0 && paint < paintColors.length ? paint : 0;
      // Changing paint only needs a uniform update. Swap the actual meshes
      // for bodywork changes so the stage, preview and depth pass stay in sync.
      if (this.modelId === model && this.wingId === wing && this.wideId === wide && this.exhaustId === exhaust) return;
      const gl = this.gl;
      const data = buildRallyBodyGeo(model, wing, wide, exhaust);
      this.hoodCount = data.hoodCount;
      this.bonnet = bonnetDimensions(model);
      const modelChanged = this.modelId !== model;
      for (const key of ['body', 'chaseInterior', 'glass']) {
        if (!modelChanged && key !== 'body') continue;
        const prev = this[key + 'Mesh'];
        this[key + 'Mesh'] = PV.createMesh(gl, data[key]);
        if (prev) {
          gl.deleteVertexArray(prev.vao);
          for (const buffer of prev.bufs) gl.deleteBuffer(buffer);
        }
      }
      this.modelId = model;
      this.wingId = wing;
      this.wideId = wide;
      this.exhaustId = exhaust;
      this.mount = exhaustMount(model, exhaust);
      this.frontWipers = fitWipers(data.screens.front);
      this.rearWiper = PV.CAR_SPECS[model].hatch ? fitWipers(data.screens.rear, true) : null;
      if (competition[model]) {
        const { spec:s, frontTrack:f, rearTrack:r } = raceDimensions(model,wide);
        this.wheelWidthScale = s.tread / 0.31;
        this.wheelRadiusScale = s.tire / 0.38;
        const h = s.tire - 0.003;
        this.wheelOffsets = [[-f,h,s.fw,true],[f,h,s.fw,true],[-r,h,s.rw,false],[r,h,s.rw,false]];
        return;
      }
      this.wheelWidthScale = this.wheelRadiusScale = 1;
      const front = 0.98 + wide * 0.032;
      const rear = 1.02 + wide * 0.032;
      const fz = 1.42, rz = -1.26;
      this.wheelOffsets = [[-front, 0.375, fz, true], [front, 0.375, fz, true],
                           [-rear, 0.375, rz, false], [rear, 0.375, rz, false]];
    }

    _initShaders() {
      const gl = this.gl;
      this.carProg = PV.createProgram(gl, `#version 300 es
        precision highp float;
        layout(location=0) in vec3 aPos;
        layout(location=1) in vec3 aNrm;
        layout(location=2) in vec2 aUv;
        layout(location=3) in vec3 aAttr;
        uniform mat4 uViewProj;
        uniform mat4 uModel;
        out vec3 vWorldPos;
        out vec3 vLocalPos;
        out vec3 vLocalNrm;
        out vec3 vNrm;
        out vec2 vUv;
        out float vMatId;
        void main() {
          vec4 wp = uModel * vec4(aPos, 1.0);
          vWorldPos = wp.xyz; vLocalPos = aPos;
          vLocalNrm = aNrm;
          vNrm = normalize(mat3(uModel) * aNrm);
          vUv = aUv; vMatId = aAttr.x;
          gl_Position = uViewProj * wp;
        }
      `, `#version 300 es
        precision highp float;
        in vec3 vWorldPos;
        in vec3 vLocalPos;
        in vec3 vLocalNrm;
        in vec3 vNrm;
        in vec2 vUv;
        in float vMatId;
        uniform sampler2D uCarAlb;
        uniform sampler2D uCarRma;
        uniform sampler2D uRearPlate;
        uniform sampler2D uDashTex;
        uniform float uBrakeGlow;
        uniform float uRotorGlow;
        uniform float uReverse;
        uniform float uBackfire;
        uniform float uCarSpeed;
        uniform float uCockpit;
        uniform vec4 uRearWiper; // base YZ, blade vector in the rear glass plane
        uniform vec4 uPaint;
        uniform vec3 uStripe;
        uniform int uBody;
        uniform int uTire;
        uniform vec2 uWheelTurn;
        uniform float uWorkshop;
        ${PV.PBR_GLSL}
        ${PV.VEHICLE_LIGHT_GLSL}
        out vec4 fragColor;

        vec3 racePlate(vec2 uv) {
          vec2 p = clamp(uv, vec2(0.006), vec2(0.994));
          p.y = (float(uBody - 3) + p.y) * 0.25;
          return texture(uRearPlate, p).rgb;
        }

        vec3 raceLivery(vec3 N) {
          vec3 c = uPaint.rgb;
          vec3 ink = vec3(0.011, 0.016, 0.026);
          vec3 red = vec3(0.92, 0.008, 0.021);
          vec3 white = vec3(0.96, 0.96, 0.94);
          float x = abs(vLocalPos.x), y = vLocalPos.y, z = vLocalPos.z;
          float ax = x + (1.6 - z) * 0.11;
          if (x > 0.70 && abs(N.x) > 0.46 && y < 1.08) {
            vec2 side = clamp(vUv, vec2(0.01), vec2(0.99));
            vec4 decal = texture(uCarAlb, vec2(side.x, (float(uBody - 3) + side.y) * 0.25));
            c = mix(c, decal.rgb, decal.a);
            vec2 plate = (vUv - vec2(0.387, 0.438)) / vec2(0.151, 0.349);
            if (vLocalPos.x < 0.0) plate.x = 1.0 - plate.x;
            if (all(lessThan(abs(plate - 0.5), vec2(0.5)))) c = racePlate(plate);
          } else if (uBody == 3) {
            // Dark tapered bonnet, fine gold edging and a red pinstripe.
            if (y > 0.71 && z > 0.42) {
              if (ax < 0.48) c = ink;
              else if (ax < 0.52) c = vec3(1.0,0.55,0.035);
              else if (ax < 0.63) c = red;
            } else if (y > 1.29 && N.y > 0.5) c = ink;
            else if (z < -1.35 && y < 0.56) c = y < 0.51 ? ink : red;
          } else if (uBody == 4) {
            // A broad offset white slash continues onto the roof and hatch.
            float line = vLocalPos.x - 0.14 * z;
            if (line > -0.43 && line < 0.02) c = white;
            if (line > 0.075 && line < 0.135) c = white;
            if (z < -1.65 && y < 0.47) c = white;
          } else if (uBody == 5) {
            if (y < 0.36 || (z > 1.1 && ax > 0.67 && ax < 0.711)) c = vec3(1.0,0.62,0.025);
          } else {
            float slash = abs(vLocalPos.x + 0.19 * z);
            if (slash < 0.21 || y > 1.36) c = ink;
            else if (slash < 0.34) c = red;
            if (z < -1.65 && y < 0.53) c = y < 0.465 ? ink : red;
          }
          return c;
        }

        // Airflow-driven sliding raindrop beads & wet rivulet streaks on car body/glass (strictly backward -z / downward -y, ZERO reverse flow!)
        vec3 evalCarFlowingRain(vec3 lp, vec3 nrm, float t, float spd) {
          float cWet = smoothstep(0.28, 0.78, uWetness);
          if (cWet < 0.02) return vec3(0.0);
          float flowSpd = 0.55 + spd * 0.13;
          float gravSpd = 0.48 + spd * 0.035;
          float isTop = smoothstep(0.32, 0.76, nrm.y);
          float isRear = smoothstep(0.45, 0.85, -nrm.z);
          // Positive +t with +lp.z / +lp.y means constant phase moves strictly toward -z (rearward) and -y (downward)
          vec2 uvFlow = mix(
            vec2(lp.x * 13.0 + lp.z * 5.0, lp.y * 8.5 + t * gravSpd),
            vec2(lp.x * 16.0, lp.z * 5.2 + t * flowSpd),
            isTop
          );
          uvFlow = mix(uvFlow, vec2(lp.x * 15.0, lp.y * 9.0 + t * 0.68), isRear * 0.85);
          vec2 cell = floor(uvFlow);
          vec2 f = fract(uvFlow) - 0.5;
          float h = pvHash21(cell);
          float h2 = pvHash21(cell + 17.3);
          float dropMask = 0.0;
          vec2 grad = vec2(0.0);
          if (h > 0.44) {
            // Static per-cell position so beads glide monotonically with uvFlow (NEVER opposing cell velocity!)
            float ox = (h2 - 0.5) * 0.52 + sin(uvFlow.y * 2.4 + h * 12.0) * 0.035;
            float oy = (fract(h * 7.3) - 0.5) * 0.36;
            vec2 d = f - vec2(ox, oy);
            float r = 0.10 + (h - 0.44) * 0.14;
            float bead = smoothstep(r, r * 0.25, length(vec2(d.x * 1.45, d.y * 0.85)));
            // Wet trail strictly upstream (+d.y = ahead of moving drop in -z/-y direction)
            float tail = smoothstep(r * 0.40, 0.0, abs(d.x)) * smoothstep(0.0, 0.05, d.y) * smoothstep(0.44, 0.05, d.y) * 0.62;
            dropMask = max(bead, tail);
            grad = d * bead * 3.6 + vec2(d.x, 0.0) * tail * 1.9;
          }
          // Secondary finer high-speed micro-rivulets scrolling strictly rearward/downward
          vec2 uvFine = uvFlow * vec2(2.1, 1.45) + vec2(3.7, 0.0);
          float fineStreak = smoothstep(0.72, 0.94, pvNoise2(uvFine)) * 0.48;
          // Clinging static spherical raindrop beads on horizontal wet hood, roof & trunk clearcoat!
          vec2 bUv = lp.xz * 26.0;
          vec2 bId = floor(bUv), bF = fract(bUv) - 0.5;
          float bh = pvHash21(bId + 9.2);
          float staticBead = 0.0;
          if (bh > 0.46 && isTop > 0.25) {
            vec2 bd = bF - vec2(pvHash21(bId + 3.1) - 0.5, pvHash21(bId + 5.7) - 0.5) * 0.45;
            float br = 0.12 + (bh - 0.46) * 0.16;
            staticBead = smoothstep(br, br * 0.20, length(bd)) * isTop;
            grad += bd * staticBead * 4.2;
          }
          return vec3(grad * cWet, clamp((max(dropMask, staticBead) + fineStreak) * cWet, 0.0, 1.0));
        }

        void main() {
          if (uCockpit > 0.5 && vLocalPos.z < 0.72) discard;
          vec3 N = normalize(vNrm);
          vec3 V = normalize(uCamPos - vWorldPos);
          int mid = int(vMatId + 0.5);

          vec2 uv = vUv;
          if (vLocalPos.x < -0.05 && uv.x >= 0.388 && uv.x <= 0.548 && uv.y >= 0.375 && uv.y <= 0.725) {
            uv.x = 0.388 + 0.548 - uv.x;
          }

          vec3 albedo = vec3(0.15);
          float rough = 0.45, metal = 0.0, clearcoat = 0.0;
          vec3 emissive = vec3(0.0);

          if (mid == 0) {
            vec3 rma = texture(uCarRma, uv).rgb;
            if (uBody == 1 || uBody == 2) {
              float x = abs(vLocalPos.x), y = vLocalPos.y, z = vLocalPos.z;
              vec3 carbon = vec3(0.024,0.032,0.043);
              albedo = uPaint.rgb;
              if (uBody == 1) {
                // Black canopy and a tapered sill stripe rising onto the rear haunch.
                if (y > 1.064 && vLocalNrm.y > 0.48) albedo = carbon;
                if (x > 0.813 && y < 0.91) {
                  float line = y-0.283-0.51*max(-z-0.29,0.0);
                  if (line < 0.0 && z > -1.378) albedo = carbon;
                  if (line > 0.015 && line < 0.047) albedo = vec3(0.87);
                }
              } else {
                // Contrasting hardtop and dark rocker cladding on the wagon.
                if (y > 1.54 || y < 0.429) albedo = carbon;
                if (x > 0.823 && y > 0.466 && y < 0.656) {
                  float band = y + 0.064*z;
                  if (band < 0.517 || (band > 0.54 && band < 0.56)) albedo = carbon;
                }
              }
              // Use the existing 22 plate for a smaller door number.
              vec2 center = uBody == 1 ? vec2(-0.06,0.584) : vec2(0.29,0.754);
              vec2 label = (center - vec2(z,y)) / vec2(0.483,0.301) + 0.5;
              if (vLocalPos.x < 0.0) label.x = 1.0 - label.x;
              if (x > 0.85 && abs(vLocalNrm.x) > 0.5 && all(lessThan(abs(label - 0.5), vec2(0.5)))) {
                albedo = texture(uRearPlate,label).rgb;
              }
            } else if (uBody >= 3) {
              // A turn changes world normals but must never change the livery.
              albedo = raceLivery(normalize(vLocalNrm));
            } else {
              vec3 decal = texture(uCarAlb, uv).rgb;
              albedo = decal * vec3(0.84, 1.06, 1.12);
              // Isolate the original cyan paint and orange stripes by chroma.
              // Keep the printed numbers, panel lines and textured mud intact.
              if (uPaint.a > 0.5) {
                float baseMask = smoothstep(0.025, 0.21, decal.g - decal.r);
                float stripeMask = smoothstep(0.24, 0.64, decal.r - decal.b);
                albedo = mix(albedo, uPaint.rgb * (0.58 + decal.g), baseMask);
                albedo = mix(albedo, uStripe, stripeMask);
              }
              if (abs(vLocalPos.x) < 0.34 && vLocalPos.y > 0.66) {
                float ax = abs(vLocalPos.x);
                float twinStripe = step(0.036, ax) * step(ax, 0.22);
                float pinWhite = (step(0.22, ax) * step(ax, 0.255)) + (step(0.012, ax) * step(ax, 0.036));
                albedo = mix(albedo, vec3(0.95, 0.96, 0.94), pinWhite * 0.90);
                albedo = mix(albedo, uStripe, twinStripe * 0.95);
              }
              // Diagonal speed-stripes over the rear haunches.
              if (abs(vLocalPos.x) > 0.84 && vLocalPos.z < -0.45 && vLocalPos.z > -1.78 && vLocalPos.y > 0.42 && vLocalPos.y < 0.96) {
                float diag = vLocalPos.z * 0.92 + vLocalPos.y * 0.85;
                float band1 = smoothstep(0.09, 0.06, abs(diag + 0.34));
                float band2 = smoothstep(0.05, 0.03, abs(diag + 0.16));
                albedo = mix(albedo, uStripe, clamp(band1 + band2, 0.0, 1.0) * 0.92);
              }
              // Matching accent across the rear deck.
              if (vLocalPos.z < -1.55 && vLocalPos.y > 0.82 && vLocalPos.y < 0.94 && abs(vLocalPos.x) < 0.88) {
                float deckBar = smoothstep(0.82, 0.84, vLocalPos.y) * smoothstep(0.94, 0.915, vLocalPos.y);
                albedo = mix(albedo, uStripe, deckBar * 0.92);
              }
            }
            // Crisp cel-shaded mechanical panel seam lines (door, hood shut-lines, trunk crease & widebody flare rivets)
            float seamDoor = uBody != 0 ? 0.0 : smoothstep(0.018, 0.004, abs(vLocalPos.z - 0.62)) + smoothstep(0.018, 0.004, abs(vLocalPos.z + 0.62));
            float seamHood = smoothstep(0.018, 0.004, abs(abs(vLocalPos.x) - 0.64)) * step(0.70, vLocalPos.z) * step(0.72, vLocalPos.y);
            float seamRear = smoothstep(0.020, 0.005, abs(vLocalPos.y - 0.88)) * step(vLocalPos.z, -1.65);
            float flareRivet = smoothstep(0.032, 0.014, length(vec2(fract(vLocalPos.z * 7.0) - 0.5, fract(vLocalPos.y * 7.0) - 0.5)))
                             * step(0.95, abs(vLocalPos.x)) * step(0.45, vLocalPos.y) * step(vLocalPos.y, 0.78);
            albedo *= (1.0 - clamp(seamDoor * step(0.82, abs(vLocalPos.x)) + seamHood + seamRear, 0.0, 1.0) * 0.54);
            albedo = mix(albedo, vec3(0.08, 0.10, 0.12), flareRivet * 0.65);
            // Authentic RALLY rally mud spatter on lower sills, wheel arches & rear bumper lip
            float mudNoise = pvFbm2(vec2(vLocalPos.x * 5.2 + vLocalPos.z * 4.4, vLocalPos.y * 6.5));
            float rearSplash = smoothstep(-1.40, -2.14, vLocalPos.z) * smoothstep(0.50, 0.24, vLocalPos.y);
            float lowerMud = smoothstep(0.40, 0.18, vLocalPos.y) * 0.68 + rearSplash * 0.62;
            float mudCoat = smoothstep(0.44, 0.76, mudNoise) * clamp(lowerMud, 0.0, 0.82);
            albedo = mix(albedo, vec3(0.16, 0.11, 0.065), mudCoat * 0.78);
            // High-definition wet clearcoat + glistening raindrop beads & rivulets on teal/orange paint
            vec3 flowR = evalCarFlowingRain(vLocalPos, N, uTime, uCarSpeed);
            float paintWet = clamp(uWetness, 0.0, 1.0);
            float wetDropSheen = flowR.z * (1.0 - mudCoat);
            albedo *= mix(1.0, 0.85, (1.0 - mudCoat) * paintWet * (0.45 + 0.55 * wetDropSheen));
            N = normalize(N + vec3(flowR.x * 0.52, flowR.y * 0.22, flowR.y * 0.44) * (1.0 - mudCoat));
            rough = mix(mix(0.20, 0.48, rma.r), 0.64, mudCoat);
            rough = mix(rough, 0.04, wetDropSheen * 0.92);
            metal = mix(0.28, 0.0, mudCoat);
            clearcoat = mix(max(rma.g * mix(0.68, 0.92, paintWet), wetDropSheen * 1.0), 0.14, mudCoat);
          } else if (mid == 1) {
            // Transparent dark-smoked wet glass with bold raindrop beads & wiper-cleared arc revealing roll-cage inside!
            vec3 flowG = evalCarFlowingRain(vLocalPos, N, uTime, uCarSpeed);
            float streak = clamp(flowG.z * 1.15 + smoothstep(0.54, 0.86, pvNoise2(vec2(vLocalPos.x * 26.0, vLocalPos.z * 6.0 + uTime * (1.2 + uCarSpeed * 0.10)))) * 0.52, 0.0, 1.0);
            float wiped = 0.0;
            vec2 blade = uRearWiper.zw;
            float span2 = dot(blade, blade);
            if (span2 > 0.0 && vLocalNrm.z < -0.35 && vLocalPos.z < 0.0) {
              vec2 p = vec2(vLocalPos.x, length(vLocalPos.yz - uRearWiper.xy));
              float t = clamp(dot(p, blade) / span2, 0.2, 1.0);
              wiped = 1.0 - smoothstep(0.012, 0.052, length(p - blade*t));
            }
            streak *= (1.0 - wiped * 0.85);
            N = normalize(N + vec3(flowG.x * 0.40 + streak * 0.08, 0.0, flowG.y * 0.36) * (1.0 - wiped * 0.85));
            albedo = vec3(0.025, 0.048, 0.065);
            rough = mix(0.03, 0.12, streak); metal = 0.08; clearcoat = 0.98;
          } else if (mid == 2) {
            // Woven motorsport carbon-fiber twill micro-pattern on wing, diffuser, splitter & trim
            float cx = floor(vLocalPos.x * 85.0 + vLocalPos.z * 85.0);
            float cy = floor(vLocalPos.y * 85.0 - vLocalPos.z * 85.0);
            float weave = mod(cx + cy, 2.0);
            albedo = mix(vec3(0.036, 0.040, 0.046), vec3(0.072, 0.078, 0.086), weave * 0.65);
            rough = mix(0.28, 0.42, weave); metal = 0.14; clearcoat = 0.48;
          } else if (mid == 3) {
            // Dark carbon-teal roof scoops with subtle rally orange center stripe (NO bright white blowout!)
            float stripe = step(abs(vLocalPos.x), 0.11);
            albedo = mix(vec3(0.08, 0.14, 0.16), vec3(0.76, 0.32, 0.07), stripe * 0.65);
            rough = 0.20; clearcoat = 0.88;
          } else if (mid == 4) {
            // Leave headroom in the running lights so braking stays visible.
            albedo = vec3(0.31, 0.004, 0.007);
            float stop = vLocalPos.z < -1.5 ? uBrakeGlow : 0.0;
            emissive = mix(vec3(0.87,0.016,0.019),vec3(3.85,0.13,0.061),stop)
                       * (1.0 - 0.21 * uWorkshop);
            rough = 0.19;
          } else if (mid == 18) {
            albedo = vec3(0.49,0.54,0.58);
            emissive = vec3(2.4,2.55,2.65) * uReverse;
            rough = 0.22; clearcoat = 0.51;
          } else if (mid == 5) {
            // Iconic reference-video rally lime-cyan lower bumper LED accent & inner marker strip
            albedo = vec3(0.24, 0.62, 0.36);
            emissive = vec3(0.42, 1.15, 0.58);
            rough = 0.10;
          } else if (mid == 6) {
            albedo = vec3(0.82, 0.80, 0.72);
            emissive = vec3(3.0, 2.8, 2.3) * (1.0 - 0.64 * uWorkshop);
            rough = 0.10;
          } else if (mid == 7) {
            albedo = vec3(0.26, 0.26, 0.25);
            rough = 0.32; metal = 0.88; clearcoat = 0.45;
          } else if (mid == 8) {
            albedo = uBody >= 3 ? racePlate(vUv) : texture(uRearPlate, vUv).rgb;
            rough = 0.40; clearcoat = 0.34;
          } else if (mid == 9) {
            // Painted metal (roll cage, tow hook and trim) never glows with the brake lights.
            albedo = vec3(0.76, 0.09, 0.05);
            rough = 0.28; metal = 0.22; clearcoat = 0.65;
          } else if (mid == 10) {
            // Rugged dark gunmetal/bronze gravel rally wheel rim (matches image_4db787.png!)
            albedo = uBody == 5 ? vec3(1.0, 0.54, 0.056) : uBody == 3 ? vec3(0.86, 0.88, 0.92) :
              uBody == 4 || uBody == 1 ? vec3(0.52, 0.54, 0.58) :
              uBody == 2 ? vec3(0.44,0.25,0.105) : vec3(0.24, 0.22, 0.19);
            if (uBody >= 3) emissive = albedo * 0.095;
            rough = 0.42; metal = 0.58; clearcoat = 0.35;
          } else if (mid == 11) {
            // Matte white-silver twin RALLY roof air-scoops (matches image_4db787.png TOP/SIDE view!)
            albedo = vec3(0.82, 0.84, 0.85);
            rough = 0.36; metal = 0.08; clearcoat = 0.45;
          } else if (mid == 12) {
            // Live Digital RALLY Rally Dashboard Cluster (RPM bar, KM/H, Gear, Boost)
            vec3 dCol = texture(uDashTex, vUv).rgb;
            albedo = dCol * 0.25;
            emissive = dCol * 1.45;
            rough = 0.14;
          } else if (mid == 15) {
            // Pipe UVs follow each outlet, independent of bumper length.
            float tipHeat = 1.0 - smoothstep(0.0, 0.78, vUv.y);
            albedo = mix(vec3(0.26, 0.26, 0.25), vec3(0.22, 0.26, 0.52), tipHeat * 0.75);
            rough = mix(0.32, 0.18, tipHeat); metal = 0.88; clearcoat = 0.45;
            emissive = vec3(3.4, 1.45, 0.35) * uBackfire * tipHeat;
          } else if (mid == 19 || mid == 20) {
            albedo = mid == 19 ? vec3(0.58,0.62,0.66) : vec3(0.018,0.21,0.78);
            metal = mid == 19 ? 0.65 : 0.32;
            rough = 0.39; clearcoat = 0.18;
          } else if (mid == 16) {
            // Each compound has its own shoulder stripe and tread. Fade the
            // fine cuts as the tire rolls to avoid strobing on the preview.
            float r = length(vLocalPos.yz);
            float lat = abs(vLocalPos.x);
            float cut = uTire == 2 ? min(lat, abs(lat - 0.078)) :
              uTire == 1 ? abs(lat - 0.062) : min(abs(lat - 0.046), abs(lat - 0.104));
            float tread = (1.0 - smoothstep(0.002,0.009,cut)) * smoothstep(0.35,0.37,r);
            float chevron = abs(fract(vUv.x * 42.0 - lat * 6.4) - 0.5);
            if (uTire != 1) tread += (1.0 - smoothstep(0.02,0.15,chevron)) * smoothstep(0.33,0.36,r)
              * (1.0 - smoothstep(2.0,14.0,uCarSpeed)) * (uTire == 2 ? 1.0 : 0.5);
            albedo = vec3(0.031,0.034,0.041) * (1.0 - 0.68 * min(1.0,tread));
            float ring = 1.0 - smoothstep(0.002,0.008,abs(r - 0.293));
            vec3 mark = uTire == 2 ? vec3(0.07,0.46,0.86) : uTire == 1 ? vec3(0.93,0.22,0.02) : vec3(0.085);
            albedo = mix(albedo, mark, ring);
            rough = mix(0.79,0.54,uWetness);
          } else if (mid == 17) {
            vec2 disc = vLocalPos.yz;
            float radius = length(disc);
            vec2 upright = mat2(uWheelTurn, -uWheelTurn.y, uWheelTurn.x) * disc;
            float brake = 1.0 - smoothstep(0.95,1.0,length((upright - vec2(0.016,-0.145)) / vec2(0.108,0.043)));
            albedo = mix(vec3(0.097,0.103,0.115), vec3(0.86,0.038,0.012), brake);
            if (radius < 0.062) albedo = radius < 0.028 ? vec3(0.049) : vec3(0.44);
            float hotBand = smoothstep(0.075,0.15,radius) * (1.0 - brake);
            emissive = vec3(1.25,0.06 + 0.22 * uRotorGlow,0.012) * hotBand * uRotorGlow;
            rough = 0.46; metal = 0.48;
          }

          float shadowVal = mix(0.68, 1.0, sampleShadowPCF(vWorldPos, N));
          vec3 col = evalPBR(vWorldPos, N, V, albedo, rough, metal, 0.98, clearcoat, shadowVal);
          // Soft camera-side fill keeps dark paint and trim legible as the
          // moving workshop passes under trees and through unlit sections.
          col += uWorkshop * albedo * (0.073 + 0.16 * max(0.0, dot(N, V))) * (0.82 + 0.18 * N.y);

          // Controlled cool sky-bounce & Fresnel reflection (preserves deep saturated teal/orange paint without white blowout!)
          if (mid == 0 || mid == 3 || mid == 8) {
            float skyLift = 0.25 + 0.35 * max(N.y, 0.0);
            col += albedo * vec3(0.12, 0.17, 0.21) * skyLift;
            float fresPaint = 0.04 + 0.42 * pow(1.0 - max(dot(N, V), 0.0), 3.2);
            col += sampleRainyIBL(reflect(-V, N), rough * 0.45) * fresPaint * clearcoat * 0.30;
          }
          // Crisp wet clearcoat highlight band + glistening raindrop bead glints on sculpted fenders, hood & roof
          if (mid == 0 || mid == 3) {
            vec3 H = normalize(uLightDir + V);
            float ndh = max(dot(N, H), 0.0);
            float specBand = smoothstep(0.91, 0.985, ndh) * (1.0 - rough) * 0.52;
            float beadGlint = pow(ndh, 84.0) * clearcoat * 0.72 + pow(ndh, 18.0) * clearcoat * 0.10;
            col += vec3(0.90, 0.96, 1.0) * (specBand + beadGlint) * shadowVal * (1.0 - 0.70 * uWorkshop);
            // Keep the livery visible under grazing sun, even on dark paint.
            col = mix(col, min(col, albedo * 1.15 + 0.25), uWorkshop * 0.8);
          }
          // Opaque bodywork carries the vehicle ID through the HDR pass.
          float outAlpha = 0.82;
          if (mid == 1) {
            float fres = 0.18 + 0.68 * pow(1.0 - max(dot(N, V), 0.0), 2.6);
            vec3 H = normalize(uLightDir + V);
            float dropGlint = pow(max(dot(N, H), 0.0), 64.0) * 0.85;
            col = mix(col, sampleRainyIBL(reflect(-V, N), 0.04) * 0.82, fres) + vec3(0.90, 0.96, 1.0) * dropGlint;
            float tint = uBody == 0 ? 0.36 : mix(0.55, 0.71, smoothstep(0.35, 0.80, abs(vLocalNrm.x)));
            if (uBody != 0) col *= vec3(0.60,0.72,0.80);
            outAlpha = mix(clamp(tint + fres * 0.46 + dropGlint * 0.25, 0.34, 0.93), 0.11, clamp(uCockpit, 0.0, 1.0));
            // Team sunstrip follows each windscreen's curved top edge.
            if (uBody >= 3 && vLocalNrm.z > 0.38 && vLocalPos.z > 0.0) {
              float top = uBody == 3 ? 1.351 : uBody == 4 ? 1.325 : uBody == 5 ? 1.295 : 1.337;
              float t = (top - 0.08 * vLocalPos.x * vLocalPos.x - vLocalPos.y) * 16.0;
              if (t < 1.0) {
                vec2 label = vec2(clamp(0.50 + vLocalPos.x * 1.57, 0.05,0.95), 0.04 + 0.176 * max(t,0.0));
                col = racePlate(label) * (0.43 + uWorkshop * 0.17);
                outAlpha = 0.98;
              }
            }
          }
          col = vehicleLighting(col, vWorldPos, N, V, albedo, rough, metal, clearcoat, 1.0);
          col += emissive;
          col = applyFog(col, vWorldPos);
          fragColor = vec4(col, outAlpha);
        }
      `);

      // Integrate a short jet in each outlet's local space. A single instanced
      // draw keeps the core visible both end-on in chase view and in profile.
      this.jetProg = PV.createProgram(gl, `#version 300 es
        precision highp float;
        layout(location=0) in vec3 aPos;
        uniform mat4 uModel, uViewProj;
        uniform vec3 uEye, uMount;
        uniform vec4 uOutlets;
        uniform float uTime;
        out vec3 vJet;
        out vec3 vRay;
        flat out float vPhase;
        void main() {
          vPhase = uTime * 19.0 + 4.7 * float(gl_InstanceID);
          float pulse = 1.0 + .095 * sin(vPhase) + .064 * sin(2.43 * vPhase);
          vec3 base = vec3(uOutlets[gl_InstanceID], uMount.xy);
          vec3 size = vec3(uMount.z * 1.65, uMount.z * 1.65, -(0.31 + uMount.z * 5.4) * pulse);
          vJet = vec3(aPos.xy, -aPos.z);
          vec3 p = base + vJet * size;
          vec3 eye = transpose(mat3(uModel)) * (uEye - uModel[3].xyz);
          vRay = (p - eye) / size;
          gl_Position = uViewProj * uModel * vec4(p, 1.0);
        }
      `, `#version 300 es
        precision highp float;
        in vec3 vJet, vRay;
        flat in float vPhase;
        out vec4 fragColor;
        void main() {
          vec3 ray = normalize(vRay);
          vec3 bounds = mix(vec3(-1.,-1.,0.), vec3(1.), step(vec3(0.),ray));
          vec3 toExit = abs(bounds - vJet) / max(abs(ray),vec3(0.00001));
          float stride = min(min(toExit.x,toExit.y),toExit.z) / 12.0;
          vec3 color = vec3(0.);
          for (int i = 0; i < 12; ++i) {
            vec3 p = vJet + ray * ((float(i) + 0.5) * stride);
            float z = p.z;
            float flow = z * 16. - vPhase;
            vec2 curl = vec2(sin(flow), cos(flow * 1.38 + 2.));
            p.xy -= z * (vec2(0.,.20 * z) + .15 * curl);
            float noise = sin(flow * 1.6 + p.x * 6.) * sin(p.y * 9. - flow);
            float w = (.48 + .095 * sin(5.4 * z) + .085 * noise) * (1. - z * z);
            float r = length(p.xy) / max(.01, w);
            float edge = 1. - smoothstep(.55, 1.2, r);
            float core = (1. - smoothstep(.0,.73,r)) * (1. - smoothstep(.08,.54,z));
            float halo = 1. - smoothstep(.45,1.9,r);
            vec3 tint = mix(vec3(.12,.37,1.55),vec3(1.65,.28,.025),smoothstep(.09,.47,z + noise * .09));
            color += (edge * tint + vec3(1.55,1.82,2.1) * core + .18 * halo * tint)
                    * (1. - smoothstep(.5,1.,z)) * stride;
          }
          fragColor = vec4(color * 2.0, 0.);
        }
      `);
    }

    reset() {
      this.s = 38.0; this.lat = 0.0; this.speed = 32.0;
      this.vLong = 32.0; this.vLat = 0.0; this.headingErr = 0.0;
      this.reverseHold = 0; this.reversing = false;
      this.latVel = 0.0; this.yawRate = 0.0; this.slipAngle = 0.0;
      this.driftAngle = 0.0; this.steerInput = 0.0; this.frontSteer = 0.0; this.wheelSpin = 0.0;
      this.bodyRoll = 0.0; this.bodyRollVel = 0.0;
      this.bodyPitch = 0.0; this.bodyPitchVel = 0.0;
      this.suspBounce = 0.0; this.suspVel = 0.0;
      this.wheelJounce = [0, 0, 0, 0]; this.wheelJounceVel = [0, 0, 0, 0];
      this.weightShift = 0.0; this.gripFactor = 0.88; this.isBraking = false;
      this.understeer = 0.0; this.surfaceType = 'gravel'; this.driftVel = 0.0;
      this.steeringWheel = 0; this.driftBlend = 0; this.steerGrip = 0;
      this.prevThrottleSmooth = 0.0; this.counterSteerActive = false;
      this.wallImpactVel = 0.0; this.impactShake = 0.0; this.onVerge = false;
      this.brakeGlow = 0.0; this.backfireTimer = 0.0;
      this.frontHeat = this.rearHeat = 0;
      this.pos = [0, 0, 0]; this.altitude = 0; this.yaw = 0; this.pitch = 0; this.bank = 0;
      this.fwd = [0, 0, 1]; this.right = [-1, 0, 0];
      this.boostDepleted = this.boosting = false;
      this.resetGearbox();
      this.hoodLift = 0;
      this.wiperPhase = 0;
      this.gameMode = this.gameMode || 'stage';
      this.boost = this.gameMode === 'cruise' ? 100.0 : 45.0;
      this.driftScore = 0; this.driftCombo = 1.0; this.driftBank = 0;
      this.lastBankedPts = 0; this.wallHitEvent = false; this.lostBankPts = 0;
      this.checkpointEvent = false; this.roadCurv = 0; this._driftGrace = 0;
      this.checkpoints = 0; this.nextCheckpointS = 400.0;
      this.airborne = false;
      this.airHeight = this.verticalSpeed = this.landingImpact = this.landingAge = this.fordDepth = 0;
      this.fordLevel = null;
      this._surfaceSeg = null;
      this._surfaceStep = this._pitchRate = this.crestG = 0;
      this.inPuddle = false; this.puddleIntensity = 0.0; this.roadWetness = 0;
      this.driftHoldTimer = 0.0; this.autoDemo = true;
      this.prevThrottle = this.reversePedal = 0.0; this.backfireEvent = false;
      this.perfectDriftEvent = false; this.checkpointWarned = false;
    }

    setManual(enabled) {
      this.manual = enabled;
    }

    resetGearbox() {
      // Spawn / refit at rolling speed without playing through lower gears.
      this.gear = 1;
      while (this.gear < 6 && PV.shaftRPM(this, this.gear) > 6500) this.gear++;
      this.shiftTarget = 0;
      this.shiftElapsed = 1;
      this.shiftLoad = 0;
    }

    _engage(gear) {
      this.shiftFromRPM = PV.engineRPM(this, this.gear);
      this.gear = gear;
      this.shiftElapsed = 0;
    }

    shift(delta) {
      if (!this.manual || this.showroom || this.reversing || this.shiftTarget || this.shiftElapsed < PV.SHIFT_TIME) return;
      const next = this.gear + delta;
      if (Math.abs(delta) !== 1 || next < 1 || next > 6) return;
      // Check before opening the clutch. A rejected tap must never interrupt
      // drive or turn into a delayed shift when the car reaches speed.
      if (delta > 0 && this.vLong < MANUAL_MIN_KMH[next] * PV.getGearbox(this).speed / 3.6) return;
      this.shiftFromRPM = PV.engineRPM(this, this.gear);
      this.shiftTarget = next;
      this.shiftDuration = delta > 0 ? 0.30 : 0.24;
      this.shiftElapsed = 0;
      this.autoDemo = false;
    }

    get clutch() {
      // Q/E operate an assisted clutch. The old ratio stays in place until
      // drive is disconnected, then the new ratio takes up load progressively.
      const t = this.shiftElapsed;
      const fraction = this.shiftTarget
        ? sat(1 - t / CLUTCH_OPEN) + sat((t - CLUTCH_BITE) / (this.shiftDuration - CLUTCH_BITE))
        : sat((t / PV.SHIFT_TIME - 0.24) / 0.76);
      return fraction * fraction * (3 - 2 * fraction);
    }

    _updateGearbox(dt, throttle, reverse) {
      this.shiftElapsed = Math.min(1, this.shiftElapsed + dt);
      if (reverse) {
        this.gear = 1;
        this.shiftTarget = 0;
        this.shiftElapsed = 1;
        this.shiftLoad = 0;
        return;
      }
      if (this.shiftTarget) {
        if (this.shiftElapsed >= SELECT_GEAR) this.gear = this.shiftTarget;
        if (this.shiftElapsed >= this.shiftDuration) this.shiftTarget = 0;
        return;
      }
      if (this.manual && !this.autoDemo && !this.showroom) return;
      // A short lift to set up a corner should not immediately select a
      // taller gear. A deeper pedal requests a lower ratio right away.
      this.shiftLoad = Math.max(throttle, this.shiftLoad - dt * 1.45);
      if (this.airborne) return;
      if (this.vLong < 1 && this.gear > 1) {
        this._engage(1);
        return;
      }
      if (this.shiftElapsed < 0.32) return;
      // Fifth can sit on the car's drag limit just below the nitro shift point.
      // Select overdrive before that plateau, retaining kickdown hysteresis.
      const upRPM = this.boosting ? (this.gear < 5 ? 7250 : 6800) : 3200 + 3600 * this.shiftLoad;
      const rpm = PV.shaftRPM(this, this.gear);
      // Test the RPM *after* a downshift. Leave headroom so a small speed
      // change can't toggle between adjacent gears at the same throttle.
      if (this.gear > 1 && PV.shaftRPM(this, this.gear - 1) < upRPM - 1150) {
        this._engage(this.gear - 1);
      } else if (this.gear < 6 && rpm >= upRPM && !this.isBraking && (throttle > 0.05 || rpm >= 7000)) {
        this._engage(this.gear + 1);
      }
    }

    step(dt, input, track) {
      const clampedDt = Math.min(0.05, Math.max(0.001, dt));
      const sp = track.sampleAtS(this.s);
      if (!sp) return;
      const open = this.showroom && this.inspectBay;
      this.hoodLift = sat(this.hoodLift + clampedDt * (open ? 1.8 : -2.6));
      this.backfireEvent = false;
      this.perfectDriftEvent = false;

      // Sync internal longitudinal speed if external probe/reset modified this.speed directly
      if (!Number.isFinite(this.vLong) || Math.abs(this.speed - Math.hypot(this.vLong, this.vLat || 0)) > 2.5) {
        this.vLong = Math.max(0, this.speed || 0);
        this.vLat = 0.0;
        this.resetGearbox();
      }
      if (!Number.isFinite(this.headingErr)) this.headingErr = 0.0;
      this.impactShake = Math.max(0, (this.impactShake || 0) - clampedDt * 3.8);

      const userActive = Math.abs(input.steer) > 0.05 || input.throttle > 0.05 || input.brake > 0.05 || input.handbrake || input.boost;
      if (userActive) this.autoDemo = false;

      let throttle = input.throttle, brake = input.brake, steer = input.steer, handbrake = input.handbrake, wantBoost = input.boost;

      // Sample upcoming curvature early for both autoDemo and Frenet dynamics
      const lookStep = Math.max(5.0, Math.abs(this.vLong) * 0.28);
      const spNext = track.sampleAtS(this.s + lookStep);
      let roadCurv = 0;
      if (spNext) {
        let dy = spNext.yaw - sp.yaw;
        while (dy > Math.PI) dy -= Math.PI * 2;
        while (dy < -Math.PI) dy += Math.PI * 2;
        roadCurv = dy / lookStep;
      }
      this.roadCurv = roadCurv;

      // 2. Three-Zone Surface Model (Main Road -> Loose Gravel Verge -> Guardrail Barrier)
      const segWet = sp.seg ? sp.seg.wet : 0.44;
      const tId = sp.seg ? (sp.seg.themeId || 0) : 0;
      const isTarmac = !!(sp.seg && (sp.seg.surfMode === 1 || sp.seg.surfMode === 2));
      const baseMu = isTarmac ? 1.18 : (tId === 1 ? 0.78 : (tId === 2 || tId === 4 ? 0.92 : (tId === 5 ? 1.00 : 0.98)));
      const paceB  = isTarmac ? 6.8  : (tId === 1 ? 4.1  : 5.3); // Cornering stiffness shape (higher = crisper turn-in bite)
      const paceC  = isTarmac ? 1.38 : (tId === 1 ? 1.24 : 1.30);
      const vergeThreshold = PV.TRACK_CFG.ROAD_HALF_W - 0.95;
      const onShoulder = Math.abs(this.lat) > vergeThreshold;
      this.onVerge = onShoulder;
      // Separate falling rain from water left on the surface. Tunnels shelter
      // the car, while a river ford stays submerged even in dry weather.
      const tunnel = sp.seg?.surfMode === 2 ? track.tunnelFactor(this.s, sp.seg) : 0;
      // Measure the water column above the actual road at this offset.
      const waterY = sp.seg?.ford?.level;
      const ford = this.fordDepth = waterY == null ? 0 : sat((waterY - track.sampleRoadSurfaceY(this.s, this.lat)) / .18);
      this.fordLevel = ford > 0 ? waterY : null;
      const rain = PV.rainFraction() * (1 - tunnel);
      const wet = Math.max(ford, PV.LIGHT.wetness * (1 - 0.8 * tunnel));
      this.roadWetness = wet;

      // Keep the sweep continuous across rain intensity changes. When the
      // shower ends, finish the current stroke and park at the lower seal.
      if (rain > 0.08 || this.wiperPhase > 0) {
        this.wiperPhase += clampedDt * (3.1 + 3.2*rain);
        if (this.wiperPhase >= 2*Math.PI) this.wiperPhase = rain > 0.08 ? this.wiperPhase - 2*Math.PI : 0;
      }

      const filmGrip = 1 - (0.08 * rain + (0.12 + 0.08 * segWet) * wet) / this.setup.wet;

      // Ruts collect water progressively. Keep tire forces continuous across
      // the threshold used for the HUD, splash scoring and sound.
      const fill = Math.max(0, (wet - 0.28) / 0.72);
      const rut = Math.max(0, Math.min(1, Math.sin(this.s * 0.22) + 0.15));
      const lane = Math.max(0, Math.min(1, 3.8 - Math.abs(this.lat)));
      const depth = Math.max(ford, fill * rut * lane * (0.55 + 0.45 * segWet));
      this.puddleIntensity += (depth - this.puddleIntensity) * (1 - Math.exp(-12 * clampedDt));
      this.puddleIntensity = Math.min(wet, this.puddleIntensity);
      this.inPuddle = !this.airborne && (ford > .18 || this.puddleIntensity > .18);
      const surfaceGrip = baseMu * filmGrip * (1 - 0.26 * this.puddleIntensity) * (onShoulder ? 0.68 : 1.0) * this.setup.dry;
      // The wing changes normal load with dynamic pressure. Keep the tire
      // compound and water film independent of this speed-dependent effect.
      const v2 = this.vLong * this.vLong;
      const aeroLoad = 1 + this.setup.downforce * v2 / (40 * 40);
      this.gripFactor = surfaceGrip * aeroLoad;
      this.surfaceType = this.inPuddle ? 'water' : (onShoulder ? 'mud' : (isTarmac ? 'tarmac' : (tId === 1 ? 'snow' : 'gravel')));

      if (this.showroom) {
        const prevLatSpeed = this.vLat;
        const spNow = this._followShowroomRoad(clampedDt, track, sp, surfaceGrip);
        this._updateGearbox(clampedDt, this.prevThrottle, this.reversing);
        if (spNow) this._groundChassis(clampedDt, track, spNow, onShoulder, prevLatSpeed);
        return;
      }

      if (this.autoDemo) {
        const farStep = Math.max(18.0, Math.abs(this.vLong) * 0.85);
        const spFar = track.sampleAtS(this.s + farStep);
        let farCurv = roadCurv;
        if (spFar && spNext) {
          let dyF = spFar.yaw - spNext.yaw;
          while (dyF > Math.PI) dyF -= Math.PI * 2;
          while (dyF < -Math.PI) dyF += Math.PI * 2;
          farCurv = dyF / Math.max(10.0, farStep - lookStep);
        }
        // Stanley / lookahead path tracker driving the real Frenet bicycle physics smoothly
        const targetLat = Math.max(-1.4, Math.min(1.4, -roadCurv * 45.0));
        const latErr = this.lat - targetLat;
        const desiredHeading = Math.max(-0.42, Math.min(0.42, Math.atan2(latErr * 0.65, Math.max(9.0, this.vLong)) + roadCurv * 6.5));
        const headDiff = this.headingErr - desiredHeading;
        steer = Math.max(-0.92, Math.min(0.92, headDiff * 2.45 - roadCurv * 22.0));
        const cornerSpdCap = Math.max(17.5, 36.5 - Math.max(Math.abs(roadCurv), Math.abs(farCurv)) * 780.0);
        if (this.vLong > cornerSpdCap + 3.0) { throttle = 0.0; brake = Math.min(0.75, (this.vLong - cornerSpdCap) * 0.12); }
        else if (this.vLong < cornerSpdCap) { throttle = 0.88; brake = 0.0; }
        else { throttle = 0.35; brake = 0.0; }
        handbrake = false;
      }

      if (this.driftHoldTimer > 0) {
        this.driftHoldTimer = Math.max(0, this.driftHoldTimer - clampedDt);
        handbrake = true; steer = -0.85; throttle = 0.92;
      }

      // A deliberate brake hold at rest selects reverse. Neither a drift nor
      // simultaneous pedals can shift gear. Throttle first stops a backing car.
      const wantsReverse = !this.autoDemo && brake >= 0.20 && throttle < 0.05 && !handbrake;
      if (wantsReverse && this.vLong <= 0.05 && Math.abs(this.vLat) < 0.5) {
        this.reverseHold += clampedDt;
      } else {
        this.reverseHold = 0;
      }
      const reverse = this.vLong < 0 || this.reverseHold >= 0.22;
      const reversePedal = reverse && wantsReverse ? brake : 0;
      this.reversePedal = reversePedal;
      throttle *= 1 - brake;
      if (brake > 0.12 || reverse) wantBoost = false;
      if (this.prevThrottle > 0.6 && throttle < 0.2 && this.vLong > 20) this.backfireEvent = true;
      this.prevThrottle = throttle;
      this.isBraking = handbrake || (!reversePedal && (brake > 0.12 || (reverse && input.throttle > 0.05)));
      if (this.backfireEvent) this.backfireTimer = 0.16;
      else this.backfireTimer = Math.max(0, this.backfireTimer - clampedDt);

      // Apply and release steering independently of the render rate.
      const releaseRate = this.autoDemo ? 11.4 : 30;
      // Blend in quicker steering and extra cornering grip from 80 to 155 km/h.
      const highSpeed = handbrake ? 0 : Math.max(0, Math.min(1, (this.vLong * 3.6 - 80) / 75));
      const turnRate = this.autoDemo ? 7.6 : 23 - 5 * Math.min(1, Math.abs(this.vLong) / 43) + 3 * highSpeed;
      let steerDt = clampedDt;
      if (!this.autoDemo && steer * this.steerInput < 0) {
        // Use the release rate only up to the zero crossing.
        const unwind = Math.log1p(Math.abs(this.steerInput / steer)) / releaseRate;
        if (unwind <= steerDt) this.steerInput = 0;
        else this.steerInput += (steer - this.steerInput) * (1 - Math.exp(-releaseRate * steerDt));
        steerDt = Math.max(0, steerDt - unwind);
      }
      const steerResp = Math.abs(steer) > Math.abs(this.steerInput) ? turnRate : releaseRate;
      this.steerInput += (steer - this.steerInput) * (1 - Math.exp(-steerResp * steerDt));

      // Boost Economy: Stage mode rewards skill driving with boost; Free Cruise stays unlimited
      if (this.gameMode === 'cruise') {
        this.boost = 100.0;
        this.boosting = !!wantBoost;
        this.boostDepleted = false;
      } else {
        // A spent tank must see a release before regeneration can arm it again.
        if (!input.boost) this.boostDepleted = false;
        if (wantBoost && !this.boosting && this.boost < PV.BOOST_MIN) this.boostDepleted = true;
        if (wantBoost && !this.boostDepleted && this.boost > 0) {
          this.boosting = true;
          this.boost = Math.max(0.0, this.boost - 28.0 * clampedDt);
          if (!this.boost) this.boostDepleted = true;
        } else {
          this.boosting = false;
          if (!this.isBraking && this.vLong > 18.0) {
            this.boost = Math.min(100.0, this.boost + 1.8 * clampedDt);
          }
        }
      }

      this._updateGearbox(clampedDt, throttle, reverse);
      const clutch = this.clutch;
      const manualCoupling = this.shiftTarget ? clutch : 1;
      const wheelLoad = throttle * manualCoupling;

      // 3. Longitudinal Weight Transfer (Braking / Lift-Off -> Front Load; Hard Throttle -> Rear Squat)
      const liftOff = Math.max(0.0, this.prevThrottleSmooth - wheelLoad);
      this.prevThrottleSmooth += (wheelLoad - this.prevThrottleSmooth) * Math.min(1, clampedDt * 5.0);
      const crestUnload = Math.max(0.0, -this.crestG * 0.34);
      const targetShift = Math.max(-1.0, Math.min(1.0,
        brake * 1.25 + (handbrake ? 0.45 : 0.0) + liftOff * 0.65 - wheelLoad * 0.90 - Math.sin(sp.pitch || 0) * 0.85
      ));
      this.weightShift += (targetShift - this.weightShift) * Math.min(1, clampedDt * 8.2);

      // 4. Bicycle dynamics, tire forces and stability control
      const mass = this.setup.mass;
      const Iz = this.setup.inertia;
      const Lf = 1.32, Lr = 1.32;
      const vertScale = Math.max(0.55, 1.0 - crestUnload * 0.42) * aeroLoad;
      const staticLoad = mass * GRAVITY * 0.5 * vertScale;
      const loadTransfer = mass * GRAVITY * 0.18 * this.weightShift * vertScale;
      const loadF = Math.max(mass * 1.6, staticLoad + loadTransfer);
      const loadR = Math.max(mass * 1.4, staticLoad - loadTransfer);

      // Size the steering rack to the achievable turn radius at this speed.
      // Tire compliance adds a small slip angle to the rolling wheel angle.
      this.driftBlend = handbrake ? 1 : (this.driftBlend > 0.001 ? this.driftBlend * Math.exp(-13 * clampedDt) : 0);
      const gripAssist = this.autoDemo || reverse ? 0 : 1 - this.driftBlend;
      const wheelbase = Lf + Lr;
      const compliance = 0.0035 * v2;
      const effectiveBase = wheelbase + gripAssist * compliance;
      // Surface forces change at contact. Ease the steering limit over wet patches.
      if (!this.steerGrip) this.steerGrip = surfaceGrip;
      this.steerGrip += (surfaceGrip - this.steerGrip) * (1 - Math.exp(-12 * clampedDt));
      const lateralLimit = (10 + 8.8 * this.steerGrip) * vertScale * (1 + 0.37 * highSpeed * gripAssist);
      const minRadius = (2.78 + v2 / lateralLimit) / 2;
      const gripLock = Math.atan((wheelbase + compliance) / minRadius);
      const lock = this.autoDemo ? 0.60 / (1.0 + Math.abs(this.vLong) * 0.032)
                                 : 0.76 / (1.0 + Math.abs(this.vLong) * 0.027);
      const maxSteer = lock + (Math.min(lock, gripLock) - lock) * gripAssist;
      const curSlip = Math.atan2(this.vLat, Math.max(4.0, Math.abs(this.vLong)));
      const assistBlend = Math.max(0, Math.min(1, (Math.abs(curSlip) - 0.04) / 0.08));
      const casterAssist = this.autoDemo || this.vLong < 8 ? 0 : this.driftBlend * assistBlend * Math.max(-0.24, Math.min(0.24, -curSlip * 0.42));
      // Blend over the first 2 km/h above the threshold so the rack does
      // not snap while crossing 20. Scale curvature, not the wheel angle:
      // tan(lock) / wheelbase is the rolling curvature before yaw limiting.
      const ramp = sat((this.vLong * 3.6 - 20) / 2);
      const turnScale = 1 - .5 * ramp*ramp*(3 - 2*ramp) * gripAssist;
      const driftRate = !this.autoDemo && !reverse ? 1 - 0.25 * this.driftBlend : 1;
      const requested = -this.steerInput * maxSteer + casterAssist * (1.0 - Math.min(0.55, Math.abs(this.steerInput) * 0.55));
      const delta = turnScale === 1 ? requested : Math.atan(Math.tan(requested) * turnScale);
      this.frontSteer = delta;
      this.steeringWheel = this.autoDemo ? this.steerInput * 1.65 : -2.1 * Math.tanh(delta * 5.5);
      const cosD = Math.cos(delta), sinD = Math.sin(delta);

      // Front & rear axle slip angles (RH Y-Up: yawRate > 0 rotates LEFT -> front moves -right, rear moves +right)
      const vDen = Math.max(4.5, Math.abs(this.vLong));
      const lowSpdBlend = Math.min(1.0, Math.abs(this.vLong) / 3.2);
      const vLatF = this.vLat - Lf * this.yawRate;
      const vLatR = this.vLat + Lr * this.yawRate;
      const alphaF = Math.atan2(vLatF, vDen) + delta;
      const alphaR = Math.atan2(vLatR, vDen);

      const pacejka = (a, B, C) => Math.sin(C * Math.atan(B * a));
      const muF = surfaceGrip * (brake > 0.7 && Math.abs(this.vLong) > 16 ? 0.90 : 1.02);
      // Both input and lateral velocity are positive toward the car's right.
      // Steering into the slide opposes the yaw that produced it.
      const isCounterSteer = this.vLong > 8 && Math.abs(curSlip) > 0.10 && (this.steerInput * curSlip > 0.02);
      this.counterSteerActive = isCounterSteer;
      const rearMod = handbrake ? 0.25 : (isCounterSteer ? 1.06 : (1.0 - wheelLoad * 0.14 - Math.max(0, this.weightShift) * 0.16));
      const muR = Math.max(0.20, surfaceGrip * rearMod);

      // A larger steering lock alone just saturates the front tires. Raise
      // lateral bite on both axles while preserving the surface grip ratios.
      const bite = this.autoDemo ? 1 : (handbrake ? 1.16 : 1.43);
      const FyF = -loadF * muF * pacejka(alphaF, paceB, paceC) * lowSpdBlend * bite;
      const FyR = -loadR * muR * pacejka(alphaR, paceB * 0.96, paceC) * lowSpdBlend * bite;

      // Measure front tire saturation (understeer telemetry)
      const peakAlpha = 0.24;
      this.understeer += (Math.max(0, Math.min(1, (Math.abs(alphaF) - peakAlpha) / 0.38)) - (this.understeer || 0)) * Math.min(1, clampedDt * 8.0);

      // Real longitudinal forces: AWD torque curve, genuine engine braking + rolling/aero/verge/puddle/cornering drag
      // Bleed off excess boost speed instead of dropping up to 45 km/h in one tick.
      const gearbox = PV.getGearbox(this);
      let maxSpeed = this.boosting ? this.setup.boostLimit : Math.max(this.setup.baseLimit, this.vLong - 12.0 * clampedDt);
      const lowSpeed = Math.max(0.0, 1.0 - Math.abs(this.vLong) / (40.0 * gearbox.speed));
      const drive = this.setup.peakDrive + (this.setup.drive - this.setup.peakDrive) * lowSpeed;
      // Calibrate wheel thrust separately from the aero and gearing limits.
      // The previous launch multiplier pushed a stock car past 3 g in first.
      const power = (this.boosting ? 18.5 * this.setup.boost : 11.5 * drive) * gearbox.drive;
      const gear = this.gear;
      let gearDrive = reverse ? 1 : GEAR_TORQUE[gear];
      if (!reverse) {
        const limit = PV.gearLimit(this, gear);
        const ratio = this.vLong / limit;
        // Torque peaks in the midrange and tails off near redline.
        // The launch clutch keeps first usable from a standing start.
        const band = gear === 1 ? 1 : 0.15 + 0.85 * sat(ratio / 0.62);
        gearDrive *= band * (1 - 0.10 * sat((ratio - 0.80) / 0.20));
        gearDrive *= clutch;
        // A downshift above redline only slows the car as the clutch bites.
        if (manualCoupling > 0) maxSpeed = Math.min(maxSpeed, Math.max(limit, this.vLong - 6 * manualCoupling * clampedDt));
      }
      const driveAccel = throttle * power * gearDrive * (0.68 + 0.32 * surfaceGrip);
      const service = this.airborne ? 0 : brake * 26.5 * (0.55 + 0.45 * surfaceGrip);
      const rearLock = handbrake && !this.airborne ? 5.8 * (0.5 + 0.5 * surfaceGrip) : 0;
      const brakeAccel = service + rearLock;
      this._updateBrakes(clampedDt, this.vLong,
        reverse ? (reversePedal ? 0 : 16 * input.throttle) : service,
        reverse ? (handbrake ? 12 : 0) : rearLock);
      const engineBrake = (throttle < 0.08 && this.vLong > 1.5) ? (1.35 + this.vLong * 0.028) * manualCoupling : 0.0;
      const rollDrag = 0.48 + (onShoulder ? 4.4 : 0.0) + 3.0 * this.puddleIntensity;
      const aeroDrag = 0.0022 * this.vLong * Math.abs(this.vLong) * this.setup.dragAccel;
      const gradeForce = GRAVITY * Math.sin(sp.pitch || 0) * 0.72;
      const cornerInducedDrag = (Math.abs(FyF * sinD) * 0.45 + Math.abs(FyR * Math.sin(curSlip)) * 0.26) / mass;

      const aLong = driveAccel - brakeAccel - engineBrake - rollDrag - aeroDrag - gradeForce - cornerInducedDrag - this.vLat * this.yawRate * 0.35;
      const hydroTug = Math.sin(this.s * 0.75) * 1.45 * this.puddleIntensity * lowSpdBlend;
      const vergeTug = onShoulder ? Math.sign(this.lat) * 1.25 * lowSpdBlend : 0.0;
      const aLat = (FyF * cosD + FyR) / mass + this.vLong * this.yawRate + hydroTug + vergeTug;
      const yawDamp = -this.yawRate * (1.05 + (isCounterSteer ? 0.75 : 0.0)) * Iz;
      const yawAccel = ((-FyF * Lf * cosD + FyR * Lr) * driftRate * turnScale + yawDamp) / Iz;

      if (this.airborne) {
        // No traction while all four tires are clear of the road.
        this.vLong = Math.max(0, this.vLong - aeroDrag * clampedDt);
        this.yawRate = 0;
      } else if (reverse) {
        const reverseAccel = reversePedal > 0
          ? -reversePedal * (6 + 4 * surfaceGrip + gradeForce)
          : 6 + 16 * input.throttle + (handbrake ? 12 : 0);
        this.vLong = Math.max(-7, Math.min(0, this.vLong + reverseAccel * clampedDt));
      } else {
        this.vLong = Math.max(0, Math.min(maxSpeed, this.vLong + aLong * clampedDt));
      }

      const prevLatSpeed = this.vLat;
      const dynamic = reverse || this.airborne ? 0 : Math.min(1, Math.max(0, (this.vLong - 5) / 7));
      const yawLimit = 3.2 * driftRate;
      this.yawRate = Math.max(-yawLimit, Math.min(yawLimit, this.yawRate + dynamic * yawAccel * clampedDt));
      this.vLat = Math.max(-18, Math.min(18, this.vLat + dynamic * aLat * clampedDt));

      // Normal cornering tracks a rolling bicycle. Stabilize both the yaw
      // and the rear contact patch, leaving free slip for handbrake drifts.
      const support = 1 - dynamic + dynamic * gripAssist;
      if (support > 0 && !this.airborne) {
        const maxYaw = 1.25 * turnScale;
        const rollingYaw = driftRate * Math.max(-maxYaw, Math.min(maxYaw, this.vLong * Math.tan(delta) / effectiveBase));
        const follow = 1 - Math.exp(-24 * support * clampedDt);
        this.yawRate += (rollingYaw - this.yawRate) * follow;
        // Bound tire recovery after a slide or a wall impact.
        const dv = (-Lr * rollingYaw - this.vLat) * follow;
        const maxDv = lateralLimit * 1.25 * clampedDt;
        this.vLat += Math.max(-maxDv, Math.min(maxDv, dv));
        if (Math.abs(this.vLong) < 0.05) this.vLat = this.yawRate = 0;
      }

      // Exact Frenet-frame integration along curved centerline
      const cosH = Math.cos(this.headingErr), sinH = Math.sin(this.headingErr);
      const denom = Math.max(0.42, 1.0 + roadCurv * this.lat);
      // s measures distance on the road. In flight keep the horizontal
      // component at departure instead of following the slope underneath.
      const projection = this.airborne ? this._flightCos / Math.cos(sp.pitch) : 1;
      const dsDt = (this.vLong * cosH + this.vLat * sinH) * projection / denom;
      let dsStep = (reverse ? Math.min(0, dsDt) : Math.max(0, dsDt)) * clampedDt;
      if (reverse) {
        // Leave enough room for the chase camera at the start of the stage.
        const limit = (track.segments?.[0]?.sStart || 0) + 9;
        if (this.s + dsStep <= limit) {
          dsStep = Math.min(0, limit - this.s);
          this.vLong = this.vLat = this.yawRate = 0;
        }
      }
      this.s += dsStep;
      this.latVel = -this.vLong * sinH + this.vLat * cosH;
      this.lat += this.latVel * clampedDt;
      const spNow = track.sampleAtS(this.s);
      if (!spNow) return;
      // Remove only the bend actually traversed, not the preview curvature.
      this.headingErr += this.yawRate * clampedDt - (spNow.yaw - sp.yaw);
      // Keep car oriented forward along the stage (±68 deg envelope prevents backwards lockups)
      if (Math.abs(this.headingErr) > 1.18) {
        this.headingErr = Math.sign(this.headingErr) * 1.18;
        this.yawRate *= 0.45;
      }

      // 5. ZONE 3: TRUE OBB BARRIER COLLISION (Normal Impact Impulse, Scrape Friction & Heading Deflection)
      const absHeadObb = Math.abs(this.headingErr);
      const obbHalfLat = 1.14 * Math.cos(absHeadObb) + 2.24 * Math.sin(absHeadObb);
      const isBridgeSeg = sp.seg && sp.seg.surfMode === 1;
      const isTunnelSeg = sp.seg && sp.seg.surfMode === 2;
      const wallClearance = isBridgeSeg ? (PV.TRACK_CFG.ROAD_HALF_W + 0.50)
                          : isTunnelSeg ? (PV.TRACK_CFG.ROAD_HALF_W + 0.56)
                          : (PV.TRACK_CFG.ROAD_HALF_W + 0.42);
      const maxLat = Math.max(2.0, wallClearance - obbHalfLat - 0.14);
      this.maxLatAllowed = maxLat;
      this.obbHalfLat = obbHalfLat;
      if (Math.abs(this.lat) > maxLat) {
        const wallSide = Math.sign(this.lat); // +1 = right barrier, -1 = left barrier
        const pen = Math.abs(this.lat) - maxLat;
        this.lat = wallSide * maxLat;

        const vS = this.vLong * cosH + this.vLat * sinH;
        const vLatRoad = -this.vLong * sinH + this.vLat * cosH;
        const vNormal = vLatRoad * wallSide; // > 0 means impacting into barrier

        // Deflect nose smoothly back along barrier tangent when angled into the wall
        if (this.headingErr * wallSide * (reverse ? -1 : 1) < 0) {
          this.headingErr *= Math.max(0.35, 1.0 - clampedDt * 9.5);
        }
        const cosH2 = Math.cos(this.headingErr), sinH2 = Math.sin(this.headingErr);

        const travelSign = reverse ? -1 : 1;
        let vSNew = Math.max(0.0, travelSign * vS - (7.5 + Math.max(0, vNormal) * 1.8) * clampedDt);
        let vLatNew = vLatRoad;
        if (vNormal > 0.25) {
          // Real impact energy dissipation (NO 14 m/s free wall-riding floor!)
          const lossFrac = Math.min(0.30, vNormal * 0.038);
          vSNew = Math.max(0.0, vSNew * (1.0 - lossFrac) - vNormal * 0.28);
          vLatNew = -wallSide * Math.min(4.2, vNormal * 0.28 + pen * 2.5);
          this.yawRate = travelSign * wallSide * Math.min(1.6, vNormal * 0.18);
          this.suspVel += Math.min(0.35, 0.08 + vNormal * 0.04);
          this.bodyRollVel += -wallSide * Math.min(1.4, 0.35 + vNormal * 0.16);
          if (vNormal > 1.4 || pen > 0.06) {
            this.wallImpactVel = Math.max(this.wallImpactVel || 0, vNormal);
            this.impactShake = Math.min(1.0, (this.impactShake || 0) + Math.min(0.85, vNormal * 0.11));
            this.wallHitEvent = true;
            this.lostBankPts = Math.round(this.driftBank * this.driftCombo);
          }
        } else {
          vLatNew = -wallSide * Math.min(1.2, pen * 2.0);
        }

        // Reconstruct body-frame velocity from post-collision road-frame velocity
        const alongBody = vSNew * cosH2 - travelSign * vLatNew * sinH2;
        this.vLong = travelSign * Math.max(0, Math.min(reverse ? 7 : maxSpeed, alongBody));
        this.vLat  = travelSign * vSNew * sinH2 + vLatNew * cosH2;
        this.latVel = vLatNew;
        this.driftCombo = 1.0; this.driftBank = 0; this._driftGrace = 0;
      }

      // Unified speed & true chassis slip angle
      this.reversing = this.vLong < 0 || reversePedal > 0;
      this.speed = Math.hypot(this.vLong, this.vLat);
      this.slipAngle = this.reversing ? 0 : Math.atan2(this.vLat, Math.max(4.0, this.vLong));
      // driftAngle = true chassis slip angle (drives spray, audio tire roar & drift scoring authentically!)
      this.driftAngle = this.slipAngle;

      if (this.s >= this.nextCheckpointS) {
        this.checkpoints++; this.nextCheckpointS += 400.0;
        this.checkpointEvent = true;
        this.checkpointWarned = false;
      }

      const absDrift = Math.abs(this.driftAngle);
      if (!this.airborne && absDrift > 0.14 && this.speed > 13.0) {
        const pts = absDrift * this.speed * 5.6 * clampedDt;
        const prevBank = this.driftBank;
        this.driftBank += pts;
        this._driftGrace = 0.50;
        if (prevBank < 450 && this.driftBank >= 450) this.perfectDriftEvent = true;
        this.driftCombo = Math.min(5.0, this.driftCombo + clampedDt * 0.45);
        this.boost = Math.min(100.0, this.boost + absDrift * clampedDt * 18.0);
      } else {
        if (this._driftGrace > 0) {
          this._driftGrace -= clampedDt;
        } else if (this.driftBank >= 35) {
          const banked = Math.round(this.driftBank * this.driftCombo);
          this.driftScore += banked;
          this.lastBankedPts = banked;
          this.driftBank = 0;
        } else {
          this.driftBank = 0;
          this.driftCombo = Math.max(1.0, this.driftCombo - clampedDt * 0.55);
        }
      }

      this._groundChassis(clampedDt, track, spNow, onShoulder, prevLatSpeed);
    }

    _updateBrakes(dt, velocity, service, rearOnly) {
      // Lamps follow the pedal. Each axle stores only the work done by its
      // friction brakes, in kJ. Coasting, impacts and selecting reverse add none.
      this.brakeGlow += ((this.isBraking ? 1 : 0) - this.brakeGlow) * (1 - Math.exp(-12 * dt));
      const speed = Math.abs(velocity);
      const air = Math.exp(-dt * (0.15 + 0.005 * speed + 0.07 * this.roadWetness));
      const decel = service + rearOnly;
      const rolling = Math.max(0, speed - 0.5);
      const dv = Math.min(rolling, decel * dt);
      const work = 0.001 * this.setup.mass * dv * (rolling - 0.5 * dv);
      const front = decel > 0 ? work * 0.64 * service / decel : 0;
      this.frontHeat = Math.min(760, this.frontHeat * air + front);
      this.rearHeat = Math.min(600, this.rearHeat * air + work - front);
    }

    // The garage camera needs a repeatable path even on a flooded hairpin.
    // Integrate in road coordinates, retaining the current position and speed
    // when taking over from the driver. No tire solver or scoring in this mode.
    _followShowroomRoad(dt, track, sp, surfaceGrip) {
      const preview = track.sampleAtS(this.s + 18);
      const bend = Math.max(Math.abs(this.roadCurv), 0.8 * Math.abs(preview?.curv || 0));
      const target = Math.max(11.5, 24 - 2 * this.roadWetness - 395 * Math.max(0, bend - 0.002));
      const previous = this.vLong < 0 ? -this.speed : this.speed;
      const accel = Math.max(-12, Math.min(6.5, (target - previous) * 1.8));
      let velocity = previous + accel * dt;
      const settle = 1 - Math.exp(-8 * dt);

      // Damp the incoming slide, then progressively steer back to the centre.
      // Leave room for both front corners even if opened against a barrier.
      const clearance = sp.seg?.surfMode === 1 ? 0.50 : sp.seg?.surfMode === 2 ? 0.56 : 0.42;
      const room = PV.TRACK_CFG.ROAD_HALF_W + clearance - 0.14;
      const edge = room - 1.14 * Math.cos(this.headingErr) - 2.24 * Math.abs(Math.sin(this.headingErr));
      const maxCross = Math.min(4, Math.max(0, velocity) * 0.28);
      const aim = -Math.tanh(this.lat * 0.45) * maxCross;
      this.latVel += (aim - this.latVel) * settle;
      this.latVel = Math.max(-maxCross, Math.min(maxCross, this.latVel));
      if (this.latVel * this.lat > 0) {
        this.latVel = Math.sign(this.lat) * Math.min(Math.abs(this.latVel), Math.max(0, edge - Math.abs(this.lat)) * 4);
      }
      this.lat += this.latVel * dt;
      const along = Math.sign(velocity) * Math.sqrt(Math.max(0, velocity * velocity - this.latVel * this.latVel));
      let ds = along * dt / Math.max(0.42, 1 + this.roadCurv * this.lat);
      if (velocity < 0) {
        const reverseLimit = (track.segments?.[0]?.sStart || 0) + 9;
        if (this.s + ds <= reverseLimit) {
          ds = Math.min(0, reverseLimit - this.s);
          velocity = 0;
        }
      }
      this.s += ds;
      this.nextCheckpointS += ds; // Keep the driver's remaining distance intact.
      this.checkpointEvent = this.wallHitEvent = this.boosting = false;
      this.wallImpactVel = this.driftHoldTimer = this.reverseHold = 0;

      const spNow = track.sampleAtS(this.s);
      if (!spNow) return null;
      // A rolling bicycle's rear axle trails its centre by half the wheelbase.
      const heading = Math.atan2(-this.latVel, Math.max(3, along)) - Math.atan(1.32 * this.roadCurv);
      const maxHeading = Math.max(0, (room - Math.abs(this.lat) - 1.14) / 2.24);
      const turn = Math.max(-maxHeading, Math.min(maxHeading, heading)) - this.headingErr;
      let dh = Math.max(-1.9 * dt, Math.min(1.9 * dt, turn * settle));
      const nextHeading = this.headingErr + dh;
      this.obbHalfLat = 1.14 * Math.cos(nextHeading) + 2.24 * Math.abs(Math.sin(nextHeading));
      // A nearly sideways chassis must first move away from the barrier
      // before its diagonal can swing clear.
      if (this.obbHalfLat + Math.abs(this.lat) > room) {
        dh = 0;
        this.obbHalfLat = room - edge;
      }
      this.headingErr += dh;
      this.maxLatAllowed = room - this.obbHalfLat;
      const dy = spNow.yaw - sp.yaw;
      const yawRate = (Math.atan2(Math.sin(dy), Math.cos(dy)) + dh) / dt;
      this.yawRate += (yawRate - this.yawRate) * settle;
      this.speed = Math.abs(velocity);
      this.reversing = velocity < 0;
      this.vLat += (-1.32 * this.yawRate - this.vLat) * settle;
      this.vLat = Math.max(-this.speed * 0.9, Math.min(this.speed * 0.9, this.vLat));
      this.vLong = Math.sign(velocity) * Math.sqrt(Math.max(0, velocity * velocity - this.vLat * this.vLat));
      this.slipAngle = this.driftAngle = this.reversing ? 0 : Math.atan2(this.vLat, Math.max(4, this.vLong));

      const rack = 0.76 / (1 + this.speed * 0.027);
      const delta = Math.atan2(2.64 * this.yawRate * Math.sign(velocity), Math.max(4, this.speed));
      this.frontSteer += (Math.max(-rack, Math.min(rack, delta)) - this.frontSteer) * settle;
      this.steerInput = Math.max(-1, Math.min(1, -this.frontSteer / rack));
      this.steeringWheel += (-2.1 * Math.tanh(this.frontSteer * 5.5) - this.steeringWheel) * settle;
      this.steerGrip += (surfaceGrip - this.steerGrip) * settle;
      this.counterSteerActive = false;
      this.understeer *= 1 - settle;
      this.driftBlend *= 1 - settle;
      this.isBraking = accel < -1 || this.reversing;
      this.reversePedal = 0;
      this._updateBrakes(dt, previous, this.isBraking ? Math.max(0, -accel * Math.sign(previous)) : 0, 0);
      this.weightShift += (-accel * 0.06 - Math.sin(sp.pitch || 0) * 0.85 - this.weightShift) * settle;
      this.prevThrottle = Math.max(0, 0.10 + accel * 0.04);
      this.prevThrottleSmooth += (this.prevThrottle - this.prevThrottleSmooth) * settle;
      this.backfireTimer = Math.max(0, this.backfireTimer - dt);
      return spNow;
    }

    _updateVertical(dt, sp, groundedY, contactPitch) {
      // Normal acceleration is speed times the rate of change of grade.
      // Braking uphill changes vertical speed but cannot by itself lift the tires.
      const continuous = sp.seg === this._surfaceSeg;
      const speed = continuous ? (this.s - this._surfaceS) / dt : 0;
      const accel = continuous ? speed * (sp.pitch - this._surfacePitch) / dt : 0;
      const elapsed = (dt + this._surfaceStep) * .5;
      const wasAirborne = this.airborne;
      this._surfaceS = this.s;
      this._surfacePitch = sp.pitch;
      this._surfaceSeg = sp.seg;
      this._surfaceStep = dt;

      // A road can push up but cannot pull down. Once it falls away faster
      // than gravity, carry the incoming velocity without a launch impulse.
      // Velocity is measured between successive positions, so gravity
      // advances it from the middle of the previous step to this one's.
      const freeV = this.verticalSpeed - GRAVITY * elapsed;
      const freeY = this.altitude + freeV * dt;
      this.airborne = (wasAirborne || accel < -GRAVITY * Math.cos(sp.pitch)) && freeY > groundedY;
      this.crestG = wasAirborne || this.airborne ? 0 : Math.max(-1.4, Math.min(1.4, accel * .024));
      if (this.landingImpact > 0) {
        this.landingAge += dt;
        if (this.airborne || this.landingAge >= .6) this.landingImpact = 0;
      }
      if (this.airborne) {
        if (!wasAirborne) this._flightCos = Math.cos(sp.pitch);
        this.altitude = freeY;
        this.airHeight = freeY - groundedY;
        this.verticalSpeed = freeV;
        // Keep the rotation already acquired at the crest, with angular
        // damping. Gravity acts through the centre of mass, not the nose.
        this.pitch += this._pitchRate * dt;
        this._pitchRate *= Math.exp(-1.6 * dt);
      } else {
        const roadV = speed * Math.sin(sp.pitch);
        if (wasAirborne) {
          // The wheels stop at the road. Only the sprung mass keeps moving
          // into the dampers. Ignore very small separations on uneven ground.
          this.landingAge = 0;
          this.landingImpact = sat((roadV - freeV - .55) / 5.7);
          this.suspVel -= 2.65 * this.landingImpact;
          this.bodyPitch += contactPitch - this.pitch;
        }
        this._pitchRate = continuous && !wasAirborne ? (contactPitch - this.pitch) / dt : 0;
        this.verticalSpeed = continuous && !wasAirborne ? (groundedY - this.altitude) / dt : roadV;
        this.altitude = groundedY;
        this.airHeight = 0;
        this.pitch = contactPitch;
      }
    }

    _groundChassis(clampedDt, track, spNow, onShoulder, prevLatSpeed) {
      const bankY = Math.sin(spNow.bank) * this.lat;
      // True 4-Wheel Exact Road Surface Grounding using true chassis headingErr!
      const halfWB = 1.32, halfTW = 0.88;
      const cHead = Math.cos(this.headingErr), sHead = Math.sin(this.headingErr);
      const sampleW = (lx, lz) => {
        const ds = lz * cHead + lx * sHead;
        const dLat = lx * cHead - lz * sHead;
        return track.sampleRoadSurfaceY ? track.sampleRoadSurfaceY(this.s + ds, this.lat + dLat) : (spNow.pos[1] + bankY);
      };
      const yFL = sampleW(-halfTW,  halfWB), yFR = sampleW(halfTW,  halfWB);
      const yRL = sampleW(-halfTW, -halfWB), yRR = sampleW(halfTW, -halfWB);
      const yWheelAvg = 0.25 * (yFL + yFR + yRL + yRR);
      const yCenterRoad = track.sampleRoadSurfaceY ? track.sampleRoadSurfaceY(this.s, this.lat) : (spNow.pos[1] + bankY);
      const groundedY = Math.max(yWheelAvg, yCenterRoad) + 0.022;
      const roadPitch = Math.atan2(((yFL + yFR) - (yRL + yRR)) * 0.5, halfWB * 2.0);
      const roadRoll  = Math.atan2(((yFR + yRR) - (yFL + yRL)) * 0.5, halfTW * 2.0);

      this.pos[0] = spNow.pos[0] + spNow.right[0] * this.lat;
      this.pos[2] = spNow.pos[2] + spNow.right[2] * this.lat;
      this.yaw = spNow.yaw + this.headingErr;
      this._updateVertical(clampedDt, spNow, groundedY, spNow.pitch * .55 + roadPitch * .45);
      if (!this.airborne) this.bank = spNow.bank * .55 + roadRoll * .45;

      // 6. Spring-Damper Body Roll, Weight-Transfer Pitch & 4-Wheel Independent Suspension Jounce
      // Lateral load rolls the chassis outward. Crossing the road at a
      // constant heading should not keep the suspension compressed.
      const lateralLoad = (this.vLat - prevLatSpeed) / clampedDt - this.vLong * this.yawRate;
      const targetRoll = Math.max(-0.055, Math.min(0.055, -lateralLoad * 0.0026));
      const rollAcc = 205.0 * (targetRoll - this.bodyRoll) - 26.0 * this.bodyRollVel;
      this.bodyRollVel += rollAcc * clampedDt;
      this.bodyRoll += this.bodyRollVel * clampedDt;
      this.bodyRoll = Math.max(-0.085, Math.min(0.085, this.bodyRoll));

      // The first axle to touch takes more load. Settle the pitch difference
      // and the vertical stroke together, fading back to normal road rates.
      const load = this.landingImpact * sat((.6 - this.landingAge) * 4);
      const targetPitch = this.airborne ? 0 : this.weightShift * 0.026;
      const pitchAcc = (138 + 210 * load) * (targetPitch - this.bodyPitch) - (21 + 4 * load) * this.bodyPitchVel;
      this.bodyPitchVel += pitchAcc * clampedDt;
      this.bodyPitch += this.bodyPitchVel * clampedDt;
      this.bodyPitch = Math.max(-0.055, Math.min(0.055, this.bodyPitch));

      const roadBump = this.airborne ? 0 : (Math.sin(this.s * 1.85) * 0.012 + Math.sin(this.s * 4.7 + this.lat * 2.1) * 0.007) * Math.min(1.0, this.speed / 18.0) * (onShoulder ? 1.5 : 1.0);
      const suspAcc = (86 + 234 * load) * (roadBump - this.suspBounce) - (12.2 + load) * this.suspVel;
      this.suspVel += suspAcc * clampedDt;
      this.suspBounce += this.suspVel * clampedDt;
      const travel = .025 + .064 * load;
      if (this.suspBounce < -travel) {
        this.suspBounce = -travel;
        this.suspVel = Math.max(0, this.suspVel);
      }
      this.suspBounce = Math.min(.065, this.suspBounce);

      for (let wi = 0; wi < 4; wi++) {
        const phase = wi * 1.65 + (wi >= 2 ? 0.9 : 0.0);
        const wTarget = this.airborne ? 0 : (Math.sin(this.s * 2.3 + phase) * 0.024 + Math.cos(this.s * 5.8 + phase) * 0.012) * Math.min(1.0, this.speed / 18.0) * (onShoulder ? 1.9 : 1.0);
        const wa = 110.0 * (wTarget - this.wheelJounce[wi]) - 15.0 * this.wheelJounceVel[wi];
        this.wheelJounceVel[wi] += wa * clampedDt;
        this.wheelJounce[wi] += this.wheelJounceVel[wi] * clampedDt;
      }
      this.gradePct = Math.round(Math.tan(this.pitch || 0) * 100);
      // World position tracks the suspended chassis, including on an origin
      // shift. Keep wheel contact, the chase camera and road effects grounded.
      this.pos[1] = this.altitude + this.suspBounce;
      this.wheelSpin += (this.reversing ? -1 : 1) * (this.speed / (0.38 * (this.wheelRadiusScale || 1))) * clampedDt;

      const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
      this.fwd[0] = sy; this.fwd[1] = Math.sin(this.pitch); this.fwd[2] = cy;
      this.right[0] = -cy; this.right[2] = sy;
      this.rebuildMatrices();
    }

    rebuildMatrices() {
      // Road offsets increase toward the right, model X toward the left.
      PV.M4.fromTRS(this.modelMat, this.pos, this.yaw, -this.pitch + this.bodyPitch, -this.bank + this.bodyRoll, 1, 1, 1);
      // Let the unloaded wheels extend without moving the flight path or
      // letting the extra travel push the tires through the landing surface.
      const droop = .065 * this.airHeight / (.10 + this.airHeight);
      PV.M4.fromTRS(this.wheelFrame, [this.pos[0], this.altitude + 0.01 - droop, this.pos[2]], this.yaw, -this.pitch, -this.bank, 1, 1, 1);
    }

    getWheelWorldPos(idx, out = [0, 0, 0]) {
      const o = this.wheelOffsets[idx];
      const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
      out[0] = this.pos[0] + o[0] * cy + o[2] * sy;
      out[1] = this.wheelFrame[13] + .07 + this.wheelFrame[1] * o[0] + this.wheelFrame[9] * o[2];
      out[2] = this.pos[2] - o[0] * sy + o[2] * cy;
      return out;
    }

    _drawBody(uniform) {
      const gl = this.gl, body = this.bodyMesh;
      gl.bindVertexArray(body.vao);
      if (!this.hoodLift) {
        gl.drawElements(gl.TRIANGLES, body.count, body.indexType, 0);
        return;
      }
      const fixed = body.count - this.hoodCount;
      gl.drawElements(gl.TRIANGLES, fixed, body.indexType, 0);
      const { engine, gearbox } = this.setup;
      const key = this.modelId * 9 + engine * 3 + gearbox;
      if (this.bayKey !== key) {
        if (this.bayMesh) {
          gl.deleteVertexArray(this.bayMesh.vao);
          for (const b of this.bayMesh.bufs) gl.deleteBuffer(b);
        }
        this.bayMesh = PV.createMesh(gl, buildEngineBay(this.modelId, engine, gearbox));
        this.bayKey = key;
      }
      gl.bindVertexArray(this.bayMesh.vao);
      gl.drawElements(gl.TRIANGLES, this.bayMesh.count, this.bayMesh.indexType, 0);
      const t = this.hoodLift;
      const tilt = -1.36 * t*t*(3-2*t);
      const {y,z} = this.bonnet, k = 1 - Math.cos(tilt), sn = Math.sin(tilt);
      PV.M4.fromTRS(this._tmpMat, [0,y*k+z*sn,z*k-y*sn],0,tilt,0,1,1,1);
      PV.M4.multiply(this.hoodMat,this.modelMat,this._tmpMat);
      gl.uniformMatrix4fv(uniform,false,this.hoodMat);
      gl.bindVertexArray(body.vao);
      gl.drawElements(gl.TRIANGLES, this.hoodCount, body.indexType, fixed * (body.indexType === gl.UNSIGNED_INT ? 4 : 2));
      gl.uniformMatrix4fv(uniform,false,this.modelMat);
    }

    _drawWheels(u) {
      const gl = this.gl, tire = this.setup.tires;
      const wheelMesh = this.wheelMeshes[tire] ||= PV.createMesh(gl, buildWheelGeo(tire));
      gl.bindVertexArray(wheelMesh.vao);
      const localW = this._tmpMat;
      for (let i = 0; i < 4; i++) {
        const o = this.wheelOffsets[i];
        if (u.uRotorGlow) {
          const heat = o[3] ? (this.frontHeat - 145) / 400 : (this.rearHeat - 110) / 310;
          gl.uniform1f(u.uRotorGlow, sat(heat));
        }
        const wYaw = o[3] ? this.frontSteer : 0.0;
        // Keep the wheels on the road as the sprung body leans. The contact
        // frame includes 22 mm chassis clearance and 10 mm shadow bias.
        const jounce = Math.max(-0.016, Math.min(0.008, this.wheelJounce[i]));
        PV.M4.fromTRS(localW, [o[0], o[1] - 0.032 + jounce, o[2]], wYaw, this.wheelSpin, 0,
          this.wheelWidthScale, this.wheelRadiusScale, this.wheelRadiusScale);
        PV.M4.multiply(this.wheelMat, this.wheelFrame, localW);
        gl.uniformMatrix4fv(u.uModel, false, this.wheelMat);
        gl.drawElements(gl.TRIANGLES, wheelMesh.count, wheelMesh.indexType, 0);
      }
    }

    drawShadow(renderer) {
      const gl = this.gl, sp = renderer.shadowProg;
      gl.useProgram(sp.prog);
      gl.uniformMatrix4fv(sp.u.uLightVP, false, renderer.lightVP);
      gl.uniformMatrix4fv(sp.u.uModel, false, this.modelMat);
      this._drawBody(sp.u.uModel);
      this._drawWheels(sp.u);
      gl.bindVertexArray(null);
    }

    updateDashTex() {
      const ctx = this.dashCtx;
      if (!ctx) return;
      const W = 512, H = 256;
      ctx.fillStyle = '#070b10';
      ctx.fillRect(0, 0, W, H);
      const { kmh, rpmNorm, gearLabel: gear } = PV.getDrivetrainTelemetry(this);
      // Top LED shift bar
      for (let i = 0; i < 16; i++) {
        const on = (i / 15) <= rpmNorm;
        ctx.fillStyle = !on ? '#141d26' : (i < 10 ? '#22e67b' : (i < 13 ? '#ffaa22' : '#ff3322'));
        ctx.fillRect(28 + i * 29, 18, 22, 16);
      }
      // RPM Gauge Arc
      ctx.strokeStyle = '#1b2836'; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.arc(130, 152, 74, Math.PI * 0.78, Math.PI * 2.22); ctx.stroke();
      ctx.strokeStyle = rpmNorm > 0.82 ? '#ff4422' : '#2ee6ff';
      ctx.beginPath(); ctx.arc(130, 152, 74, Math.PI * 0.78, Math.PI * (0.78 + 1.44 * rpmNorm)); ctx.stroke();
      // Gear Box
      ctx.fillStyle = '#f29b38'; ctx.font = 'bold 74px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(gear, 130, 178);
      // Digital Speed
      ctx.fillStyle = '#eef8ff'; ctx.font = 'bold 84px sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(String(Math.round(kmh)), 462, 162);
      ctx.fillStyle = '#6ec8e8'; ctx.font = 'bold 24px sans-serif';
      ctx.fillText('KM/H', 462, 198);
      ctx.fillStyle = this.boosting ? '#ff5522' : '#22e67b'; ctx.textAlign = 'left';
      ctx.fillText(this.boosting ? 'BOOST ACTIVE' : 'WET • AWD', 240, 224);
      const gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D, this.dashTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.dashCanvas);
    }

    _drawWipers(rig, angle) {
      const gl = this.gl, local = this._tmpMat;
      for (const pivot of rig.pivots) {
        PV.M4.fromTRS(local, pivot, rig.yaw, rig.pitch, angle, rig.reach/WIPER_LENGTH, 1, 1);
        // Follow the pane's transverse crown as the blade sweeps toward its edge.
        const slope = -rig.bow * local[0] * (2*pivot[0] + WIPER_LENGTH*local[0]);
        local[1] += rig.ny*slope;
        local[2] += rig.nz*slope;
        PV.M4.multiply(this.wiperMat, this.modelMat, local);
        gl.uniformMatrix4fv(this.carProg.u.uModel, false, this.wiperMat);
        gl.drawElements(gl.TRIANGLES, this.wiperMesh.count, this.wiperMesh.indexType, 0);
      }
    }

    draw(renderer, time, inCockpit, sectorCount) {
      const gl = this.gl;
      if (!inCockpit && !this._dashInit) {
        this.updateDashTex();
        this._dashInit = true;
      }
      gl.depthMask(true); gl.disable(gl.BLEND);

      gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
      const cp = this.carProg;
      gl.useProgram(cp.prog);
      gl.uniformMatrix4fv(cp.u.uViewProj, false, renderer.vpMat);
      gl.uniformMatrix4fv(cp.u.uModel, false, this.modelMat);
      renderer.bindSharedPBRUniforms(cp.u, time);
      const race = this.modelId >= 3 ? this.tex.car.race : null;
      gl.uniform1i(cp.u.uBody, this.modelId);
      gl.uniform1i(cp.u.uTire, this.setup.tires);
      gl.uniform2f(cp.u.uWheelTurn, Math.cos(this.wheelSpin), Math.sin(this.wheelSpin));
      gl.uniform1f(cp.u.uWorkshop, renderer.workshopLight);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, race ? race.sides : this.tex.car.albedo); gl.uniform1i(cp.u.uCarAlb, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.tex.car.rma);       gl.uniform1i(cp.u.uCarRma, 1);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, race ? race.plates : this.tex.car.rearPlate); gl.uniform1i(cp.u.uRearPlate, 2);
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, this.dashTex);           gl.uniform1i(cp.u.uDashTex, 3);
      if (cp.u.uBrakeGlow) gl.uniform1f(cp.u.uBrakeGlow, this.brakeGlow || 0.0);
      gl.uniform1f(cp.u.uReverse, this.reversing ? 1 : 0);
      if (cp.u.uBackfire)  gl.uniform1f(cp.u.uBackfire, Math.min(1.0, (this.backfireTimer || 0.0) * 6.5 + (this.boosting ? 0.15 : 0)));
      if (cp.u.uCarSpeed)  gl.uniform1f(cp.u.uCarSpeed, this.speed || 0.0);
      if (cp.u.uCockpit)   gl.uniform1f(cp.u.uCockpit, inCockpit ? 1.0 : 0.0);
      const paint = paintColors[this.paintId];
      gl.uniform4f(cp.u.uPaint, paint[0], paint[1], paint[2], this.paintId ? 1 : 0);
      gl.uniform3fv(cp.u.uStripe, stripeColors[this.paintId]);
      this._drawBody(cp.u.uModel);

      if (!inCockpit) {
        // Chase camera: render lightweight cabin interior & steering wheel visible through rear/side glass
        if (this.chaseInteriorMesh) {
          gl.bindVertexArray(this.chaseInteriorMesh.vao);
          gl.drawElements(gl.TRIANGLES, this.chaseInteriorMesh.count, this.chaseInteriorMesh.indexType, 0);
        }
        if (this.steerWheelMesh) {
          const localSW = this._tmpMat;
          const wheelAngle = this.steeringWheel;
          PV.M4.fromTRS(localSW, [-0.34, 0.96, 0.14], 0, -0.22, wheelAngle, 0.92, 0.92, 0.92);
          PV.M4.multiply(this.steerWheelMat, this.modelMat, localSW);
          gl.uniformMatrix4fv(cp.u.uModel, false, this.steerWheelMat);
          gl.bindVertexArray(this.steerWheelMesh.vao);
          gl.drawElements(gl.TRIANGLES, this.steerWheelMesh.count, this.steerWheelMesh.indexType, 0);
        }
      }

      const stroke = 0.5 - 0.5*Math.cos(this.wiperPhase);
      const rear = !inCockpit && this.rearWiper;
      // The blade sits to one side of the arm. Stop short of the opposite seal.
      const rearAngle = 0.055 + stroke*(Math.PI - 0.28);
      // Transparent wet-reflective windshield, side & rear fastback glass pass (chase-only; CockpitV4 renders precision cabin glass in 1st-person!)
      if (!inCockpit && this.glassMesh && this.glassMesh.count > 0) {
        if (rear && this.wiperPhase) {
          gl.uniform4f(cp.u.uRearWiper, rear.base[1], rear.base[2],
            -rear.reach*Math.cos(rearAngle), rear.reach*Math.sin(rearAngle));
        } else gl.uniform4f(cp.u.uRearWiper, 0, 0, 0, 0);
        gl.uniformMatrix4fv(cp.u.uModel, false, this.modelMat);
        gl.enable(gl.BLEND);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
        gl.depthMask(false);
        gl.disable(gl.CULL_FACE);
        gl.bindVertexArray(this.glassMesh.vao);
        gl.drawElements(gl.TRIANGLES, this.glassMesh.count, this.glassMesh.indexType, 0);
        gl.enable(gl.CULL_FACE);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }

      this._drawWheels(cp.u);
      // The cockpit cutaway uses body-local Z, not the blade's own local Z.
      if (inCockpit) gl.uniform1f(cp.u.uCockpit, 0);
      gl.bindVertexArray(this.wiperMesh.vao);
      if (rear) this._drawWipers(rear, rearAngle);
      this._drawWipers(inCockpit && this.cabinWipers ? this.cabinWipers : this.frontWipers, 0.035 + stroke*1.27);

      if (this.boosting && !inCockpit && !this.showroom) {
        const {prog, u} = this.jetProg, jet = this.jetMesh, mount = this.mount;
        gl.useProgram(prog);
        gl.uniformMatrix4fv(u.uViewProj, false, renderer.vpMat);
        gl.uniformMatrix4fv(u.uModel, false, this.modelMat);
        gl.uniform3fv(u.uEye, renderer.camPos);
        gl.uniform1f(u.uTime, time);
        gl.uniform4fv(u.uOutlets, mount.x);
        gl.uniform3f(u.uMount, mount.y, mount.z, mount.radius);
        gl.bindVertexArray(jet.vao);
        gl.depthMask(false);
        gl.enable(gl.BLEND);
        // Keep the scene's material mask in alpha intact for post-processing.
        gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
        gl.drawElementsInstanced(gl.TRIANGLES, jet.count, jet.indexType, 0, mount.count);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
        gl.disable(gl.BLEND);
        gl.depthMask(true);
      }
      gl.bindVertexArray(null);

      // First-Person Cockpit View: render full high-detail V4 RALLY Rally Cockpit (zero clipping, live telemetry!)
      if (inCockpit && this.cockpitV4) {
        this.cockpitV4.draw(renderer, this, time, sectorCount);
      }
    }
  };
})(window);

