import type { TechBrandId } from '../components/TechLogo';
import type { HardwareModelId } from '../lib/glbModels';

export type Lang = 'en' | 'es';
export type Perspective = 'overview' | 'infra' | 'ai-dev';
export type PastelTone = 'sky' | 'mint' | 'peach' | 'butter';

export interface Bilingual<T = string> {
  en: T;
  es: T;
}

export interface SimpleDiagramNode {
  id: string;
  label: string;
  sub: Bilingual;
  tone: PastelTone;
  note: Bilingual;
}

export interface DiagramTrack {
  id: string;
  label: Bilingual;
  isolationNote?: Bilingual;
  bidirectional?: boolean;
  nodes: SimpleDiagramNode[];
}

export interface MilestoneItem {
  id: string;
  side: 'left' | 'right';
  tone: PastelTone;
  perspective: ('infra' | 'ai-dev')[];
  tag: Bilingual;
  periodOrScope: Bilingual;
  title: Bilingual;
  summary: Bilingual;
  specs: Bilingual<string[]>;
  featuredBrands: TechBrandId[];
  supportingBrands: TechBrandId[];
  hardwareModel?: HardwareModelId;
  stackTags: string[];
  caseStudyId?: string;
  opensThemeMixer?: boolean;
}

export interface CaseStudy {
  id: string;
  figureCode: string;
  tone: PastelTone;
  perspective: ('infra' | 'ai-dev')[];
  title: Bilingual;
  summary: Bilingual;
  tags: string[];
  diagramCaption: Bilingual;
  tracks: DiagramTrack[];
  drawer: {
    context: Bilingual;
    architecture: Bilingual;
    outcome: Bilingual;
    highlights: Bilingual<string[]>;
    hasClusterComparator?: boolean;
  };
}

export interface OpenSourceItem {
  id: string;
  name: string;
  role: Bilingual;
  tone: PastelTone;
  description: Bilingual;
  tags: string[];
  url: string;
  isInteractiveThemePicker?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: Bilingual;
  org: string;
  period: Bilingual;
  location: string;
  perspective: ('infra' | 'ai-dev')[];
  summary: Bilingual;
  bullets: Bilingual<string[]>;
}

export interface PillarItem {
  id: string;
  title: Bilingual;
  tone: PastelTone;
  perspective: ('infra' | 'ai-dev')[];
  purpose: Bilingual;
  stack: string[];
}

export const SITE_CONFIG = {
  brand: 'eduardo.',
  displayName: 'Eduardo',
  location: 'Santa Cruz, Bolivia',
  email: 'eduarrpp02@gmail.com',
  githubUrl: 'https://github.com/Odraude-2',
  linkedinUrl: 'https://www.linkedin.com/in/eduardo-castillo-vargas/',
  themePickerUrl: 'https://github.com/Odraude-2/omyzsh-theme-pickerv2',
  inputRemapperUrl: 'https://github.com/sezanzeb/input-remapper',
};

