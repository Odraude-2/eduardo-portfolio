import type { PastelTone } from '../data/site';
import type { TechBrandId } from '../components/TechLogo';
import type { HardwareModelId } from './glbModels';

export type EmblemShape = 'rack' | 'shield' | 'chip' | 'hex' | 'tile' | 'keycap';

export interface EmblemRegistration {
  id: string;
  el: HTMLElement;
  brand: TechBrandId;
  tone: PastelTone;
  shape: EmblemShape;
  rotX: number; // radians
  rotY: number; // radians
  rotZ: number; // radians
  hoverBoost: number; // 0..1
}

export interface ModelRegistration {
  id: string;
  el: HTMLElement;
  modelId: HardwareModelId;
  tone: PastelTone;
  rotX: number; // radians
  rotY: number; // radians
  hoverBoost: number; // 0..1
  onLoaded?: () => void;
}

class EmblemRegistry {
  private items = new Map<string, EmblemRegistration>();
  private models = new Map<string, ModelRegistration>();
  private webglActive = false;
  private listeners = new Set<(active: boolean) => void>();

  register(reg: EmblemRegistration) {
    this.items.set(reg.id, reg);
  }

  unregister(id: string) {
    this.items.delete(id);
  }

  getAll(): IterableIterator<EmblemRegistration> {
    return this.items.values();
  }

  registerModel(reg: ModelRegistration) {
    this.models.set(reg.id, reg);
  }

  unregisterModel(id: string) {
    this.models.delete(id);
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
