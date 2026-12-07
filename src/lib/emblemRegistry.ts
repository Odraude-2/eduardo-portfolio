import type { PastelTone } from '../data/site';
import type { TechBrandId } from '../components/TechLogo';
import type { HardwareModelId } from './glbModels';

export type EmblemShape = 'rack' | 'shield' | 'chip' | 'hex' | 'tile' | 'keycap';

export interface EmblemPhysics {
  dragX: number;
  dragY: number;
  velX: number;
  velY: number;
  hoverX: number;
  hoverY: number;
  hoverBoost: number;
  isDragging: boolean;
  movedDist: number;
  lastClientX: number;
  lastClientY: number;
}

export interface EmblemRegistration {
  id: string;
  el: HTMLElement;
  plaqueEl: HTMLElement | null;
  brand: TechBrandId;
  tone: PastelTone;
  shape: EmblemShape;
  physics: EmblemPhysics;
  rotX: number; // radians
  rotY: number; // radians
  rotZ: number; // radians
  hoverBoost: number; // 0..1
  visible: boolean;
}

export interface ModelPhysics {
  dragX: number;
  dragY: number;
  velX: number;
  velY: number;
  hoverBoost: number;
  isDragging: boolean;
  movedDist: number;
  lastX: number;
  lastY: number;
  ambient: number;
  currentZoom: number;
  targetRotX: number | null;
  targetRotY: number | null;
  targetZoom: number;
}

export interface ModelRegistration {
  id: string;
  el: HTMLElement;
  modelId: HardwareModelId;
  tone: PastelTone;
  initialRotX: number;
  initialRotY: number;
  physics: ModelPhysics;
  rotX: number; // radians
  rotY: number; // radians
  zoom: number; // camera multiplier
  hoverBoost: number; // 0..1
  wireframe: boolean;
  frameless?: boolean;
  visible: boolean;
  onLoaded?: () => void;
}

/**
 * Centralized 3D registry + single consolidated rAF physics scheduler with IntersectionObserver.
 * Eliminates ~20 individual component rAF loops and pauses all off-screen math automatically!
 */
class EmblemRegistry {
  private items = new Map<string, EmblemRegistration>();
  private models = new Map<string, ModelRegistration>();
  private elToId = new WeakMap<Element, { kind: 'emblem' | 'model'; id: string }>();
  private observer: IntersectionObserver | null = null;
  private rafId: number | null = null;
  private lastNow = 0;
  private webglActive = false;
  private listeners = new Set<(active: boolean) => void>();

