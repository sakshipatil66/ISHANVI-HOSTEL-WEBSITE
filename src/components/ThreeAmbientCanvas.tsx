import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';

interface ThreeAmbientCanvasProps {
  /** Number of golden dust bokeh particles (kept lightweight by default). */
  particleCount?: number;
  /** Render subtle floating gold architectural horizon rings in Z-depth. */
  showArchitecturalRings?: boolean;
  /** Opacity multiplier applied to the WebGL canvas container. */
  className?: string;
}

function detectSoftwareWebGL(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
  } catch {
    return false;
  }
}

function createBokehTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(255, 244, 214, 0.95)');
  grad.addColorStop(0.28, 'rgba(223, 183, 108, 0.7)');
  grad.addColorStop(0.65, 'rgba(197, 160, 89, 0.16)');
  grad.addColorStop(1, 'rgba(197, 160, 89, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Lightweight Three.js atmospheric depth canvas for dark emerald hospitality scenes.
 * Renders soft drifting champagne-gold bokeh particles and delicate architectural
 * perspective rings with damped desktop pointer parallax.
 *
 * Performance & safety:
 * - Completely skipped under `prefers-reduced-motion` and on coarse-pointer/mobile screens.
 * - Detects software WebGL and paces frames gently with fenceSync/setTimeout.
 * - Pauses rendering when the tab is hidden and disposes all GPU resources on unmount.
 */
export const ThreeAmbientCanvas: React.FC<ThreeAmbientCanvasProps> = ({
  particleCount = 54,
  showArchitecturalRings = true,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const container = mountRef.current;
    if (!container || prefersReduced || typeof window === 'undefined') return;

    // Skip WebGL on mobile / coarse-pointer devices to preserve battery and FPS.
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    const isSmall = window.innerWidth < 768;
    if (isCoarse || isSmall) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
        depth: false,
        stencil: false,
      });
    } catch {
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL(gl);
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 40);
    camera.position.set(0, 0, 8.5);

    // Subtle atmospheric lighting for depth accent meshes
    const ambientLight = new THREE.AmbientLight(0xfff3d6, 0.7);
    scene.add(ambientLight);
    const warmLight = new THREE.DirectionalLight(0xdfb76c, 1.1);
    warmLight.position.set(3, 4, 6);
    scene.add(warmLight);

    // Soft golden bokeh dust particles
    const count = isSoftwareGl ? Math.min(28, particleCount) : particleCount;
    const positions = new Float32Array(count * 3);
    const driftSeeds = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 14;
      positions[i3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i3 + 2] = (Math.random() - 0.5) * 6 - 1;

      driftSeeds[i3] = 0.08 + Math.random() * 0.16; // upward speed
      driftSeeds[i3 + 1] = Math.random() * Math.PI * 2; // sway phase
      driftSeeds[i3 + 2] = 0.18 + Math.random() * 0.35; // sway amp
    }

    const particleGeo = new THREE.BufferGeometry();
    const positionAttr = new THREE.BufferAttribute(positions, 3);
    particleGeo.setAttribute('position', positionAttr);

    const bokehTexture = createBokehTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.24,
      map: bokehTexture ?? undefined,
      color: 0xdfb76c,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Delicate architectural depth rings (echoing the ISHANVI circular sun motif)
    const disposables: Array<{ dispose: () => void }> = [particleGeo, particleMat];
    if (bokehTexture) disposables.push(bokehTexture);

    const ringsGroup = new THREE.Group();
    if (showArchitecturalRings) {
      const outerGeo = new THREE.TorusGeometry(3.2, 0.012, 8, 96);
      const innerGeo = new THREE.TorusGeometry(2.15, 0.009, 8, 84);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xdfb76c,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      });
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xfff3d6,
        transparent: true,
        opacity: 0.09,
        depthWrite: false,
      });

      const outerRing = new THREE.Mesh(outerGeo, ringMat);
      outerRing.position.set(2.8, 0.2, -3.2);
      outerRing.rotation.set(0.32, -0.45, 0.1);

      const innerRing = new THREE.Mesh(innerGeo, innerMat);
      innerRing.position.set(2.8, 0.2, -2.5);
      innerRing.rotation.set(-0.22, -0.25, 0.4);

      ringsGroup.add(outerRing, innerRing);
      scene.add(ringsGroup);
      disposables.push(outerGeo, innerGeo, ringMat, innerMat);
    }

    // Damped pointer parallax state (zero allocations per frame)
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let disposed = false;
    let isHidden = document.hidden;
    let rafId: number | null = null;
    let timerId: number | null = null;
    let activeSync: WebGLSync | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      targetX = nx * 0.42;
      targetY = -ny * 0.26;
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !disposed) {
        lastTime = performance.now();
        scheduleNext();
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed || !renderer) return;
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width < 1 || rect.height < 1) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    });
    resizeObserver.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    const scheduleNext = () => {
      if (disposed || isHidden) return;
      if (isSoftwareGl && gl instanceof WebGL2RenderingContext) {
        if (activeSync) {
          gl.deleteSync(activeSync);
          activeSync = null;
        }
        activeSync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        timerId = window.setTimeout(() => {
          timerId = null;
          if (!disposed && !isHidden) tick();
        }, 80);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (disposed || isHidden || !renderer) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      elapsed += dt;

      // Damped camera parallax
      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;
      camera.position.x = currentX;
      camera.position.y = currentY;
      camera.lookAt(0, 0, -2);

      // Update floating golden dust particles
      const arr = positionAttr.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const speed = driftSeeds[i3];
        const phase = driftSeeds[i3 + 1];
        const amp = driftSeeds[i3 + 2];

        arr[i3 + 1] += speed * dt;
        arr[i3] += Math.sin(elapsed * 0.45 + phase) * amp * dt * 0.35;

        if (arr[i3 + 1] > 4.2) {
          arr[i3 + 1] = -4.2;
        }
      }
      positionAttr.needsUpdate = true;

      if (showArchitecturalRings) {
        ringsGroup.rotation.z = elapsed * 0.035;
        ringsGroup.position.y = Math.sin(elapsed * 0.25) * 0.14;
      }

      renderer.render(scene, camera);
      scheduleNext();
    };

    tick();

    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (timerId !== null) window.clearTimeout(timerId);
      if (activeSync && gl instanceof WebGL2RenderingContext) {
        gl.deleteSync(activeSync);
        activeSync = null;
      }
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      disposables.forEach((item) => item.dispose());
      renderer?.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [particleCount, showArchitecturalRings, prefersReduced]);

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none select-none overflow-hidden ${className}`}
    />
  );
};
