import type { Bilingual, PastelTone } from '../data/site';

export type HardwareModelId =
  | 'server-rack'
  | 'network-switch'
  | 'dgx-cluster'
  | 'split-keyboard';

export interface ModelHotspot {
  id: string;
  label: Bilingual;
  spec: Bilingual;
  rotX: number;
  rotY: number;
  zoom: number; // multiplier on cameraZ (< 1 zooms closer)
}

export interface HardwareModelAsset {
  id: HardwareModelId;
  shortLabel: Bilingual;
  glbUrl: string;
  previewPngUrl: string;
  tone: PastelTone;
  label: Bilingual;
  caption: Bilingual;
  heroCallouts: { label: Bilingual; value: string }[];
  initialRotX: number;
  initialRotY: number;
  cameraZ: number;
  hotspots: ModelHotspot[];
}

export const HARDWARE_MODELS: Record<HardwareModelId, HardwareModelAsset> = {
  'server-rack': {
    id: 'server-rack',
    shortLabel: { en: 'Rack 12U', es: 'Rack 12U' },
    glbUrl: '/models/server-rack.glb',
    previewPngUrl: '/models/server-rack.png',
    tone: 'sky',
    label: { en: '12U HA Server Rack', es: 'Rack 12U Alta Disponibilidad' },
    caption: { en: 'Proxmox VE · VMware ESXi · NVMe Bays', es: 'Proxmox VE · VMware ESXi · Bahías NVMe' },
    heroCallouts: [
      { label: { en: 'Production', es: 'Producción' }, value: 'Hospital 24/7 HA' },
      { label: { en: 'Hypervisors', es: 'Hipervisores' }, value: 'Proxmox VE · ESXi · PBS' },
      { label: { en: 'Health IT', es: 'Health IT' }, value: 'AD · HL7 · Full-Stack' },
    ],
    initialRotX: 0.22,
    initialRotY: -0.58,
    cameraZ: 4.3,
    hotspots: [
      {
        id: 'nvme',
        label: { en: 'NVMe Bays', es: 'Bahías NVMe' },
        spec: { en: 'Hot-swap NVMe drive trays with ZFS snapshots & PBS deduplicated replication.', es: 'Bahías NVMe hot-swap con snapshots ZFS y replicación deduplicada en PBS.' },
        rotX: 0.14,
        rotY: -0.18,
        zoom: 0.84,
      },
      {
        id: 'nodes',
        label: { en: 'HA Blades', es: 'Nodos HA' },
        spec: { en: 'Stacked 2U Proxmox VE & VMware ESXi hosts running hospital production workloads.', es: 'Nodos 2U Proxmox VE y VMware ESXi ejecutando servicios hospitalarios críticos.' },
        rotX: 0.26,
        rotY: -0.78,
        zoom: 0.88,
      },
      {
        id: 'thermals',
        label: { en: 'Top Airflow', es: 'Ventilación' },
        spec: { en: 'Monitored thermal telemetry collected via Telegraf & IPMI into Grafana.', es: 'Telemetría térmica supervisada por Telegraf e IPMI hacia Grafana.' },
        rotX: 0.62,
        rotY: -0.35,
        zoom: 0.9,
      },
    ],
  },
  'network-switch': {
    id: 'network-switch',
    shortLabel: { en: 'Core Net', es: 'Red Core' },
    glbUrl: '/models/network-switch.glb',
    previewPngUrl: '/models/network-switch.png',
    tone: 'peach',
    label: { en: 'Network & Perimeter Security', es: 'Red Core y Seguridad Perimetral' },
    caption: {
      en: '1U Core Switch · Firewall Shield · Isolated VLANs',
      es: 'Switch 1U · Firewall Perimetral · VLANs Aisladas',
    },
    heroCallouts: [
      { label: { en: 'Perimeter', es: 'Perímetro' }, value: 'WatchGuard + OPNsense' },
      { label: { en: 'Segmentation', es: 'Segmentación' }, value: 'Isolated L2/L3 VLANs' },
      { label: { en: 'Zero-Trust', es: 'Zero-Trust' }, value: 'WireGuard + CF Tunnels' },
    ],
    initialRotX: 0.24,
    initialRotY: -0.42,
    cameraZ: 4.15,
    hotspots: [
      {
        id: 'shield',
        label: { en: 'Firewall Shield', es: 'Escudo Firewall' },
        spec: { en: 'Hardened WatchGuard & OPNsense inspection gate isolating inter-VLAN traffic.', es: 'Políticas endurecidas en WatchGuard y OPNsense aislando tráfico entre VLANs.' },
        rotX: 0.16,
        rotY: -0.1,
        zoom: 0.82,
      },
      {
        id: 'sfp',
        label: { en: 'SFP+ Uplinks', es: 'Fibra SFP+' },
        spec: { en: '16× RJ45 access ports + 4× SFP+ fiber uplinks monitored via SNMP.', es: '16× puertos RJ45 + 4× uplinks de fibra SFP+ monitoreados por SNMP.' },
        rotX: 0.34,
        rotY: -0.68,
        zoom: 0.85,
      },
      {
        id: 'vlans',
        label: { en: 'Isolated VLANs', es: 'VLANs Aisladas' },
        spec: { en: 'Strict separation across Clinical HL7, Core Infra, and Facility BMS/IoT zones.', es: 'Separación estricta entre planos Clínico HL7, Infraestructura Core y BMS/IoT.' },
        rotX: 0.42,
        rotY: 0.34,
        zoom: 0.88,
      },
    ],
  },
  'dgx-cluster': {
    id: 'dgx-cluster',
    shortLabel: { en: 'DGX 6×', es: 'DGX 6×' },
    glbUrl: '/models/dgx-cluster.glb',
    previewPngUrl: '/models/dgx-cluster.png',
    tone: 'mint',
    label: { en: '6× NVIDIA DGX Spark Cluster', es: 'Clúster 6× NVIDIA DGX Spark' },
    caption: { en: '768 GB Unified · 100GbE QSFP28 Optical', es: '768 GB Unificados · Fibra 100GbE QSFP28' },
    heroCallouts: [
      { label: { en: 'Unified RAM', es: 'Memoria Unificada' }, value: '768 GB (6× 128 GB)' },
      { label: { en: 'Interconnect', es: 'Interconexión' }, value: '100GbE QSFP28 Fabric' },
      { label: { en: 'Runtime', es: 'Inferencia' }, value: 'vLLM · llama.cpp · Bifrost' },
    ],
    initialRotX: 0.28,
    initialRotY: -0.52,
    cameraZ: 4.2,
    hotspots: [
      {
        id: 'compute',
        label: { en: '6× Spark Nodes', es: '6× Nodos Spark' },
        spec: { en: 'Six 128 GB unified-memory nodes serving 400B+ local models & private RAG.', es: 'Seis nodos de 128 GB sirviendo modelos 400B+ locales y pipelines RAG privados.' },
        rotX: 0.22,
        rotY: -0.24,
        zoom: 0.84,
      },
      {
        id: 'qsfp',
        label: { en: '100GbE QSFP28', es: 'Fibra 100GbE' },
        spec: { en: 'Rear 100 Gbps optical interconnect tuned for distributed llama.cpp RPC & vLLM.', es: 'Interconexión óptica trasera a 100 Gbps optimizada para llama.cpp RPC y vLLM.' },
        rotX: 0.28,
        rotY: 2.55,
        zoom: 0.86,
      },
      {
        id: 'cooling',
        label: { en: 'Louver Intake', es: 'Flujo Frontal' },
        spec: { en: 'Front angled grilles keeping sustained speculative-decoding inference cool.', es: 'Rejillas frontales manteniendo estabilidad térmica bajo inferencia sostenida.' },
        rotX: 0.12,
        rotY: 0.44,
        zoom: 0.86,
      },
    ],
  },
  'split-keyboard': {
    id: 'split-keyboard',
    shortLabel: { en: 'Split QMK', es: 'Split QMK' },
    glbUrl: '/models/split-keyboard.glb',
    previewPngUrl: '/models/split-keyboard.png',
    tone: 'peach',
    label: { en: 'RP2040 / QMK Split Keyboard', es: 'Teclado Split RP2040 / QMK' },
    caption: { en: '36 Sculpted Keys · OLED · TRRS Link', es: '36 Teclas Esculpidas · OLED · Enlace TRRS' },
    heroCallouts: [
      { label: { en: 'Controller', es: 'Controlador' }, value: 'Dual RP2040 + QMK' },
      { label: { en: 'Ergonomics', es: 'Ergonomía' }, value: '36 Keys · 3 Layers' },
      { label: { en: 'Build', es: 'Ensamblaje' }, value: 'Hand-Soldered DIY' },
    ],
    initialRotX: 0.56,
    initialRotY: -0.18,
    cameraZ: 3.9,
    hotspots: [
      {
        id: 'rp2040',
        label: { en: 'RP2040 & OLED', es: 'RP2040 y OLED' },
        spec: { en: 'Exposed RP2040 microcontroller & live status OLED on inner column.', es: 'Microcontrolador RP2040 expuesto con pantalla OLED de capas y estado.' },
        rotX: 0.62,
        rotY: 0.1,
        zoom: 0.82,
      },
      {
        id: 'thumbs',
        label: { en: 'Thumb Cluster', es: 'Arco Pulgar' },
        spec: { en: '3-key ergonomic fan driving BASE / SYM / NAV layers without finger strain.', es: 'Abanico ergonómico de 3 teclas controlando capas BASE / SYM / NAV.' },
        rotX: 0.44,
        rotY: -0.35,
        zoom: 0.85,
      },
      {
        id: 'trrs',
        label: { en: 'TRRS Bridge', es: 'Enlace TRRS' },
        spec: { en: 'Full-duplex serial link synchronizing key matrix state between both halves.', es: 'Enlace serial sincronizando en tiempo real la matriz entre ambas mitades.' },
        rotX: 0.72,
        rotY: -0.05,
        zoom: 0.86,
      },
    ],
  },
};
