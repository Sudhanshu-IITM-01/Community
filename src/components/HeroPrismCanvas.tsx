import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';
import { RotateCcw, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

const VERT_SCREEN = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const FRAG_BACKDROP = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec3 uBg, uAccent, uInk;
uniform float uTime, uAspect;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec2 g = p * 7.5;
  vec2 id = floor(g);
  vec2 f = fract(g);
  vec2 fw = fwidth(g);
  vec2 l = 1.0 - smoothstep(vec2(0.0), fw * 1.5, min(f, 1.0 - f));
  float line = max(l.x, l.y);
  float r = length(p);
  float glow = exp(-r * r * 2.4);
  float t = floor(uTime * 0.55 + hash(id) * 8.0);
  float lit = step(0.83, hash(id + t * 0.37));
  float litMask = smoothstep(1.0, 0.1, r);
  vec3 col = uBg;
  col = mix(col, uAccent, glow * 0.22);
  col = mix(col, uAccent, lit * litMask * 0.35);
  col = mix(col, uInk, clamp(line * 0.08, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}`;

const VERT_UV = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const FRAG_WORD = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uMap;
uniform vec3 uColor;
uniform float uAspect;
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
void main(){
  vec2 g = vUv * vec2(18.0, 18.0 / uAspect);
  vec2 id = floor(g);
  vec2 f = fract(g);
  vec2 fw = fwidth(g);
  vec2 cut = smoothstep(vec2(0.0), fw * 1.5 + 0.012, min(f, 1.0 - f));
  float gap = cut.x * cut.y;
  float a = texture2D(uMap, vUv).a;
  float shade = 0.75 + 0.25 * hash(id + 7.0);
  gl_FragColor = vec4(uColor, a * 0.9 * shade * mix(0.55, 1.0, gap));
}`;

const VERT_PRISM = /* glsl */ `
attribute vec3 bary;
varying vec3 vN, vView, vBary;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalMatrix * normal;
  vView = -mv.xyz;
  vBary = bary;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG_PRISM = /* glsl */ `
precision highp float;
varying vec3 vN, vView, vBary;
uniform sampler2D tBack;
uniform vec2 uRes;
uniform vec3 uTint, uInk;
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 n = normalize(vN);
  vec3 v = normalize(vView);
  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.1);
  vec2 off = n.xy * 0.12 + (uv - 0.5) * 0.04;
  vec3 c;
  c.r = texture2D(tBack, uv - off * 0.80).r;
  c.g = texture2D(tBack, uv - off).g;
  c.b = texture2D(tBack, uv - off * 1.24).b;
  c = mix(c, uTint, 0.24 + 0.52 * fres);
  float spec = pow(max(dot(reflect(-v, n), normalize(vec3(0.35, 0.8, 0.55))), 0.0), 22.0);
  c += spec * 0.5;
  float e = min(min(vBary.x, vBary.y), vBary.z);
  float edge = 1.0 - smoothstep(0.0, fwidth(e) * 2.0 + 0.004, e);
  c = mix(c, uInk, edge * 0.9);
  gl_FragColor = vec4(c, 1.0);
}`;

function buildPrismGeometry() {
  const apex = new THREE.Vector3(0, 1.45, 0);
  const base = [0, 1, 2].map((i) => {
    const a = Math.PI / 2 + (i * Math.PI * 2) / 3;
    return new THREE.Vector3(Math.cos(a) * 1.42, -1.0, Math.sin(a) * 1.42);
  });
  const centre = new THREE.Vector3()
    .add(apex)
    .add(base[0])
    .add(base[1])
    .add(base[2])
    .multiplyScalar(0.25);
  const faces = [
    [apex, base[0], base[1]],
    [apex, base[1], base[2]],
    [apex, base[2], base[0]],
    [base[0], base[2], base[1]],
  ];
  const pos: number[] = [];
  const bary: number[] = [];
  const n = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  for (const f of faces) {
    ab.subVectors(f[1], f[0]);
    ac.subVectors(f[2], f[0]);
    n.crossVectors(ab, ac);
    const mid = new THREE.Vector3()
      .add(f[0])
      .add(f[1])
      .add(f[2])
      .multiplyScalar(1 / 3)
      .sub(centre);
    const tri = n.dot(mid) < 0 ? [f[0], f[2], f[1]] : f;
    for (const v of tri) pos.push(v.x, v.y, v.z);
    bary.push(1, 0, 0, 0, 1, 0, 0, 0, 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('bary', new THREE.Float32BufferAttribute(bary, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Live interactive Three.js 3D refractive prism directly in the Home hero.
 */
export function HeroPrismCanvas() {
  const { themeMode } = useApp();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const resetHandlerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const BG = new THREE.Color(themeMode === 'dark' ? '#141210' : '#f4f1ec');
    const INK = new THREE.Color(themeMode === 'dark' ? '#f7f4ef' : '#141210');
    const ACCENT = new THREE.Color('#f5a623');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    const screenGeo = new THREE.PlaneGeometry(2, 2);
    const backdropMat = new THREE.ShaderMaterial({
      vertexShader: VERT_SCREEN,
      fragmentShader: FRAG_BACKDROP,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uBg: { value: BG },
        uAccent: { value: ACCENT },
        uInk: { value: INK },
        uTime: { value: 0 },
        uAspect: { value: 1 },
      },
    });
    const backdrop = new THREE.Mesh(screenGeo, backdropMat);
    backdrop.frustumCulled = false;
    backdrop.renderOrder = -10;
    scene.add(backdrop);

    // Background word texture ("IITM BS")
    const wordCanvas = document.createElement('canvas');
    wordCanvas.width = 1280;
    wordCanvas.height = 360;
    const wctx = wordCanvas.getContext('2d');
    if (wctx) {
      wctx.clearRect(0, 0, wordCanvas.width, wordCanvas.height);
      wctx.fillStyle = '#fff';
      wctx.textAlign = 'center';
      wctx.textBaseline = 'middle';
      wctx.font = '800 220px "Plus Jakarta Sans", "Inter", sans-serif';
      wctx.fillText('IITM BS', wordCanvas.width / 2, wordCanvas.height * 0.53);
    }
    const wordTex = new THREE.CanvasTexture(wordCanvas);
    const wordGeo = new THREE.PlaneGeometry(1, 1);
    const wordMat = new THREE.ShaderMaterial({
      vertexShader: VERT_UV,
      fragmentShader: FRAG_WORD,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: wordTex },
        uColor: { value: INK },
        uAspect: { value: wordCanvas.width / wordCanvas.height },
      },
    });
    const wordMesh = new THREE.Mesh(wordGeo, wordMat);
    wordMesh.position.set(0, 0, -1.2);
    wordMesh.scale.set(6.2, 6.2 / (wordCanvas.width / wordCanvas.height), 1);
    scene.add(wordMesh);

    // Prism
    const prismGeo = buildPrismGeometry();
    const prismMat = new THREE.ShaderMaterial({
      vertexShader: VERT_PRISM,
      fragmentShader: FRAG_PRISM,
      uniforms: {
        tBack: { value: null },
        uRes: { value: new THREE.Vector2(1, 1) },
        uTint: { value: ACCENT },
        uInk: { value: INK },
      },
    });
    const prism = new THREE.Mesh(prismGeo, prismMat);
    scene.add(prism);

    const rtBack = new THREE.WebGLRenderTarget(2, 2, {
      depthBuffer: true,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      const bw = Math.floor(w * dpr);
      const bh = Math.floor(h * dpr);
      rtBack.setSize(bw, bh);
      prismMat.uniforms.uRes.value.set(bw, bh);
      const asp = w / h;
      camera.aspect = asp;
      camera.updateProjectionMatrix();
      backdropMat.uniforms.uAspect.value = asp;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    // Drag to rotate prism
    const userQ = new THREE.Quaternion();
    const spinQ = new THREE.Quaternion();
    const identQ = new THREE.Quaternion();
    const dq = new THREE.Quaternion();
    const de = new THREE.Euler();
    const Y = new THREE.Vector3(0, 1, 0);
    let dragging = false;
    let resetting = false;
    let lx = 0;
    let ly = 0;
    let spinAngle = 0.5;

    resetHandlerRef.current = () => {
      resetting = true;
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      resetting = false;
      lx = e.clientX;
      ly = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      de.set((e.clientY - ly) * 0.015, (e.clientX - lx) * 0.015, 0);
      userQ.premultiply(dq.setFromEuler(de));
      lx = e.clientX;
      ly = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      if (resetting) {
        userQ.slerp(identQ, 0.14);
        if (userQ.angleTo(identQ) < 0.002) {
          userQ.identity();
          resetting = false;
        }
      }
      if (!reduceMotion && !dragging) {
        spinAngle += dt * 0.48;
      }
      spinQ.setFromAxisAngle(Y, spinAngle);
      prism.quaternion.copy(userQ).multiply(spinQ);
      backdropMat.uniforms.uTime.value = reduceMotion ? 0 : elapsed;

      prism.visible = false;
      renderer.setRenderTarget(rtBack);
      renderer.render(scene, camera);
      prismMat.uniforms.tBack.value = rtBack.texture;
      prism.visible = true;

      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      screenGeo.dispose();
      backdropMat.dispose();
      wordTex.dispose();
      wordGeo.dispose();
      wordMat.dispose();
      prismGeo.dispose();
      prismMat.dispose();
      rtBack.dispose();
      renderer.dispose();
    };
  }, [themeMode]);

  return (
    <div
      ref={containerRef}
      className="relative h-[290px] sm:h-[330px] w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-2xl"
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D refractive prism — drag to rotate"
        className="block h-full w-full cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Top overlay controls */}
      <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-semibold text-amber-300 backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
          Drag 3D Prism
        </span>

        <button
          type="button"
          onClick={() => resetHandlerRef.current?.()}
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-semibold text-stone-200 backdrop-blur-md transition hover:border-amber-400/50 hover:text-amber-300 cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Bottom overlay bar */}
      <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/55 px-3 py-2 text-[11px] text-stone-200 backdrop-blur-md">
        <span className="truncate font-medium">Peer Study · Hackathons · Research</span>
        <Link
          to="/showcase"
          className="pointer-events-auto inline-flex shrink-0 items-center gap-1 font-bold text-amber-300 hover:text-amber-200"
        >
          <Sparkles className="h-3 w-3" />
          Full 3D Story ↗
        </Link>
      </div>
    </div>
  );
}