  private ensureObserver() {
    if (this.observer || typeof IntersectionObserver === 'undefined') return;
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const meta = this.elToId.get(entry.target);
          if (!meta) continue;
          if (meta.kind === 'emblem') {
            const item = this.items.get(meta.id);
            if (item) item.visible = entry.isIntersecting;
          } else {
            const mod = this.models.get(meta.id);
            if (mod) mod.visible = entry.isIntersecting;
          }
        }
      },
      { rootMargin: '140px 0px' }
    );
  }

  private ensureLoop() {
    if (this.rafId !== null || typeof window === 'undefined') return;
    this.lastNow = performance.now();
    const tick = (now: number) => {
      if (this.items.size === 0 && this.models.size === 0) {
        this.rafId = null;
        return;
      }
      this.rafId = requestAnimationFrame(tick);
      if (document.hidden) {
        this.lastNow = now;
        return;
      }

      const dt = Math.min(0.05, (now - this.lastNow) / 1000);
      this.lastNow = now;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Update visible emblems
      for (const reg of this.items.values()) {
        if (!reg.visible) continue;
        const p = reg.physics;
        const sry = parseFloat(reg.el.dataset.scrollRy || '0') || 0;
        const srx = parseFloat(reg.el.dataset.scrollRx || '0') || 0;
        const srz = parseFloat(reg.el.dataset.scrollRz || '0') || 0;

        if (!p.isDragging) {
          p.velX *= 0.92;
          p.velY *= 0.92;
          p.dragX += p.velX;
          p.dragY += p.velY;
          p.dragX *= 0.94;
        }

        const targetBoost = p.isDragging || Math.abs(p.hoverX) > 0.1 || Math.abs(p.hoverY) > 0.1 ? 1 : 0;
        p.hoverBoost += (targetBoost - p.hoverBoost) * 0.12;

        const totalYDeg = reduced ? 0 : sry + p.dragY + p.hoverY;
        const totalXDeg = reduced ? 0 : srx + p.dragX + p.hoverX;
        const totalZDeg = reduced ? 0 : srz;

        reg.rotY = (totalYDeg * Math.PI) / 180;
        reg.rotX = (-totalXDeg * Math.PI) / 180;
        reg.rotZ = (totalZDeg * Math.PI) / 180;
        reg.hoverBoost = p.hoverBoost;

        if (!this.webglActive && reg.plaqueEl) {
          reg.plaqueEl.style.transform = `rotateY(${totalYDeg.toFixed(2)}deg) rotateX(${totalXDeg.toFixed(
            2
          )}deg) rotateZ(${totalZDeg.toFixed(2)}deg)`;
        }
      }

      // 2. Update visible hardware .glb models
      for (const reg of this.models.values()) {
        if (!reg.visible) continue;
        const p = reg.physics;
        if (!reduced) p.ambient += dt * 0.24;

        const scrollRad = ((parseFloat(reg.el.dataset.scrollModelRy || '0') || 0) * Math.PI) / 180;

        if (!p.isDragging) {
          if (p.targetRotX !== null && p.targetRotY !== null) {
            // Smooth hotspot camera-focus lerp
            const desiredDragX = p.targetRotX - reg.initialRotX;
            const desiredDragY = p.targetRotY - reg.initialRotY - scrollRad;
            p.dragX += (desiredDragX - p.dragX) * 0.1;
            p.dragY += (desiredDragY - p.dragY) * 0.1;
            p.velX = 0;
            p.velY = 0;
          } else {
            p.velX *= 0.92;
            p.velY *= 0.92;
            p.dragX = Math.max(-0.85, Math.min(0.85, p.dragX + p.velX));
            p.dragY += p.velY;
          }
        }

        p.currentZoom += (p.targetZoom - p.currentZoom) * 0.1;

        const idleSway = p.isDragging || p.targetRotX !== null || reduced ? 0 : Math.sin(p.ambient) * 0.16;
        reg.rotX = reg.initialRotX + p.dragX;
        reg.rotY = reg.initialRotY + p.dragY + scrollRad + idleSway;
        reg.zoom = p.currentZoom;
        reg.hoverBoost = p.hoverBoost;
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }

  register(reg: EmblemRegistration) {
    this.items.set(reg.id, reg);
    this.elToId.set(reg.el, { kind: 'emblem', id: reg.id });
    this.ensureObserver();
    this.observer?.observe(reg.el);
    this.ensureLoop();
  }

  unregister(id: string) {
    const existing = this.items.get(id);
    if (existing) {
      this.observer?.unobserve(existing.el);
      this.items.delete(id);
    }
  }

  getAll(): IterableIterator<EmblemRegistration> {
    return this.items.values();
  }

  registerModel(reg: ModelRegistration) {
    this.models.set(reg.id, reg);
    this.elToId.set(reg.el, { kind: 'model', id: reg.id });
    this.ensureObserver();
    this.observer?.observe(reg.el);
    this.ensureLoop();
  }

  unregisterModel(id: string) {
    const existing = this.models.get(id);
    if (existing) {
      this.observer?.unobserve(existing.el);
      this.models.delete(id);
    }
  }

  getAllModels(): IterableIterator<ModelRegistration> {
    return this.models.values();
  }

  setWebGLActive(active: boolean) {
    if (this.webglActive === active) return;
    this.webglActive = active;
    this.listeners.forEach((cb) => cb(active));
  }

  isWebGLActive(): boolean {
    return this.webglActive;
  }

  subscribeWebGL(cb: (active: boolean) => void): () => void {
    this.listeners.add(cb);
    cb(this.webglActive);
    return () => {
      this.listeners.delete(cb);
    };
  }
}

export const emblemRegistry = new EmblemRegistry();