export const UI_COPY = {
  nav: {
    milestones: { en: 'Milestones', es: 'Recorrido' },
    experience: { en: 'Experience', es: 'Experiencia' },
    opensource: { en: 'Open Source', es: 'Open Source' },
    lab: { en: 'Lab', es: 'Lab' },
    contact: { en: 'Contact', es: 'Contacto' },
  },
  hero: {
    headline: { en: 'Eduardo', es: 'Eduardo' },
    roleLine: {
      en: 'IT Infrastructure, Health IT Systems & Full-Stack Engineering',
      es: 'Infraestructura TI, Health IT y Desarrollo Full-Stack',
    },
    subtitle: {
      en: 'Leading 24/7 hospital servers, Proxmox/VMware HA clusters, segmented networks, clinical HL7 (RIS/PACS) & BMS automation, production web platforms, and local AI labs.',
      es: 'Operando servidores hospitalarios 24/7, clústeres HA Proxmox/VMware, redes segmentadas, integraciones clínicas HL7 (RIS/PACS) y BMS, software web en producción y laboratorio de IA local.',
    },
    primaryCta: { en: 'Explore Milestones', es: 'Ver Recorrido' },
    secondaryCta: { en: 'Download CV', es: 'Descargar CV' },
    copyEmail: { en: 'Copy Email', es: 'Copiar Correo' },
    copiedToast: { en: 'Email copied to clipboard', es: 'Correo copiado al portapapeles' },
    orbitHint: {
      en: 'Drag or click 3D emblems to spin · Scroll to fly the 3D terrain',
      es: 'Arrastra o haz clic en los logos 3D · Baja para recorrer el terreno 3D',
    },
  },
  milestones: {
    heading: {
      en: 'Systems, infrastructure & software milestones',
      es: 'Recorrido técnico: infraestructura, IA y software',
    },
    intro: {
      en: 'From bare-metal SysAdmin operations and enterprise virtualization to 100GbE local AI clusters, clinical HL7 bridges, production apps, and open-source tools.',
      es: 'Desde administración de servidores y virtualización empresarial hasta clústeres de IA local a 100GbE, integración clínica HL7, software en producción y open-source.',
    },
    perspectiveLabel: { en: 'Filter focus', es: 'Enfoque' },
    perspectives: {
      overview: { en: 'Full Stack & Infra', es: 'Vista Completa' },
      infra: { en: 'SysAdmin & Networks', es: 'SysAdmin & Redes' },
      'ai-dev': { en: 'AI, Code & OSS', es: 'IA, Código & OSS' },
    },
    openArchitecture: { en: 'Architecture Deep Dive', es: 'Ver Arquitectura Completa' },
    openMixer: { en: 'Launch Theme Mixer', es: 'Abrir Theme Mixer' },
  },
  profile: {
    synthesis: {
      en: 'Systems Engineering thesis candidate (UDABOL) currently leading a 4-person IT infrastructure team at a university hospital. Experienced end-to-end: Linux/Windows Server & Active Directory, Proxmox VE/PBS/PDM & VMware ESXi virtualization, Cisco/MikroTik/OPNsense networking, clinical HL7/MQTT automation, 100GbE local AI inference, and full-stack software.',
      es: 'Estudiante en etapa de tesis de Ingeniería de Sistemas (UDABOL), liderando un equipo TI de 4 personas en un hospital universitario. Experiencia de punta a punta: Linux/Windows Server y Active Directory, virtualización Proxmox VE/PBS/PDM y VMware ESXi, redes Cisco/MikroTik/OPNsense, interoperabilidad HL7/MQTT, IA local en 100GbE y desarrollo full-stack.',
    },
    experienceHeading: { en: 'Experience, Education & Credentials', es: 'Trayectoria, Formación y Certificaciones' },
    educationTitle: { en: 'B.S. in Systems Engineering (Thesis Stage)', es: 'Licenciatura en Ingeniería de Sistemas (Tesis)' },
    educationOrg: { en: 'UDABOL · Aug 2022 – Present', es: 'UDABOL · Ago 2022 – Presente' },
    certsLabel: { en: 'Certifications & Languages', es: 'Certificaciones e Idiomas' },
    certs: {
      en: [
        'Networking Basics (Cisco Networking Academy — CCNA, 2024)',
        'XXIX International Computer Science Congress — CICC 2025',
        'AI & Blockchain Bootcamp — UPSA (2024)',
        'Spanish (Native) · English (Advanced) · Portuguese (Basic)',
      ],
      es: [
        'Conceptos Básicos de Redes (Networking Academy — CCNA, 2024)',
        'XXIX Congreso Internacional de Ciencias de la Computación — CICC 2025',
        'Bootcamp de Inteligencia Artificial y Blockchain — UPSA (2024)',
        'Español (Nativo) · Inglés (Avanzado) · Portugués (Básico)',
      ],
    },
  },
  projects: {
    hoverHint: { en: 'Hover a block to read its role', es: 'Pasa el cursor por un bloque' },
    drawerLabels: {
      context: { en: 'Problem Context', es: 'Contexto' },
      architecture: { en: 'Chosen Architecture', es: 'Arquitectura Elegida' },
      outcome: { en: 'Key Outcomes', es: 'Resultados' },
      close: { en: 'Close', es: 'Cerrar' },
      comparatorTitle: {
        en: 'Single Node vs. 6× Distributed Cluster (Illustrative Profile)',
        es: '1 Nodo vs. Clúster Distribuido 6× (Perfil Ilustrativo)',
      },
      comparatorNote: {
        en: 'Illustrative comparative scaling profile for 100GbE multi-node deployment; exact benchmark metrics depend on quantization and context window.',
        es: 'Perfil comparativo ilustrativo del escalado sobre red 100GbE; las cifras exactas varían según cuantización y ventana de contexto.',
      },
      singleNode: { en: '1× DGX Spark Node', es: '1× Nodo DGX Spark' },
      fullCluster: { en: '6× Cluster (100GbE RPC)', es: 'Clúster 6× (100GbE RPC)' },
    },
  },
  opensource: {
    heading: { en: 'Open-Source & Community', es: 'Open-Source y Comunidad' },
    intro: {
      en: 'Building small focused utilities and contributing back to Linux tools I rely on daily.',
      es: 'Creo herramientas enfocadas y contribuyo a proyectos de Linux que uso a diario.',
    },
    tryMixer: { en: 'Open Live Theme Mixer', es: 'Abrir Theme Mixer en Vivo' },
    viewRepo: { en: 'View Project', es: 'Ver Proyecto' },
  },
  lab: {
    heading: { en: 'Personal Lab & Hardware Bench', es: 'Laboratorio Personal y Hardware' },
    intro: {
      en: 'Outside production hours: self-hosted infrastructure, hand-soldered split keyboards, and radio/electronics experiments.',
      es: 'Fuera del horario operativo: infraestructura propia, teclados split soldados a mano y experimentos de electrónica y SDR.',
    },
    qmkTitle: { en: 'Hand-Soldered RP2040 Split Keyboard (QMK)', es: 'Teclado Split RP2040 Soldado a Mano (QMK)' },
    qmkHint: {
      en: 'Type on your physical keyboard (or click keys) to test the live QMK matrix.',
      es: 'Escribe en tu teclado físico (o haz clic en las teclas) para probar la matriz QMK en vivo.',
    },
    qmkLastKey: { en: 'Last key', es: 'Última tecla' },
    homelabTitle: { en: 'Homelab & Self-Hosting Stack', es: 'Homelab y Autoalojamiento' },
    homelabDesc: {
      en: 'Dedicated Proxmox host + redundant OpenMediaVault NAS, OPNsense firewall, automated encrypted backups on Alpine Linux + Kopia, Prometheus/Grafana metrics, Nextcloud, Immich, AdGuard Home, and zero-port access via Tailscale & Cloudflare Tunnels.',
      es: 'Servidor Proxmox dedicado + NAS redundante en OpenMediaVault, firewall OPNsense, respaldos cifrados en Alpine Linux con Kopia, métricas en Prometheus/Grafana, Nextcloud, Immich, AdGuard Home y acceso sin puertos abiertos vía Tailscale y Cloudflare Tunnels.',
    },
    diyTitle: { en: 'Electronics, SDR & Audio DIY', es: 'Electrónica, SDR y Audio DIY' },
    diyItems: {
      en: [
        'ESP8266 / WLED custom ambient lighting nodes',
        'Local weather telemetry sensors',
        'DIY antennas for Software-Defined Radio (SDR)',
        'Custom audio & hardware tinkering',
      ],
      es: [
        'Nodos de iluminación con ESP8266 / WLED',
        'Sensores meteorológicos locales',
        'Antenas artesanales para radio definida por software (SDR)',
        'Proyectos de audio DIY y electrónica',
      ],
    },
  },
  contact: {
    heading: { en: 'Let’s build reliable systems together', es: 'Construyamos sistemas confiables juntos' },
    note: {
      en: 'Open to SysAdmin & infrastructure engineering, on-premise AI architecture, full-stack consulting, and open-source collaboration.',
      es: 'Disponible para proyectos de SysAdmin e infraestructura crítica, arquitectura de IA local, desarrollo full-stack y colaboración open-source.',
    },
    availability: { en: 'Available for remote & hybrid opportunities', es: 'Disponible para oportunidades remotas e híbridas' },
    printAction: { en: 'Print / Save PDF CV', es: 'Imprimir / Guardar CV PDF' },
  },
  mixer: {
    buttonLabel: { en: 'Theme Mixer', es: 'Theme Mixer' },
    subtitle: { en: 'Inspired by Theme Picker · live surface & motion controls', es: 'Inspirado en Theme Picker · control de superficie y motion' },
    paletteLabel: { en: 'Surface Palette', es: 'Paleta de Superficie' },
    wireframeLabel: { en: 'Contour Density', es: 'Densidad de Contornos' },
    motionLabel: { en: 'Motion Amplitude', es: 'Amplitud de Movimiento' },
  },
  cmd: {
    placeholder: { en: 'Jump to milestone, open case study, switch theme or language…', es: 'Ir a hito, abrir caso de estudio, cambiar tema o idioma…' },
    empty: { en: 'No matching commands.', es: 'Sin resultados.' },
  },
};

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'sysadmin-virtualization',
    side: 'left',
    tone: 'sky',
    perspective: ['infra'],
    tag: { en: 'SysAdmin & High Availability', es: 'SysAdmin y Alta Disponibilidad' },
    periodOrScope: { en: 'Hospital Production · Team Lead (4)', es: 'Hospital en Producción · Equipo de 4' },
    title: {
      en: 'Linux / Windows Server Administration & Enterprise Virtualization',
      es: 'Administración Linux / Windows Server y Virtualización Empresarial',
    },
    summary: {
      en: 'Day-to-day operational ownership of mission-critical hospital servers, redundant hypervisors, Active Directory governance, and automated disaster recovery while leading a 4-person technical team under strict SLAs.',
      es: 'Operación diaria de servidores hospitalarios críticos, hipervisores redundantes, gobierno de Active Directory y recuperación ante desastres liderando un equipo técnico de 4 personas bajo SLAs estrictos.',
    },
    specs: {
      en: [
        'Proxmox VE & VMware ESXi clusters with automated multi-site replication and verified snapshots via Proxmox Backup Server (PBS) & Proxmox Datacenter Manager (PDM).',
        'Advanced Linux administration across Debian, Ubuntu Server, Arch, and NixOS alongside Windows Server 2019 / Active Directory (OUs, GPOs, redundant domain controllers).',
        'Containerized production workloads on Docker & Podman, incident triage, SLA tracking, and operational continuity across hospital departments.',
      ],
      es: [
        'Clústeres Proxmox VE y VMware ESXi con replicación multisitio y respaldos automatizados en Proxmox Backup Server (PBS) y Proxmox Datacenter Manager (PDM).',
        'Administración avanzada de Linux (Debian, Ubuntu Server, Arch, NixOS) junto a Windows Server 2019 / Active Directory (OUs, GPOs y controladores de dominio redundantes).',
        'Cargas contenerizadas en Docker y Podman, resolución de incidencias críticas, cumplimiento de SLAs y liderazgo operativo de equipo técnico.',
      ],
    },
    featuredBrands: ['proxmox', 'vmware'],
    supportingBrands: ['linux', 'debian', 'arch', 'nixos'],
    hardwareModel: 'server-rack',
    stackTags: ['Proxmox VE / PBS / PDM', 'VMware ESXi', 'Windows Server / AD', 'Debian / Ubuntu / Arch', 'Docker / Podman', 'SLA & Leadership'],
  },
  {
    id: 'core-networking-security',
    side: 'right',
    tone: 'peach',
    perspective: ['infra'],
    tag: { en: 'Core Networking & Perimeter Security', es: 'Redes Core y Seguridad Perimetral' },
    periodOrScope: { en: 'Multi-Site L2/L3 · Zero-Trust', es: 'Multisitio L2/L3 · Zero-Trust' },
    title: {
      en: 'Segmented VLAN Topologies, Firewalls & Encrypted Tunnels',
      es: 'Segmentación VLAN, Firewalls Endurecidos y Túneles Cifrados',
    },
    summary: {
      en: 'Designing and hardening resilient corporate and hospital networks from physical switches and routing tables up to perimeter firewalls and zero-port remote access.',
      es: 'Diseño y endurecimiento de redes corporativas y hospitalarias desde switches físicos y enrutamiento hasta firewalls perimetrales y acceso remoto sin puertos expuestos.',
    },
    specs: {
      en: [
        'Corporate switching and routing architecture built on Cisco switches and MikroTik routers with strict VLAN isolation between clinical, admin, IoT, and management planes.',
        'Perimeter security policy hardening, traffic inspection, and branch-to-branch connectivity using WatchGuard and OPNsense firewalls.',
        'Encrypted private overlays and zero-trust ingress with WireGuard, Tailscale, Cloudflare Tunnels, and internal DNS control.',
      ],
      es: [
        'Arquitectura de switching y routing corporativo sobre switches Cisco y routers MikroTik con aislamiento estricto por VLANs (clínica, administración, IoT y gestión).',
        'Endurecimiento de políticas perimetrales, inspección de tráfico y conectividad entre sucursales en firewalls WatchGuard y OPNsense.',
        'Túneles privados y acceso zero-trust mediante WireGuard, Tailscale, Cloudflare Tunnels y gestión interna de DNS.',
      ],
    },
    featuredBrands: ['cisco', 'opnsense'],
    supportingBrands: ['mikrotik', 'wireguard', 'tailscale', 'cloudflare'],
    hardwareModel: 'network-switch',
    stackTags: ['Cisco Switching', 'MikroTik Routing', 'VLAN Segmentation', 'WatchGuard & OPNsense', 'WireGuard / Tailscale', 'Cloudflare Tunnels'],
  },
  {
    id: 'on-premise-ai-cluster',
    side: 'left',
    tone: 'mint',
    perspective: ['infra', 'ai-dev'],
    tag: { en: 'On-Premise AI Infrastructure', es: 'Infraestructura de IA Local' },
    periodOrScope: { en: '6× DGX Spark · 100GbE QSFP28', es: '6× DGX Spark · 100GbE QSFP28' },
    title: {
      en: 'High-Throughput Local LLM Cluster (768 GB Unified Memory)',
      es: 'Clúster Distribuido de Inferencia LLM Local (768 GB)',
    },
    summary: {
      en: 'Assembled, networked at 100 Gbps, and benchmarked a 6-node NVIDIA DGX Spark cluster serving private large language models and local RAG pipelines completely off-cloud.',
      es: 'Ensamblaje, interconexión a 100 Gbps y benchmarking de un clúster de 6 nodos NVIDIA DGX Spark ejecutando modelos LLM y pipelines RAG completamente en local.',
    },
    specs: {
      en: [
        'Interconnected six 128 GB NVIDIA DGX Spark nodes over a 100GbE QSFP28 fabric tuned for multi-node distributed tensor traffic.',
        'Benchmarked distributed llama.cpp RPC workers and vLLM deployments using speculative decoding to optimize tokens/sec and latency.',
        'Fronted all local models through Bifrost as a unified OpenAI-compatible routing proxy for private RAG and internal tooling.',
      ],
      es: [
        'Interconexión de seis nodos NVIDIA DGX Spark de 128 GB sobre red 100GbE QSFP28 optimizada para tráfico distribuido entre nodos.',
        'Pruebas de rendimiento con llama.cpp RPC distribuido, vLLM y decodificación especulativa comparando 1 nodo frente al clúster completo.',
        'Enrutamiento unificado mediante Bifrost para exponer modelos privados y flujos RAG sin fuga de datos a terceros.',
      ],
    },
    featuredBrands: ['nvidia', 'docker'],
    supportingBrands: ['kubernetes', 'python'],
    hardwareModel: 'dgx-cluster',
    stackTags: ['6× NVIDIA DGX Spark', '100GbE QSFP28', 'vLLM', 'llama.cpp RPC', 'Speculative Decoding', 'Bifrost Proxy'],
    caseStudyId: 'dgx-cluster',
  },
  {
    id: 'clinical-interop-iot',
    side: 'right',
    tone: 'butter',
    perspective: ['infra', 'ai-dev'],
    tag: { en: 'Clinical HL7 · Building BMS · Observability', es: 'HL7 Clínico · BMS IoT · Observabilidad' },
    periodOrScope: { en: 'Isolated Planes · SNMP / Telegraf', es: 'Planos Aislados · SNMP / Telegraf' },
    title: {
      en: 'RIS/PACS HL7 Interoperability, Building IoT & Cross-Stack Monitoring',
      es: 'Integración RIS/PACS (HL7), Automatización BMS y Monitoreo Unificado',
    },
    summary: {
      en: 'Three strictly separated hospital engineering initiatives: clinical HL7 messaging for RIS/PACS, dedicated building IoT (lighting, HVAC & power), and unified read-only monitoring via SNMP, APIs, and Telegraf.',
      es: 'Tres frentes hospitalarios estrictamente separados: mensajería clínica HL7 para RIS/PACS, automatización edilicia independiente (luces, aires y energía) y monitoreo unificado vía SNMP, APIs y Telegraf.',
    },
    specs: {
      en: [
        'Clinical Integration (Isolated Medical Plane): Mirth Connect HL7 channels bridging hospital systems with RIS/PACS imaging workflows—completely segregated from facility IoT.',
        'Building Automation / BMS (Dedicated IoT VLAN): Lighting schedules, HVAC/AC control, and electrical power telemetry built on Sonoff/Tasmota, MQTT, and Modbus.',
        'Cross-Infrastructure Observability: Telegraf agents, SNMP switch/server polling, and API collectors feeding Prometheus & Grafana for unified visibility across every layer.',
      ],
      es: [
        'Integración Clínica (Plano Médico Aislado): Canales HL7 en Mirth Connect conectando sistemas hospitalarios con RIS/PACS, totalmente segregados del IoT edilicio.',
        'Automatización Edilicia / BMS (VLAN IoT Propia): Control de iluminación, aires acondicionados (HVAC) y consumo eléctrico sobre Sonoff/Tasmota, MQTT y Modbus.',
        'Monitoreo Transversal: Recolección de métricas vía Telegraf, SNMP y APIs hacia Prometheus y Grafana para supervisar servidores, switches, energía y servicios.',
      ],
    },
    featuredBrands: ['mqtt', 'grafana'],
    supportingBrands: ['prometheus', 'cypress'],
    stackTags: ['Mirth Connect HL7', 'RIS / PACS', 'BMS IoT (MQTT)', 'Telegraf / SNMP / API', 'Prometheus & Grafana'],
    caseStudyId: 'hospital-interop',
  },
  {
    id: 'fullstack-production',
    side: 'left',
    tone: 'sky',
    perspective: ['ai-dev'],
    tag: { en: 'Full-Stack Engineering & QA', es: 'Desarrollo Full-Stack y QA' },
    periodOrScope: { en: 'Production Apps · Teaching · Thesis', es: 'Apps en Producción · Docencia' },
    title: {
      en: 'Hacienda Las Mestizas Platform, Wedding CRM & API Quality',
      es: 'Sistema Ganadero Hacienda Las Mestizas, CRM Bodas y QA',
    },
    summary: {
      en: 'Turning messy real-world operations into clean relational models, reliable REST APIs, and responsive front-ends—backed by systems programming in Rust/Go and automated QA.',
      es: 'Transformando operaciones reales complejas en modelos relacionales sólidos, APIs mantenibles e interfaces claras, junto a programación en Rust/Go y pruebas automatizadas.',
    },
    specs: {
      en: [
        'Built the livestock management web platform for Hacienda Las Mestizas (Vue.js, Node.js, PostgreSQL) and a Destination Wedding CRM with normalized domain schemas.',
        'Delivered Front-End UX improvements, Postman API test suites, and production database integrity audits during internship at Puntocom S.R.L.',
        'Taught Programming I & II fundamentals to ~60 students at UDABOL while completing my B.S. in Systems Engineering.',
      ],
      es: [
        'Sistema web de gestión ganadera en producción para Hacienda Las Mestizas (Vue.js, Node.js, PostgreSQL) y CRM para bodas destino con modelado relacional estricto.',
        'Mejoras de UX, baterías de pruebas API en Postman y depuración de integridad en bases de datos en Puntocom S.R.L.',
        'Auxiliar de cátedra de Programación I y II (~60 estudiantes) en UDABOL en etapa de tesis de Ingeniería de Sistemas.',
      ],
    },
    featuredBrands: ['vue', 'postgres'],
    supportingBrands: ['node', 'rust', 'go', 'postman'],
    stackTags: ['Vue.js & Angular', 'Node.js & .NET', 'TypeScript / JS', 'Java / C / C#', 'Python / Rust / Go', 'PostgreSQL & QA'],
    caseStudyId: 'fullstack-prod',
  },
  {
    id: 'oss-homelab-maker',
    side: 'right',
    tone: 'peach',
    perspective: ['infra', 'ai-dev'],
    tag: { en: 'Open Source, Homelab & Maker', es: 'Open Source, Homelab y Hardware' },
    periodOrScope: { en: 'Theme Picker · Input Remapper · DIY', es: 'Theme Picker · Input Remapper · DIY' },
    title: {
      en: 'Open-Source Utilities, Encrypted Homelab & Hand-Soldered QMK',
      es: 'Herramientas Open Source, Homelab Cifrado y Hardware DIY',
    },
    summary: {
      en: 'Creator of Theme Picker, contributor to Linux Input Remapper, operator of a self-hosted Proxmox/OMV/Kopia homelab, and builder of hand-soldered RP2040 split keyboards and SDR antennas.',
      es: 'Creador de Theme Picker, colaborador en Input Remapper para Linux, operador de homelab propio (Proxmox/OMV/Kopia) y constructor de teclados split RP2040 y antenas SDR.',
    },
    specs: {
      en: [
        'Theme Picker (own project) powering live palette orchestration—try the interactive Theme Mixer right on this page—plus contributions to Input Remapper on Linux.',
        'Personal Proxmox + OpenMediaVault NAS + OPNsense stack with automated encrypted Alpine Linux + Kopia backups, Nextcloud, Immich, and AdGuard Home.',
        'Hand-soldered RP2040/QMK split keyboard (interactive matrix below), ESP8266/WLED nodes, weather telemetry, SDR antennas, and DIY audio.',
      ],
      es: [
        'Theme Picker (proyecto propio) como motor de orquestación visual—prueba el Theme Mixer interactivo aquí mismo—y contribuciones a Input Remapper en Linux.',
        'Homelab personal sobre Proxmox + NAS OpenMediaVault + OPNsense con respaldos cifrados Alpine Linux + Kopia, Nextcloud, Immich y AdGuard Home.',
        'Teclado mecánico split RP2040/QMK soldado a mano (matriz interactiva abajo), nodos ESP8266/WLED, sensores meteorológicos, antenas SDR y audio DIY.',
      ],
    },
    featuredBrands: ['github', 'tailscale'],
    supportingBrands: ['alpine', 'proxmox', 'opnsense', 'cloudflare'],
    hardwareModel: 'split-keyboard',
    stackTags: ['Theme Picker', 'Input Remapper', 'Alpine + Kopia', 'OpenMediaVault', 'RP2040 / QMK', 'ESP8266 / SDR'],
    opensThemeMixer: true,
  },
];

