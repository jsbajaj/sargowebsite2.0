import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/*
  Scroll-driven 3D part for the "How a part is made" story.
  The sleeve is a 2D profile revolved around its axis (LatheGeometry) — exactly how a turned part is made.
  It is built as a real solid in two pieces: a 270° body and a 90° wedge, each closed with flat
  section faces (hatched, outlined, like a CAD section view). For the cutaway the wedge slides out.
  `progressRef.current` (0 → 1, set by the parent from scroll) drives keyframes:
    0.00  three-quarter view
    0.33  three-quarter view into the opening, with drawing-style Ø OD / Ø ID / L dimensions
    0.60  exploded cutaway — wedge out, section faces show the wall and bore
    0.90  end-on view, pushed aside for the stats
*/

const OD = 1.0, ID = 0.7, L = 2.8, H = L / 2;
const TAU = Math.PI * 2;
const GAP_CENTRE = Math.PI / 6;              // where the wedge sits (faces camera and slightly up at rest)
const WEDGE_START = GAP_CENTRE - Math.PI / 4;
const BODY_START = WEDGE_START + Math.PI / 2;
const SEGMENTS = 200;

function profile() {
  const c = 0.06, g = 0.1, gd = 0.06, g1 = -0.6, g2 = 0.6;
  return [
    [ID + 0.05, -H], [OD - c, -H], [OD, -H + c],
    [OD, g1 - g], [OD - gd, g1 - g + 0.02], [OD - gd, g1 + g - 0.02], [OD, g1 + g],
    [OD, g2 - g], [OD - gd, g2 - g + 0.02], [OD - gd, g2 + g - 0.02], [OD, g2 + g],
    [OD, H - c], [OD - c, H], [ID + 0.05, H], [ID, H - 0.05], [ID, -H + 0.05], [ID + 0.05, -H],
  ].map(([x, y]) => new THREE.Vector2(x, y));
}

function canvasTexture(w, h, draw) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d'));
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// fine circumferential "turned" lines for the steel
const turnedTexture = () => {
  const t = canvasTexture(4, 1024, ctx => {
    for (let y = 0; y < 1024; y++) {
      const v = 150 + Math.random() * 60 + Math.sin(y * 0.9) * 14;
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 4, 1);
    }
  });
  t.repeat.set(1, 3);
  return t;
};

