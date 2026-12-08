/* =========================================================================
   NileFresh · 3D world: Egypt map → 10th of Ramadan → site → factory
   Units: 1 = 1 metre. Origin = the NileFresh plot in 10th of Ramadan.
   ========================================================================= */
(function () {
  const W = (window.SCENE = {});
  const STILL_MODE = /still/.test(location.href);   // PDF export: snap everything, render a few frames, then stop
  let stillAfter = 0, stillUntil = 1600;
  /* NileFresh brand palette: the same values as the :root tokens in style.css */
  const BRAND = 0x2cbfb7;                                  // Nile Teal (primary)
  const BRAND_DEEP = 0x11706c, BRAND_DEEP_CSS = '#11706c'; // Deep Teal (signage, facade stripe)
  const BRAND_LIGHT = 0x8fe3dc;                            // light teal (data pulses)
  const ACCENT = 0x8dcb62, ACCENT_CSS = '#8dcb62';         // Fresh Leaf (juice line, alternate zones, routes)
  const ACCENT_LIGHT = 0xbfe39f;                           // light leaf (200 ml juice)
  const MILK = 0xf4f8f7;                                   // Milk White (milk line)
  const SIGNAL = 0xe06c84;                                 // Guava: out-of-scope signal only
  const NIGHT_LOW = 0x1b3a44, NIGHT_HIGH = 0x030b0f;       // Nile Night sky / fog (matches #sky in style.css)
  const PI = Math.PI;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);
  const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let renderer, scene, camera, clock, sun;
  const anim = [];          // per-frame callbacks (dt, t)
  const labelDefs = {};     // id → {pos, text, cls}
  W.labelDefs = labelDefs;

  /* ---------------------------------------------------- geo helpers */
  const LON0 = 31.74, LAT0 = 30.30;
  const KX = 96100, KZ = 110950;
  const llx = (lon) => (lon - LON0) * KX;
  const lln = (lat) => (lat - LAT0) * KZ;            // north (+)
  const llxz = (p) => [llx(p[0]), -lln(p[1])];        // world [x, z]
  const llV = (lon, lat, y = 0) => V(llx(lon), y, -lln(lat));

  function addLabel(id, pos, text, cls = '') { labelDefs[id] = { pos, text, cls }; }

  /* ---------------------------------------------------- textures */
  function canvasTex(w, h, draw, srgb = true) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  const dashTex = (color = '#fff') => {
    const t = canvasTex(64, 8, (g, w, h) => { g.fillStyle = color; g.fillRect(0, 0, w * 0.55, h); });
    t.wrapS = THREE.RepeatWrapping; return t;
  };
  const glowTex = canvasTex(128, 128, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });

  /* ---------------------------------------------------- materials */
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.62, metalness: 0.08 }, o));
  const basic = (color, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color }, o));
  const MAT = {};
  function initMats() {
    MAT.steel = std(0xdfe5ec, { metalness: 0.9, roughness: 0.22 });
    MAT.steelDark = std(0x8d96a1, { metalness: 0.85, roughness: 0.35 });
    MAT.white = std(0xf1f3f6, { roughness: 0.5 });
    MAT.dark = std(0x2a2f38, { roughness: 0.7 });
    MAT.conv = std(0x3a414c, { roughness: 0.5, metalness: 0.4 });
    MAT.belt = std(0x15181d, { roughness: 0.9 });
    MAT.robot = std(0xe8ecee, { roughness: 0.4, metalness: 0.2 });    // ABB graphite white
    MAT.filler = std(0xe9eef4, { roughness: 0.35, metalness: 0.25 });
    MAT.glass = std(0x0e2a44, { roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.75 });
    MAT.blue = std(0x1e6fd9, { roughness: 0.4 });
    MAT.safety = std(BRAND, { roughness: 0.5 });                     // guards, AGVs, e-stop posts in brand teal
    MAT.green = std(0x2e7d4f, { roughness: 0.8 });
    MAT.concrete = std(0xa9a69f, { roughness: 0.95 });
    MAT.asphalt = std(0x2c3038, { roughness: 0.95 });
    MAT.cardboard = std(0xb39773, { roughness: 0.9 });
    MAT.pallet = std(0x977d5e, { roughness: 0.9 });
    MAT.screen = basic(0x48c8ff);
    MAT.red = basic(0xff3b3b);
    MAT.greenLight = basic(0x3dff8b);
  }

  /* ---------------------------------------------------- primitives */
  function mesh(geo, mat, parent, cast = true, recv = true) {
    const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = recv;
    (parent || scene).add(m); return m;
  }
  // box with bottom at y
  function box(w, h, d, mat, x, y, z, parent, cast = true) {
    const m = mesh(new THREE.BoxGeometry(w, h, d), mat, parent, cast); m.position.set(x, y + h / 2, z); return m;
  }
  function cyl(r, h, mat, x, y, z, parent, seg = 28, rTop) {
    const m = mesh(new THREE.CylinderGeometry(rTop == null ? r : rTop, r, h, seg), mat, parent); m.position.set(x, y + h / 2, z); return m;
  }
  function ribbon(pts, width, y, mat, uDiv = 1, closed = false) {
    if (closed) pts = pts.concat([pts[0]]);
    const pos = [], uv = [], idx = []; let acc = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      const nx = -dz * width / 2, nz = dx * width / 2;
      if (i > 0) acc += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
      pos.push(p[0] + nx, y, p[1] + nz, p[0] - nx, y, p[1] - nz);
      uv.push(acc / uDiv, 0, acc / uDiv, 1);
      if (i > 0) { const k = (i - 1) * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    mat.side = THREE.DoubleSide; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; scene.add(m); return m;
  }
  function polyline(pts) { // [[x,y,z]...] → CurvePath of straight segments
    const cp = new THREE.CurvePath();
    for (let i = 0; i < pts.length - 1; i++) cp.add(new THREE.LineCurve3(V(...pts[i]), V(...pts[i + 1])));
    return cp;
  }
  function pathLen2D(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  function pointOn2D(pts, s) { // returns [x,z,angle]
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (s <= l || i === pts.length - 1) { const t = clamp(s / l, 0, 1); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), Math.atan2(b[1] - a[1], b[0] - a[0])]; }
      s -= l;
    }
    return [pts[0][0], pts[0][1], 0];
  }

  /* ======================================================= MAP OF EGYPT */
  const EGYPT = [[25.15,31.57],[25.9,31.62],[27.25,31.38],[28.4,31.08],[29.05,30.85],[29.9,31.2],[30.35,31.45],[30.95,31.58],[31.6,31.52],[31.85,31.5],[32.3,31.27],[32.75,31.05],[33.6,31.13],[34.22,31.32],[34.9,29.5],[34.62,28.9],[34.43,28.05],[34.25,27.75],[33.95,27.95],[33.55,28.35],[33.1,28.95],[32.75,29.5],[32.6,29.95],[32.4,29.75],[32.35,29.55],[32.65,29.1],[33.15,28.3],[33.8,27.25],[33.95,26.75],[34.3,26.1],[34.9,25.07],[35.5,23.95],[35.7,23.0],[36.6,22.2],[36.9,22.0],[31.4,22.0],[31.25,21.75],[31.0,21.95],[25.0,22.0],[25.0,29.5],[24.85,30.3],[25.0,31.3]];
  const RED = [[32.6,29.98],[32.75,29.5],[33.1,28.95],[33.55,28.35],[33.95,27.95],[34.25,27.75],[34.43,28.05],[34.62,28.9],[34.9,29.5],[35.0,29.55],[34.85,28.6],[35.3,28.0],[35.8,27.2],[36.5,26.1],[37.2,25.0],[38.2,23.8],[38.9,22.6],[39.2,21.5],[40.2,20.0],[41.2,18.5],[38.6,18.0],[37.4,19.2],[37.3,20.8],[37.0,21.6],[36.9,22.0],[36.6,22.2],[35.7,23.0],[35.5,23.95],[34.9,25.07],[34.3,26.1],[33.95,26.75],[33.8,27.25],[33.15,28.3],[32.65,29.1],[32.35,29.55],[32.4,29.75]];
  const MED = [[15,30.8],[19.5,30.6],[20.1,32.2],[22,32.9],[23.2,32.3],[24.5,31.95],[25.15,31.57],[25.9,31.62],[27.25,31.38],[28.4,31.08],[29.05,30.85],[29.9,31.2],[30.35,31.45],[30.95,31.58],[31.6,31.52],[31.85,31.5],[32.3,31.27],[32.75,31.05],[33.6,31.13],[34.22,31.32],[34.5,31.6],[34.9,32.4],[35.1,33.1],[35.6,34.2],[36,35.6],[36.5,37],[15,37]];
  const DELTA = [[31.23,30.05],[30.95,30.35],[30.35,30.85],[30.1,31.2],[30.35,31.45],[30.95,31.58],[31.6,31.52],[31.85,31.48],[32.0,31.2],[31.95,30.9],[31.7,30.65],[31.5,30.4],[31.35,30.2]];
  const NASSER = [[31.25,21.85],[31.6,22.1],[32.3,22.7],[32.6,23.2],[32.85,23.8],[32.9,23.95],[32.75,23.9],[32.4,23.3],[31.9,22.6],[31.4,22.15]];
  const NILE = [[32.88,23.97],[32.9,24.1],[32.93,24.5],[32.87,24.98],[32.6,25.5],[32.64,25.7],[32.73,26.16],[32.25,26.05],[31.95,26.3],[31.7,26.56],[31.18,27.18],[30.85,27.7],[30.75,28.1],[30.9,28.6],[31.1,29.07],[31.25,29.6],[31.23,30.05]];
  const ROSETTA = [[31.23,30.05],[31.0,30.45],[30.75,30.9],[30.55,31.2],[30.38,31.45]];
  const DAMIETTA = [[31.23,30.05],[31.25,30.5],[31.35,30.95],[31.6,31.2],[31.82,31.48]];
  const CANAL = [[32.3,31.25],[32.32,30.9],[32.3,30.6],[32.35,30.42],[32.45,30.3],[32.53,30.1],[32.56,29.95]];

  function polyMesh(ll, color, y, o = {}) {
    const s = new THREE.Shape();
    ll.forEach((p, i) => { const x = llx(p[0]), n = lln(p[1]); i ? s.lineTo(x, n) : s.moveTo(x, n); });
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s), basic(color, o));
    m.rotation.x = -PI / 2; m.position.y = y; m.frustumCulled = false; scene.add(m); return m;
  }

  const mapFx = {};
  function buildMap() {
    const base = new THREE.Mesh(new THREE.PlaneGeometry(9e6, 9e6), basic(0x0e1c22));
    base.rotation.x = -PI / 2; base.position.y = -60; scene.add(base);
    polyMesh(MED, 0x061a24, -50);
    polyMesh(RED, 0x061a24, -50);
    polyMesh(EGYPT, 0x35332c, -40);
    polyMesh(DELTA, 0x24553a, -32);
    polyMesh(NASSER, 0x123e66, -30);
    // Nile valley + river
    ribbon(NILE.map(llxz), 22000, -34, basic(0x24553a));
    const riv = basic(0x6cc8ea);
    [NILE, ROSETTA, DAMIETTA].forEach((r) => ribbon(r.map(llxz), 5000, -28, riv));
    ribbon(CANAL.map(llxz), 2600, -28, basic(0x6cc8ea));
    // glowing border
    ribbon(EGYPT.map(llxz), 2800, -26, basic(BRAND, { transparent: true, opacity: 0.9 }), 1, true);
    ribbon(EGYPT.map(llxz), 14000, -27, basic(BRAND, { transparent: true, opacity: 0.12, depthWrite: false }), 1, true);

    // animated routes from the plot
    const routes = [
      [[31.74,30.30],[31.55,30.2],[31.235,30.044]],
      [[31.74,30.30],[31.41,30.12]],
      [[31.74,30.30],[32.0,30.45],[32.27,30.60]],
      [[31.74,30.30],[31.9,30.0],[32.2,29.75],[32.35,29.60]],
      [[31.74,30.30],[31.6,30.45],[31.50,30.59]],
    ];
    mapFx.routeMats = [];
    mapFx.routes = routes.map((r) => {
      const t = dashTex(ACCENT_CSS);
      const m = basic(0xffffff, { map: t, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
      mapFx.routeMats.push(m);
      return ribbon(r.map(llxz), 1700, -20, m, 9000);
    });

    // city dots
    const dotMat = basic(0xffffff);
    [[31.235,30.044],[29.92,31.20],[32.30,31.26],[32.27,30.60],[32.55,29.97],[32.35,29.60],[31.41,30.12],[31.50,30.59],[32.9,24.09]].forEach((p) => {
      const d = new THREE.Mesh(new THREE.CircleGeometry(2200, 20), dotMat); d.rotation.x = -PI / 2; d.position.set(llx(p[0]), -18, -lln(p[1])); scene.add(d);
    });

    // site marker: pulsing ring + light beam (scale with camera distance)
    mapFx.ring = new THREE.Mesh(new THREE.RingGeometry(0.75, 1, 64), basic(BRAND, { transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    mapFx.ring.rotation.x = -PI / 2; mapFx.ring.position.y = 2; scene.add(mapFx.ring);
    mapFx.ring2 = mapFx.ring.clone(); mapFx.ring2.material = mapFx.ring.material.clone(); scene.add(mapFx.ring2);
    mapFx.beam = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16, 1, true), basic(BRAND, { transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(mapFx.beam);

    // labels
    addLabel('eg_cairo', llV(31.235, 30.044), 'Cairo', 'city');
    addLabel('eg_alex', llV(29.92, 31.2), 'Alexandria', 'city');
    addLabel('eg_aswan', llV(32.9, 24.09), 'Aswan', 'city');
    addLabel('eg_site', V(0, 0, 0), '10th of Ramadan · NileFresh', 'site');
    addLabel('eg_med', llV(28.2, 32.6), 'Mediterranean Sea', 'sea');
    addLabel('eg_red', llV(35.6, 25.3), 'Red Sea', 'sea');
    addLabel('eg_nile', llV(31.25, 27.4), 'Nile', 'river');
    addLabel('r_site', V(0, 0, 0), '10th of Ramadan City', 'site');
    addLabel('r_cairo', llV(31.235, 30.044), 'Cairo · ≈ 55 km', 'city');
    addLabel('r_airport', llV(31.41, 30.12), 'Cairo Airport · ≈ 40 km', 'city sm');
    addLabel('r_ismailia', llV(32.27, 30.60), 'Ismailia · ≈ 70 km', 'city');
    addLabel('r_portsaid', llV(32.30, 31.26), 'Port Said', 'city sm');
    addLabel('r_suez', llV(32.55, 29.97), 'Suez', 'city sm');
    addLabel('r_sokhna', llV(32.35, 29.60), 'Ain Sokhna port · ≈ 120 km', 'city');
    addLabel('r_zagazig', llV(31.50, 30.59), 'Sharqia farm belt (Zagazig)', 'city sm green');
    addLabel('r_canal', llV(32.42, 30.85), 'Suez Canal', 'river');
    addLabel('r_delta', llV(30.95, 30.95), 'Nile Delta', 'river');
  }

  /* ======================================================= CITY (10th of Ramadan) */
  function buildCity() {
    // ground disc with road grid that fades out
    const R = 6500;
    const tex = canvasTex(2048, 2048, (g, w) => {
      g.fillStyle = '#aaa392'; g.fillRect(0, 0, w, w);
      // noise patches
      for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${115 + Math.random() * 50},${108 + Math.random() * 40},${92 + Math.random() * 30},${Math.random() * 0.12})`; const s = 10 + Math.random() * 60; g.fillRect(Math.random() * w, Math.random() * w, s, s); }
      g.strokeStyle = 'rgba(60,60,66,.55)';
      const step = w / (2 * R / 160);
      for (let i = 0; i < w; i += step) { g.lineWidth = (Math.round(i / step) % 5 === 0) ? 3 : 1.4; g.beginPath(); g.moveTo(i, 0); g.lineTo(i, w); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
      // highway (z = +190)
      g.strokeStyle = 'rgba(40,42,48,.95)'; g.lineWidth = 7; const hz = w / 2 + 190 / (2 * R) * w; g.beginPath(); g.moveTo(0, hz); g.lineTo(w, hz); g.stroke();
    });
    const alpha = canvasTex(512, 512, (g, w) => {
      const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
      r.addColorStop(0, '#fff'); r.addColorStop(0.55, '#fff'); r.addColorStop(1, '#000');
      g.fillStyle = r; g.fillRect(0, 0, w, w);
    }, false);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(R, 96), new THREE.MeshStandardMaterial({ map: tex, alphaMap: alpha, transparent: true, roughness: 1, depthWrite: true }));
    ground.rotation.x = -PI / 2; ground.position.y = -0.05; ground.receiveShadow = true; scene.add(ground);

    // neighbour factories (instanced)
    const N = 1500, geo = new THREE.BoxGeometry(1, 1, 1);
    const im = new THREE.InstancedMesh(geo, std(0xffffff, { roughness: 0.75 }), N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = V(1, 1, 1), p = V(0, 0, 0), c = new THREE.Color();
    let k = 0;
    const pal = [0xd9dde3, 0xc4c9d1, 0xe8e2d6, 0xaab4c0, 0xdfe7ee, 0x9fb7cf];
    for (let gx = -4200; gx <= 4200 && k < N; gx += 160) for (let gz = -4200; gz <= 4200 && k < N; gz += 160) {
      const d = Math.hypot(gx, gz);
      if (Math.abs(gx) < 240 && Math.abs(gz) < 180) continue;
      if (Math.abs(gz - 190) < 70) continue;
      if (Math.random() > 0.92 - d / 5200) continue;
      const w = 45 + Math.random() * 70, dd = 40 + Math.random() * 70, h = 6 + Math.random() * 12;
      p.set(gx + (Math.random() - 0.5) * 20, h / 2, gz + (Math.random() - 0.5) * 20); s.set(w, h, dd);
      m4.compose(p, q, s); im.setMatrixAt(k, m4); im.setColorAt(k, c.setHex(pal[k % pal.length])); k++;
    }
    im.count = k; im.receiveShadow = true; scene.add(im);

    // plot glow outline
    mapFx.plotLine = ribbon([[-115, -76], [115, -76], [115, 76], [-115, 76]], 6, 0.6, basic(BRAND, { transparent: true, opacity: 0, depthWrite: false }), 1, true);
    addLabel('c_site', V(0, 20, 0), 'NileFresh plot · 35,000 m²', 'site');
    addLabel('c_city', V(-1700, 0, -1500), '10th of Ramadan industrial zone', 'city');
  }

  /* ======================================================= SITE */
  const fx = { xrayMats: [], roofs: [], walls: [], zoneDecals: {}, f4: null };
  function xmat(color, o = {}) { const m = std(color, Object.assign({ transparent: true, opacity: 1 }, o)); fx.xrayMats.push(m); return m; }

  function building(x0, x1, z0, z1, h, color, opts = {}) {
    const g = new THREE.Group(); scene.add(g);
    const wm = xmat(color), rm = xmat(opts.roof || 0x8f9aa6, { roughness: 0.5, metalness: 0.4 });
    const t = 0.4, w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const walls = [box(w, h, t, wm, cx, 0, z0, g), box(w, h, t, wm, cx, 0, z1, g), box(t, h, d, wm, x0, 0, cz, g), box(t, h, d, wm, x1, 0, cz, g)];
    const stripe = xmat(opts.stripe || BRAND_DEEP);
    walls.push(box(w + 0.1, 0.9, t + 0.1, stripe, cx, h - 1.6, z0, g), box(w + 0.1, 0.9, t + 0.1, stripe, cx, h - 1.6, z1, g),
      box(t + 0.1, 0.9, d, stripe, x0, h - 1.6, cz, g), box(t + 0.1, 0.9, d, stripe, x1, h - 1.6, cz, g));
    const roof = new THREE.Group(); g.add(roof);
    box(w + 0.6, 0.5, d + 0.6, rm, cx, h, cz, roof);
    // skylights
    const sk = xmat(0xbfe3ff, { emissive: 0x335577, emissiveIntensity: 0.4, roughness: 0.1 });
    for (let i = 1; i < 5; i++) box(w * 0.85, 0.15, 1.6, sk, cx, h + 0.5, z0 + d * i / 5, roof, false);
    fx.roofs.push({ g: roof, h }); fx.walls.push(...walls);
    const km = std(opts.knee || 0x9aa3ae, { roughness: 0.6 });
    box(w, 1.1, t + 0.05, km, cx, 0, z0, g, false); box(w, 1.1, t + 0.05, km, cx, 0, z1, g, false);
    box(t + 0.05, 1.1, d, km, x0, 0, cz, g, false); box(t + 0.05, 1.1, d, km, x1, 0, cz, g, false);
    if (opts.floor !== false) box(w, 0.06, d, std(opts.floorColor || 0x5d6470, { roughness: 0.55, metalness: 0.15 }), cx, 0.02, cz, g, false);
    return g;
  }

  function solidBuilding(x0, x1, z0, z1, h, color, parent, opts = {}) {
    const g = parent || new THREE.Group(); if (!parent) scene.add(g);
    const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    box(w, h, d, std(color, { roughness: 0.7 }), cx, opts.y || 0, cz, g);
    if (opts.windows) {
      const gm = std(0x123a5e, { roughness: 0.05, metalness: 0.7, emissive: 0x0a2440, emissiveIntensity: 0.5 });
      const fy = (opts.y || 0) + h * 0.35;
      box(w * 0.9, h * 0.4, 0.2, gm, cx, fy, z1 + 0.05, g, false); box(w * 0.9, h * 0.4, 0.2, gm, cx, fy, z0 - 0.05, g, false);
    }
    return g;
  }

  function signTex(text, bg = BRAND_DEEP_CSS) {
    return canvasTex(1024, 192, (g, w, h) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      g.fillStyle = '#fff'; g.font = '800 120px Segoe UI, Arial'; g.textBaseline = 'middle';
      g.fillText(text, 40, h / 2 + 6);
      g.fillStyle = ACCENT_CSS; g.beginPath(); g.arc(w - 120, h / 2, 50, 0, PI * 2); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(w - 120, h / 2, 26, 0, PI * 2); g.fill();
    });
  }

  function buildSite() {
    // plot ground, roads, fence
    box(230, 0.04, 152, MAT.concrete, 0, -0.02, 0, null, false);   // top at y=0.02: must stay below the factory floors (top 0.08), or the floor z-fights
    const asph = MAT.asphalt;
    box(60, 0.05, 64, asph, -80, 0.03, -44, null, false);      // truck yard NW
    box(220, 0.05, 12, asph, 0, 0.03, 38, null, false);        // south road
    box(12, 0.05, 110, asph, 106, 0.03, -10, null, false);     // east road
    box(14, 0.05, 115, asph, -85, 0.08, 133, null, false);     // access road to highway
    box(50, 0.05, 24, asph, -85, 0.03, 60, null, false);       // parking
    box(1200, 0.05, 22, asph, 0, 0.06, 190, null, false);      // highway
    // lane marks on highway
    const lm = basic(0xf2f2f2);
    for (let x = -590; x < 600; x += 18) box(8, 0.02, 0.4, lm, x, 0.12, 190, null, false);
    // fence
    const fm = std(0x3b414b, { metalness: 0.6, roughness: 0.4 });
    const F = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0); const m = box(l, 2.2, 0.15, fm, (x0 + x1) / 2, 0, (z0 + z1) / 2, null, false); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); };
    F(-115, -76, 115, -76); F(115, -76, 115, 76); F(115, 76, -78, 76); F(-92, 76, -115, 76); F(-115, 76, -115, -76);

    // trees (green space)
    const treeGeo = new THREE.ConeGeometry(2.2, 6.5, 8), trunk = new THREE.CylinderGeometry(0.25, 0.3, 1.6, 6);
    const tpos = [];
    for (let x = -60; x <= 105; x += 9) tpos.push([x, 71]);
    for (let z = -66; z <= 66; z += 9) tpos.push([111.5, z]);
    for (let x = -112; x <= -60; x += 10) tpos.push([x, -72]);
    for (let i = 0; i < 14; i++) tpos.push([62 + (i % 7) * 6, 44 + Math.floor(i / 7) * 8]);
    const ti = new THREE.InstancedMesh(treeGeo, std(0x2f7a46, { roughness: 0.9 }), tpos.length);
    const tr = new THREE.InstancedMesh(trunk, std(0x6b4b2a), tpos.length);
    const m4 = new THREE.Matrix4();
    tpos.forEach((p, i) => { const s = 0.8 + Math.random() * 0.5; m4.makeScale(s, s, s).setPosition(p[0], 1.6 + 3.25 * s, p[1]); ti.setMatrixAt(i, m4); m4.makeTranslation(p[0], 0.8, p[1]); tr.setMatrixAt(i, m4); });
    ti.castShadow = true; scene.add(ti, tr);
    // green patches
    box(40, 0.1, 14, MAT.green, 85, 0.06, 52, null, false);
    box(30, 0.1, 10, MAT.green, -35, 0.06, 66, null, false);

    // cars in parking
    const carGeo = new THREE.BoxGeometry(4.3, 1.4, 1.9);
    const cars = new THREE.InstancedMesh(carGeo, std(0xffffff, { metalness: 0.5, roughness: 0.35 }), 22);
    const cc = [0xe63946, 0xf1faee, 0x457b9d, 0x1d3557, 0xa8a8a8, 0x222222, 0xffffff];
    for (let i = 0; i < 22; i++) { const x = -106 + (i % 11) * 4.2, z = i < 11 ? 53 : 67; m4.makeRotationY(PI / 2).setPosition(x, 0.8, z); cars.setMatrixAt(i, m4); cars.setColorAt(i, new THREE.Color(cc[i % cc.length])); }
    cars.castShadow = true; scene.add(cars);

    // gatehouse + weighbridge
    solidBuilding(-91, -79, 67, 73, 4, 0xe6e9ee, null, { windows: true });
    box(18, 0.25, 3.4, MAT.steelDark, -85, 0.1, 58, null, false);
    box(0.3, 1.2, 8, MAT.white, -77.5, 0, 76, null, false);

    // --- production hall + store + warehouse (x-ray-able)
    building(-50, 50, -35, 30, 12, 0xe9ecf0, { floorColor: 0x55606e });
    building(-90, -50, -10, 40, 10, 0xe2e6eb, { floorColor: 0x4f5763 });
    building(50, 100, -35, 25, 13, 0xe9ecf0, { floorColor: 0x4f5763 });
    // facade signs
    const sign = mesh(new THREE.PlaneGeometry(26, 4.9), basic(0xffffff, { map: signTex('NileFresh') }), null, false, false);
    sign.position.set(0, 8.6, 30.25); fx.walls.push(sign); sign.material.transparent = true; fx.xrayMats.push(sign.material);
    const sign2 = mesh(new THREE.PlaneGeometry(22, 4.1), basic(0xffffff, { map: signTex('NileFresh') }), null, false, false);
    sign2.position.set(75, 9.4, 25.25); sign2.material.transparent = true; fx.xrayMats.push(sign2.material);
    // loading docks on the warehouse
    for (let i = 0; i < 5; i++) box(4, 4.5, 0.3, std(0x6a7480), 60 + i * 8, 0, 25.3, null, false);
    // trucks at docks
    for (let i = 0; i < 2; i++) { box(2.6, 3.6, 12, MAT.white, 60 + i * 16, 0.6, 33, null); box(2.6, 2.8, 3, std(BRAND_DEEP, { roughness: 0.4 }), 60 + i * 16, 0.6, 41, null); }

    // --- utilities building, chimney, outdoor equipment
    solidBuilding(-10, 40, -72, -42, 9, 0xd7dbe1, null, { windows: true });
    const chim = new THREE.Group(); scene.add(chim);
    cyl(1.3, 26, MAT.white, -4, 9, -64, chim, 20, 1.0);
    for (let i = 0; i < 3; i++) cyl(1.25 - i * 0.05, 1.6, std(0xd62828), -4, 13 + i * 6, -64, chim, 20);
    for (let i = 0; i < 3; i++) { const u = box(7, 2.2, 6, std(0xb8c2cc, { metalness: 0.5 }), 14 + i * 9, 9, -60); cyl(1.6, 0.4, MAT.dark, 14 + i * 9, 11.2, -60); }
    cyl(3, 8, std(0x9fb8cc, { metalness: 0.6, roughness: 0.3 }), -24, 0, -66); cyl(3, 8, std(0x9fb8cc, { metalness: 0.6, roughness: 0.3 }), -16.5, 0, -66);
    box(12, 3, 2.6, std(0x2d6a4f), -21, 0, -50);
    box(8, 3, 2.6, std(0x6c757d), 35, 0, -45);
    // pipe rack to the hall
    const pr = new THREE.Group(); scene.add(pr);
    for (let z = -44; z <= -36; z += 4) { box(0.3, 7.5, 0.3, MAT.steelDark, 11, 0, z, pr); box(0.3, 7.5, 0.3, MAT.steelDark, 19, 0, z, pr); box(8.3, 0.3, 0.3, MAT.steelDark, 15, 7.4, z, pr); }
    [[12, 0xdfe6ea], [14, 0x6cc8ea], [16, BRAND], [18, ACCENT]].forEach(([x, c]) => { const m = mesh(new THREE.CylinderGeometry(0.28, 0.28, 10, 10), std(c, { metalness: 0.4, roughness: 0.4 }), pr); m.rotation.x = PI / 2; m.position.set(x, 8, -40); });

    // steam from the chimney
    const steam = [];
    const sm = new THREE.SpriteMaterial({ map: glowTex, color: 0xdfe6ee, transparent: true, opacity: 0.5, depthWrite: false });
    for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(sm.clone()); s.userData.life = Math.random(); scene.add(s); steam.push(s); }
    anim.push((dt) => steam.forEach((s) => {
      s.userData.life += dt * 0.18; if (s.userData.life > 1) s.userData.life -= 1;
      const L = s.userData.life; s.position.set(-4 + L * 9 + Math.sin(L * 7) * 0.8, 35.5 + L * 20, -64 - L * 3);
      const sc = 2.5 + L * 10; s.scale.set(sc, sc, 1); s.material.opacity = 0.55 * (1 - L) * Math.min(1, L * 8);
    }));

    // --- wastewater
    box(50, 0.1, 20, MAT.concrete, 75, 0.05, -62, null, false);
    const ww = [];
    [60, 76, 92].forEach((x) => {
      cyl(7, 2.6, std(0xbfc4ca), x, 0, -62, null, 40);
      const water = mesh(new THREE.CircleGeometry(6.6, 40), std(0x2a6f6a, { roughness: 0.15, metalness: 0.3 }), null, false); water.rotation.x = -PI / 2; water.position.set(x, 2.55, -62);
      const arm = box(13.6, 0.4, 0.6, MAT.steelDark, 0, 2.7, 0); arm.position.x = x; arm.position.z = -62; ww.push(arm);
    });
    anim.push((dt, t) => ww.forEach((a, i) => (a.rotation.y = t * 0.12 + i)));

    // --- raw milk silos
    [-45, -37.5, -30].forEach((x) => {
      cyl(3, 18, MAT.steel, x, 0, -40.5, null, 32);
      const top = mesh(new THREE.ConeGeometry(3, 2, 32), MAT.steel); top.position.set(x, 19, -40.5);
      for (let i = 0; i < 4; i++) { const leg = box(0.25, 2.4, 0.25, MAT.steelDark, x + 2.6 * Math.cos(i * PI / 2), 0, -40.5 + 2.6 * Math.sin(i * PI / 2)); }
    });
    // milk tanker
    const tk = new THREE.Group(); scene.add(tk);
    const tank = mesh(new THREE.CylinderGeometry(1.25, 1.25, 10, 24), MAT.steel, tk); tank.rotation.z = PI / 2; tank.position.set(-62, 2.3, -24);
    box(2.6, 2.8, 2.4, std(0xf4f4f4), -69, 0.7, -24, tk);
    box(12.5, 0.4, 2.2, MAT.dark, -63.5, 0.6, -24, tk);
    [-68.5, -60, -57.5].forEach((x) => [-25, -23].forEach((z) => { const w = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 16), MAT.dark, tk); w.rotation.x = PI / 2; w.position.set(x, 0.55, z + (z < -24 ? -0.05 : 0.05)); }));

    // --- QC lab, admin (2 floors), workers
    solidBuilding(-45, -25, 46, 64, 5, 0xeef1f5, null, { windows: true });
    solidBuilding(18, 53, 46, 66, 5, 0xe4e8ed, null, { windows: true });
    buildAdmin();

    // labels
    addLabel('s_hall', V(0, 15, -2), 'Production hall · 6,500 m²', 'bld');
    addLabel('s_store', V(-70, 12, 15), 'Raw & packaging store · 2,000 m²', 'bld');
    addLabel('s_wh', V(75, 15, -5), 'Finished-goods warehouse · 3,000 m²', 'bld');
    addLabel('s_util', V(15, 12, -57), 'Utilities · 1,500 m²', 'bld');
    addLabel('s_ww', V(76, 5, -62), 'Wastewater · 1,000 m²', 'bld');
    addLabel('s_lab', V(-35, 7, 55), 'QC lab · 400 m²', 'bld');
    addLabel('s_admin', V(-2.5, 10.5, 56), 'Admin · 1,000 m² (2 floors)', 'bld');
    addLabel('s_workers', V(35.5, 7, 56), "Workers' facilities · 700 m²", 'bld');
    addLabel('s_gate', V(-85, 6, 64), 'Gate · weighbridge · parking · 600 m²', 'bld');
    addLabel('s_silos', V(-37.5, 22, -40.5), 'Raw milk silos ×3', 'bld');
    addLabel('s_green', V(92, 5, 52), 'Green space · roads · truck yards', 'bld green');
    addLabel('u_boiler', V(-4, 36, -64), 'Steam boiler', 'mach');
    addLabel('u_chiller', V(23, 13, -60), 'Chillers', 'mach');
    addLabel('u_comp', V(35, 4, -45), 'Air compressors', 'mach');
    addLabel('u_ro', V(-20, 9.5, -66), 'Water treatment (RO)', 'mach');
    addLabel('u_ww', V(76, 4, -62), 'Wastewater plant', 'mach');
    addLabel('u_gen', V(-21, 4, -50), 'Backup generator', 'mach');
    addLabel('u_rack', V(15, 9.5, -39), 'Pipe rack → hall', 'mach');
  }

  function buildAdmin() {
    const g1 = new THREE.Group(), g2 = new THREE.Group(), roof = new THREE.Group(); scene.add(g1, g2, roof);
    const wall = std(0xf3f5f8), glass = std(0x123a5e, { roughness: 0.05, metalness: 0.7, emissive: 0x0a2440, emissiveIntensity: 0.6, transparent: true, opacity: 0.8 });
    const x0 = -15, x1 = 10, z0 = 46, z1 = 66, cx = -2.5, cz = 56, w = 25, d = 20;
    [[g1, 0], [g2, 4]].forEach(([g, y]) => {
      box(w, 0.3, d, std(0xc9ccd2), cx, y, cz, g);                                 // slab
      box(w, 3.7, 0.25, glass, cx, y + 0.3, z1, g); box(w, 3.7, 0.25, glass, cx, y + 0.3, z0, g);
      box(0.3, 3.7, d, wall, x0, y + 0.3, cz, g); box(0.3, 3.7, d, wall, x1, y + 0.3, cz, g);
      for (let i = 0; i < 6; i++) { box(2.2, 0.8, 1.1, std(0xd9c3a0), x0 + 3 + (i % 3) * 7, y + 0.3, z0 + 5 + Math.floor(i / 3) * 9, g); box(0.8, 0.5, 0.05, MAT.screen, x0 + 3 + (i % 3) * 7, y + 1.1, z0 + 5 + Math.floor(i / 3) * 9, g, false); }
    });
    box(w + 0.6, 0.4, d + 0.6, std(0x7d8794), cx, 8, cz, roof);
    fx.admin = { g2, roof, k: 0 };
  }

  /* ======================================================= INSIDE THE HALL */
  const conveyorsCartons = [];
  function conveyor(pts, width, y = 0.9) {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) + width; const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      const g = new THREE.Group(); g.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2); g.rotation.y = -ang; scene.add(g);
      box(l, 0.12, width, MAT.belt, 0, y - 0.12, 0, g, false);
      box(l, 0.18, 0.06, MAT.steel, 0, y - 0.1, width / 2, g, false); box(l, 0.18, 0.06, MAT.steel, 0, y - 0.1, -width / 2, g, false);
      for (let s = -l / 2 + 0.4; s < l / 2; s += 2.4) { box(0.08, y - 0.12, 0.08, MAT.steelDark, s, 0, width / 2 - 0.05, g, false); box(0.08, y - 0.12, 0.08, MAT.steelDark, s, 0, -width / 2 + 0.05, g, false); }
    }
  }
  function cartonFlow(pts, geo, mat, spacing, speed, y) {
    const L = pathLen2D(pts), n = Math.floor(L / spacing);
    const im = new THREE.InstancedMesh(geo, mat, n); im.castShadow = true; scene.add(im);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = V(0, 0, 0), s = V(1, 1, 1);
    anim.push((dt, t) => {
      for (let i = 0; i < n; i++) {
        const sPos = (i * spacing + t * speed) % L; const r = pointOn2D(pts, sPos);
        p.set(r[0], y, r[1]); q.setFromEuler(e.set(0, -r[2], 0)); m4.compose(p, q, s); im.setMatrixAt(i, m4);
      }
      im.instanceMatrix.needsUpdate = true;
    });
  }
  function particleFlow(pts3, color, gap, speed, r = 0.13) {
    const curve = polyline(pts3), L = curve.getLength(), n = Math.floor(L / gap);
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 8, 6), basic(color), n); scene.add(im);
    const m4 = new THREE.Matrix4(), p = V(0, 0, 0);
    anim.push((dt, t) => {
      for (let i = 0; i < n; i++) { curve.getPointAt(((i * gap + t * speed) % L) / L, p); m4.makeTranslation(p.x, p.y, p.z); im.setMatrixAt(i, m4); }
      im.instanceMatrix.needsUpdate = true;
    });
    // glass pipe
    const tube = new THREE.TubeGeometry(curve, Math.max(20, Math.floor(L * 2)), 0.22, 10, false);
    mesh(tube, std(color, { transparent: true, opacity: 0.28, roughness: 0.1, metalness: 0.2, depthWrite: false }), null, false, false);
    return im;
  }
  function staticPipe(pts3, color, r = 0.16, dashed = false) {
    const curve = polyline(pts3), L = curve.getLength();
    const mat = std(color, { metalness: 0.5, roughness: 0.35 });
    if (dashed) { const t = dashTex('#ffffff'); t.repeat.set(L / 1.6, 1); mat.map = t; mat.emissive = new THREE.Color(color); mat.emissiveIntensity = 0.25; anim.push((dt) => (t.offset.x -= dt * 1.2)); }
    mesh(new THREE.TubeGeometry(curve, Math.max(20, Math.floor(L)), r, 8, false), mat, null, false);
  }

  function tank(x, z, r, h, legs = 1.2, opts = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    cyl(r, h, opts.mat || MAT.steel, 0, legs, 0, g, 36);
    const top = mesh(new THREE.SphereGeometry(r, 36, 12, 0, PI * 2, 0, PI / 2), opts.mat || MAT.steel, g); top.scale.y = 0.35; top.position.y = legs + h;
    for (let i = 0; i < 4; i++) box(0.18, legs, 0.18, MAT.steelDark, (r - 0.2) * Math.cos(i * PI / 2 + PI / 4), 0, (r - 0.2) * Math.sin(i * PI / 2 + PI / 4), g);
    if (opts.band) cyl(r + 0.05, 0.35, basic(opts.band), 0, legs + h * 0.7, 0, g, 36);
    if (opts.agitator) { const m = cyl(0.35, 0.8, MAT.blue, 0, legs + h + r * 0.35, 0, g, 16); anim.push((dt) => (m.rotation.y += dt * 3)); }
    return g;
  }

  function filler(x, z, compact, name) {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const w = compact ? 5 : 6, h = compact ? 4.0 : 4.6, d = compact ? 2.6 : 3;
    box(w, h, d, MAT.filler, 0, 0, 0, g);
    box(w * 0.7, h * 0.45, 0.08, MAT.glass, 0.3, h * 0.25, d / 2 + 0.02, g, false);
    box(w * 0.7, h * 0.45, 0.08, MAT.glass, 0.3, h * 0.25, -d / 2 - 0.02, g, false);
    box(w + 0.1, 0.35, d + 0.1, MAT.blue, 0, h - 0.6, 0, g, false);
    const reel = mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.9, 32), std(0xf4efe6, { roughness: 0.9 }), g); reel.rotation.x = PI / 2; reel.position.set(-w / 2 - 1.1, 1.6, 0);
    const core = mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.0, 12), MAT.steelDark, g); core.rotation.x = PI / 2; core.position.copy(reel.position);
    anim.push((dt) => (reel.rotation.y += dt * 1.5));
    const hmi = box(0.9, 0.6, 0.06, MAT.screen, -w / 2 + 0.8, 1.6, d / 2 + 0.06, g, false);
    const lamp = cyl(0.12, 0.6, MAT.greenLight, w / 2 - 0.4, h, 0, g, 10);
    anim.push((dt, t) => (lamp.visible = Math.sin(t * 4 + x) > -0.6));
    return g;
  }

  function helix(x, z) {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    cyl(0.25, 4.4, MAT.steelDark, 0, 0, 0, g, 12);
    class H extends THREE.Curve { getPoint(t, o = V(0, 0, 0)) { const a = t * PI * 2 * 4; return o.set(Math.cos(a) * 1.15, 0.9 + t * 3.3, Math.sin(a) * 1.15); } }
    mesh(new THREE.TubeGeometry(new H(), 200, 0.16, 6, false), MAT.steel, g, false);
  }

  function arch(x, z, alongZ) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = alongZ ? PI / 2 : 0; scene.add(g);
    box(0.2, 2.2, 0.2, MAT.steelDark, 0, 0, 0.7, g); box(0.2, 2.2, 0.2, MAT.steelDark, 0, 0, -0.7, g);
    box(0.5, 0.35, 1.6, MAT.white, 0, 2.1, 0, g); box(0.15, 0.15, 0.15, MAT.red, 0.2, 2.1, 0, g, false);
  }

  const robot = {};
  function buildRobot() {
    const R = robot; R.base = V(45, 0, 1);
    const g = new THREE.Group(); g.position.copy(R.base); scene.add(g);
    cyl(0.85, 0.6, MAT.robot, 0, 0, 0, g, 28);
    R.turret = new THREE.Group(); R.turret.position.y = 0.6; g.add(R.turret);
    box(1.1, 0.9, 1.0, MAT.robot, 0, 0, 0, R.turret);
    R.shoulder = new THREE.Group(); R.shoulder.position.y = 0.75; R.turret.add(R.shoulder);
    box(0.36, 2.0, 0.36, MAT.robot, 0, 0, 0.32, R.shoulder); box(0.36, 2.0, 0.36, MAT.robot, 0, 0, -0.32, R.shoulder);
    R.elbow = new THREE.Group(); R.elbow.position.y = 2.0; R.shoulder.add(R.elbow);
    const ua = box(2.6, 0.38, 0.4, MAT.robot, 1.2, -0.19, 0, R.elbow);
    box(0.7, 0.7, 0.7, MAT.dark, -0.2, -0.35, 0, R.elbow);
    R.wrist = new THREE.Group(); R.wrist.position.x = 2.4; R.elbow.add(R.wrist);
    box(0.14, 0.9, 0.14, MAT.steelDark, 0, -0.9, 0, R.wrist);
    R.grip = box(0.8, 0.14, 0.62, MAT.dark, 0, -1.04, 0, R.wrist);
    R.carry = box(0.6, 0.38, 0.4, MAT.cardboard, 0, -1.42, 0, R.wrist); R.carry.visible = false;
    R.L1 = 2.0; R.L2 = 2.4; R.drop = 1.42 + 0.19;
    // pallets
    R.pallets = [V(47.6, 0, -1.6), V(47.6, 0, 3.6)].map((p) => {
      box(1.3, 0.15, 1.1, MAT.pallet, p.x, 0, p.z); return { p, n: 0, boxes: [] };
    });
    R.picks = [V(42.2, 1.3, -1.5), V(42.2, 1.3, 1), V(42.2, 1.3, 3.5)];
    R.caseGeo = new THREE.BoxGeometry(0.6, 0.38, 0.4);
    // fence + light curtains
    const fm = std(BRAND, { transparent: true, opacity: 0.3, roughness: 0.6, depthWrite: false });
    const post = MAT.safety;
    const fence = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0); const m = box(l, 2.2, 0.05, fm, (x0 + x1) / 2, 0, (z0 + z1) / 2, null, false); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); };
    fence(43, -5, 49.6, -5); fence(49.6, -5, 49.6, 7); fence(49.6, 7, 43, 7);
    fence(41.6, -5, 43, -5); fence(41.6, 7, 43, 7); fence(41.6, -5, 41.6, -2.4); fence(41.6, 4.4, 41.6, 7);
    [[41.6, -5], [43, -5], [49.6, -5], [49.6, 7], [43, 7], [41.6, 7]].forEach(([x, z]) => box(0.12, 2.3, 0.12, post, x, 0, z, null, false));
    [-1.5, 1, 3.5].forEach((z) => { box(0.06, 1.8, 0.06, MAT.red, 41.6, 0, z - 0.55, null, false); box(0.06, 1.8, 0.06, MAT.red, 41.6, 0, z + 0.55, null, false); const c = box(0.02, 1.6, 1.0, basic(0xff3b3b, { transparent: true, opacity: 0.18, depthWrite: false }), 41.6, 0.1, z, null, false); });
    // e-stop
    box(0.3, 1.2, 0.3, MAT.safety, 43, 0, 7.4, null, false); cyl(0.12, 0.1, MAT.red, 43, 1.2, 7.4, null, 12);
    R.k = 0; R.cycle = 0; R.T = 3.0;
    R.prevPose = { yaw: 0, R: 3.2, y: 2.4 };
    anim.push(robotStep);
  }
  function robotIK(Rd, y) {
    const R = robot; let e = 0, tilt = 0;
    for (let i = 0; i < 4; i++) { tilt = Math.asin(clamp((Rd - R.L2 * Math.cos(e)) / R.L1, -0.2, 0.98)); e = Math.asin(clamp((y + R.drop - 1.35 - R.L1 * Math.cos(tilt)) / R.L2, -0.9, 0.9)); }
    return { tilt, e };
  }
  function poseFor(p, yOff) { const R = robot; const dx = p.x - R.base.x, dz = p.z - R.base.z; return { yaw: Math.atan2(-dz, dx), R: Math.hypot(dx, dz), y: p.y + yOff }; }
  function robotStep(dt) {
    const R = robot; R.k += dt / R.T;
    if (R.k >= 1) { R.k -= 1; R.cycle++; }
    const pick = R.picks[R.cycle % 3];
    const pal = R.pallets[R.cycle % 2];
    const layer = Math.floor(pal.n / 6), idx = pal.n % 6;
    const place = V(pal.p.x - 0.32 + (idx % 2) * 0.64, 0.15 + 0.19 + layer * 0.38 + 0.19, pal.p.z - 0.42 + Math.floor(idx / 2) * 0.42);
    const above = 1.2;
    const A = poseFor(pick, above), B = poseFor(pick, 0.2), C = poseFor(place, above), D = poseFor(place, 0.2);
    const keys = [[0, R.prevPose], [0.22, A], [0.32, B], [0.42, A], [0.72, C], [0.82, D], [1.0, C]];
    let i = 1; while (i < keys.length - 1 && R.k > keys[i][0]) i++;
    const [ta, pa] = keys[i - 1], [tb, pb] = keys[i];
    const u = smooth(clamp((R.k - ta) / (tb - ta), 0, 1));
    let dy = pb.yaw - pa.yaw; while (dy > PI) dy -= 2 * PI; while (dy < -PI) dy += 2 * PI;
    const pose = { yaw: pa.yaw + dy * u, R: lerp(pa.R, pb.R, u), y: lerp(pa.y, pb.y, u) };
    const ik = robotIK(pose.R, pose.y);
    R.turret.rotation.y = pose.yaw; R.shoulder.rotation.z = -ik.tilt; R.elbow.rotation.z = ik.tilt + ik.e; R.wrist.rotation.z = -ik.e;
    R.carry.visible = R.k > 0.32 && R.k < 0.82;
    if (R.k > 0.82 && !R.placed) {
      R.placed = true;
      const b = mesh(R.caseGeo, MAT.cardboard); b.position.copy(place); pal.boxes.push(b); pal.n++;
      if (pal.n >= 24) { pal.boxes.forEach((m) => scene.remove(m)); pal.boxes = []; pal.n = 0; }
    }
    if (R.k < 0.1) { R.placed = false; R.prevPose = C; }
  }

  function buildAGVs() {
    const loop = [[46, 10.5], [52, 13], [62, 13], [74, 8], [86, 0], [88, -18], [76, -27], [62, -20], [56, -4], [52, 6], [46, 10.5]];
    const L = pathLen2D(loop);
    const agvs = [0, 1, 2].map((i) => {
      const g = new THREE.Group(); scene.add(g);
      box(1.6, 0.45, 1.1, MAT.safety, 0, 0.05, 0, g); box(0.25, 0.2, 0.25, basic(0x48c8ff), 0.6, 0.5, 0, g, false);
      const pl = new THREE.Group(); g.add(pl); box(1.3, 0.15, 1.1, MAT.pallet, 0, 0.5, 0, pl); box(1.2, 1.1, 1.0, std(0xd8c3a5, { roughness: 0.6, transparent: true, opacity: 0.95 }), 0, 0.65, 0, pl);
      return { g, pl, off: i / 3 };
    });
    anim.push((dt, t) => agvs.forEach((a) => {
      const u = (a.off + t * 0.022) % 1; const r = pointOn2D(loop, u * L);
      a.g.position.set(r[0], 0, r[1]); a.g.rotation.y = -r[2]; a.pl.visible = u < 0.5;
    }));
    // warehouse racks with pallets
    const rackMat = std(0x2f6fdf, { metalness: 0.5, roughness: 0.4 });
    const pg = new THREE.BoxGeometry(1.2, 1.1, 1.0), pm = std(0xd8c3a5, { roughness: 0.7 });
    const pos = [];
    for (let r = 0; r < 4; r++) {
      const z = -30 + r * 6; // rows at x 64..96
      for (let lev = 0; lev < 4; lev++) box(32, 0.12, 1.4, rackMat, 80, 0.1 + lev * 2.6, z, null, false);
      for (let x = 64; x <= 96; x += 4) box(0.12, 10.6, 1.4, rackMat, x, 0, z, null, false);
      for (let x = 65.5; x < 96; x += 1.5) for (let lev = 0; lev < 4; lev++) if (Math.random() > 0.25) pos.push([x, 0.25 + lev * 2.6 + 0.55, z]);
    }
    const im = new THREE.InstancedMesh(pg, pm, pos.length); const m4 = new THREE.Matrix4();
    pos.forEach((p, i) => { m4.makeTranslation(p[0], p[1], p[2]); im.setMatrixAt(i, m4); }); im.castShadow = true; scene.add(im);
    // raw store: carton reels & concentrate
    const reelGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.9, 20), rm = std(0xf2ece0, { roughness: 0.9 });
    const rp = []; for (let x = -86; x <= -56; x += 2.4) for (let z = 0; z <= 34; z += 4) for (let l = 0; l < 2; l++) if (Math.random() > 0.2) rp.push([x, 0.45 + l * 0.95, z]);
    const ri = new THREE.InstancedMesh(reelGeo, rm, rp.length); rp.forEach((p, i) => { m4.makeTranslation(...p); ri.setMatrixAt(i, m4); }); scene.add(ri);
  }

  function buildInterior() {
    /* zone decals */
    const Z = {
      z1: [-50, -30, -35, 30, BRAND], z2: [-30, -5, -35, 30, ACCENT], z3: [-5, 10, -35, 30, BRAND],
      z4: [10, 28, -35, 30, ACCENT], z5: [28, 50, -35, 30, BRAND], z6: [-10, 40, -72, -42, ACCENT],
      milk: [-50, 28, -33, -17, MILK], juice: [-50, 28, 5, 27, ACCENT],
    };
    Object.entries(Z).forEach(([id, [x0, x1, z0, z1, c]]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 0.6, z1 - z0 - 0.6), basic(c, { transparent: true, opacity: 0, depthWrite: false }));
      m.rotation.x = -PI / 2; m.position.set((x0 + x1) / 2, id === 'z6' ? 9.3 : 0.2, (z0 + z1) / 2); scene.add(m);
      const edge = ribbon([[x0 + 0.3, z0 + 0.3], [x1 - 0.3, z0 + 0.3], [x1 - 0.3, z1 - 0.3], [x0 + 0.3, z1 - 0.3]], 0.35, id === 'z6' ? 9.35 : 0.22, basic(c, { transparent: true, opacity: 0, depthWrite: false }), 1, true);
      fx.zoneDecals[id] = { m, edge, cur: 0 };
    });
    addLabel('z1', V(-40, 1.5, 24), '1 · Intake', 'zone z1');
    addLabel('z2', V(-17.5, 1.5, 24), '2 · Processing', 'zone z2');
    addLabel('z3', V(2.5, 1.5, 24), '3 · Aseptic & CIP', 'zone z3');
    addLabel('z4', V(19, 1.5, 28), '4 · Filling', 'zone z4');
    addLabel('z5', V(39, 1.5, 24), '5 · End of line', 'zone z5');
    addLabel('z6', V(15, 11, -57), '6 · Utilities', 'zone z6');

    /* Zone 1 */
    box(1.6, 1.1, 1.0, MAT.steel, -47, 0, -25); cyl(0.4, 0.9, MAT.blue, -47.9, 0.1, -25).rotation.z = PI / 2;
    const pc = new THREE.Group(); pc.position.set(-41, 0, -25); scene.add(pc);
    box(2.8, 2.2, 1.0, MAT.steel, 0, 0.3, 0, pc); for (let i = 0; i < 12; i++) box(0.05, 2.0, 1.1, MAT.steelDark, -1.2 + i * 0.22, 0.4, 0, pc, false);
    tank(-44, 13, 2.3, 4.2, 1.0, { agitator: true }); tank(-37, 13, 2.3, 4.2, 1.0, { agitator: true });
    for (let i = 0; i < 4; i++) box(1.2, 1.2, 1.2, std(0xf0f0f0, { roughness: 0.6 }), -48, 0, 19 + i * 1.6);

    /* Zone 2 */
    const sep = new THREE.Group(); sep.position.set(-24, 0, -25); scene.add(sep);
    box(2.2, 0.8, 2.2, MAT.steelDark, 0, 0, 0, sep); cyl(0.9, 1.4, MAT.steel, 0, 0.8, 0, sep, 28, 0.5); const bowl = cyl(1.0, 0.8, MAT.steel, 0, 2.2, 0, sep, 28, 0.4);
    anim.push((dt) => (bowl.rotation.y += dt * 8));
    const ho = new THREE.Group(); ho.position.set(-17, 0, -25); scene.add(ho);
    box(3, 1.6, 1.8, MAT.white, 0, 0, 0, ho); box(3.05, 0.25, 1.85, MAT.blue, 0, 1.3, 0, ho);
    const pistons = [-0.8, 0, 0.8].map((x) => { const p = mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.2, 12), MAT.steel, ho); p.rotation.x = PI / 2; p.position.set(x, 1.0, 1.3); return p; });
    anim.push((dt, t) => pistons.forEach((p, i) => (p.position.z = 1.3 + 0.25 * Math.sin(t * 9 + i * 2.1))));
    const uht = new THREE.Group(); uht.position.set(-9, 0, -25); scene.add(uht);
    box(7, 0.3, 2.6, MAT.steelDark, 0, 0, 0, uht);
    for (let i = 0; i < 3; i++) { box(1.6, 2.4, 1.4, MAT.steel, -2.4 + i * 2.4, 0.3, 0, uht); for (let j = 0; j < 8; j++) box(0.04, 2.2, 1.5, MAT.steelDark, -3.1 + i * 2.4 + j * 0.2, 0.4, 0, uht, false); }
    for (let i = 0; i < 6; i++) { const c = mesh(new THREE.TorusGeometry(0.45, 0.07, 8, 24), MAT.steel, uht); c.position.set(-2.6 + i * 1.0, 3.2, 0.9); c.rotation.y = PI / 2; }
    box(0.8, 1.0, 0.6, MAT.white, 3.1, 0.3, 0.9, uht); box(0.5, 0.35, 0.05, MAT.screen, 3.1, 0.9, 1.22, uht, false);
    tank(-24, 13, 1.3, 4.2, 1.0);
    const ps = new THREE.Group(); ps.position.set(-14, 0, 13); scene.add(ps);
    box(5, 0.3, 2.2, MAT.steelDark, 0, 0, 0, ps); box(2, 2.2, 1.3, MAT.steel, -1.2, 0.3, 0, ps);
    for (let j = 0; j < 9; j++) box(0.04, 2, 1.4, MAT.steelDark, -2.0 + j * 0.2, 0.4, 0, ps, false);
    for (let i = 0; i < 4; i++) { const p = mesh(new THREE.CylinderGeometry(0.1, 0.1, 2, 10), MAT.steel, ps); p.rotation.x = PI / 2; p.position.set(0.9 + i * 0.4, 1.0 + (i % 2) * 0.6, 0); }

    /* Zone 3 */
    tank(2, -25, 2.4, 6.2, 1.2, { band: MILK }); tank(2, 13, 2.4, 6.2, 1.2, { band: ACCENT });
    [[-1.5, -8], [5.5, -8]].forEach(([x, z]) => {
      box(5, 0.3, 3, MAT.steelDark, x, 0, z);
      [-1.5, 0, 1.5].forEach((dx, i) => tank(x + dx, z, 0.6, 2.2, 0.4, { mat: i === 1 ? std(ACCENT, { metalness: 0.4 }) : MAT.steel }));
      box(1.2, 1.5, 0.5, MAT.white, x, 0.3, z + 1.5); box(0.6, 0.4, 0.05, MAT.screen, x, 1.1, z + 1.78, null, false);
    });
    staticPipe([[-1.5, 3.4, -8], [-1.5, 3.4, -22]], ACCENT, 0.1, true);
    staticPipe([[5.5, 3.4, -8], [5.5, 3.4, 10.5]], ACCENT, 0.1, true);

    /* flows: milk + juice */
    const milk = [[-60, 1.7, -25], [-47, 1.7, -25], [-47, 4.8, -25], [-41, 4.8, -25], [-41, 4.8, -37.3], [-30, 4.8, -37.3], [-30, 4.8, -25], [-24, 4.8, -25], [-17, 4.8, -25], [-9, 4.8, -25], [2, 4.8, -25], [14.3, 4.8, -25], [14.3, 2.4, -25]];
    const juiceA = [[-46, 4.8, 13], [-37, 4.8, 13], [-24, 4.8, 13], [-14, 4.8, 13], [2, 4.8, 13], [9, 4.8, 13], [9, 4.8, 5], [14.3, 4.8, 5], [14.3, 2.4, 5]];
    const juiceB = [[9, 4.8, 13], [9, 4.8, 21], [14.8, 4.8, 21], [14.8, 2.2, 21]];
    fx.flows = [particleFlow(milk, 0xffffff, 1.1, 2.4), particleFlow(juiceA, ACCENT, 1.1, 2.4), particleFlow(juiceB, ACCENT_LIGHT, 1.1, 2.4)];
    // utility lines into the hall
    staticPipe([[12, 8, -44], [12, 8, -30], [-9, 8, -30], [-9, 8, 9], [-14, 8, 9]], 0xdfe6ea, 0.18, true);
    staticPipe([[14, 8.6, -44], [14, 8.6, -31], [-44, 8.6, -31], [-44, 8.6, 9]], 0x6cc8ea, 0.15, true);

    /* Zone 4 */
    filler(18, -25, false); filler(18, 5, false); filler(18.5, 21, true);
    box(1.4, 1.5, 1.2, MAT.white, 24, 0, -25); box(1.4, 1.5, 1.2, MAT.white, 24, 0, 5); box(1.4, 1.7, 1.2, std(ACCENT_LIGHT), 24, 0, 21);
    helix(28, -25); helix(28, 5); helix(28, 21);
    // reserved 4th filler
    const f4m = basic(SIGNAL, { transparent: true, opacity: 0.12, depthWrite: false });
    const f4 = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), f4m); f4.rotation.x = -PI / 2; f4.position.set(18, 0.28, -10); scene.add(f4);
    const pts = []; const x0 = 13.5, x1 = 22.5, z0 = -12.5, z1 = -7.5;
    [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]].forEach(([a, b, c, d]) => { const n = 12; for (let i = 0; i < n; i += 2) pts.push([lerp(a, c, i / n), lerp(b, d, i / n), lerp(a, c, (i + 1) / n), lerp(b, d, (i + 1) / n)]); });
    const dm = basic(SIGNAL, { transparent: true, opacity: 0.6 });
    pts.forEach(([a, b, c, d]) => { const l = Math.hypot(c - a, d - b); const m = box(l, 0.06, 0.25, dm, (a + c) / 2, 0.26, (b + d) / 2, null, false); m.rotation.y = -Math.atan2(d - b, c - a); });
    const ghost = box(6, 4.6, 3, basic(SIGNAL, { transparent: true, opacity: 0.0, depthWrite: false, wireframe: true }), 18, 0, -10, null, false);
    fx.f4 = { plane: f4m, dash: dm, ghost: ghost.material };

    /* conveyors + cartons */
    const cartonL = [[21.5, -25], [33, -25]], cartonJ = [[21.5, 5], [33, 5]], cartonS = [[21.3, 21], [33, 21]];
    [cartonL, cartonJ, cartonS].forEach((p) => conveyor(p, 0.55));
    const g1 = new THREE.BoxGeometry(0.11, 0.24, 0.11), g2 = new THREE.BoxGeometry(0.09, 0.14, 0.07);
    cartonFlow(cartonL, g1, std(0xf4f8ff, { roughness: 0.5 }), 0.42, 1.2, 1.02);
    cartonFlow(cartonJ, g1, std(ACCENT, { roughness: 0.5 }), 0.42, 1.2, 1.02);
    cartonFlow(cartonS, g2, std(ACCENT_LIGHT, { roughness: 0.5 }), 0.3, 1.4, 0.97);
    // packers + film wrapper
    box(3, 2.4, 2.4, MAT.white, 34.5, 0, -25); box(3.05, 0.3, 2.45, MAT.blue, 34.5, 2.0, -25);
    box(3, 2.4, 2.4, MAT.white, 34.5, 0, 5); box(3.05, 0.3, 2.45, MAT.blue, 34.5, 2.0, 5);
    box(3, 2.2, 2.2, std(0xe6f0ff, { transparent: true, opacity: 0.8 }), 34.5, 0, 21); box(3.05, 0.3, 2.25, std(ACCENT), 34.5, 1.9, 21);
    const case1 = [[36, -25], [39, -25], [39, -1.5], [42.2, -1.5]], case2 = [[36, 5], [37.2, 5], [37.2, 1], [42.2, 1]], case3 = [[36, 21], [40.5, 21], [40.5, 3.5], [42.2, 3.5]];
    [case1, case2, case3].forEach((p) => conveyor(p, 0.8));
    const cg = new THREE.BoxGeometry(0.6, 0.38, 0.4);
    cartonFlow(case1, cg, MAT.cardboard, 1.6, 0.9, 1.09);
    cartonFlow(case2, cg, MAT.cardboard, 1.6, 0.9, 1.09);
    cartonFlow(case3, new THREE.BoxGeometry(0.55, 0.32, 0.38), std(0xd6efc4, { transparent: true, opacity: 0.85, roughness: 0.2 }), 1.8, 0.9, 1.06);
    arch(39, -12, true); arch(37.6, 1, false); arch(40.5, 12, true);
    buildRobot();
    // stretch wrapper
    const sw = new THREE.Group(); sw.position.set(46, 0, 10.5); scene.add(sw);
    cyl(1.2, 0.25, MAT.steelDark, 0, 0, 0, sw, 28); box(0.3, 3.2, 0.3, MAT.steelDark, 1.5, 0, 0, sw);
    const ring = mesh(new THREE.TorusGeometry(1.0, 0.06, 8, 32), MAT.steel, sw); ring.rotation.x = PI / 2; ring.position.y = 1.4;
    anim.push((dt, t) => (ring.position.y = 0.6 + 1.0 * (0.5 + 0.5 * Math.sin(t * 1.4))));
    buildAGVs();

    /* control room */
    const cr = new THREE.Group(); scene.add(cr);
    box(12, 3.2, 5, std(0xe8ebef), 0, 0, 27.4, cr);
    box(11.6, 2.2, 0.1, MAT.glass, 0, 0.8, 24.85, cr, false);
    for (let i = 0; i < 5; i++) box(1.6, 0.9, 0.05, MAT.screen, -4.4 + i * 2.2, 1.4, 24.95, cr, false);
    fx.ctrl = V(0, 3.4, 27);

    /* data pulses for the control slide */
    const srcs = [[-41, -25], [-24, -25], [-17, -25], [-9, -25], [2, -25], [-44, 13], [-24, 13], [-14, 13], [2, 13], [18, -25], [18, 5], [18.5, 21], [34.5, -25], [34.5, 5], [45, 1], [15, -42], [-1.5, -8], [5.5, -8]];
    const pm = new THREE.SpriteMaterial({ map: glowTex, color: BRAND_LIGHT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const lineMat = basic(BRAND, { transparent: true, opacity: 0, depthWrite: false });
    fx.pulses = { mat: pm, line: lineMat, list: [], k: 0 };
    srcs.forEach(([x, z], i) => {
      const path = [[x, 3, z], [x, 10.5, z], [0, 10.5, z], [0, 10.5, 27], [0, 3.4, 27]];
      const curve = polyline(path);
      mesh(new THREE.TubeGeometry(curve, 30, 0.04, 4, false), lineMat, null, false, false);
      const s = new THREE.Sprite(pm); s.scale.set(1.1, 1.1, 1); scene.add(s);
      fx.pulses.list.push({ s, curve, off: i * 0.137 });
    });
    anim.push((dt, t) => {
      const P = fx.pulses; const vis = P.k > 0.02;
      P.list.forEach((q) => { q.s.visible = vis; if (vis) q.curve.getPointAt((q.off + t * 0.22) % 1, q.s.position); });
      P.mat.opacity = P.k; P.line.opacity = P.k * 0.35;
    });

    /* machine labels */
    const L = addLabel;
    L('i_tanker', V(-62, 4.5, -24), 'Milk tanker', 'mach');
    L('i_pump', V(-47, 2.4, -25), 'Unloading pump', 'mach');
    L('i_cooler', V(-41, 3.4, -25), 'Plate cooler', 'mach');
    L('i_silos', V(-37.5, 21, -40.5), 'Raw milk silos ×3', 'mach');
    L('i_mix', V(-40.5, 6.8, 13), 'Juice mixing tanks ×2', 'mach');
    L('i_sep', V(-24, 3.4, -25), 'Separator', 'mach');
    L('i_homo', V(-17, 2.4, -25), 'Homogeniser', 'mach');
    L('i_uht', V(-9, 3.8, -25), 'UHT unit · 137 °C / 4 s', 'mach');
    L('i_dea', V(-24, 6.2, 13), 'Deaerator', 'mach');
    L('i_past', V(-14, 3.2, 13), 'Pasteuriser (HTST)', 'mach');
    L('i_asm', V(2, 8.6, -25), 'Aseptic tank · milk', 'mach');
    L('i_asj', V(2, 8.6, 13), 'Aseptic tank · juice', 'mach');
    L('i_cip', V(2, 4, -8), 'CIP stations ×2', 'mach');
    L('i_f1', V(18, 5.2, -25), 'F1 · milk 1 L · A3/Flex', 'mach big');
    L('i_f2', V(18, 5.2, 5), 'F2 · juice 1 L · A3/Flex', 'mach big');
    L('i_f3', V(18.5, 4.6, 21), 'F3 · juice 200 ml · Compact Flex', 'mach big');
    L('i_f4', V(18, 2.2, -10), 'Reserved: 4th filler · OUT of scope', 'mach warn');
    L('i_cap', V(24, 1.8, -25), 'Cap applicator', 'mach');
    L('i_straw', V(24, 2, 21), 'Straw applicator + detector', 'mach');
    L('i_helix', V(28, 4.6, 5), 'Helix accumulators', 'mach');
    L('i_packer', V(34.5, 2.8, -25), 'Cardboard packers ×2', 'mach');
    L('i_wrap', V(34.5, 2.6, 21), 'Film wrapper 32', 'mach');
    L('i_check', V(39, 2.6, -12), 'Checkweigher + vision', 'mach');
    L('i_robot', V(45, 4.6, 1), 'ABB IRB 660 palletiser', 'mach big');
    L('i_stretch', V(46, 3.4, 10.5), 'Stretch wrapper', 'mach');
    L('i_agv', V(62, 2.4, 13), 'Laser-guided AGVs ×3', 'mach');
    L('i_ctrl', V(0, 4, 27), 'Control room · SCADA', 'mach big');
    L('i_milkline', V(-15, 7, -25), 'MILK LINE', 'flow milk');
    L('i_juiceline', V(-15, 7, 13), 'JUICE LINE', 'flow juice');
    L('i_packing', V(36, 4.5, -8), 'SHARED PACKING', 'flow pack');
    L('i_wh', V(75, 4, -5), 'WAREHOUSE', 'flow');
  }

  /* ======================================================= CAMERA */
  const cam = {
    t: V(0, 0, 0), r: 1, th: 0, ph: 1,              // current (before sway / drag)
    from: null, to: null, k: 1, dur: 1,
    orbit: 0, drag: { th: 0, ph: 0, z: 0 }, viewOffset: 0,
  };
  function toSph(p, t) { const o = V(...p).sub(V(...t)); const r = o.length(); return { t: V(...t), r, th: Math.atan2(o.x, o.z), ph: Math.acos(clamp(o.y / r, -1, 1)) }; }
  W.goTo = function (slide, instant) {
    const s = toSph(slide.cam.p, slide.cam.t);
    cam.from = { t: cam.t.clone(), r: cam.r, th: cam.th, ph: cam.ph };
    cam.to = s;
    const lr = Math.abs(Math.log(s.r / cam.r));
    if (STILL_MODE) { stillUntil = performance.now() + 1600; stillAfter = 0; W.stillDone = false; }
    cam.dur = (instant || STILL_MODE) ? 0.0001 : clamp(2.0 + lr * 0.5, 2.0, 6.0);
    cam.k = 0; cam.orbit = slide.orbit || 0;
    // flags
    W.flags.xray = slide.xray || 0;
    W.flags.zone = slide.zone || null;
    W.flags.f4 = !!slide.f4;
    W.flags.floors = !!slide.floors;
    W.flags.routes = !!slide.routes;
    W.flags.pulses = !!slide.pulses;
  };
  W.flags = { xray: 0, zone: null, f4: false, floors: false, routes: false, pulses: false };
  W.setViewOffset = (px) => (cam.viewOffsetTarget = px);
  cam.viewOffsetTarget = 0;

  function updateCamera(dt, time) {
    if (cam.k < 1) {
      cam.k = Math.min(1, cam.k + dt / cam.dur);
      const e = easeIO(cam.k), A = cam.from, B = cam.to;
      cam.r = A.r * Math.pow(B.r / A.r, e);
      let dth = B.th - A.th; while (dth > PI) dth -= 2 * PI; while (dth < -PI) dth += 2 * PI;
      cam.th = A.th + dth * e; cam.ph = lerp(A.ph, B.ph, e);
      let w = e;
      if (Math.abs(Math.log(B.r / A.r)) > 1.5) w = B.r < A.r ? clamp((A.r - cam.r) / (A.r - B.r), 0, 1) : clamp((cam.r - A.r) / (B.r - A.r), 0, 1);
      if (B.r < A.r) w = Math.max(w, e * e); // ensure arrival
      cam.t.lerpVectors(A.t, B.t, w);
    } else if (cam.orbit) cam.th += cam.orbit * dt;
    // relax drag
    if (!W.dragging) { cam.drag.th *= Math.pow(0.4, dt); cam.drag.ph *= Math.pow(0.4, dt); cam.drag.z *= Math.pow(0.4, dt); }
    const sway = 0.018 * Math.sin(time * 0.17);
    const th = cam.th + sway + cam.drag.th, ph = clamp(cam.ph + cam.drag.ph, 0.05, 1.45), r = cam.r * Math.exp(cam.drag.z);
    camera.position.set(cam.t.x + r * Math.sin(ph) * Math.sin(th), cam.t.y + r * Math.cos(ph), cam.t.z + r * Math.sin(ph) * Math.cos(th));
    camera.lookAt(cam.t);
    camera.near = clamp(r * 0.004, 0.08, 2000); camera.far = r * 60 + 5e6;
    cam.viewOffset = STILL_MODE ? cam.viewOffsetTarget : lerp(cam.viewOffset, cam.viewOffsetTarget, 1 - Math.pow(0.02, dt));
    const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight;
    camera.setViewOffset(w, h, -cam.viewOffset, 0, w, h);
    camera.updateProjectionMatrix();
    return r;
  }

  /* ======================================================= LABELS */
  let labelLayer, labelEls = {}, activeLabels = new Set();
  function buildLabels(layer) {
    labelLayer = layer;
    Object.entries(labelDefs).forEach(([id, d]) => {
      const el = document.createElement('div'); el.className = 'lbl ' + d.cls;
      el.innerHTML = `<span class="dot"></span><span class="tx">${d.text}</span>`;
      layer.appendChild(el); labelEls[id] = el;
    });
  }
  W.setLabels = (ids) => { activeLabels = new Set(ids || []); Object.entries(labelEls).forEach(([id, el]) => el.classList.toggle('on', activeLabels.has(id))); };
  const tmpV = V(0, 0, 0);
  function updateLabels() {
    const w = labelLayer.clientWidth, h = labelLayer.clientHeight;
    activeLabels.forEach((id) => {
      const el = labelEls[id], d = labelDefs[id]; if (!el) return;
      tmpV.copy(d.pos).project(camera);
      const vis = tmpV.z < 1 && Math.abs(tmpV.x) < 1.2 && Math.abs(tmpV.y) < 1.2;
      el.style.visibility = vis ? 'visible' : 'hidden';
      el.style.transform = `translate(${((tmpV.x + 1) / 2 * w).toFixed(1)}px, ${((1 - tmpV.y) / 2 * h).toFixed(1)}px)`;
    });
  }

  /* ======================================================= ENV + LOOP */
  function buildEnv() {
    const pm = new THREE.PMREMGenerator(renderer);
    const es = new THREE.Scene();
    const sky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true }));
    const cols = []; const pos = sky.geometry.attributes.position; const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50; c.setHSL(0.53, 0.3, clamp(0.25 + y * 0.45, 0.08, 0.85)); if (y < 0) c.setRGB(0.25, 0.22, 0.2); cols.push(c.r, c.g, c.b); }
    sky.geometry.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); es.add(sky);
    const l1 = new THREE.Mesh(new THREE.PlaneGeometry(30, 10), new THREE.MeshBasicMaterial({ color: 0xffffff })); l1.position.set(0, 30, -20); l1.lookAt(0, 0, 0); es.add(l1);
    const l2 = l1.clone(); l2.position.set(30, 15, 25); l2.lookAt(0, 0, 0); es.add(l2);
    scene.environment = pm.fromScene(es, 0.04).texture;
  }

  const colLow = new THREE.Color(NIGHT_LOW), colHigh = new THREE.Color(NIGHT_HIGH), fogC = new THREE.Color();
  W.init = function (canvas, layer) {
    const STILL = /still/.test(location.href);   // PDF/video export: quality over speed
    renderer = new THREE.WebGLRenderer({ canvas, antialias: STILL, alpha: true, logarithmicDepthBuffer: true, powerPreference: 'default' });
    if (STILL) { Q[0].pr = Math.min(2, window.devicePixelRatio || 1); qAuto = false; }
    renderer.setPixelRatio(Q[0].pr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = STILL ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(NIGHT_LOW, 100, 1000);
    camera = new THREE.PerspectiveCamera(40, 1, 0.5, 1e7);
    initMats(); buildEnv();
    scene.add(new THREE.HemisphereLight(0xc6dfe6, 0x3d3b34, 0.75));
    sun = new THREE.DirectionalLight(0xfff0de, 2.6); sun.position.set(140, 220, 110);
    sun.castShadow = true; sun.shadow.mapSize.set(STILL ? 4096 : 1024, STILL ? 4096 : 1024);
    Object.assign(sun.shadow.camera, { left: -140, right: 140, top: 110, bottom: -110, near: 10, far: 600 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
    scene.add(sun, sun.target);
    buildMap(); buildCity(); buildSite(); buildInterior();
    buildLabels(layer);
    resize(); window.addEventListener('resize', resize);
    clock = new THREE.Clock();
    // drag + wheel
    let last = null;
    canvas.addEventListener('pointerdown', (e) => { last = [e.clientX, e.clientY]; W.dragging = true; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => { if (!last) return; cam.drag.th -= (e.clientX - last[0]) * 0.005; cam.drag.ph -= (e.clientY - last[1]) * 0.004; last = [e.clientX, e.clientY]; });
    const up = () => { last = null; W.dragging = false; };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); cam.drag.z = clamp(cam.drag.z + e.deltaY * 0.001, -1.5, 1.5); }, { passive: false });
    requestAnimationFrame(loop);
  };
  function resize() {
    const c = renderer.domElement; const w = c.clientWidth, h = c.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  /* Performance: the deck must run on a laptop with no graphics card.
     Render at 30 fps and lower the render resolution automatically if it still struggles.
     Press P to step the quality by hand (the choice is then kept). */
  const Q = [{ pr: 1, shadow: true, name: 'High' }, { pr: 0.75, shadow: true, name: 'Medium' }, { pr: 0.55, shadow: false, name: 'Low' }, { pr: 0.4, shadow: false, name: 'Minimum' }];
  let qIdx = 0, qAuto = !/[?&]hq\b/.test(location.search), lastT = 0, slow = 0, seen = 0;
  function applyQ(i) {
    qIdx = i; renderer.setPixelRatio(Q[i].pr); resize();
    if (sun) sun.castShadow = Q[i].shadow;
  }
  W.setQuality = function (v) {
    qAuto = false; applyQ(v === 'cycle' ? (qIdx + 1) % Q.length : v);
    const n = document.getElementById('notesText'); if (n) { n.textContent = 'Picture quality: ' + Q[qIdx].name; document.body.classList.add('shownotes'); setTimeout(() => document.body.classList.remove('shownotes'), 1800); }
  };
  if (/[?&]lite\b/.test(location.search)) setTimeout(() => applyQ(2), 0);

  const F = { xray: 0, f4: 0, floors: 0, routes: 0, pulses: 0 };
  function loop(now) {
    requestAnimationFrame(loop);
    if (STILL_MODE && now > stillUntil && ++stillAfter > 4) { W.stillDone = true; return; }   // still frame is final: stop drawing
    if (now - lastT < 28) return;                    // cap at ~30 fps
    if (qAuto && lastT && now - lastT < 400) {       // ignore the first slow frames while shaders compile
      if (++seen > 20) { slow += (now - lastT > 46) ? 1 : -0.25; slow = Math.max(0, slow); if (slow > 12 && qIdx < Q.length - 1) { applyQ(qIdx + 1); slow = 0; seen = 0; } }
    }
    lastT = now;
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    const r = updateCamera(dt, t);
    const a = STILL_MODE ? 1 : 1 - Math.pow(0.05, dt);
    F.xray = lerp(F.xray, W.flags.xray, a);
    F.f4 = lerp(F.f4, W.flags.f4 ? 1 : 0, a);
    F.floors = lerp(F.floors, W.flags.floors ? 1 : 0, a);
    F.routes = lerp(F.routes, W.flags.routes ? 1 : 0, a);
    F.pulses = lerp(F.pulses, W.flags.pulses ? 1 : 0, a);

    // x-ray: lift roofs, fade walls
    const x = F.xray;
    fx.roofs.forEach((rf) => { rf.g.position.y = x * 26; rf.g.visible = x < 0.97; rf.g.children.forEach((m) => (m.castShadow = x < 0.3)); });
    fx.xrayMats.forEach((m) => { m.opacity = 1 - x; m.depthWrite = x < 0.05; });
    fx.walls.forEach((m) => { m.castShadow = x < 0.3; m.visible = x < 0.97; });
    fx.roofs.forEach((rf) => rf.g.children.forEach((m) => { if (m.material) m.material.opacity = 1 - x; }));

    // zone decals
    const z = W.flags.zone, pulse = 0.5 + 0.5 * Math.sin(t * 3);
    Object.entries(fx.zoneDecals).forEach(([id, d]) => {
      let target = 0;
      const isFlow = id === 'milk' || id === 'juice';
      if (z === 'all' && !isFlow) target = 0.22;
      else if (z === id) target = 0.32 + 0.18 * pulse;
      else if (z && z !== 'all' && !isFlow && !(z === 'milk' || z === 'juice')) target = 0.04;
      d.cur = lerp(d.cur, target, a);
      d.m.material.opacity = d.cur; d.edge.material.opacity = Math.min(1, d.cur * 2.6);
      d.m.visible = d.edge.visible = d.cur > 0.003;
    });
    // reserved filler
    fx.f4.plane.opacity = 0.1 + F.f4 * (0.2 + 0.15 * pulse); fx.f4.dash.opacity = 0.45 + F.f4 * 0.55; fx.f4.ghost.opacity = F.f4 * 0.5;
    // admin floors
    fx.admin.g2.position.y = F.floors * 6; fx.admin.roof.position.y = F.floors * 13;
    // routes
    mapFx.routeMats.forEach((m) => { m.opacity = F.routes; m.map.offset.x -= dt * 0.8; });
    fx.pulses.k = F.pulses;

    // map marker scale
    const ringS = r * 0.035;
    const show = r > 1800;
    mapFx.ring.visible = mapFx.ring2.visible = show;
    const p1 = (t * 0.6) % 1, p2 = (t * 0.6 + 0.5) % 1;
    mapFx.ring.scale.setScalar(ringS * (0.4 + p1)); mapFx.ring.material.opacity = (1 - p1) * 0.9;
    mapFx.ring2.scale.setScalar(ringS * (0.4 + p2)); mapFx.ring2.material.opacity = (1 - p2) * 0.9;
    mapFx.beam.visible = r > 20000;
    mapFx.beam.scale.set(r * 0.0018, r * 0.07, r * 0.0018); mapFx.beam.position.y = r * 0.035;
    mapFx.plotLine.material.opacity = clamp((r - 900) / 1500, 0, 1) * (0.6 + 0.4 * pulse);

    // sky / fog by altitude
    const k = clamp((Math.log10(Math.max(camera.position.y, 1)) - 2.6) / 2.4, 0, 1);
    fogC.copy(colLow).lerp(colHigh, k);
    scene.fog.color.copy(fogC);
    scene.fog.near = r * 1.6; scene.fog.far = r * 9 + 300;
    document.documentElement.style.setProperty('--sky-k', k.toFixed(3));

    anim.forEach((f) => f(dt, t));
    renderer.render(scene, camera);
    updateLabels();
  }
})();
