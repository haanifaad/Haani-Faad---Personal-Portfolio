import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { AmbientSceneVariant } from '../../data/portfolio';

export interface Ambient3DSceneProps {
  variant: AmbientSceneVariant;
  accentIndex?: number;
  className?: string;
  ariaLabel: string;
}

function detectSoftwareGl(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl: isSoftware };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

interface DisposableSet {
  geometries: THREE.BufferGeometry[];
  materials: THREE.Material[];
}

function createMaterials(isSoftwareGl: boolean, disposables: DisposableSet) {
  const pearlGlass = new THREE.MeshPhysicalMaterial({
    color: isSoftwareGl ? 0xdbeafe : 0xeef6ff,
    metalness: 0.05,
    roughness: 0.09,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? 0.56 : 1,
    ior: 1.5,
    thickness: 1.2,
    attenuationColor: new THREE.Color(0x60a5fa),
    attenuationDistance: 2.4,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.4,
    depthWrite: !isSoftwareGl,
  });

  const frostedGlass = new THREE.MeshPhysicalMaterial({
    color: 0xe2ecff,
    metalness: 0.08,
    roughness: 0.28,
    transparent: true,
    opacity: isSoftwareGl ? 0.54 : 0.72,
    clearcoat: 0.85,
    envMapIntensity: 1.25,
    depthWrite: false,
  });

  const cobaltCore = new THREE.MeshPhysicalMaterial({
    color: 0x2563eb,
    emissive: 0x1e3a8a,
    emissiveIntensity: 0.24,
    metalness: 0.82,
    roughness: 0.18,
    clearcoat: 0.9,
    envMapIntensity: 1.45,
  });

  const platinum = new THREE.MeshPhysicalMaterial({
    color: 0xdce4f0,
    metalness: 0.94,
    roughness: 0.2,
    clearcoat: 0.4,
    envMapIntensity: 1.45,
  });

  const darkSlate = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    metalness: 0.65,
    roughness: 0.34,
    clearcoat: 0.5,
    envMapIntensity: 1.2,
  });

  disposables.materials.push(pearlGlass, frostedGlass, cobaltCore, platinum, darkSlate);
  return { pearlGlass, frostedGlass, cobaltCore, platinum, darkSlate };
}

