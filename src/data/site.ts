import type { TechBrandId } from '../components/TechLogo';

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
  nodes: SimpleDiagramNode[];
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
  // Update these URLs anytime — kept in one place for convenience
  githubUrl: 'https://github.com/eduardo',
  linkedinUrl: 'https://www.linkedin.com/in/eduardo-castillovargas',
  themePickerUrl: 'https://github.com/eduardo',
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
      en: 'SysAdmin, Critical Infrastructure, On-Premise AI & Full-Stack',
      es: 'SysAdmin, Infraestructura Crítica, IA On-Premise y Full-Stack',
    },
    subtitle: {
      en: 'Operating high-availability Linux/Windows servers, Proxmox & VMware clusters, hardened networks, 100GbE local AI, and production web software.',
      es: 'Operando servidores Linux/Windows en alta disponibilidad, clústeres Proxmox y VMware, redes endurecidas, IA local en 100GbE y software web en producción.',
    },
    primaryCta: { en: 'Explore Milestones', es: 'Ver Recorrido' },
    secondaryCta: { en: 'Download CV', es: 'Descargar CV' },
    copyEmail: { en: 'Copy Email', es: 'Copiar Correo' },
    copiedToast: { en: 'Email copied to clipboard', es: 'Correo copiado al portapapeles' },
    orbitHint: {
      en: 'Hover to tilt in 3D · Scroll to shift the landscape',
      es: 'Pasa el cursor para inclinar en 3D · Baja para transformar el fondo',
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
    stackTags: ['6× NVIDIA DGX Spark', '100GbE QSFP28', 'vLLM', 'llama.cpp RPC', 'Speculative Decoding', 'Bifrost Proxy'],
    caseStudyId: 'dgx-cluster',
  },
  {
    id: 'clinical-interop-iot',
    side: 'right',
    tone: 'butter',
    perspective: ['infra', 'ai-dev'],
    tag: { en: 'Clinical Interoperability & Facility IoT', es: 'Interoperabilidad Clínica e IoT' },
    periodOrScope: { en: 'HL7 · RIS/PACS · MQTT / Modbus', es: 'HL7 · RIS/PACS · MQTT / Modbus' },
    title: {
      en: 'Mirth Connect HL7 Bridges, Smart Hospital Telemetry & QA',
      es: 'Canales HL7 en Mirth Connect, Automatización Eléctrica y QA',
    },
    summary: {
      en: 'Bridging hospital information systems with diagnostic imaging while automating facility lighting, power monitoring, and observability dashboards.',
      es: 'Integración de mensajería clínica con sistemas de imagenología junto a automatización de iluminación, medición eléctrica hospitalaria y monitoreo continuo.',
    },
    specs: {
      en: [
        'Built and maintained HL7 integration channels in Mirth Connect orchestrating reliable exchanges between clinical platforms and RIS/PACS.',
        'Deployed MQTT & Modbus facility automation with Tasmota-flashed Sonoff devices to schedule lighting and monitor live electrical load.',
        'Instrumented infrastructure visibility with Prometheus & Grafana and protected web workflows using Cypress E2E testing.',
      ],
      es: [
        'Desarrollo y mantenimiento de canales HL7 en Mirth Connect conectando flujos clínicos con RIS/PACS.',
        'Automatización hospitalaria sobre MQTT y Modbus con nodos Sonoff/Tasmota para control de iluminación y telemetría de consumo eléctrico.',
        'Observabilidad en tiempo real con Prometheus y Grafana, complementada con pruebas automatizadas E2E en Cypress.',
      ],
    },
    featuredBrands: ['mqtt', 'grafana'],
    supportingBrands: ['prometheus', 'cypress'],
    stackTags: ['Mirth Connect HL7', 'RIS / PACS', 'MQTT / Modbus', 'Sonoff / Tasmota', 'Prometheus & Grafana', 'Cypress E2E'],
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
    stackTags: ['Vue.js', 'Node.js', 'PostgreSQL', 'Rust & Go', 'Postman API QA', 'Data Modeling'],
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
    stackTags: ['Theme Picker', 'Input Remapper', 'Alpine + Kopia', 'OpenMediaVault', 'RP2040 / QMK', 'ESP8266 / SDR'],
    opensThemeMixer: true,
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
      en: '6× NVIDIA DGX Spark 100GbE clusters, vLLM, llama.cpp RPC, Bifrost, Mirth Connect HL7, MQTT/Modbus.',
      es: 'Clústeres 6× NVIDIA DGX Spark 100GbE, vLLM, llama.cpp RPC, Bifrost, Mirth Connect HL7, MQTT/Modbus.',
    },
    stack: ['NVIDIA DGX Spark', '100GbE QSFP28', 'vLLM / llama.cpp', 'Mirth Connect HL7', 'MQTT / Modbus'],
  },
  {
    id: 'dev',
    title: { en: 'Full-Stack Software & QA', es: 'Software Full-Stack y QA' },
    tone: 'butter',
    perspective: ['ai-dev'],
    purpose: {
      en: 'Vue.js, Node.js, PostgreSQL, Python, Rust, Go, Postman API testing, Cypress E2E.',
      es: 'Vue.js, Node.js, PostgreSQL, Python, Rust, Go, pruebas API Postman, Cypress E2E.',
    },
    stack: ['Vue.js & Node.js', 'PostgreSQL', 'Python / Rust / Go', 'Cypress & Postman'],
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
        'Build HL7 clinical integration channels in Mirth Connect (RIS/PACS) and MQTT/Sonoff facility automation.',
      ],
      es: [
        'Administración integral de servidores Linux (Debian/Ubuntu) y controladores redundantes Windows Server 2019 / Active Directory.',
        'Operación de clústeres Proxmox VE y VMware ESXi con respaldos multisitio automatizados vía PBS y PDM.',
        'Diseño de red corporativa (switches Cisco, routers MikroTik, VLANs) y endurecimiento perimetral en firewalls WatchGuard y OPNsense.',
        'Canales clínicos HL7 en Mirth Connect (RIS/PACS) y automatización hospitalaria sobre MQTT/Tasmota.',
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
      en: 'Private inference path from client request to distributed GPU memory',
      es: 'Recorrido de inferencia privada desde la consulta hasta los nodos distribuidos',
    },
    nodes: [
      {
        id: 'bifrost',
        label: 'Bifrost',
        sub: { en: 'Gateway', es: 'Enrutador' },
        tone: 'butter',
        note: {
          en: 'Routes OpenAI-compatible requests across local models with automatic fallback.',
          es: 'Enruta peticiones compatibles con OpenAI entre modelos locales con respaldo automático.',
        },
      },
      {
        id: 'fabric',
        label: '100GbE',
        sub: { en: 'QSFP28 Link', es: 'Red QSFP28' },
        tone: 'sky',
        note: {
          en: 'High-throughput 100 Gbps interconnect minimizing tensor-transfer overhead between nodes.',
          es: 'Interconexión de 100 Gbps que reduce la latencia al repartir tensores entre nodos.',
        },
      },
      {
        id: 'runtime',
        label: 'vLLM / RPC',
        sub: { en: 'Distributed', es: 'Distribuido' },
        tone: 'mint',
        note: {
          en: 'Combines vLLM serving, llama.cpp RPC workers, and speculative decoding for speed.',
          es: 'Combina vLLM, workers RPC de llama.cpp y decodificación especulativa.',
        },
      },
      {
        id: 'nodes',
        label: '6× DGX',
        sub: { en: '768 GB Pool', es: 'Pool 768 GB' },
        tone: 'peach',
        note: {
          en: 'Six 128 GB unified-memory nodes hosting large quantized & full-context local models.',
          es: 'Seis nodos de 128 GB de memoria unificada alojando modelos grandes en local.',
        },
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
      en: 'Clinical Interoperability & Smart Hospital IoT',
      es: 'Interoperabilidad Clínica y Automatización Hospitalaria',
    },
    summary: {
      en: 'Connecting HL7 clinical systems (Mirth Connect, RIS/PACS) while automating hospital lighting and power monitoring via MQTT/Sonoff and E2E QA.',
      es: 'Integración de sistemas clínicos mediante HL7 (Mirth Connect, RIS/PACS), automatización eléctrica/iluminación sobre MQTT/Sonoff y pruebas E2E.',
    },
    tags: ['Mirth Connect HL7', 'RIS / PACS', 'MQTT / Tasmota', 'Proxmox HA', 'Cypress'],
    diagramCaption: {
      en: 'Clinical messaging and physical facility telemetry sharing monitored infrastructure',
      es: 'Mensajería clínica y telemetría física conviviendo sobre infraestructura monitoreada',
    },
    nodes: [
      {
        id: 'his',
        label: 'HIS / RIS',
        sub: { en: 'Clinical Data', es: 'Datos Clínicos' },
        tone: 'sky',
        note: {
          en: 'Hospital orders and diagnostic imaging workflows requiring reliable message delivery.',
          es: 'Órdenes clínicas y flujos de imagenología que exigen entrega confiable.',
        },
      },
      {
        id: 'mirth',
        label: 'Mirth HL7',
        sub: { en: 'Bridge Bus', es: 'Bus HL7' },
        tone: 'butter',
        note: {
          en: 'Transforms and routes HL7 messages between clinical platforms and RIS/PACS.',
          es: 'Transforma y enruta mensajes HL7 entre plataformas clínicas y RIS/PACS.',
        },
      },
      {
        id: 'mqtt',
        label: 'MQTT Bus',
        sub: { en: 'Sonoff / IoT', es: 'Sonoff / IoT' },
        tone: 'peach',
        note: {
          en: 'Controls facility lighting schedules and monitors electrical consumption on Tasmota nodes.',
          es: 'Controla horarios de iluminación y mide consumo eléctrico con nodos Tasmota.',
        },
      },
      {
        id: 'ops',
        label: 'Proxmox HA',
        sub: { en: 'VLAN + PBS', es: 'VLAN + PBS' },
        tone: 'mint',
        note: {
          en: 'Segmented VLANs, WatchGuard/OPNsense firewalls, and automated PBS backups.',
          es: 'VLANs segmentadas, firewalls WatchGuard/OPNsense y respaldos automáticos en PBS.',
        },
      },
    ],
    drawer: {
      context: {
        en: 'Hospital environments cannot afford silent downtime: clinical systems must exchange HL7 messages cleanly while physical infrastructure and electrical loads require visibility and control.',
        es: 'En un hospital no hay margen para caídas silenciosas: los sistemas clínicos deben intercambiar mensajes HL7 con precisión mientras la infraestructura física y eléctrica exige control continuo.',
      },
      architecture: {
        en: 'Implemented Mirth Connect HL7 channels bridging clinical workflows with RIS/PACS, deployed an MQTT-driven automation stack with Tasmota-flashed Sonoff devices for lighting & energy telemetry, and validated web workflows with Cypress E2E tests.',
        es: 'Implementación de canales HL7 en Mirth Connect para RIS/PACS, automatización de iluminación y consumo eléctrico con Sonoff/Tasmota sobre MQTT/Modbus, y validación de flujos web mediante pruebas E2E con Cypress.',
      },
      outcome: {
        en: 'Reduced manual clinical handoffs, added real-time power visibility across hospital zones, and strengthened overall uptime backed by Proxmox PBS/PDM.',
        es: 'Menor fricción en flujos clínicos, visibilidad energética por zonas hospitalarias y mayor continuidad operativa respaldada por Proxmox PBS/PDM.',
      },
      highlights: {
        en: [
          'HL7 channels orchestrating HIS ↔ RIS/PACS exchanges via Mirth Connect',
          'Automated lighting schedules & live power telemetry over MQTT/Tasmota',
          'Segmented hospital VLANs protected with WatchGuard & OPNsense',
          'Cypress E2E verification protecting user-facing web flows',
        ],
        es: [
          'Canales HL7 conectando flujos clínicos con RIS/PACS en Mirth Connect',
          'Automatización de iluminación y lectura eléctrica sobre MQTT/Tasmota',
          'Segmentación por VLANs protegida con WatchGuard y OPNsense',
          'Pruebas E2E con Cypress para proteger flujos web críticos',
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
      en: 'Clean separation between domain UI, business API rules, and relational integrity',
      es: 'Separación clara entre interfaz operativa, reglas de negocio e integridad relacional',
    },
    nodes: [
      {
        id: 'vue',
        label: 'Vue.js UI',
        sub: { en: 'Operations', es: 'Operación' },
        tone: 'mint',
        note: {
          en: 'Fast operational views tailored for daily field records and client timelines.',
          es: 'Vistas ágiles diseñadas para registros diarios de campo y cronogramas de clientes.',
        },
      },
      {
        id: 'api',
        label: 'Node API',
        sub: { en: 'Domain Logic', es: 'Reglas API' },
        tone: 'butter',
        note: {
          en: 'Structured REST endpoints enforcing validation, roles, and clean audit trails.',
          es: 'Endpoints REST estructurados con validación, permisos y trazabilidad.',
        },
      },
      {
        id: 'pg',
        label: 'PostgreSQL',
        sub: { en: 'Relational DB', es: 'BD Relacional' },
        tone: 'sky',
        note: {
          en: 'Normalized schemas modeling herd events, logistics, vendors, and event budgets.',
          es: 'Esquemas normalizados para trazabilidad ganadera, proveedores y presupuestos.',
        },
      },
      {
        id: 'qa',
        label: 'API QA',
        sub: { en: 'Postman / Tests', es: 'Pruebas API' },
        tone: 'peach',
        note: {
          en: 'Automated request collections verifying edge cases and relational integrity.',
          es: 'Colecciones automatizadas validando casos borde e integridad de datos.',
        },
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