export interface TechnicalIndexRow {
  code: string;
  label: Bilingual;
  items: Bilingual;
}

export const TECHNICAL_INDEX: TechnicalIndexRow[] = [
  {
    code: '01',
    label: { en: 'Programming Languages', es: 'Lenguajes de Programación' },
    items: {
      en: 'Java · C · C# · TypeScript · JavaScript · Python · Rust · Go · SQL',
      es: 'Java · C · C# · TypeScript · JavaScript · Python · Rust · Go · SQL',
    },
  },
  {
    code: '02',
    label: { en: 'Frameworks, Runtimes & QA', es: 'Frameworks, Runtimes y QA' },
    items: {
      en: 'Vue.js · Angular · Node.js · .NET · PostgreSQL (pgAdmin, Supabase) · Postman API Testing · Cypress E2E',
      es: 'Vue.js · Angular · Node.js · .NET · PostgreSQL (pgAdmin, Supabase) · Pruebas API Postman · Cypress E2E',
    },
  },
  {
    code: '03',
    label: { en: 'Systems & Virtualization', es: 'Sistemas y Virtualización' },
    items: {
      en: 'Linux (Debian, Ubuntu Server, Arch, NixOS) · Windows Server / Active Directory · Proxmox VE / PBS / PDM · VMware ESXi · Docker · Podman · Kubernetes · Portainer',
      es: 'Linux (Debian, Ubuntu Server, Arch, NixOS) · Windows Server / Active Directory · Proxmox VE / PBS / PDM · VMware ESXi · Docker · Podman · Kubernetes · Portainer',
    },
  },
  {
    code: '04',
    label: { en: 'Networking & Perimeter Security', es: 'Redes y Seguridad Perimetral' },
    items: {
      en: 'Cisco Switching · MikroTik Routing · VLAN Segmentation · WatchGuard · OPNsense · WireGuard · Tailscale · Cloudflare Tunnels · DNS',
      es: 'Switching Cisco · Routing MikroTik · Segmentación VLAN · WatchGuard · OPNsense · WireGuard · Tailscale · Cloudflare Tunnels · DNS',
    },
  },
  {
    code: '05',
    label: { en: 'Health IT, BMS, Telemetry & AI', es: 'Health IT, BMS, Monitoreo e IA' },
    items: {
      en: 'Mirth Connect (HL7 · RIS/PACS) · MQTT · Modbus · Sonoff / Tasmota · Telegraf · SNMP · Prometheus · Grafana · NVIDIA DGX Spark · vLLM · llama.cpp RPC · Bifrost',
      es: 'Mirth Connect (HL7 · RIS/PACS) · MQTT · Modbus · Sonoff / Tasmota · Telegraf · SNMP · Prometheus · Grafana · NVIDIA DGX Spark · vLLM · llama.cpp RPC · Bifrost',
    },
  },
];