export default function Ambient3DScene({
  variant,
  accentIndex = 0,
  className = 'h-[260px] sm:h-[300px] w-full',
  ariaLabel,
}: Ambient3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const accentIndexRef = useRef(accentIndex);
  const pointerRef = useRef({ nx: 0, ny: 0 });
  const renderOnceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    accentIndexRef.current = accentIndex;
    renderOnceRef.current?.();
  }, [accentIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { supported, isSoftwareGl } = detectSoftwareGl();
    if (!supported) {
      setWebglUnavailable(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;

    const initW = Math.max(container.clientWidth, 240);
    const initH = Math.max(container.clientHeight, 220);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 40);
    camera.position.set(0, 0.25, 5.4);
    camera.lookAt(0, 0, 0);

    // Warm/cool studio rig matching the signature hero scene
    const hemi = new THREE.HemisphereLight(0xf0f6ff, 0xcbd5e1, 1.25);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff7ed, 1.8);
    key.position.set(4, 5, 4.5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x60a5fa, 1.6);
    rim.position.set(-4.5, 2.5, -3);
    scene.add(rim);

    const disposables: DisposableSet = { geometries: [], materials: [] };
    const mats = createMaterials(isSoftwareGl, disposables);
    const root = new THREE.Group();
    scene.add(root);

    const animatedParts: THREE.Object3D[] = [];
    const focusNodes: THREE.Mesh[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.geometries.push(g);
      return g;
    };

    // Build distinct composite 4-9 part procedural 3D sculpture per route
    if (variant === 'about') {
      const prismGeo = trackGeo(new THREE.OctahedronGeometry(0.95, 0));
      const prism = new THREE.Mesh(prismGeo, mats.pearlGlass);
      prism.scale.set(0.92, 1.28, 0.92);
      root.add(prism);

      const coreGeo = trackGeo(new THREE.DodecahedronGeometry(0.36, 0));
      const core = new THREE.Mesh(coreGeo, mats.cobaltCore);
      root.add(core);

      const frameGeo = trackGeo(new THREE.TorusGeometry(1.42, 0.022, 14, 72));
      const frameA = new THREE.Mesh(frameGeo, mats.platinum);
      frameA.rotation.set(Math.PI * 0.36, 0.2, 0);
      root.add(frameA);

      const frameB = new THREE.Mesh(frameGeo, mats.frostedGlass);
      frameB.scale.setScalar(0.82);
      frameB.rotation.set(-Math.PI * 0.3, -0.4, 0);
      root.add(frameB);

      const shardGeo = trackGeo(new THREE.TetrahedronGeometry(0.18, 0));
      for (let i = 0; i < 3; i++) {
        const shard = new THREE.Mesh(shardGeo, i === 0 ? mats.cobaltCore : mats.frostedGlass);
        const angle = (i * Math.PI * 2) / 3;
        shard.position.set(Math.cos(angle) * 1.48, Math.sin(angle) * 0.42, Math.sin(angle) * 0.7);
        root.add(shard);
        animatedParts.push(shard);
      }
      animatedParts.push(prism, core, frameA, frameB);
    } else if (variant === 'focus') {
      const centerGeo = trackGeo(new THREE.TorusGeometry(1.28, 0.018, 12, 72));
      const ring = new THREE.Mesh(centerGeo, mats.platinum);
      ring.rotation.x = Math.PI * 0.38;
      root.add(ring);

      const innerRing = new THREE.Mesh(centerGeo, mats.frostedGlass);
      innerRing.scale.setScalar(0.62);
      innerRing.rotation.set(-Math.PI * 0.3, 0.5, 0);
      root.add(innerRing);

      const nodeGeos = [
        trackGeo(new THREE.IcosahedronGeometry(0.34, 0)),
        trackGeo(new THREE.BoxGeometry(0.46, 0.46, 0.46)),
        trackGeo(new THREE.OctahedronGeometry(0.36, 0)),
        trackGeo(new THREE.DodecahedronGeometry(0.34, 0)),
      ];

      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2 + Math.PI / 4;
        const mesh = new THREE.Mesh(
          nodeGeos[i],
          i === accentIndexRef.current ? mats.cobaltCore : mats.pearlGlass,
        );
        mesh.position.set(Math.cos(angle) * 1.15, Math.sin(angle) * 0.75, (i % 2 === 0 ? 1 : -1) * 0.25);
        root.add(mesh);
        focusNodes.push(mesh);
      }
      animatedParts.push(ring, innerRing);
    } else if (variant === 'journey') {
      // Connecting helical ribbon + 4 milestone glass rings
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const t = i / 48;
        const angle = t * Math.PI * 2.2 - Math.PI * 1.1;
        points.push(
          new THREE.Vector3(
            (t - 0.5) * 3.1,
            Math.sin(angle) * 0.65,
            Math.cos(angle) * 0.65,
          ),
        );
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 64, 0.055, 12, false));
      const tube = new THREE.Mesh(tubeGeo, mats.pearlGlass);
      root.add(tube);

      const milestoneGeo = trackGeo(new THREE.TorusGeometry(0.3, 0.032, 12, 42));
      const dotGeo = trackGeo(new THREE.OctahedronGeometry(0.11, 0));
      for (let i = 0; i < 4; i++) {
        const pt = curve.getPoint((i + 0.5) / 4);
        const halo = new THREE.Mesh(milestoneGeo, mats.frostedGlass);
        halo.position.copy(pt);
        halo.rotation.y = Math.PI / 3;
        root.add(halo);

        const dot = new THREE.Mesh(dotGeo, i === accentIndexRef.current ? mats.cobaltCore : mats.platinum);
        dot.position.copy(pt);
        root.add(dot);
        focusNodes.push(dot);
        animatedParts.push(halo);
      }
    } else if (variant === 'experiments') {
      // Computational crystal lattice
      const outerGeo = trackGeo(new THREE.IcosahedronGeometry(1.12, 1));
      const wireGeo = trackGeo(new THREE.EdgesGeometry(outerGeo));
      const wireMat = new THREE.LineBasicMaterial({
        color: 0x2563eb,
        transparent: true,
        opacity: 0.45,
      });
      disposables.materials.push(wireMat);
      const lattice = new THREE.LineSegments(wireGeo, wireMat);
      root.add(lattice);

      const innerCoreGeo = trackGeo(new THREE.OctahedronGeometry(0.55, 0));
      const innerCore = new THREE.Mesh(innerCoreGeo, mats.pearlGlass);
      root.add(innerCore);

      const centerGemGeo = trackGeo(new THREE.IcosahedronGeometry(0.22, 0));
      const centerGem = new THREE.Mesh(centerGemGeo, mats.cobaltCore);
      root.add(centerGem);

      const orbitGeo = trackGeo(new THREE.TorusGeometry(1.48, 0.016, 12, 72));
      const orbitA = new THREE.Mesh(orbitGeo, mats.platinum);
      orbitA.rotation.set(Math.PI * 0.4, 0.25, 0);
      root.add(orbitA);

      animatedParts.push(lattice, innerCore, centerGem, orbitA);
    } else if (variant === 'contact') {
      // Minimal twin floating optical glass lenses
      const lensGeo = trackGeo(new THREE.CylinderGeometry(1.05, 1.05, 0.14, 48));
      const lensA = new THREE.Mesh(lensGeo, mats.pearlGlass);
      lensA.rotation.set(Math.PI * 0.35, 0.25, 0.2);
      lensA.position.set(-0.32, 0.18, 0.15);
      root.add(lensA);

      const lensB = new THREE.Mesh(lensGeo, mats.frostedGlass);
      lensB.scale.setScalar(0.84);
      lensB.rotation.set(Math.PI * 0.35, -0.35, -0.2);
      lensB.position.set(0.38, -0.2, -0.18);
      root.add(lensB);

      const ringGeo = trackGeo(new THREE.TorusGeometry(1.22, 0.02, 14, 72));
      const ring = new THREE.Mesh(ringGeo, mats.cobaltCore);
      ring.rotation.set(Math.PI * 0.36, 0.15, 0);
      root.add(ring);

      animatedParts.push(lensA, lensB, ring);
    } else if (variant === 'project-spark') {
      const coreGeo = trackGeo(new THREE.OctahedronGeometry(0.68, 0));
      const core = new THREE.Mesh(coreGeo, mats.cobaltCore);
      root.add(core);

      const shellGeo = trackGeo(new THREE.IcosahedronGeometry(1.05, 0));
      const shell = new THREE.Mesh(shellGeo, mats.pearlGlass);
      root.add(shell);

      const ringGeo = trackGeo(new THREE.TorusGeometry(1.42, 0.024, 14, 72));
      const ringA = new THREE.Mesh(ringGeo, mats.platinum);
      ringA.rotation.set(Math.PI * 0.38, 0.25, 0);
      root.add(ringA);

      const ringB = new THREE.Mesh(ringGeo, mats.frostedGlass);
      ringB.scale.setScalar(0.86);
      ringB.rotation.set(-Math.PI * 0.35, -0.45, 0);
      root.add(ringB);

      animatedParts.push(core, shell, ringA, ringB);
    } else if (variant === 'project-lithos') {
      // Stratified research plates intersected by cobalt optical guide lines
      const plateGeo = trackGeo(new THREE.BoxGeometry(0.14, 1.55, 1.35));
      for (let i = -2; i <= 2; i++) {
        const plate = new THREE.Mesh(
          plateGeo,
          i === 0 ? mats.pearlGlass : Math.abs(i) === 1 ? mats.frostedGlass : mats.darkSlate,
        );
        plate.position.x = i * 0.42;
        plate.scale.y = 1 - Math.abs(i) * 0.12;
        root.add(plate);
        animatedParts.push(plate);
      }
      const railGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 2.35, 12));
      const railTop = new THREE.Mesh(railGeo, mats.cobaltCore);
      railTop.rotation.z = Math.PI / 2;
      railTop.position.set(0, 0.26, 0.32);
      root.add(railTop);
      const railBot = new THREE.Mesh(railGeo, mats.platinum);
      railBot.rotation.z = Math.PI / 2;
      railBot.position.set(0, -0.26, -0.32);
      root.add(railBot);
    } else {
      // project-blue-horizon: Layered sculptural coastal horizon arcs over a glass disc
      const baseGeo = trackGeo(new THREE.CylinderGeometry(1.45, 1.45, 0.06, 48));
      const base = new THREE.Mesh(baseGeo, mats.frostedGlass);
      base.position.y = -0.55;
      root.add(base);

      const arcGeoA = trackGeo(new THREE.TorusGeometry(1.18, 0.06, 14, 60, Math.PI));
      const arcA = new THREE.Mesh(arcGeoA, mats.pearlGlass);
      arcA.position.set(0, -0.45, -0.25);
      root.add(arcA);

      const arcGeoB = trackGeo(new THREE.TorusGeometry(0.86, 0.045, 14, 52, Math.PI));
      const arcB = new THREE.Mesh(arcGeoB, mats.cobaltCore);
      arcB.position.set(0.12, -0.45, 0.12);
      arcB.rotation.y = 0.28;
      root.add(arcB);

      const spireGeo = trackGeo(new THREE.ConeGeometry(0.28, 0.9, 6));
      const spire = new THREE.Mesh(spireGeo, mats.platinum);
      spire.position.set(-0.35, -0.05, 0.25);
      root.add(spire);

      animatedParts.push(arcA, arcB, spire);
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let elapsed = 0;
    let lastTime = performance.now();
    let frameId = 0;
    let disposed = false;
    let curRotX = 0.1;
    let curRotY = 0;

    const updatePose = (dt: number) => {
      elapsed += dt;
      const targetRotY = pointerRef.current.nx * 0.28 + Math.sin(elapsed * 0.35) * 0.16;
      const targetRotX = 0.1 + pointerRef.current.ny * 0.18;
      curRotX = THREE.MathUtils.damp(curRotX, targetRotX, 4, dt);
      curRotY = THREE.MathUtils.damp(curRotY, targetRotY, 4, dt);

      root.rotation.x = curRotX;
      root.rotation.y = curRotY;
      root.position.y = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.08;

      if (focusNodes.length > 0) {
        for (let i = 0; i < focusNodes.length; i++) {
          const node = focusNodes[i];
          const isHighlighted = i === accentIndexRef.current;
          node.material = isHighlighted ? mats.cobaltCore : mats.pearlGlass;
          const targetScale = isHighlighted ? 1.18 : 0.92;
          const s = THREE.MathUtils.damp(node.scale.x, targetScale, 5, dt);
          node.scale.setScalar(s);
          node.rotation.y = elapsed * (0.45 + i * 0.1);
          node.rotation.x = elapsed * 0.28;
        }
      }

      for (let i = 0; i < animatedParts.length; i++) {
        const part = animatedParts[i];
        if (variant === 'project-lithos') {
          part.position.y = Math.sin(elapsed * 0.8 + i * 0.7) * 0.09;
        } else {
          part.rotation.y += dt * (i % 2 === 0 ? 0.26 : -0.2);
          part.rotation.z += dt * 0.1;
        }
      }
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!('fenceSync' in gl)) {
        frameId = window.setTimeout(cb, 100);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 95);
        }
      };
      frameId = window.setTimeout(poll, 6);
    };

    const renderOnce = () => {
      if (disposed) return;
      updatePose(0.016);
      renderer.render(scene, camera);
    };
    renderOnceRef.current = renderOnce;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.005, (now - lastTime) / 1000));
      lastTime = now;
      updatePose(dt);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      updatePose(0.4);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    const handleResize = () => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 220);
      const h = Math.max(container.clientHeight, 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerRef.current.nx = Math.max(
        -1,
        Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth * 0.5)),
      );
      pointerRef.current.ny = Math.max(
        -1,
        Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (window.innerHeight * 0.5)),
      );
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onContextLost = (event: Event) => {
      event.preventDefault();
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
    };
    const onContextRestored = () => {
      if (!disposed) {
        lastTime = performance.now();
        tick();
      }
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      disposed = true;
      renderOnceRef.current = null;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  if (webglUnavailable) {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        className={`relative overflow-hidden rounded-3xl glass-info flex items-center justify-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="h-36 w-36 rounded-3xl rotate-12 glass-float"
        />
      </div>
    );
  }

  return (
    <div
      data-testid={`ambient-3d-${variant}`}
      className={`relative flex items-center justify-center ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-48 w-48 rounded-full bg-gradient-to-tr from-[#2563EB]/[0.12] via-[#93C5FD]/[0.16] to-[#818CF8]/[0.1] blur-3xl"
      />
      <div
        ref={mountRef}
        role="img"
        aria-label={ariaLabel}
        className="relative z-10 h-full w-full"
      />
    </div>
  );
}
