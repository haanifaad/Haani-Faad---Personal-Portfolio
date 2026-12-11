import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';
import { PERSONAL_CONFIG, type SculptureMode } from '../../data/portfolio';
import {
  computeSculpturePointerTarget,
  computeSculptureScrollState,
  getSculptureModeParams,
  SCULPTURE_MODES,
} from '../../utils/sculptureConfig';
import { ArtImage } from '../ArtImage';

interface GlassSculptureSceneProps {
  mode: SculptureMode;
  onModeChange: (mode: SculptureMode) => void;
}

const _tmpVec = new THREE.Vector3();

function detectSoftwareGl(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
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

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48,
    );
    gradient.addColorStop(0, 'rgba(30, 58, 138, 0.24)');
    gradient.addColorStop(0.45, 'rgba(37, 99, 235, 0.1)');
    gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function GlassSculptureScene({
  mode,
  onModeChange,
}: GlassSculptureSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Mutable refs so React UI mode updates never tear down or reset the WebGLRenderer
  const modeRef = useRef<SculptureMode>(mode);
  const pointerStateRef = useRef({ normX: 0, normY: 0, hovering: false });
  const dragStateRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0,
    offsetRotX: 0,
    offsetRotY: 0,
  });
  const pulseRef = useRef(0);
  const renderOnceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    modeRef.current = mode;
    pulseRef.current = 1;
    renderOnceRef.current?.();
  }, [mode]);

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
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;

    const initialWidth = Math.max(container.clientWidth, 320);
    const initialHeight = Math.max(container.clientHeight, 320);
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural Studio Environment Map (RoomEnvironment) on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      36,
      initialWidth / initialHeight,
      0.1,
      50,
    );
    camera.position.set(0, 0.25, 6.2);
    camera.lookAt(0, 0, 0);

    // Warm/Cool Studio 3-Point Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xf0f6ff, 0xcbd5e1, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.9);
    keyLight.position.set(4.5, 5.5, 5.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.75);
    rimLight.position.set(-4.8, 2.6, -3.5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x6366f1, 1.35, 14);
    accentPoint.position.set(2.4, -2.2, 3.2);
    scene.add(accentPoint);

    // Composite 9-Part Abstract Spatial Glass Sculpture Group
    const sculptureRoot = new THREE.Group();
    scene.add(sculptureRoot);

    // 1. Primary Organic Curved Optical Glass Ribbon (TorusKnot)
    const ribbonGeo = new THREE.TorusKnotGeometry(0.92, 0.25, 112, 22, 2, 3);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: isSoftwareGl ? 0xdbeafe : 0xeef6ff,
      metalness: 0.05,
      roughness: 0.07,
      transmission: isSoftwareGl ? 0 : 0.92,
      transparent: true,
      opacity: isSoftwareGl ? 0.56 : 1.0,
      ior: 1.52,
      thickness: 1.45,
      attenuationColor: new THREE.Color(0x60a5fa),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.45,
      iridescenceIOR: 1.32,
      envMapIntensity: 1.45,
      depthWrite: !isSoftwareGl,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, glassMat);
    ribbonMesh.renderOrder = 3;
    sculptureRoot.add(ribbonMesh);

    // 2. Suspended Inner Faceted Sapphire Core
    const coreGeo = new THREE.IcosahedronGeometry(0.44, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.28,
      metalness: 0.85,
      roughness: 0.16,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.5,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = 1;
    sculptureRoot.add(coreMesh);

    // 3. Outer Frosted Optical Glass Ring
    const outerRingGeo = new THREE.TorusGeometry(1.64, 0.044, 18, 84);
    const frostedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0ecff,
      metalness: 0.08,
      roughness: 0.24,
      transparent: true,
      opacity: isSoftwareGl ? 0.52 : 0.72,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.35,
      depthWrite: false,
    });
    const outerRingMesh = new THREE.Mesh(outerRingGeo, frostedGlassMat);
    outerRingMesh.rotation.set(Math.PI * 0.34, Math.PI * 0.14, 0);
    outerRingMesh.renderOrder = 4;
    sculptureRoot.add(outerRingMesh);

    // 4. Brushed Platinum Precision Orbital Ring
    const midRingGeo = new THREE.TorusGeometry(1.42, 0.02, 16, 72);
    const platinumMat = new THREE.MeshPhysicalMaterial({
      color: 0xdce4f0,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.5,
      envMapIntensity: 1.5,
    });
    const midRingMesh = new THREE.Mesh(midRingGeo, platinumMat);
    midRingMesh.rotation.set(-Math.PI * 0.28, Math.PI * 0.32, 0);
    midRingMesh.renderOrder = 2;
    sculptureRoot.add(midRingMesh);

    // 5. Electric Cobalt Hairline Ring
    const innerRingGeo = new THREE.TorusGeometry(1.2, 0.014, 14, 64);
    const cobaltMetalMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.84,
      roughness: 0.22,
      envMapIntensity: 1.3,
    });
    const innerRingMesh = new THREE.Mesh(innerRingGeo, cobaltMetalMat);
    innerRingMesh.rotation.set(Math.PI * 0.44, -Math.PI * 0.26, 0);
    innerRingMesh.renderOrder = 2;
    sculptureRoot.add(innerRingMesh);

    // 6-9. Four Orbiting Faceted Refractive Glass Satellites
    const satelliteGeo = new THREE.OctahedronGeometry(0.115, 0);
    const satelliteMatIce = new THREE.MeshPhysicalMaterial({
      color: 0xbfdbfe,
      metalness: 0.15,
      roughness: 0.12,
      transparent: true,
      opacity: 0.85,
      clearcoat: 1.0,
      envMapIntensity: 1.5,
    });
    const satelliteMatCobalt = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      metalness: 0.72,
      roughness: 0.16,
      clearcoat: 0.9,
      envMapIntensity: 1.4,
    });

    const satellites: {
      mesh: THREE.Mesh;
      phase: number;
      tilt: number;
      radiusScale: number;
    }[] = [];

    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(
        satelliteGeo,
        i % 2 === 0 ? satelliteMatIce : satelliteMatCobalt,
      );
      mesh.renderOrder = 5;
      sculptureRoot.add(mesh);
      satellites.push({
        mesh,
        phase: (i * Math.PI) / 2 + 0.4,
        tilt: (i % 2 === 0 ? 1 : -1) * (0.32 + i * 0.11),
        radiusScale: 0.92 + (i % 3) * 0.1,
      });
    }

    // Soft Ground Contact Shadow Disc
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.CircleGeometry(1.75, 48);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -2.05;
    scene.add(shadowMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth kinematic animation state (zero allocations inside loop)
    let elapsed = 0;
    let lastTime = performance.now();
    let currentRingScale = 1.0;
    let currentNodeRadius = 1.62;
    let currentCoreScale = 1.0;
    let currentRotX = 0.08;
    let currentRotY = 0;
    let frameId = 0;
    let disposed = false;

    const updatePose = (dt: number) => {
      const modeParams = getSculptureModeParams(modeRef.current);
      const scrollNorm = Math.min(1, Math.max(0, window.scrollY / 720));
      const scrollState = computeSculptureScrollState(scrollNorm);
      const pointerTarget = computeSculpturePointerTarget(
        pointerStateRef.current.normX,
        pointerStateRef.current.normY,
        pointerStateRef.current.hovering,
      );

      // Decay interactive pulse
      pulseRef.current = THREE.MathUtils.damp(pulseRef.current, 0, 3.8, dt);

      // Apply drag inertia
      const drag = dragStateRef.current;
      if (!drag.active) {
        drag.offsetRotY += drag.velY * dt * 60;
        drag.offsetRotX += drag.velX * dt * 60;
        drag.velX *= Math.pow(0.9, dt * 60);
        drag.velY *= Math.pow(0.9, dt * 60);
      }

      const spinRate =
        modeParams.spinMultiplier * (1 + pointerTarget.proximityBoost * 0.45);
      elapsed += dt * spinRate;

      const targetRingExpansion =
        modeParams.ringExpansion * scrollState.scrollExpansion +
        pulseRef.current * 0.08;
      currentRingScale = THREE.MathUtils.damp(
        currentRingScale,
        targetRingExpansion,
        4.5,
        dt,
      );
      currentNodeRadius = THREE.MathUtils.damp(
        currentNodeRadius,
        modeParams.nodeOrbitRadius * scrollState.scrollExpansion,
        4.5,
        dt,
      );
      currentCoreScale = THREE.MathUtils.damp(
        currentCoreScale,
        modeParams.coreScale + pointerTarget.proximityBoost * 0.06,
        5.0,
        dt,
      );

      const desiredRotX =
        modeParams.tiltBiasX + pointerTarget.targetRotX + drag.offsetRotX;
      const desiredRotY =
        pointerTarget.targetRotY +
        scrollState.scrollRotationY +
        drag.offsetRotY;

      currentRotX = THREE.MathUtils.damp(currentRotX, desiredRotX, 4.2, dt);
      currentRotY = THREE.MathUtils.damp(currentRotY, desiredRotY, 4.2, dt);

      // Gentle studio float & elevation on scroll
      const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.85) * 0.11;
      sculptureRoot.position.y = floatY + scrollState.scrollElevationY;
      sculptureRoot.rotation.x = currentRotX;
      sculptureRoot.rotation.y = currentRotY;

      // Component-level harmonic motion
      ribbonMesh.rotation.y = elapsed * 0.26;
      ribbonMesh.rotation.z = elapsed * 0.14;

      coreMesh.rotation.y = -elapsed * 0.55;
      coreMesh.rotation.x = elapsed * 0.32;
      coreMesh.scale.setScalar(currentCoreScale);

      outerRingMesh.scale.setScalar(currentRingScale);
      outerRingMesh.rotation.z = elapsed * 0.18;

      midRingMesh.scale.setScalar(currentRingScale * 0.98);
      midRingMesh.rotation.z = -elapsed * 0.25;

      innerRingMesh.scale.setScalar(currentRingScale * 0.96);
      innerRingMesh.rotation.x = Math.PI * 0.44 + elapsed * 0.22;

      for (let i = 0; i < satellites.length; i++) {
        const sat = satellites[i];
        const angle = elapsed * (0.42 + i * 0.07) + sat.phase;
        const r = currentNodeRadius * sat.radiusScale;
        _tmpVec.set(
          Math.cos(angle) * r,
          Math.sin(angle * 1.15) * r * Math.sin(sat.tilt),
          Math.sin(angle) * r * Math.cos(sat.tilt),
        );
        sat.mesh.position.copy(_tmpVec);
        sat.mesh.rotation.y = angle * 1.4;
        sat.mesh.rotation.x = angle * 0.9;
      }

      // Softly breathe shadow scale with floating height
      const shadowScale = 1 - floatY * 0.35;
      shadowMesh.scale.setScalar(shadowScale);
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!('fenceSync' in gl)) {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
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
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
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

    // Resize observer
    const handleResize = () => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 280);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // WebGL context loss safety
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

    // Global pointer tracking for subtle spatial response
    const handleWindowPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth * 0.5));
      const ny = ((event.clientY - (rect.top + rect.height / 2)) / (window.innerHeight * 0.5));
      pointerStateRef.current.normX = nx;
      pointerStateRef.current.normY = ny;

      if (dragStateRef.current.active) {
        const dx = event.clientX - dragStateRef.current.lastX;
        const dy = event.clientY - dragStateRef.current.lastY;
        dragStateRef.current.lastX = event.clientX;
        dragStateRef.current.lastY = event.clientY;
        dragStateRef.current.offsetRotY += dx * 0.0085;
        dragStateRef.current.offsetRotX += dy * 0.0065;
        dragStateRef.current.velY = dx * 0.0022;
        dragStateRef.current.velX = dy * 0.0016;
        if (prefersReducedMotion) renderOnce();
      }
    };

    const handleWindowPointerUp = () => {
      if (dragStateRef.current.active) {
        dragStateRef.current.active = false;
        setIsDragging(false);
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', handleWindowPointerUp, { passive: true });

    return () => {
      disposed = true;
      renderOnceRef.current = null;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      ribbonGeo.dispose();
      glassMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      outerRingGeo.dispose();
      frostedGlassMat.dispose();
      midRingGeo.dispose();
      platinumMat.dispose();
      innerRingGeo.dispose();
      cobaltMetalMat.dispose();
      satelliteGeo.dispose();
      satelliteMatIce.dispose();
      satelliteMatCobalt.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleResetView = () => {
    dragStateRef.current.offsetRotX = 0;
    dragStateRef.current.offsetRotY = 0;
    dragStateRef.current.velX = 0;
    dragStateRef.current.velY = 0;
    pulseRef.current = 1;
    onModeChange('sculptural');
    renderOnceRef.current?.();
  };

  if (webglUnavailable) {
    return (
      <div className="glass-info relative h-[380px] sm:h-[460px] lg:h-[520px] w-full overflow-hidden rounded-3xl p-2.5">
        <div className="relative h-full w-full overflow-hidden rounded-[18px]">
          <ArtImage
            src={PERSONAL_CONFIG.heroFallbackImage}
            alt={PERSONAL_CONFIG.heroFallbackAlt}
            fallbackTitle="Haani Faad — Spatial Glass Study"
            priority
            className="h-full w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="hero-3d-stage"
      data-sculpture-mode={mode}
      className="relative flex w-full flex-col items-center"
    >
      {/* Ambient radial light studio halo behind the floating 3D sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#2563EB]/[0.12] via-[#93C5FD]/[0.16] to-[#818CF8]/[0.1] blur-3xl"
      />

      {/* Dedicated isolated WebGL canvas container (zero sibling HUD blur over canvas) */}
      <div
        ref={mountRef}
        role="img"
        aria-label="Interactive 3D translucent abstract glass sculpture responding to cursor movement, drag rotation, and scroll"
        data-cursor-label={isDragging ? 'Spin' : 'Drag'}
        onPointerEnter={() => {
          pointerStateRef.current.hovering = true;
        }}
        onPointerLeave={() => {
          pointerStateRef.current.hovering = false;
        }}
        onPointerDown={(event) => {
          dragStateRef.current.active = true;
          dragStateRef.current.lastX = event.clientX;
          dragStateRef.current.lastY = event.clientY;
          setIsDragging(true);
        }}
        className={`relative z-10 h-[360px] sm:h-[440px] lg:h-[500px] w-full select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      />

      {/* Unified Compact Studio Dock BELOW the 3D viewport (zero occlusion, no backdrop-filter over WebGL) */}
      <div className="relative z-20 -mt-3 flex flex-wrap items-center justify-center gap-2 studio-dock-surface rounded-2xl px-2.5 py-2">
        <div
          role="group"
          aria-label="3D glass sculpture studio mode"
          className="flex items-center gap-1"
        >
          {SCULPTURE_MODES.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onModeChange(item.id)}
                aria-pressed={active}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B1324] text-white'
                    : 'text-slate-600 hover:bg-[#0B1324]/[0.05] hover:text-[#0B1324]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="hidden sm:inline-block h-4 w-px bg-[#0B1324]/10"
        />

        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset 3D sculpture view"
          className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-[#0B1324]/[0.05] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <p className="mt-2.5 text-xs text-slate-500">
        Drag sculpture to inspect · Scroll to unfold
      </p>
    </div>
  );
}
