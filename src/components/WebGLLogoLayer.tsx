import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { emblemRegistry, type EmblemShape, type ModelRegistration } from '../lib/emblemRegistry';
import { HARDWARE_MODELS, type HardwareModelId } from '../lib/glbModels';
import { getBrandSvgPath, type TechBrandId } from './TechLogo';
import { getThemePreset, type ThemeId } from '../data/themes';
import type { PastelTone } from '../data/site';

interface WebGLLogoLayerProps {
  themeId: ThemeId;
  suspended?: boolean;
}

export type WebGLTier = 'high' | 'eco' | 'none';

/**
 * Adaptive WebGL capability probe:
 * - 'high': dedicated/hardware GPU with full DPR & antialias.
 * - 'eco': integrated or battery-saving GPU (DPR 1, 30fps cap) when hardware caveat flags.
 * - 'none': headless software rasterizers (llvmpipe/SwiftShader) -> graceful CSS/PNG fallback, 0 errors.
 */
export function probeAdaptiveWebGL(): WebGLTier {
  try {
    const c = document.createElement('canvas');
    const fast =
      c.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      c.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    if (fast) {
      const ext = fast.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
      return 'high';
    }

    const fallback =
      c.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      c.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    if (!fallback) return 'none';

    const dbg = fallback.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = dbg
      ? String(fallback.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '').toLowerCase()
      : '';
    const ext = fallback.getExtension('WEBGL_lose_context');
    if (ext) ext.loseContext();

    if (
      !rendererStr ||
      rendererStr.includes('llvmpipe') ||
      rendererStr.includes('swiftshader') ||
      rendererStr.includes('software') ||
      rendererStr.includes('mesa offscreen')
    ) {
      return 'none';
    }
    return 'eco';
  } catch {
    return 'none';
  }
}

const LIGHT_TONES: Record<PastelTone, { base: string; ink: string; chassis: string; led: string }> = {
  sky: { base: '#CBE0FA', ink: '#1D457C', chassis: '#F1EFEA', led: '#255392' },
  mint: { base: '#C6E8D4', ink: '#165236', chassis: '#EEF4F0', led: '#1B6B46' },
  peach: { base: '#F7D4C0', ink: '#7F3416', chassis: '#F6F0EB', led: '#C45326' },
  butter: { base: '#F5E6AF', ink: '#644A0B', chassis: '#F5F2E8', led: '#9C7311' },
};

const DARK_TONES: Record<PastelTone, { base: string; ink: string; chassis: string; led: string }> = {
  sky: { base: '#2B405C', ink: '#B9D8FA', chassis: '#242A35', led: '#8CC0FA' },
  mint: { base: '#214537', ink: '#B4E6CE', chassis: '#212B29', led: '#7CE0B4' },
  peach: { base: '#4E3126', ink: '#F6CDB9', chassis: '#2C2625', led: '#F4AE8C' },
  butter: { base: '#4A3F20', ink: '#F5E6B0', chassis: '#2A2822', led: '#F4DC82' },
};

function createBaseShape(kind: EmblemShape): THREE.Shape {
  const s = new THREE.Shape();
  if (kind === 'shield') {
    const r = 1.04;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    return s;
  }
  if (kind === 'hex') {
    const r = 1.06;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    return s;
  }

  const w = kind === 'rack' ? 1.06 : 0.96;
  const h = kind === 'rack' ? 0.88 : 0.96;
  const r = kind === 'chip' ? 0.14 : kind === 'keycap' ? 0.34 : 0.24;

  s.moveTo(-w + r, -h);
  s.lineTo(w - r, -h);
  s.quadraticCurveTo(w, -h, w, -h + r);
  s.lineTo(w, h - r);
  s.quadraticCurveTo(w, h, w - r, h);
  s.lineTo(-w + r, h);
  s.quadraticCurveTo(-w, h, -w, h - r);
  s.lineTo(-w, -h + r);
  s.quadraticCurveTo(-w, -h, -w + r, -h);
  return s;
}

