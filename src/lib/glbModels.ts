import type { Bilingual, PastelTone } from '../data/site';

export type HardwareModelId =
  | 'server-rack'
  | 'network-switch'
  | 'dgx-cluster'
  | 'split-keyboard';

export interface HardwareModelAsset {
  id: HardwareModelId;
  glbUrl: string;
  previewPngUrl: string;
  tone: PastelTone;
  label: Bilingual;
  caption: Bilingual;
  initialRotX: number;
  initialRotY: number;
  cameraZ: number;
}

export const HARDWARE_MODELS: Record<HardwareModelId, HardwareModelAsset> = {
  'server-rack': {
    id: 'server-rack',
    glbUrl: '/models/server-rack.glb',
    previewPngUrl: '/models/server-rack.png',
    tone: 'sky',
    label: { en: '12U HA Server Rack', es: 'Rack 12U Alta Disponibilidad' },
    caption: { en: 'Proxmox VE · VMware ESXi · NVMe Bays', es: 'Proxmox VE · VMware ESXi · Bahías NVMe' },
    initialRotX: 0.22,
    initialRotY: -0.58,
    cameraZ: 4.3,
  },
  'network-switch': {
    id: 'network-switch',
    glbUrl: '/models/network-switch.glb',
    previewPngUrl: '/models/network-switch.png',
    tone: 'peach',
    label: { en: 'Network & Perimeter Security', es: 'Red Core y Seguridad Perimetral' },
    caption: {
      en: '1U Core Switch · Firewall Shield · Isolated VLANs',
      es: 'Switch 1U · Firewall Perimetral · VLANs Aisladas',
    },
    initialRotX: 0.24,
    initialRotY: -0.42,
    cameraZ: 4.15,
  },
  'dgx-cluster': {
    id: 'dgx-cluster',
    glbUrl: '/models/dgx-cluster.glb',
    previewPngUrl: '/models/dgx-cluster.png',
    tone: 'mint',
    label: { en: '6× NVIDIA DGX Spark Cluster', es: 'Clúster 6× NVIDIA DGX Spark' },
    caption: { en: '768 GB Unified · 100GbE QSFP28 Optical', es: '768 GB Unificados · Fibra 100GbE QSFP28' },
    initialRotX: 0.28,
    initialRotY: -0.52,
    cameraZ: 4.2,
  },
  'split-keyboard': {
    id: 'split-keyboard',
    glbUrl: '/models/split-keyboard.glb',
    previewPngUrl: '/models/split-keyboard.png',
    tone: 'peach',
    label: { en: 'RP2040 / QMK Split Keyboard', es: 'Teclado Split RP2040 / QMK' },
    caption: { en: '36 Sculpted Keys · OLED · TRRS Link', es: '36 Teclas Esculpidas · OLED · Enlace TRRS' },
    initialRotX: 0.56,
    initialRotY: -0.18,
    cameraZ: 3.9,
  },
};
