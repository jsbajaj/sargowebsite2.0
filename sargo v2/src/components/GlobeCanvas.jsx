import { useEffect, useRef } from 'react';
import * as THREE from 'three';
// land dots precomputed from Natural Earth 110m by scripts/build-globe-dots.mjs (flat [lat, lon, lat, lon, …])
import landDots from '../data/globe-dots.json';

/*
  Dotted globe built from real coastline data (Natural Earth 110m via world-atlas).
  Gold arcs fly from Faridabad to each export market. Drag to spin; it idles slowly.
*/

const R = 1;
const toVec = (lat, lon, r = R) => {
  const phi = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};

function arcPoints(a, b, n = 90) {
  const va = toVec(a.lat, a.lon).normalize(), vb = toVec(b.lat, b.lon).normalize();
  const angle = va.angleTo(vb);
  const lift = 0.06 + angle * 0.07;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const v = new THREE.Vector3().copy(va).lerp(vb, t).normalize();
    // slerp for long arcs
    const s = Math.sin(angle);
    if (s > 1e-4) v.copy(va).multiplyScalar(Math.sin((1 - t) * angle) / s).add(vb.clone().multiplyScalar(Math.sin(t * angle) / s));
    pts.push(v.multiplyScalar(R + Math.sin(Math.PI * t) * lift));
  }
  return pts;
}

export default function GlobeCanvas({ origin, places, labelsRef }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0, 4.6);

    const globe = new THREE.Group();
    scene.add(globe);

    // base sphere (slightly smaller so dots sit on top)
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.995, 64, 64), new THREE.MeshBasicMaterial({ color: 0xf2f5f7 })));
    // rim glow
    const rim = new THREE.Mesh(new THREE.SphereGeometry(R * 1.02, 64, 64), new THREE.ShaderMaterial({
      transparent: true, side: THREE.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 n; void main(){ n = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'varying vec3 n; void main(){ float a = pow(0.75 - dot(n, vec3(0,0,1.0)), 3.0); gl_FragColor = vec4(0.85,0.6,0.16, a*0.55); }',
    }));
    scene.add(rim);

    // land dots
    const pos = new Float32Array((landDots.length / 2) * 3);
    for (let i = 0, j = 0; i < landDots.length; i += 2, j += 3) {
      const v = toVec(landDots[i], landDots[i + 1], R * 1.001);
      pos[j] = v.x; pos[j + 1] = v.y; pos[j + 2] = v.z;
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dc = document.createElement('canvas'); dc.width = dc.height = 32;
    const dctx = dc.getContext('2d'); dctx.fillStyle = '#fff'; dctx.beginPath(); dctx.arc(16, 16, 14, 0, Math.PI * 2); dctx.fill();
    const dotTex = new THREE.CanvasTexture(dc);
    const dots = new THREE.Points(dotGeo, new THREE.PointsMaterial({ size: 0.022, map: dotTex, color: 0x1c2b36, alphaTest: 0.5, transparent: true, opacity: 0.85 }));
    globe.add(dots);

    // arcs + travelling pulses + markers
    const gold = 0xd9982a;
    const arcs = places.map((p, i) => {
      const pts = arcPoints(origin, p);
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      g.setDrawRange(0, 0);
      const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: gold, transparent: true, opacity: 0.95 }));
      globe.add(line);
      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), new THREE.MeshBasicMaterial({ color: gold }));
      globe.add(pulse);
      return { pts, g, pulse, delay: i * 0.5 };
    });
    const marker = (lat, lon, big) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(big ? 0.032 : 0.022, 16, 16), new THREE.MeshBasicMaterial({ color: big ? 0x0e1418 : gold }));
      m.position.copy(toVec(lat, lon, R * 1.005));
      globe.add(m);
      return m;
    };
    const anchors = [marker(origin.lat, origin.lon, true), ...places.map(p => marker(p.lat, p.lon))];

    // open centred a little west of India so the routes read outward from Faridabad
    const centreLon = 72;
    globe.rotation.set(0.3, -(90 + centreLon) * Math.PI / 180, 0);
    rim.rotation.copy(globe.rotation);

    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return; // avoid NaN aspect on a zero-size canvas
      w = r.width; h = r.height;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);

    // drag with inertia
    let dragging = false, lx = 0, ly = 0, vx = 0, vy = 0;
    const down = e => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); };
    const move = e => {
      if (!dragging) return;
      vy = (e.clientX - lx) * 0.005; vx = (e.clientY - ly) * 0.003;
      lx = e.clientX; ly = e.clientY;
    };
    const up = () => { dragging = false; };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);

    let visible = false, start = null, raf;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && start === null) start = performance.now(); }, { threshold: 0.2 });
    io.observe(canvas);

    const v = new THREE.Vector3(), camDir = new THREE.Vector3();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || !w || !h) return;
      const t = (performance.now() - start) / 1000;

      globe.rotation.y += vy + (dragging || reduce ? 0 : 0.0012);
      globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x + vx, -0.6, 0.9);
      if (!dragging) { vx *= 0.92; vy *= 0.92; }

      arcs.forEach(a => {
        const n = a.pts.length;
        const grow = reduce ? 1 : Math.min(Math.max((t - a.delay) / 1.4, 0), 1);
        a.g.setDrawRange(0, Math.floor(grow * n));
        const loop = Math.max(0, ((t - a.delay) % 2.4) / 2.4);  // t can be < delay before the arc starts
        a.pulse.visible = grow >= 1 && !reduce;
        a.pulse.position.copy(a.pts[Math.min(n - 1, Math.floor(loop * n))]);
      });

      renderer.render(scene, camera);

      // HTML labels: follow markers, hide when on the far side
      const root = labelsRef.current;
      if (root) {
        camera.getWorldDirection(camDir);
        [...root.children].forEach((el, i) => {
          const m = anchors[i];
          m.getWorldPosition(v);
          const facing = v.clone().normalize().dot(camDir) < -0.15;
          v.project(camera);
          el.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px)`;
          el.classList.toggle('is-hidden', !facing);
        });
      }
    };
    tick();

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      dotGeo.dispose(); dotTex.dispose(); renderer.dispose();
    };
  }, [origin, places, labelsRef]);

  return <canvas ref={ref} className="globe__canvas" aria-label="Interactive globe showing export routes from Faridabad. Drag to rotate." role="img" />;
}