function createExtrudedSvgLogo(svgPath: string): THREE.BufferGeometry[] {
  const loader = new SVGLoader();
  const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#000000" fill-rule="evenodd" d="${svgPath}" /></svg>`;
  const parsed = loader.parse(svgMarkup);
  const geos: THREE.BufferGeometry[] = [];

  for (const path of parsed.paths) {
    const shapes = SVGLoader.createShapes(path);
    for (const shape of shapes) {
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 1.8,
        bevelEnabled: true,
        bevelThickness: 0.22,
        bevelSize: 0.12,
        bevelSegments: 2,
        curveSegments: 10,
      });
      geo.translate(-12, -12, -0.9);
      geo.scale(0.056, 0.056, 0.056);
      geo.computeVertexNormals();
      geos.push(geo);
    }
  }
  return geos;
}

/**
 * Unified single-context WebGL multi-viewport scissor renderer with:
 * - Synthetic Studio IBL via PMREMGenerator + RoomEnvironment (0 kB external HDRI!)
 * - Adaptive GPU tier ('high' vs 'eco')
 * - Real beveled Three.js ExtrudeGeometry emblems + Blender 5.3 Draco .glb hardware models
 * - Live Theme Mixer PBR material sync + Blueprint/X-Ray wireframe mode + Hotspot zoom!
 */