export const PILLARS: PillarItem[] = [
  {
    id: 'infra',
    title: { en: 'SysAdmin & Virtualization', es: 'SysAdmin y Virtualización' },
    tone: 'sky',
    perspective: ['infra'],
    purpose: {
      en: 'Linux/Windows Server, Active Directory, Proxmox VE/PBS/PDM, VMware ESXi, Docker/Podman.',
      es: 'Linux/Windows Server, Active Directory, Proxmox VE/PBS/PDM, VMware ESXi, Docker/Podman.',
    },
    stack: ['Linux (Debian/Arch/NixOS)', 'Windows Server / AD', 'Proxmox VE / PBS / PDM', 'VMware ESXi', 'Docker / Podman'],
  },
  {
    id: 'net',
    title: { en: 'Core Networks & Security', es: 'Redes Core y Seguridad' },
    tone: 'peach',
    perspective: ['infra'],
    purpose: {
      en: 'Cisco, MikroTik, VLAN segmentation, WatchGuard, OPNsense, WireGuard, Tailscale, Cloudflare Tunnels.',
      es: 'Cisco, MikroTik, segmentación VLAN, WatchGuard, OPNsense, WireGuard, Tailscale, Cloudflare Tunnels.',
    },
    stack: ['Cisco & MikroTik', 'VLANs', 'OPNsense & WatchGuard', 'WireGuard / Tailscale', 'Cloudflare Tunnels'],
  },
  {
    id: 'ai',
    title: { en: 'On-Premise AI & Automation', es: 'IA Local y Automatización' },
    tone: 'mint',
    perspective: ['infra', 'ai-dev'],
    purpose: {
      en: '6× NVIDIA DGX Spark 100GbE clusters, vLLM, llama.cpp RPC, Bifrost, Mirth Connect HL7, BMS MQTT/Modbus & Telegraf/SNMP/Grafana.',
      es: 'Clústeres 6× NVIDIA DGX Spark 100GbE, vLLM, llama.cpp RPC, Bifrost, Mirth Connect HL7, BMS MQTT/Modbus y Telegraf/SNMP/Grafana.',
    },
    stack: ['NVIDIA DGX Spark', '100GbE QSFP28', 'vLLM / llama.cpp', 'Mirth Connect HL7', 'BMS MQTT / Modbus', 'Telegraf / SNMP / Grafana'],
  },
  {
    id: 'dev',
    title: { en: 'Full-Stack Software & QA', es: 'Software Full-Stack y QA' },
    tone: 'butter',
    perspective: ['ai-dev'],
    purpose: {
      en: 'Java, C, C#, TypeScript, JavaScript, Python, Rust, Go · Vue.js, Angular, Node.js, .NET, PostgreSQL, Postman, Cypress.',
      es: 'Java, C, C#, TypeScript, JavaScript, Python, Rust, Go · Vue.js, Angular, Node.js, .NET, PostgreSQL, Postman, Cypress.',
    },
    stack: ['Java / C / C#', 'TypeScript / JS / Python', 'Rust / Go', 'Vue.js / Angular / Node.js / .NET', 'PostgreSQL & QA'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'hospital',
    role: {
      en: 'IT Infrastructure & Systems Administrator (Team Lead)',
      es: 'Administrador de Infraestructura y Sistemas TI (Líder de Equipo)',
    },
    org: 'Hospital Universitario Martín Dockweiler',
    period: { en: 'Dec 2025 – Present', es: 'Dic 2025 – Presente' },
    location: 'Santa Cruz',
    perspective: ['infra', 'ai-dev'],
    summary: {
      en: 'Directing and supervising a 4-person technical team operating mission-critical hospital servers, virtualization clusters, perimeter security, and clinical integrations.',
      es: 'Dirección y supervisión operativa de un equipo técnico de 4 personas operando servidores hospitalarios críticos, virtualización, seguridad perimetral e integraciones clínicas.',
    },
    bullets: {
      en: [
        'Administer Debian/Ubuntu Linux servers and redundant Windows Server 2019 Active Directory domain controllers & OUs.',
        'Operate Proxmox VE / VMware ESXi clusters with automated multi-site replication via Proxmox Backup Server (PBS) & PDM.',
        'Architect core networking (Cisco switches, MikroTik routers, VLAN segmentation) and hardened WatchGuard / OPNsense firewalls.',
        'Maintain isolated Mirth Connect HL7 clinical channels (RIS/PACS), separate building BMS IoT (lighting/HVAC/power via MQTT/Modbus), and cross-stack Telegraf/SNMP/API monitoring in Prometheus & Grafana.',
      ],
      es: [
        'Administración integral de servidores Linux (Debian/Ubuntu) y controladores redundantes Windows Server 2019 / Active Directory.',
        'Operación de clústeres Proxmox VE y VMware ESXi con respaldos multisitio automatizados vía PBS y PDM.',
        'Diseño de red corporativa (switches Cisco, routers MikroTik, VLANs) y endurecimiento perimetral en firewalls WatchGuard y OPNsense.',
        'Mantenimiento de canales clínicos HL7 en Mirth Connect (RIS/PACS), automatización edilicia BMS independiente (luces, aires y energía por MQTT/Modbus) y monitoreo transversal con Telegraf, SNMP y APIs en Prometheus y Grafana.',
      ],
    },
  },
  {
    id: 'puntocom',
    role: {
      en: 'Front-End & QA (API Testing) Intern',
      es: 'Pasante Desarrollador Front-End / QA (API Testing)',
    },
    org: 'Puntocom S.R.L.',
    period: { en: 'Apr 2025 – Oct 2025', es: 'Abr 2025 – Oct 2025' },
    location: 'Santa Cruz',
    perspective: ['ai-dev'],
    summary: {
      en: 'UX improvements, automated API & E2E verification, and database integrity cleanup before production releases.',
      es: 'Mejoras de UX, creación de pruebas automatizadas de API/E2E y depuración de bases de datos para evitar fallos en producción.',
    },
    bullets: {
      en: [
        'Delivered user-facing UX refinements and end-to-end validation flows.',
        'Built and optimized structured API test suites in Postman alongside database integrity audits.',
      ],
      es: [
        'Implementación de mejoras en experiencia de usuario y validación de flujos críticos.',
        'Creación y optimización de baterías de pruebas de API con Postman y depuración de base de datos.',
      ],
    },
  },
  {
    id: 'udabol',
    role: {
      en: 'Programming I & II Teaching Assistant',
      es: 'Auxiliar de Programación I y II',
    },
    org: 'Universidad de Aquino Bolivia (UDABOL)',
    period: { en: 'Oct 2024 – Apr 2025', es: 'Oct 2024 – Abr 2025' },
    location: 'Santa Cruz',
    perspective: ['ai-dev'],
    summary: {
      en: 'Mentored ~60 students across two groups in algorithmic thinking, debugging, and core programming fundamentals.',
      es: 'Apoyo académico a ~60 estudiantes en dos grupos, reforzando lógica algorítmica y bases de programación.',
    },
    bullets: {
      en: [
        'Guided two cohorts of ~30 students through lab exercises, code reviews, and algorithmic foundations.',
      ],
      es: [
        'Enseñanza práctica y seguimiento de tareas a dos grupos de ~30 estudiantes.',
      ],
    },
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'dgx-cluster',
    figureCode: 'FIG. 01',
    tone: 'mint',
    perspective: ['infra', 'ai-dev'],
    title: {
      en: 'On-Premise AI Cluster · 6× NVIDIA DGX Spark',
      es: 'Clúster de IA Local · 6× NVIDIA DGX Spark',
    },
    summary: {
      en: 'Six 128 GB nodes linked over 100GbE QSFP28 running private LLMs and local RAG with distributed llama.cpp RPC, vLLM, and Bifrost routing.',
      es: 'Seis nodos de 128 GB unidos a 100GbE QSFP28 ejecutando LLMs privados y RAG local con llama.cpp RPC, vLLM y enrutamiento Bifrost.',
    },
    tags: ['6× DGX Spark 128GB', '100GbE QSFP28', 'vLLM', 'llama.cpp RPC', 'Bifrost'],
    diagramCaption: {
      en: 'Request routing and distributed multi-node inference across the 100GbE QSFP28 fabric',
      es: 'Enrutamiento de consultas e inferencia distribuida sobre la red 100GbE QSFP28',
    },
    tracks: [
      {
        id: 'dgx-inference',
        label: { en: 'Inference & Routing Flow', es: 'Flujo de Inferencia y Enrutamiento' },
        isolationNote: { en: '100% On-Premise', es: '100% Local' },
        nodes: [
          {
            id: 'bifrost',
            label: 'Bifrost Proxy',
            sub: { en: 'OpenAI API', es: 'API Unificada' },
            tone: 'butter',
            note: {
              en: 'Single OpenAI-compatible gateway routing local apps and RAG pipelines across models with fallback.',
              es: 'Gateway único compatible con OpenAI que enruta aplicaciones y RAG entre modelos locales.',
            },
          },
          {
            id: 'runtime',
            label: 'vLLM / RPC',
            sub: { en: 'Coordinator', es: 'Coordinador' },
            tone: 'mint',
            note: {
              en: 'Serving engine running vLLM or llama.cpp RPC with speculative decoding to shard layers across nodes.',
              es: 'Motor de inferencia con vLLM o llama.cpp RPC y decodificación especulativa distribuyendo capas.',
            },
          },
          {
            id: 'nodes',
            label: '6× DGX Spark',
            sub: { en: '100GbE QSFP28', es: 'Red 100GbE' },
            tone: 'sky',
            note: {
              en: 'Six 128 GB unified-memory nodes (768 GB total) linked over 100GbE QSFP28 for low-latency tensor exchange.',
              es: 'Seis nodos de 128 GB (768 GB totales) unidos por 100GbE QSFP28 para intercambio rápido de tensores.',
            },
          },
        ],
      },
    ],
    drawer: {
      context: {
        en: 'Running large language models and private RAG workflows entirely on-premise requires both high memory capacity and fast inter-node bandwidth so latency stays interactive.',
        es: 'Operar modelos grandes de lenguaje y pipelines RAG completamente en local exige memoria amplia y baja latencia entre nodos para mantener tiempos de respuesta fluidos.',
      },
      architecture: {
        en: 'Assembled and networked a 6-node NVIDIA DGX Spark cluster (128 GB each) over 100GbE QSFP28. Benchmarked distributed llama.cpp RPC and vLLM topologies with speculative decoding, fronted by Bifrost as a unified proxy layer.',
        es: 'Ensamblaje e interconexión de 6 nodos NVIDIA DGX Spark (128 GB c/u) sobre 100GbE QSFP28. Benchmarking con llama.cpp RPC distribuido, vLLM y decodificación especulativa, expuestos tras un proxy unificado con Bifrost.',
      },
      outcome: {
        en: 'Delivered a fully local, reproducible inference environment capable of serving multi-hundred-billion parameter models and internal RAG workloads with zero external data leakage.',
        es: 'Entorno de inferencia 100% local y reproducible capaz de servir modelos de gran escala y flujos RAG privados sin fuga de datos hacia terceros.',
      },
      highlights: {
        en: [
          '768 GB aggregate unified memory across 6 nodes',
          '100GbE QSFP28 fabric tuned for multi-node RPC traffic',
          'Unified proxy routing via Bifrost for seamless client switching',
          'Speculative decoding benchmarks comparing single-node vs. cluster scaling',
        ],
        es: [
          '768 GB de memoria unificada agregada en 6 nodos',
          'Red 100GbE QSFP28 ajustada para tráfico RPC multi-nodo',
          'Enrutamiento unificado con Bifrost para cambiar modelos sin tocar clientes',
          'Comparativa de rendimiento entre nodo único y clúster distribuido',
        ],
      },
      hasClusterComparator: true,
    },
  },
  {
    id: 'hospital-interop',
    figureCode: 'FIG. 02',
    tone: 'sky',
    perspective: ['infra', 'ai-dev'],
    title: {
      en: 'Clinical HL7 (RIS/PACS), Facility BMS IoT & Unified Telemetry',
      es: 'HL7 Clínico (RIS/PACS), BMS IoT Edilicio y Monitoreo Unificado',
    },
    summary: {
      en: 'Strictly segregated hospital projects: HL7 medical integration (Mirth Connect ↔ RIS/PACS), independent building IoT (lighting, HVAC & power over MQTT), and cross-stack telemetry via SNMP, APIs & Telegraf.',
      es: 'Proyectos hospitalarios estrictamente separados: integración médica HL7 (Mirth Connect ↔ RIS/PACS), IoT edilicio independiente (luces, aires y consumo por MQTT) y monitoreo transversal con SNMP, APIs y Telegraf.',
    },
    tags: ['Mirth Connect HL7', 'RIS / PACS', 'BMS IoT (MQTT)', 'Telegraf / SNMP / API', 'Grafana'],
    diagramCaption: {
      en: 'Three separated operational planes: clinical HL7 and building IoT stay isolated while telemetry reads across infrastructure',
      es: 'Tres planos operativos separados: HL7 clínico e IoT edilicio permanecen aislados mientras el monitoreo recolecta métricas',
    },
    tracks: [
      {
        id: 'clinical-plane',
        label: { en: '1. Clinical Plane (Medical Only)', es: '1. Plano Clínico (Netamente Médico)' },
        isolationNote: { en: 'Isolated Medical VLAN', es: 'VLAN Médica Aislada' },
        bidirectional: true,
        nodes: [
          {
            id: 'his',
            label: 'HIS System',
            sub: { en: 'Clinical Orders', es: 'Órdenes Clínicas' },
            tone: 'sky',
            note: {
              en: 'Hospital Information System originating patient & imaging study orders strictly inside the clinical network.',
              es: 'Sistema Hospitalario (HIS) que origina órdenes de pacientes y estudios dentro de la red médica.',
            },
          },
          {
            id: 'mirth',
            label: 'Mirth Connect',
            sub: { en: 'HL7 Channels', es: 'Canales HL7' },
            tone: 'butter',
            note: {
              en: 'Dedicated HL7 integration engine transforming and routing clinical messages exclusively between medical systems.',
              es: 'Motor HL7 dedicado a transformar y enrutar mensajería clínica exclusivamente entre sistemas médicos.',
            },
          },
          {
            id: 'ris-pacs',
            label: 'RIS / PACS',
            sub: { en: 'Imaging Archive', es: 'Imagenología' },
            tone: 'sky',
            note: {
              en: 'Radiology Information System & PACS receiving structured HL7 study metadata and returning diagnostic status.',
              es: 'Sistema de Radiología (RIS) y archivo PACS recibiendo órdenes HL7 y devolviendo estados diagnósticos.',
            },
          },
        ],
      },
      {
        id: 'bms-plane',
        label: { en: '2. Building Automation / BMS (Facility Only)', es: '2. Automatización Edilicia / BMS (Solo Edificio)' },
        isolationNote: { en: 'Separate IoT VLAN', es: 'VLAN IoT Separada' },
        bidirectional: true,
        nodes: [
          {
            id: 'facility',
            label: 'Lights & HVAC',
            sub: { en: 'AC / Power Loads', es: 'Aires y Energía' },
            tone: 'peach',
            note: {
              en: 'Physical hospital facility lighting circuits, air conditioning (HVAC) units, and electrical power meters.',
              es: 'Circuitos de iluminación, aires acondicionados (HVAC) y medición eléctrica del edificio.',
            },
          },
          {
            id: 'sonoff',
            label: 'Sonoff / Modbus',
            sub: { en: 'Tasmota Nodes', es: 'Nodos Tasmota' },
            tone: 'peach',
            note: {
              en: 'Local Tasmota-flashed relays and Modbus controllers operating independently from medical systems.',
              es: 'Controladores locales Tasmota y dispositivos Modbus operando totalmente aparte de la red clínica.',
            },
          },
          {
            id: 'mqtt-bms',
            label: 'MQTT Broker',
            sub: { en: 'BMS Automation', es: 'Control BMS' },
            tone: 'butter',
            note: {
              en: 'Dedicated MQTT broker automating schedules, zone power states, and energy consumption logging.',
              es: 'Broker MQTT dedicado a horarios de iluminación, climatización y registro de consumo energético.',
            },
          },
        ],
      },
      {
        id: 'observability-plane',
        label: { en: '3. Cross-Stack Observability (Read-Only Telemetry)', es: '3. Monitoreo Transversal (Solo Lectura)' },
        isolationNote: { en: 'SNMP · API · Telegraf', es: 'SNMP · API · Telegraf' },
        nodes: [
          {
            id: 'collectors',
            label: 'Telegraf / SNMP',
            sub: { en: 'APIs & Agents', es: 'Agentes y APIs' },
            tone: 'mint',
            note: {
              en: 'Collects read-only telemetry across switches (SNMP), servers (Telegraf), service APIs, and BMS power feeds.',
              es: 'Recolecta telemetría de solo lectura de switches (SNMP), servidores (Telegraf), APIs y consumo BMS.',
            },
          },
          {
            id: 'tsdb',
            label: 'Prometheus',
            sub: { en: 'Metrics Store', es: 'Series de Tiempo' },
            tone: 'mint',
            note: {
              en: 'Centralized time-series storage retaining uptime, network health, hardware thermals, and power trends.',
              es: 'Almacenamiento central de series de tiempo para disponibilidad, salud de red, servidores y energía.',
            },
          },
          {
            id: 'grafana',
            label: 'Grafana',
            sub: { en: 'Live Dashboards', es: 'Paneles y Alertas' },
            tone: 'sky',
            note: {
              en: 'Unified operational dashboards and SLA alerting without ever bridging clinical data into facility IoT.',
              es: 'Tableros operativos unificados y alertas de SLA sin mezclar nunca datos clínicos con el IoT edilicio.',
            },
          },
        ],
      },
    ],
    drawer: {
      context: {
        en: 'In hospital infrastructure, separation of concerns is mandatory: clinical messaging (HIS ↔ RIS/PACS) must stay strictly isolated from building automation (lights, HVAC, power), yet IT still needs unified observability across servers, switches, and facility telemetry.',
        es: 'En infraestructura hospitalaria la separación de planos es obligatoria: la mensajería clínica (HIS ↔ RIS/PACS) debe permanecer totalmente aislada de la automatización edilicia (luces, aires, energía), mientras TI necesita monitoreo unificado de todo el entorno.',
      },
      architecture: {
        en: 'Maintained three clean domains: (1) Mirth Connect HL7 channels strictly serving HIS ↔ RIS/PACS on the medical network; (2) an independent BMS/IoT stack using Sonoff/Tasmota, Modbus, and MQTT for lighting, AC, and power control; and (3) read-only observability using Telegraf, SNMP, and API collectors feeding Prometheus & Grafana.',
        es: 'Tres dominios bien delimitados: (1) canales HL7 en Mirth Connect exclusivamente para HIS ↔ RIS/PACS en red médica; (2) un stack BMS/IoT independiente con Sonoff/Tasmota, Modbus y MQTT para iluminación, aires y consumo eléctrico; y (3) observabilidad de solo lectura con Telegraf, SNMP y APIs hacia Prometheus y Grafana.',
      },
      outcome: {
        en: 'Clean security boundaries between medical and facility systems, reliable diagnostic imaging messaging, automated building energy control, and single-pane-of-glass monitoring across all infrastructure.',
        es: 'Fronteras claras entre red médica y edificio, mensajería confiable en imagenología, control energético automatizado y visibilidad centralizada de servidores, switches y telemetría.',
      },
      highlights: {
        en: [
          'Medical plane: dedicated Mirth Connect HL7 channels bridging HIS ↔ RIS/PACS only',
          'Facility BMS plane: isolated VLAN automating lighting, HVAC/AC, and electrical metering via MQTT/Modbus',
          'Cross-stack observability: Telegraf, SNMP, and API polling feeding Prometheus & Grafana',
          'Strict VLAN segmentation enforced by WatchGuard & OPNsense firewalls',
        ],
        es: [
          'Plano médico: canales HL7 en Mirth Connect dedicados exclusivamente a HIS ↔ RIS/PACS',
          'Plano BMS edilicio: VLAN separada automatizando luces, aires (HVAC) y medición eléctrica por MQTT/Modbus',
          'Observabilidad transversal: Telegraf, SNMP y APIs alimentando Prometheus y Grafana',
          'Segmentación estricta por VLANs respaldada por firewalls WatchGuard y OPNsense',
        ],
      },
    },
  },
  {
    id: 'fullstack-prod',
    figureCode: 'FIG. 03',
    tone: 'butter',
    perspective: ['ai-dev'],
    title: {
      en: 'Production Full-Stack · Hacienda Las Mestizas & Wedding CRM',
      es: 'Software Full-Stack · Hacienda Las Mestizas y CRM Bodas',
    },
    summary: {
      en: 'Domain-modeled web systems in production: livestock traceability & operations for Hacienda Las Mestizas (Vue, Node, PostgreSQL) plus a destination-wedding CRM.',
      es: 'Sistemas web en producción modelados al negocio: gestión ganadera para Hacienda Las Mestizas (Vue, Node, PostgreSQL) y CRM para bodas destino.',
    },
    tags: ['Vue.js', 'Node.js', 'PostgreSQL', 'Data Modeling', 'REST API'],
    diagramCaption: {
      en: 'Production runtime layers separated cleanly from pre-release API & E2E verification',
      es: 'Capas de ejecución en producción separadas de la verificación API y E2E previa al despliegue',
    },
    tracks: [
      {
        id: 'app-runtime',
        label: { en: '1. Production Application Stack', es: '1. Stack en Producción' },
        bidirectional: true,
        nodes: [
          {
            id: 'vue',
            label: 'Vue.js UI',
            sub: { en: 'Operations', es: 'Operación' },
            tone: 'mint',
            note: {
              en: 'Fast operational views tailored for daily livestock field records and destination-wedding timelines.',
              es: 'Vistas ágiles para registros ganaderos de campo y cronogramas de bodas destino.',
            },
          },
          {
            id: 'api',
            label: 'Node.js API',
            sub: { en: 'Domain Rules', es: 'Reglas REST' },
            tone: 'butter',
            note: {
              en: 'Structured REST endpoints enforcing validation, permissions, and predictable business workflows.',
              es: 'Endpoints REST estructurados con validación, permisos y trazabilidad de negocio.',
            },
          },
          {
            id: 'pg',
            label: 'PostgreSQL',
            sub: { en: 'Relational DB', es: 'BD Relacional' },
            tone: 'sky',
            note: {
              en: 'Normalized schemas preserving relational integrity across herd histories, vendors, and event budgets.',
              es: 'Esquemas normalizados garantizando integridad entre hato, proveedores y presupuestos.',
            },
          },
        ],
      },
      {
        id: 'app-qa',
        label: { en: '2. Pre-Release Quality Gate', es: '2. Validación Previa a Producción' },
        isolationNote: { en: 'QA Pipeline', es: 'Pruebas QA' },
        nodes: [
          {
            id: 'postman',
            label: 'Postman QA',
            sub: { en: 'API Suites', es: 'Pruebas API' },
            tone: 'peach',
            note: {
              en: 'Automated request suites validating API contracts, edge cases, and database consistency.',
              es: 'Colecciones automatizadas validando contratos API, casos borde e integridad de datos.',
            },
          },
          {
            id: 'cypress',
            label: 'Cypress E2E',
            sub: { en: 'Browser Flows', es: 'Flujos E2E' },
            tone: 'butter',
            note: {
              en: 'End-to-end UI tests verifying critical user journeys before code reaches production.',
              es: 'Pruebas E2E verificando los flujos críticos de interfaz antes de cada pase a producción.',
            },
          },
        ],
      },
    ],
    drawer: {
      context: {
        en: 'Both livestock operations and destination-wedding planning rely on messy spreadsheets until domain entities—animals, health histories, suppliers, guests, and milestones—are properly modeled.',
        es: 'Tanto la operación ganadera como la organización de bodas destino sufren con planillas dispersas hasta que sus entidades—hato, sanidad, proveedores, invitados e hitos—se modelan en un sistema real.',
      },
      architecture: {
        en: 'Built full-stack web applications using Vue.js on the front-end, Node.js REST services, and strictly normalized PostgreSQL schemas designed around real operational workflows rather than generic CRUD templates.',
        es: 'Desarrollo de aplicaciones web completas con Vue.js en el frontend, servicios REST en Node.js y esquemas PostgreSQL normalizados alrededor de la operación real del negocio.',
      },
      outcome: {
        en: 'Replaced fragmented manual tracking with centralized, queryable records and predictable operational reporting in production.',
        es: 'Reemplazo de controles manuales dispersos por registros centralizados, consultables y reportes confiables en producción.',
      },
      highlights: {
        en: [
          'Hacienda Las Mestizas: livestock tracking, events, and operational dashboards',
          'Destination Wedding CRM: client pipelines, vendor coordination, and timelines',
          'Normalized PostgreSQL schemas preventing inconsistent production records',
          'Clean Vue.js + Node.js architecture built for easy iteration',
        ],
        es: [
          'Hacienda Las Mestizas: trazabilidad ganadera, eventos y paneles operativos',
          'CRM de bodas destino: seguimiento de clientes, proveedores y cronogramas',
          'Esquemas PostgreSQL normalizados que garantizan consistencia en producción',
          'Arquitectura limpia en Vue.js + Node.js fácil de mantener y escalar',
        ],
      },
    },
  },
];

export const OPEN_SOURCE: OpenSourceItem[] = [
  {
    id: 'theme-picker',
    name: 'Theme Picker',
    role: { en: 'Creator & Maintainer', es: 'Proyecto Propio' },
    tone: 'peach',
    description: {
      en: 'A lightweight personal tool for fast visual theme switching and palette orchestration across environments — the direct inspiration for the live Theme Mixer running on this site.',
      es: 'Herramienta propia para cambiar temas visuales y orquestar paletas rápidamente entre entornos — inspiración directa del Theme Mixer en vivo de este sitio.',
    },
    tags: ['Own Project', 'Color Systems', 'Developer UX'],
    url: SITE_CONFIG.themePickerUrl,
    isInteractiveThemePicker: true,
  },
  {
    id: 'input-remapper',
    name: 'Input Remapper',
    role: { en: 'Open-Source Contributor', es: 'Colaborador Open-Source' },
    tone: 'mint',
    description: {
      en: 'Occasional contributions to the widely used Linux input-device remapping tool — bridging my love for Linux workflows, custom hardware ergonomics, and programmable peripherals.',
      es: 'Contribuciones ocasionales a la popular herramienta de remapeo de dispositivos de entrada en Linux — uniendo Linux, ergonomía y periféricos programables.',
    },
    tags: ['Linux', 'Python', 'Input Devices', 'OSS'],
    url: SITE_CONFIG.inputRemapperUrl,
  },
];