// 45° section hatch on warm gold — the drawing convention for a cut solid
const hatchTexture = () => {
  const t = canvasTexture(64, 64, ctx => {
    ctx.fillStyle = '#e3b25c';
    ctx.fillRect(0, 0, 64, 64);
    ctx.strokeStyle = 'rgba(120,78,16,0.55)';
    ctx.lineWidth = 3;
    for (let i = -64; i < 128; i += 16) { ctx.beginPath(); ctx.moveTo(i, 64); ctx.lineTo(i + 64, 0); ctx.stroke(); }
  });
  t.repeat.set(9, 9);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

// keyframes: p, rotX, rotY, x (wide), y, scale, open (0 = whole part, 1 = wedge fully out)
const KEYS = [
  { p: 0.0, rx: 0.42, ry: -0.7, x: 1.45, y: 0.05, s: 0.82, open: 0 },
  { p: 0.33, rx: 0.42, ry: -0.82, x: 1.18, y: 0.05, s: 0.78, open: 0 },
  { p: 0.44, rx: 0.42, ry: -0.82, x: 1.18, y: 0.05, s: 0.78, open: 0 }, // hold while the dimensions show, so the cut starts only after they're gone
  { p: 0.6, rx: 0.38, ry: -0.32, x: 1.6, y: -0.25, s: 0.8, open: 1 },
  { p: 0.9, rx: 0.12, ry: -1.45, x: 1.9, y: 0.0, s: 0.72, open: 0 },
  { p: 1.0, rx: 0.12, ry: -1.55, x: 1.9, y: 0.0, s: 0.72, open: 0 },
];
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // easeInOutCubic
function sample(p) {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const t = ease(Math.min(Math.max((p - a.p) / (b.p - a.p), 0), 1));
  const o = {};
  for (const k of ['rx', 'ry', 'x', 'y', 's', 'open']) o[k] = a[k] + (b[k] - a[k]) * t;
  return o;
}

// point on the part at radius r, height y, angle phi (lathe convention: x = r·sinφ, z = r·cosφ)
const polar = (r, y, phi) => new THREE.Vector3(r * Math.sin(phi), y, r * Math.cos(phi));

export default function StoryPart({ progressRef, calloutsRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0.2, 9);

    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 5, 6);
    const warm = new THREE.DirectionalLight(0xffd29a, 0.9); warm.position.set(-5, 1, 3);
    scene.add(key, warm);

    // soft contact shadow under the part
    const shadowTex = canvasTexture(256, 256, ctx => {
      const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, 'rgba(20,30,40,0.35)'); g.addColorStop(1, 'rgba(20,30,40,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
    });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.4), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2;
    scene.add(shadow);

    // pivot (scroll pose) → part (axis laid horizontal) → spinner (slow idle spin about the axis)
    const pivot = new THREE.Group();
    const part = new THREE.Group();
    part.rotation.z = Math.PI / 2;
    const spinner = new THREE.Group();
    part.add(spinner);
    pivot.add(part);
    scene.add(pivot);

    const turned = turnedTexture();
    const hatch = hatchTexture();
    const steel = new THREE.MeshStandardMaterial({ color: 0xd5dade, metalness: 1, roughness: 0.28, bumpMap: turned, bumpScale: 0.1, roughnessMap: turned });
    const sectionMat = new THREE.MeshStandardMaterial({ map: hatch, metalness: 0.25, roughness: 0.55, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x3a2a10, transparent: true, opacity: 0.55 });

    const pts = profile();
    const capShape = new THREE.ShapeGeometry(new THREE.Shape(pts));
    const capEdges = new THREE.EdgesGeometry(capShape);

    // a flat section face (hatched + outlined) lying in the plane at angle phi
    const makeCap = phi => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(capShape, sectionMat), new THREE.LineSegments(capEdges, edgeMat));
      g.rotation.y = phi - Math.PI / 2; // maps the shape's x (radius) onto the direction at phi
      return g;
    };

    // the solid: 270° body + 90° wedge, each closed by its own caps (hidden while the part is whole)
    const bodyGeo = new THREE.LatheGeometry(pts, SEGMENTS * 0.75, BODY_START, Math.PI * 1.5);
    const wedgeGeo = new THREE.LatheGeometry(pts, SEGMENTS * 0.25, WEDGE_START, Math.PI / 2);
    const body = new THREE.Group();
    const bodyCaps = [makeCap(BODY_START), makeCap(BODY_START + Math.PI * 1.5)];
    body.add(new THREE.Mesh(bodyGeo, steel), ...bodyCaps);
    const wedge = new THREE.Group();
    const wedgeCaps = [makeCap(WEDGE_START), makeCap(WEDGE_START + Math.PI / 2)];
    wedge.add(new THREE.Mesh(wedgeGeo, steel), ...wedgeCaps);
    spinner.add(body, wedge);
    const wedgeDir = polar(1, 0, GAP_CENTRE);

    // intro: the part is "turned" — a full lathe sweep with a gold tool line, then swapped for the solid
    let sweepGeo = new THREE.LatheGeometry(pts, SEGMENTS, 0, 0.001);
    const sweep = new THREE.Mesh(sweepGeo, steel);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(0, p.y, p.x)));
    const toolLine = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xd9982a }));
    spinner.add(sweep, toolLine);
    let swept = reduce;
    const setSwept = done => { sweep.visible = toolLine.visible = !done; body.visible = wedge.visible = done; };
    setSwept(swept);

    // drawing-style dimensions for the "turned to drawing" chapter, in part space (they don't spin).
    // The end face at y = -H is the one that faces the viewer in that pose.
    const C = 0.06;                                  // edge chamfer from profile()
    const LEN_OFF = 0.38;                            // L dimension sits this far above the outer surface
    const dims = new THREE.Group();
    part.add(dims);
    const dimMat = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    const odMat = dimMat(0xd9982a), idMat = dimMat(0x1d6fb8), lenMat = dimMat(0x2b3540);
    const rodGeo = new THREE.CylinderGeometry(1, 1, 1, 10);
    const coneGeo = new THREE.ConeGeometry(1, 1, 14);
    const Y = new THREE.Vector3(0, 1, 0);
    // a dimension line from a to b with arrowheads; grow(k) draws it out from the middle
    const dimLine = (a, b, mat, arrows = true, r = 0.011) => {
      const g = new THREE.Group();
      const d = b.clone().sub(a), len = d.length();
      g.position.copy(a).add(b).multiplyScalar(0.5);
      g.quaternion.setFromUnitVectors(Y, d.normalize());
      const rod = new THREE.Mesh(rodGeo, mat);
      g.add(rod);
      const heads = arrows ? [1, -1].map(sgn => {
        const c = new THREE.Mesh(coneGeo, mat);
        c.scale.set(0.038, 0.11, 0.038);
        if (sgn < 0) c.rotation.z = Math.PI;
        g.add(c); return { c, sgn };
      }) : [];
      dims.add(g);
      return k => {
        const half = (len / 2) * k;
        rod.scale.set(r, Math.max((arrows ? half - 0.1 : half) * 2, 0.001), r);
        heads.forEach(({ c, sgn }) => { c.position.y = sgn * (half - 0.055); c.visible = k > 0.15; });
      };
    };
    const ring = (rad, mat, y) => {
      const m = new THREE.Mesh(new THREE.RingGeometry(rad - 0.014, rad + 0.014, 128), mat);
      m.rotation.x = Math.PI / 2; m.position.y = y;
      dims.add(m); return m;
    };
    const faceY = -H - 0.004;
    const odRing = ring(OD - C, odMat, faceY);       // outer edge of the end face
    const idRing = ring(ID + 0.05, idMat, faceY);    // inner edge (bore chamfer)
    const P = (x, y, z) => new THREE.Vector3(x, y, z);
    const xLen = OD + LEN_OFF;
    const grows = [
      // a diameter cross on the end face, as on an end-view drawing:
      // Ø OD runs vertically edge to edge of the outer ring, Ø ID runs across the bore
      dimLine(P(-(OD - C), faceY - 0.01, 0), P(OD - C, faceY - 0.01, 0), odMat),
      dimLine(P(0, faceY - 0.02, -(ID + 0.05)), P(0, faceY - 0.02, ID + 0.05), idMat),
      // L: along the top of the part, with extension lines
      dimLine(P(xLen, -H, 0), P(xLen, H, 0), lenMat),
      dimLine(P(OD + 0.03, -H, 0), P(xLen + 0.08, -H, 0), lenMat, false, 0.005),
      dimLine(P(OD + 0.03, H, 0), P(xLen + 0.08, H, 0), lenMat, false, 0.005),
    ];
    const dimGeos = [odRing.geometry, idRing.geometry, rodGeo, coneGeo];

    // anchors for HTML callouts, in part space (placed on the pivot so labels don't follow the idle spin;
    // the spin eases to rest whenever a callout is showing, so they stay pinned to the geometry)
    const toPivot = v => v.applyEuler(new THREE.Euler(0, 0, Math.PI / 2));
    const anchorDefs = {
      od: new THREE.Vector3(OD - C, -H, 0),             // top end of the Ø OD dimension
      len: new THREE.Vector3(OD + LEN_OFF, 0, 0),       // middle of the L dimension
      bore: new THREE.Vector3(0, -H, -(ID + 0.05)),     // right-hand end of the Ø ID dimension
      wall: polar((OD + ID) / 2, 0.35, BODY_START),       // on the section face
      inner: polar(ID, -0.25, GAP_CENTRE + Math.PI),       // far wall of the bore, seen through the opening
    };
    const anchors = {};
    for (const [k, v] of Object.entries(anchorDefs)) {
      const o = new THREE.Object3D();
      o.position.copy(toPivot(v));
      pivot.add(o); anchors[k] = o;
    }

    let w = 0, h = 0, wide = true;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return; // a zero-size canvas (mid route change) would give a NaN aspect
      w = r.width; h = r.height; wide = w > 900;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let mx = 0, my = 0, smx = 0, smy = 0;
    const onMove = e => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; };
    window.addEventListener('pointermove', onMove);

    const cur = { ...sample(progressRef.current) };
    const clock = new THREE.Clock();
    let visible = true, raf, t = 0, spin = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) clock.getDelta(); });
    io.observe(canvas);

    const v = new THREE.Vector3(), lift = new THREE.Vector3(), q = new THREE.Quaternion();
    const placeCallouts = p => {
      const root = calloutsRef.current;
      if (!root) return;
      root.querySelectorAll('[data-anchor]').forEach(el => {
        const [from, to] = el.dataset.range.split(',').map(Number);
        const on = swept && p >= from && p <= to;
        el.classList.toggle('is-on', on);
        if (!on) return;
        anchors[el.dataset.anchor].getWorldPosition(v);
        v.project(camera);
        const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
        const flip = x + 60 + el.offsetWidth > w - 12;
        el.classList.toggle('is-left', flip);
        el.style.transform = `translate(${flip ? x - 60 - el.offsetWidth : x + 60}px, ${y - 16}px)`;
      });
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || !w || !h) return;
      const dt = Math.min(clock.getDelta(), 0.05); // clamp so a stalled frame doesn't jump
      t += dt;
      const p = progressRef.current;

      if (!swept) {
        const k = Math.min(Math.max((t - 0.15) / 1.6, 0), 1);
        const phi = Math.max((1 - Math.pow(1 - k, 3)) * TAU, 0.001);
        sweepGeo.dispose();
        sweepGeo = new THREE.LatheGeometry(pts, SEGMENTS, 0, phi);
        sweep.geometry = sweepGeo;
        toolLine.rotation.y = phi;
        if (k >= 1) { swept = true; setSwept(true); }
      }

      // frame-rate independent easing toward the scroll pose
      const target = sample(p);
      const k = reduce ? 1 : 1 - Math.exp(-dt * 6);
      for (const key in target) cur[key] += (target[key] - cur[key]) * k;
      smx += (mx - smx) * (1 - Math.exp(-dt * 4));
      smy += (my - smy) * (1 - Math.exp(-dt * 4));

      // idle spin about the axis; it settles to rest (opening facing the viewer) when callouts show
      const callout = (p > 0.2 && p < 0.72) ? 1 : 0;
      const still = Math.max(callout, cur.open);
      if (!reduce) spin += dt * 0.22 * (1 - still);
      const rest = Math.round(spin / TAU) * TAU;
      spin += (rest - spin) * (1 - Math.exp(-dt * 5)) * still;
      spinner.rotation.y = spin;

      // the wedge lifts out: straight up on screen and a little toward the viewer, whatever the pose
      const o = cur.open;
      pivot.updateMatrixWorld();
      spinner.getWorldQuaternion(q).invert();
      lift.set(0, 1, 0.25).normalize().applyQuaternion(q).multiplyScalar((o * 1.15) / Math.max(pivot.scale.x, 0.01));
      wedge.position.copy(lift).addScaledVector(wedgeDir, o * 0.15);
      const showCaps = o > 0.03; // only once the gap is clearly open, so no seams flicker on the whole part
      for (const c of [...bodyCaps, ...wedgeCaps]) c.visible = showCaps;

      const sx = wide ? cur.x : 0;
      const sy = wide ? cur.y : 0.95;
      const sc = wide ? cur.s : Math.min(cur.s, camera.aspect * 0.85);
      pivot.position.set(sx, sy, 0);
      pivot.scale.setScalar(sc);
      pivot.rotation.set(cur.rx + smy * 0.1, cur.ry + smx * 0.18, 0);
      shadow.position.set(sx, sy - 1.25 * sc, 0);
      shadow.scale.setScalar(sc * (1 + o * 0.15));

      // dimensions fade and draw in through the "turned to drawing" chapter
      const sm = (a, b, x) => { const u = Math.min(Math.max((x - a) / (b - a), 0), 1); return u * u * (3 - 2 * u); };
      const dv = swept ? sm(0.2, 0.27, p) * (1 - sm(0.4, 0.44, p)) : 0;
      dims.visible = dv > 0.002;
      if (dims.visible) {
        for (const m of [odMat, idMat, lenMat]) m.opacity = dv;
        const g = reduce ? 1 : 1 - Math.pow(1 - dv, 3);
        grows.forEach(f => f(g));
        odRing.scale.setScalar(0.85 + 0.15 * g); idRing.scale.setScalar(0.85 + 0.15 * g);
      }

      renderer.render(scene, camera);
      placeCallouts(p);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', onMove);
      [bodyGeo, wedgeGeo, sweepGeo, lineGeo, capShape, capEdges].forEach(g => g.dispose());
      [steel, sectionMat, edgeMat, turned, hatch, shadowTex, odMat, idMat, lenMat].forEach(x => x.dispose());
      dimGeos.forEach(g => g.dispose());
      pmrem.dispose(); renderer.dispose();
    };
  }, [progressRef, calloutsRef]);

  return <canvas ref={canvasRef} className="story__canvas" aria-hidden="true" />;
}