export const WebGLLogoLayer: React.FC<WebGLLogoLayerProps> = ({ themeId, suspended = false }) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef(themeId);
  const suspendedRef = useRef(suspended);

  useEffect(() => {
    themeRef.current = themeId;
  }, [themeId]);
  useEffect(() => {
    suspendedRef.current = suspended;
  }, [suspended]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const tier = probeAdaptiveWebGL();
    if (tier === 'none') {
      emblemRegistry.setWebGLActive(false);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: tier === 'high',
        alpha: true,
        powerPreference: tier === 'high' ? 'high-performance' : 'low-power',
      });
    } catch {
      emblemRegistry.setWebGLActive(false);
      return;
    }

    const dpr = tier === 'high' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    renderer.setPixelRatio(dpr);
    const syncSize = () => {
      const w = Math.max(1, Math.round(host.clientWidth || window.innerWidth));
      const h = Math.max(1, Math.round(host.clientHeight || window.innerHeight));
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = `${w}px`;
      renderer.domElement.style.height = `${h}px`;
    };
    syncSize();
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setScissorTest(true);
    host.appendChild(renderer.domElement);
    emblemRegistry.setWebGLActive(true);

    // Zero-KB procedural Studio IBL Environment Map for Apple/Linear-grade bevel reflections!
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    const envMap = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    // -------------------------------------------------------------------------
    // PART 1: Extruded SVG Logo Emblem Cache
    // -------------------------------------------------------------------------
    const baseGeoCache = new Map<EmblemShape, THREE.ExtrudeGeometry>();
    const logoGeoCache = new Map<TechBrandId, THREE.BufferGeometry[]>();

    const getBaseGeo = (shape: EmblemShape) => {
      let g = baseGeoCache.get(shape);
      if (!g) {
        g = new THREE.ExtrudeGeometry(createBaseShape(shape), {
          depth: 0.24,
          bevelEnabled: true,
          bevelThickness: 0.08,
          bevelSize: 0.07,
          bevelSegments: 4,
          curveSegments: 16,
        });
        g.translate(0, 0, -0.12);
        g.computeVertexNormals();
        baseGeoCache.set(shape, g);
      }
      return g;
    };

    const getLogoGeos = (brand: TechBrandId) => {
      let geos = logoGeoCache.get(brand);
      if (!geos) {
        geos = createExtrudedSvgLogo(getBrandSvgPath(brand));
        logoGeoCache.set(brand, geos);
      }
      return geos;
    };

    interface EmblemSceneEntry {
      scene: THREE.Scene;
      rig: THREE.Group;
      baseMat: THREE.MeshPhysicalMaterial;
      logoMat: THREE.MeshPhysicalMaterial;
      keyLight: THREE.DirectionalLight;
    }
    const emblemScenes = new Map<string, EmblemSceneEntry>();

    const getEmblemScene = (id: string, brand: TechBrandId, shape: EmblemShape, tone: PastelTone) => {
      let entry = emblemScenes.get(id);
      if (!entry) {
        const scene = new THREE.Scene();
        scene.environment = envMap;
        scene.environmentIntensity = 0.65;
        scene.add(new THREE.HemisphereLight('#FFFFFF', '#98A2B3', 0.9));
        const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.45);
        keyLight.position.set(3.5, 4.5, 5.2);
        scene.add(keyLight);
        const rim = new THREE.DirectionalLight('#CBE0FA', 0.85);
        rim.position.set(-4.0, -2.5, 3.0);
        scene.add(rim);

        const rig = new THREE.Group();
        scene.add(rig);

        const isDark = getThemePreset(themeRef.current).isDark;
        const colors = (isDark ? DARK_TONES : LIGHT_TONES)[tone];

        const baseMat = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(colors.base),
          roughness: 0.28,
          metalness: 0.1,
          clearcoat: 0.36,
          clearcoatRoughness: 0.22,
        });
        rig.add(new THREE.Mesh(getBaseGeo(shape), baseMat));

        const logoMat = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(colors.ink),
          roughness: 0.22,
          metalness: 0.22,
          clearcoat: 0.5,
          clearcoatRoughness: 0.18,
          side: THREE.DoubleSide,
        });

        const logoGeos = getLogoGeos(brand);
        const frontGroup = new THREE.Group();
        frontGroup.position.z = 0.22;
        frontGroup.rotation.x = Math.PI;
        logoGeos.forEach((g) => frontGroup.add(new THREE.Mesh(g, logoMat)));
        rig.add(frontGroup);

        const backGroup = new THREE.Group();
        backGroup.position.z = -0.22;
        backGroup.rotation.z = Math.PI;
        logoGeos.forEach((g) => backGroup.add(new THREE.Mesh(g, logoMat)));
        rig.add(backGroup);

        entry = { scene, rig, baseMat, logoMat, keyLight };
        emblemScenes.set(id, entry);
      }
      return entry;
    };

    // -------------------------------------------------------------------------
    // PART 2: Real Blender Draco .glb Hardware Model Scenes (IBL + Blueprint X-Ray!)
    // -------------------------------------------------------------------------
    interface ModelSceneEntry {
      scene: THREE.Scene;
      rig: THREE.Group;
      keyLight: THREE.DirectionalLight;
      rimLight: THREE.DirectionalLight;
      loaded: boolean;
      loading: boolean;
      allMats: THREE.MeshStandardMaterial[];
      chassisMats: THREE.MeshStandardMaterial[];
      accentMats: THREE.MeshStandardMaterial[];
      ledMats: THREE.MeshStandardMaterial[];
    }
    const modelScenes = new Map<string, ModelSceneEntry>();
    let disposed = false;

    const ensureModelScene = (reg: ModelRegistration): ModelSceneEntry => {
      let entry = modelScenes.get(reg.id);
      if (!entry) {
        const scene = new THREE.Scene();
        scene.environment = envMap;
        scene.environmentIntensity = 0.78;
        scene.add(new THREE.HemisphereLight('#FFFDF8', '#8C96A8', 0.95));

        const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.55);
        keyLight.position.set(4.0, 5.2, 5.4);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight('#CBE0FA', 1.05);
        rimLight.position.set(-4.5, 2.2, -3.5);
        scene.add(rimLight);

        const fillLight = new THREE.DirectionalLight('#F7D4C0', 0.45);
        fillLight.position.set(-3.2, -2.5, 4.0);
        scene.add(fillLight);

        const rig = new THREE.Group();
        scene.add(rig);

        entry = {
          scene,
          rig,
          keyLight,
          rimLight,
          loaded: false,
          loading: true,
          allMats: [],
          chassisMats: [],
          accentMats: [],
          ledMats: [],
        };
        modelScenes.set(reg.id, entry);

        const asset = HARDWARE_MODELS[reg.modelId];
        gltfLoader.load(
          asset.glbUrl,
          (gltf) => {
            if (disposed || !entry) return;
            const root = gltf.scene;

            root.traverse((obj) => {
              if ((obj as THREE.Mesh).isMesh) {
                const mesh = obj as THREE.Mesh;
                const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                mats.forEach((m) => {
                  const std = m as THREE.MeshStandardMaterial;
                  if (!std) return;
                  if (!entry!.allMats.includes(std)) entry!.allMats.push(std);
                  if (!std.name) return;
                  if (std.name.startsWith('mat_chassis')) entry!.chassisMats.push(std);
                  else if (std.name.startsWith('mat_accent')) entry!.accentMats.push(std);
                  else if (std.name.startsWith('mat_led')) entry!.ledMats.push(std);
                });
              }
            });

            entry.rig.add(root);
            entry.loaded = true;
            entry.loading = false;
            reg.onLoaded?.();
          },
          undefined,
          () => {
            if (entry) entry.loading = false;
          }
        );
      }
      return entry;
    };

    const pointer = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointer.y = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const onResize = () => {
      syncSize();
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.visualViewport?.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let lastEcoFrame = 0;
    let lastW = 0;
    let lastH = 0;
    const renderLoop = (now: number) => {
      rafId = requestAnimationFrame(renderLoop);
      if (document.hidden) return;
      if (tier === 'eco' && now - lastEcoFrame < 33) return;
      lastEcoFrame = now;

      const hostRect = host.getBoundingClientRect();
      const winW = Math.max(1, Math.round(hostRect.width));
      const winH = Math.max(1, Math.round(hostRect.height));
      if (winW !== lastW || winH !== lastH) {
        lastW = winW;
        lastH = winH;
        renderer.setSize(winW, winH, false);
        renderer.domElement.style.width = `${winW}px`;
        renderer.domElement.style.height = `${winH}px`;
      }
      const preset = getThemePreset(themeRef.current);
      const isDark = preset.isDark;

      renderer.setScissorTest(false);
      renderer.clear();
      if (suspendedRef.current) return;

      renderer.setScissorTest(true);
      const headerEl = document.querySelector('header');
      const headerSafeTop = headerEl
        ? Math.max(0, Math.ceil(headerEl.getBoundingClientRect().bottom - hostRect.top))
        : 65;

      const setClippedBox = (rect: DOMRect, pad: number): boolean => {
        const relLeft = rect.left - hostRect.left;
        const relTop = rect.top - hostRect.top;
        const relRight = relLeft + rect.width;
        const relBottom = relTop + rect.height;
        if (
          rect.width <= 4 ||
          rect.height <= 4 ||
          relBottom <= headerSafeTop ||
          relTop >= winH ||
          relRight <= 0 ||
          relLeft >= winW
        ) {
          return false;
        }
        const vpLeft = Math.floor(relLeft - pad);
        const vpTop = Math.floor(relTop - pad);
        const vpW = Math.ceil(rect.width + pad * 2);
        const vpH = Math.ceil(rect.height + pad * 2);
        const vpBottomGl = winH - (vpTop + vpH);

        const scLeft = Math.max(0, vpLeft);
        const scRight = Math.min(winW, vpLeft + vpW);
        const scTop = Math.max(headerSafeTop, vpTop);
        const scBottom = Math.min(winH, vpTop + vpH);
        const scW = scRight - scLeft;
        const scH = scBottom - scTop;
        if (scW <= 0 || scH <= 0) return false;

        renderer.setViewport(vpLeft, vpBottomGl, vpW, vpH);
        renderer.setScissor(scLeft, winH - scBottom, scW, scH);
        camera.aspect = vpW / Math.max(1, vpH);
        camera.updateProjectionMatrix();
        return true;
      };

      // A) Render all visible 3D extruded brand emblems
      for (const reg of emblemRegistry.getAll()) {
        if (!reg.visible) continue;
        const rect = reg.el.getBoundingClientRect();
        if (!setClippedBox(rect, 18)) continue;

        camera.position.set(0, 0, 5.4);
        const entry = getEmblemScene(reg.id, reg.brand, reg.shape, reg.tone);
        const colors = (isDark ? DARK_TONES : LIGHT_TONES)[reg.tone];
        entry.baseMat.color.lerp(new THREE.Color(colors.base), 0.12);
        entry.logoMat.color.lerp(new THREE.Color(colors.ink), 0.12);
        entry.keyLight.position.set(pointer.x * 5.2 + 2.2, pointer.y * 4.5 + 3.2, 5.2);
        entry.rig.rotation.set(reg.rotX, reg.rotY, reg.rotZ);
        entry.rig.scale.setScalar(1.0 + reg.hoverBoost * 0.08);
        renderer.render(entry.scene, camera);
      }

      // B) Render all visible Blender Draco .glb industrial hardware models (IBL + Blueprint X-Ray!)
      for (const reg of emblemRegistry.getAllModels()) {
        if (!reg.visible) continue;
        const rect = reg.el.getBoundingClientRect();
        if (!setClippedBox(rect, reg.frameless ? 24 : 8)) continue;

        const asset = HARDWARE_MODELS[reg.modelId as HardwareModelId];
        camera.position.set(0, 0.12, asset.cameraZ * reg.zoom);

        const entry = ensureModelScene(reg);
        if (!entry.loaded) continue;

        const colors = (isDark ? DARK_TONES : LIGHT_TONES)[reg.tone];
        const targetChassis = new THREE.Color(colors.chassis);
        const targetAccent = new THREE.Color(colors.base);
        const targetLed = new THREE.Color(colors.led);

        entry.allMats.forEach((m) => {
          if (m.wireframe !== reg.wireframe) m.wireframe = reg.wireframe;
        });
        entry.chassisMats.forEach((m) => m.color.lerp(reg.wireframe ? targetLed : targetChassis, 0.1));
        entry.accentMats.forEach((m) => m.color.lerp(reg.wireframe ? targetLed : targetAccent, 0.1));
        entry.ledMats.forEach((m) => {
          m.color.lerp(targetLed, 0.12);
          if (m.emissive) m.emissive.lerp(targetLed, 0.12);
        });

        entry.keyLight.position.set(pointer.x * 5.0 + 3.0, pointer.y * 4.0 + 4.5, 5.2);
        entry.rimLight.color.lerp(new THREE.Color(isDark ? colors.led : preset.three.rimLightColor), 0.1);
        entry.rimLight.intensity = isDark ? 1.65 : 1.05;
        entry.scene.environmentIntensity = isDark ? 0.92 : 0.78;

        entry.rig.rotation.set(reg.rotX, reg.rotY, 0);
        entry.rig.scale.setScalar(1.0 + reg.hoverBoost * 0.05);
        renderer.render(entry.scene, camera);
      }
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
      emblemRegistry.setWebGLActive(false);

      envTarget.dispose();
      dracoLoader.dispose();
      baseGeoCache.forEach((g) => g.dispose());
      logoGeoCache.forEach((arr) => arr.forEach((g) => g.dispose()));
      emblemScenes.forEach((entry) => {
        entry.baseMat.dispose();
        entry.logoMat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="three-stage-layer fixed inset-0 z-[15] pointer-events-none select-none"
    />
  );
};
