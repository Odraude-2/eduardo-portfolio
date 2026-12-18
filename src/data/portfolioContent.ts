import { SITE_CONFIG, type Bilingual, type PageLang } from './site';

export type { PageLang };

export interface WorkbenchSystem {
  id: string;
  code: string;
  tone: string;
  owner: string;
  title: string;
  shortSub: string;
  status: string;
  statusKind: 'open' | 'you' | 'done';
  scope: string;
  summary: string;
  architecture: string[];
  outcomes: string[];
  tools: { id: string; label: string }[];
  modelSrc: string;
  modelAlt: string;
}

export interface PortfolioCopy {
  lang: PageLang;
  otherLangLabel: string;
  otherLangHref: string;
  cvHref: string;
  title: string;
  description: string;
  skipLink: string;
  nav: {
    ariaLabel: string;
    menuLabel: string;
    systems: string;
    architecture: string;
    experience: string;
    lab: string;
    stack: string;
    primaryCta: string;
    megaCol1Label: string;
    megaCol1Items: { href: string; title: string; sub: string }[];
    megaCol2Label: string;
    megaCol2Items: { href: string; title: string; sub: string }[];
    megaCardTitle: string;
    megaCardSub: string;
    megaCardAlt: string;
  };
  hero: {
    pillLead: string;
    pillSub: string;
    h1: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    facts: { label: string; value: string }[];
  };
  workbench: {
    heading: string;
    lead: string;
    linkLabel: string;
    appAriaLabel: string;
    winCrumbRoot: string;
    winCrumbLeaf: string;
    winSearch: string;
    sideItems: { label: string; count: string; active?: boolean }[];
    sideViewsLabel: string;
    sideViews: string[];
    colSystem: string;
    colScope: string;
    colState: string;
    colPlane: string;
    detailArchLabel: string;
    detailOutcomeLabel: string;
    detailToolsLabel: string;
    systems: WorkbenchSystem[];
  };
  architecture: {
    heading: string;
    headingMuted: string;
    cards: { title: string; body: string }[];
    dgxDiagram: Record<string, unknown>;
    hospitalDiagram: Record<string, unknown>;
    terminal: {
      title: string;
      branch: string;
      cwdParent: string;
      cwdLeaf: string;
      cmd: string;
      count: string;
      steps: { path: string; n: string; t: string }[];
      sum1Key: string;
      sum1Val: string;
      sum1Dim: string;
      sum2Key: string;
      sum2Val: string;
      sum2Dim: string;
      doneLabel: string;
      doneTime: string;
    };
    pipeline: {
      repo: string;
      ref: string;
      run: string;
      total: string;
      chipRunning: string;
      chipDone: string;
      commitMsg: string;
      sha: string;
      btnCancel: string;
      btnRerun: string;
      steps: { id: string; icon: string; name: string; cmd: string; time: string; displayTime: string; state: 'done' | 'run' | 'wait' }[];
      logs: { step: string; cmd?: boolean; text: string; on?: boolean }[];
    };
  };
  craft: {
    statement: string;
    lead: string;
    cards: { title: string; body: string; href: string; kind: 'theme-picker' | 'input-remapper'; imgAlt: string }[];
  };
  experience: {
    heading: string;
    roles: { role: string; org: string; detail: string; period: string }[];
    credentialsHeading: string;
    credentials: { title: string; detail: string; period: string }[];
    rackAlt: string;
  };
  lab: {
    heading: string;
    lead: string;
    homelabHeading: string;
    homelabText: string;
    diyItems: string[];
    keyboardImgAlt: string;
    qmkHeading: string;
    qmkHint: string;
    qmkLayerLabel: string;
    qmkSoundOn: string;
    qmkSoundOff: string;
  };
  faq: {
    heading: string;
    stackHeading: string;
    stackRows: { category: string; items: string }[];
    stackIcons: readonly { id: string; name: string }[];
    items: { q: string; a: string }[];
  };
  footer: {
    closeHeading: string;
    closeLead: string;
    primaryCta: string;
    lede: string;
    cols: { heading: string; links: { label: string; href: string; external?: boolean; switchLang?: PageLang }[] }[];
    legalCvLabel: string;
    credits: string;
  };
}

export const LAB_TOOL_ICONS = ['proxmox', 'opnsense', 'tailscale', 'cloudflare', 'docker', 'grafana'] as const;

const STACK_ICONS = [
  { id: 'linux-tux', name: 'Linux' },
  { id: 'proxmox', name: 'Proxmox' },
  { id: 'docker', name: 'Docker' },
  { id: 'kubernetes', name: 'Kubernetes' },
  { id: 'cisco', name: 'Cisco' },
  { id: 'opnsense', name: 'OPNsense' },
  { id: 'nvidia', name: 'NVIDIA' },
  { id: 'vue', name: 'Vue.js' },
  { id: 'nodejs', name: 'Node.js' },
  { id: 'postgres', name: 'PostgreSQL' },
  { id: 'rust', name: 'Rust' },
  { id: 'grafana', name: 'Grafana' },
] as const;

interface SystemSpec {
  id: string;
  code: string;
  tone: string;
  statusKind: 'open' | 'you' | 'done';
  modelSrc: string;
  tools: { id: string; label: string | Bilingual }[];
  owner: Bilingual;
  title: Bilingual;
  shortSub: Bilingual;
  status: Bilingual;
  scope: Bilingual;
  summary: Bilingual;
  architecture: Bilingual<string[]>;
  outcomes: Bilingual<string[]>;
  modelAlt: Bilingual;
}

const SYSTEM_SPECS: SystemSpec[] = [
  {
    id: 'proxmox-ha',
    code: 'PV',
    tone: '1',
    statusKind: 'done',
    modelSrc: '/models/server-rack.webp',
    tools: [
      { id: 'proxmox', label: 'Proxmox VE / PBS' },
      { id: 'vmware', label: 'VMware ESXi / Veeam' },
      { id: 'linux-tux', label: 'Linux' },
      { id: 'docker', label: 'Docker' },
    ],
    owner: { en: 'Virtualization & Backups', es: 'Virtualización y Backups' },
    title: { en: 'Proxmox VE/PBS & VMware ESXi/Veeam', es: 'Proxmox VE/PBS y VMware ESXi/Veeam' },
    shortSub: { en: 'Separate hypervisors, PBS & Veeam DR', es: 'Entornos separados: PBS y Veeam Backup' },
    status: { en: 'Active', es: 'Activo' },
    scope: { en: '24/7 Hospital · Separate Environments', es: 'Hospital 24/7 · Entornos Separados' },
    summary: {
      en: 'Independent virtualization environments and backup controls across Proxmox VE (PBS/PDM) and VMware ESXi (Veeam Backup & Replication).',
      es: 'Administración de entornos independientes de virtualización y control de respaldos: Proxmox VE con PBS/PDM y VMware ESXi con Veeam Backup & Replication.',
    },
    architecture: {
      en: [
        'Proxmox VE clusters protected with automated backups, verification, and multi-site replication via Proxmox Backup Server (PBS) and Proxmox Datacenter Manager (PDM).',
        'Separate VMware ESXi environments managed with dedicated Veeam Backup & Replication policies, jobs, and restore checks.',
        'Containerized internal services on Docker and Podman operated under team SLA targets.',
      ],
      es: [
        'Clústeres Proxmox VE protegidos con respaldos automatizados, verificación y replicación multisitio mediante Proxmox Backup Server (PBS) y Proxmox Datacenter Manager (PDM).',
        'Entornos separados de VMware ESXi gestionados con políticas de respaldo, retención y recuperación en Veeam Backup & Replication.',
        'Cargas contenerizadas en Docker y Podman supervisadas bajo SLAs operativos del equipo.',
      ],
    },
    outcomes: {
      en: [
        'Independent, tested restore paths per virtualization stack (PBS for Proxmox VE, Veeam for VMware ESXi).',
        'Coordinated 4-person IT operations covering escalation, patching, and incident response.',
      ],
      es: [
        'Rutas de recuperación verificadas e independientes por tecnología (PBS para Proxmox VE, Veeam para VMware ESXi).',
        'Dirección y coordinación operativa de un equipo técnico de 4 personas.',
      ],
    },
    modelAlt: {
      en: 'Enterprise virtualization server rack hardware render',
      es: 'Render de hardware de rack de servidores de virtualización',
    },
  },
  {
    id: 'dgx-cluster',
    code: 'DG',
    tone: '3',
    statusKind: 'done',
    modelSrc: '/models/dgx-cluster.webp',
    tools: [
      { id: 'nvidia', label: 'NVIDIA' },
      { id: 'python', label: 'Python' },
      { id: 'docker', label: 'Docker' },
      { id: 'kubernetes', label: 'Kubernetes' },
    ],
    owner: { en: '6x NVIDIA DGX Spark', es: '6x NVIDIA DGX Spark' },
    title: { en: 'On-Premise Local AI Inference Cluster', es: 'Clúster de Inferencia de IA Local' },
    shortSub: { en: '768 GB unified memory over 100GbE QSFP28', es: '768 GB unificados sobre red 100GbE QSFP28' },
    status: { en: 'Benchmarked', es: 'Medido' },
    scope: { en: '6 nodes · 100GbE QSFP28 · Off-cloud', es: '6 nodos · 100GbE QSFP28 · 100% local' },
    summary: {
      en: 'Assembled, networked at 100 Gbps, and benchmarked six 128 GB NVIDIA DGX Spark nodes serving private LLMs and local RAG completely on-premise.',
      es: 'Ensamblaje, red a 100 Gbps y benchmarking de seis nodos NVIDIA DGX Spark de 128 GB ejecutando modelos LLM privados y RAG local.',
    },
    architecture: {
      en: [
        'Six 128 GB unified-memory NVIDIA DGX Spark nodes (768 GB aggregate) linked over 100GbE QSFP28.',
        'Distributed llama.cpp RPC workers and vLLM deployments tested with speculative decoding across 1-node and 6-node topologies.',
        'Unified OpenAI-compatible routing proxy via Bifrost fronting internal applications and local RAG pipelines.',
      ],
      es: [
        'Seis nodos NVIDIA DGX Spark de 128 GB (768 GB totales) unidos por enlaces 100GbE QSFP28.',
        'Pruebas de rendimiento con llama.cpp RPC distribuido, vLLM y decodificación especulativa.',
        'Enrutamiento unificado mediante Bifrost exponiendo modelos locales a flujos RAG internos.',
      ],
    },
    outcomes: {
      en: [
        'Private multi-hundred-billion parameter inference running inside local network boundaries.',
        'Single Bifrost endpoint lets client tooling switch models without rewriting integrations.',
      ],
      es: [
        'Inferencia de modelos grandes 100% en local sin fuga de datos hacia terceros.',
        'Un único endpoint compatible con OpenAI para intercambiar modelos sin tocar clientes.',
      ],
    },
    modelAlt: {
      en: 'Six-node NVIDIA DGX Spark 100GbE AI cluster hardware render',
      es: 'Render de hardware del clúster de 6 nodos NVIDIA DGX Spark',
    },
  },
  {
    id: 'core-net',
    code: 'NW',
    tone: '4',
    statusKind: 'done',
    modelSrc: '/models/network-switch.webp',
    tools: [
      { id: 'cisco', label: 'Cisco' },
      { id: 'opnsense', label: 'OPNsense' },
      { id: 'mikrotik', label: 'MikroTik' },
      { id: 'wireguard', label: 'WireGuard' },
      { id: 'tailscale', label: 'Tailscale' },
      { id: 'cloudflare', label: 'Cloudflare' },
    ],
    owner: { en: 'Core Switching & VLANs', es: 'Redes Core y VLANs' },
    title: { en: 'Segmented Corporate Networking & Firewalls', es: 'Segmentación VLAN y Seguridad Perimetral' },
    shortSub: { en: 'Cisco, MikroTik & OPNsense', es: 'Cisco, MikroTik, WatchGuard y OPNsense' },
    status: { en: 'Active', es: 'Activo' },
    scope: { en: 'Multi-site L2/L3 · Zero-Trust', es: 'Multisitio L2/L3 · Zero-Trust' },
    summary: {
      en: 'Physical switching, branch routing, strict VLAN isolation, and encrypted zero-port access built on Cisco, MikroTik, WatchGuard, and OPNsense.',
      es: 'Diseño y endurecimiento de red corporativa sobre switches Cisco, routers MikroTik, firewalls WatchGuard y OPNsense.',
    },
    architecture: {
      en: [
        'Cisco switching and MikroTik routing separating medical, administrative, IoT, and management VLANs.',
        'Perimeter rule hardening, branch tunnels, and traffic inspection on WatchGuard and OPNsense firewalls.',
        'Zero-port remote administration using WireGuard, Tailscale, Cloudflare Tunnels, and internal DNS.',
      ],
      es: [
        'Switching Cisco y routing MikroTik aislando VLANs clínica, administrativa, IoT y gestión.',
        'Políticas perimetrales, inspección y enlaces entre sucursales en WatchGuard y OPNsense.',
        'Acceso administrativo sin puertos públicos vía WireGuard, Tailscale y Cloudflare Tunnels.',
      ],
    },
    outcomes: {
      en: [
        'Hard boundaries prevent facility IoT devices from reaching clinical or core server subnets.',
        'Encrypted administrative overlays eliminate exposed public management ports.',
      ],
      es: [
        'Fronteras estrictas impiden que el IoT edilicio alcance subredes médicas o servidores.',
        'Túneles cifrados para soporte remoto seguro.',
      ],
    },
    modelAlt: {
      en: 'Segmented enterprise network switch and firewall hardware render',
      es: 'Render de hardware de switch corporativo y firewall perimetral',
    },
  },
  {
    id: 'ad-linux',
    code: 'AD',
    tone: '2',
    statusKind: 'done',
    modelSrc: '/models/server-rack.webp',
    tools: [
      { id: 'linux-tux', label: 'Linux' },
      { id: 'debian', label: 'Debian' },
      { id: 'ubuntu', label: 'Ubuntu' },
      { id: 'archlinux', label: 'Arch Linux' },
      { id: 'nixos', label: 'NixOS' },
    ],
    owner: { en: 'Active Directory & Linux', es: 'Active Directory y Linux' },
    title: { en: 'Debian, Ubuntu, Arch, NixOS & Windows AD', es: 'Debian, Ubuntu, Arch, NixOS y Windows AD' },
    shortSub: { en: 'Redundant DCs, OUs and Linux hosts', es: 'Controladores redundantes, OUs y Linux' },
    status: { en: 'Active', es: 'Activo' },
    scope: { en: 'Identity & OS Administration', es: 'Identidad y Sistemas Operativos' },
    summary: {
      en: 'Day-to-day governance of Windows Server 2019 Active Directory alongside Debian, Ubuntu Server, Arch, and NixOS Linux hosts.',
      es: 'Gobierno de Windows Server 2019 Active Directory junto a servidores Linux Debian, Ubuntu Server, Arch y NixOS.',
    },
    architecture: {
      en: [
        'Redundant Windows Server 2019 domain controllers structured with department Organizational Units (OUs).',
        'Hardened Debian and Ubuntu Server production hosts with automated patching and SSH key governance.',
        'Reproducible workstation and lab configurations maintained across Arch Linux and NixOS.',
      ],
      es: [
        'Controladores de dominio redundantes con Unidades Organizacionales (OUs) por departamento.',
        'Servidores Debian y Ubuntu Server endurecidos con parches y acceso por llaves SSH.',
        'Entornos reproducibles mantenidos en Arch Linux y NixOS.',
      ],
    },
    outcomes: {
      en: [
        'Consistent access control and directory availability across hospital workstations and services.',
        'Predictable host recovery using documented Linux configurations.',
      ],
      es: [
        'Control de acceso consistente y alta disponibilidad de directorio en el hospital.',
        'Recuperación predecible de hosts documentados.',
      ],
    },
    modelAlt: {
      en: 'Linux and Windows Server infrastructure rack hardware render',
      es: 'Render de rack de servidores Linux y Windows Server',
    },
  },
  {
    id: 'clinical-hl7',
    code: 'HL',
    tone: '5',
    statusKind: 'done',
    modelSrc: '/models/network-switch.webp',
    tools: [
      { id: 'postgres', label: 'PostgreSQL' },
      { id: 'nodejs', label: 'Middleware' },
      { id: 'linux-tux', label: 'Linux' },
      { id: 'docker', label: 'Docker' },
    ],
    owner: { en: 'Clinical HL7 Middleware', es: 'Middleware Clínico HL7' },
    title: { en: 'Mirth Connect & Custom RIS/PACS ↔ LIS Bridge', es: 'Mirth Connect y Middleware RIS/PACS ↔ LIS' },
    shortSub: { en: 'Custom middleware + Mirth HL7 channels', es: 'Middleware propio + canales HL7 en Mirth' },
    status: { en: 'Active', es: 'Activo' },
    scope: { en: 'Clinical Integration System · HIS / RIS / LIS', es: 'Sistema de Integración Clínica · HIS / RIS / LIS' },
    summary: {
      en: 'Dedicated clinical interoperability system built with Mirth Connect HL7 channels and a custom middleware interconnecting RIS/PACS imaging, LIS laboratory, and HIS workflows.',
      es: 'Sistema dedicado de interoperabilidad clínica construido con canales HL7 en Mirth Connect y un middleware propio para interconectar RIS/PACS, laboratorio (LIS) y el HIS.',
    },
    architecture: {
      en: [
        'Mirth Connect channels transforming and routing HL7 messages (OML, ORM, ORU, PDF) between clinical systems.',
        'Custom-built integration middleware bridging RIS/PACS and LIS with the Hospital Information System (HIS) and PostgreSQL.',
        'Message queue validation, retry handling, and delivery auditing preventing lost diagnostic orders or lab results.',
      ],
      es: [
        'Canales en Mirth Connect para transformación y enrutamiento de mensajería HL7 (OML, ORM, ORU, PDF) entre sistemas clínicos.',
        'Middleware a medida conectando RIS/PACS (imagenología) y LIS (laboratorio) con el sistema hospitalario (HIS) sobre PostgreSQL.',
        'Validación de colas, reintentos controlados y auditoría de entrega para evitar pérdidas de órdenes o resultados.',
      ],
    },
    outcomes: {
      en: [
        'Automated end-to-end order and result exchange between HIS, imaging (RIS/PACS), and laboratory (LIS).',
        'Eliminated manual re-entry across clinical departments with traceable HL7 delivery logs.',
      ],
      es: [
        'Intercambio automatizado de órdenes e informes entre HIS, imagenología (RIS/PACS) y laboratorio (LIS).',
        'Eliminación de doble carga manual con trazabilidad completa por mensaje HL7.',
      ],
    },
    modelAlt: {
      en: 'Clinical HL7 middleware and Mirth Connect integration hardware render',
      es: 'Render de infraestructura para integración clínica HL7 y Mirth Connect',
    },
  },
  {
    id: 'bms-iot',
    code: 'BM',
    tone: '4',
    statusKind: 'done',
    modelSrc: '/models/network-switch.webp',
    tools: [
      { id: 'go', label: 'Go' },
      { id: 'rust', label: 'Rust' },
      { id: 'mqtt', label: 'MQTT' },
      { id: 'postgres', label: 'PostGIS' },
      { id: 'docker', label: 'Docker' },
    ],
    owner: { en: 'Custom Hospital BMS', es: 'BMS Hospitalario Propio' },
    title: { en: 'Go, Rust & Next.js Building Management System', es: 'Plataforma BMS en Go, Rust y Next.js' },
    shortSub: { en: 'Go APIs, Rustlyzer, MQTT, Kafka & PostGIS', es: 'APIs Go, Rustlyzer, MQTT, Kafka y PostGIS' },
    status: { en: 'Active', es: 'Activo' },
    scope: { en: 'Independent Software System · Facility', es: 'Sistema Independiente · Automatización Edilicia' },
    summary: {
      en: 'Custom-engineered Building Management System (BMS) built as a standalone platform for real-time floor maps, lighting/HVAC automation, rules engine, and facility control.',
      es: 'Building Management System (BMS) desarrollado a medida como plataforma independiente para mapas interactivos por piso, control de iluminación/HVAC, motor de reglas y alertas.',
    },
    architecture: {
      en: [
        'Microservices backend in Go (api-core, api-stream WebSockets, automation & notification services) paired with a Rust state analyzer (rustlyzer).',
        'Interactive floor-map frontend in Next.js, React, TypeScript, Leaflet, and Cytoscape with Authentik OIDC and Traefik.',
        'Mosquitto MQTT (Sonoff/Tasmota relays) and Kafka event pipeline backed by PostgreSQL/PostGIS, InfluxDB, and Redis.',
      ],
      es: [
        'Backend de microservicios en Go (api-core, api-stream WebSockets, automatización y notificaciones) junto a un analizador de estado en Rust (rustlyzer).',
        'Frontend interactivo de mapas y topología en Next.js, React, TypeScript, Leaflet y Cytoscape detrás de Traefik y Authentik OIDC.',
        'Mensajería sobre Mosquitto MQTT (Sonoff/Tasmota) y Kafka con persistencia en PostgreSQL/PostGIS, InfluxDB y Redis.',
      ],
    },
    outcomes: {
      en: [
        'Real-time hospital floor control, automated lighting/HVAC schedules, and rule-driven alerts (email, Telegram, FreePBX).',
        'Purpose-built in-house BMS engineered cleanly apart from clinical systems.',
      ],
      es: [
        'Control en tiempo real por piso, horarios de iluminación/HVAC y alertas multicanal (email, Telegram, FreePBX).',
        'Sistema edilicio diseñado e implementado de forma independiente a la integración clínica.',
      ],
    },
    modelAlt: {
      en: 'Custom hospital BMS infrastructure hardware render',
      es: 'Render de hardware para plataforma BMS hospitalaria propia',
    },
  },
  {
    id: 'telemetry',
    code: 'OB',
    tone: '1',
    statusKind: 'done',
    modelSrc: '/models/server-rack.webp',
    tools: [
      { id: 'prometheus', label: 'Prometheus' },
      { id: 'grafana', label: 'Grafana' },
      { id: 'cisco', label: 'SNMP / Cisco' },
      { id: 'linux-tux', label: 'Telegraf' },
    ],
    owner: { en: 'Server & Net Monitoring', es: 'Monitoreo Servidores y Red' },
    title: { en: 'Telegraf, Prometheus, Grafana & OTEL Stack', es: 'Telegraf, Prometheus, Grafana y OTEL' },
    shortSub: { en: 'Telegraf, Prometheus, SNMP, Loki & Grafana', es: 'Telegraf, Prometheus, SNMP, Loki y Grafana' },
    status: { en: 'Live', es: 'En vivo' },
    scope: { en: 'Infrastructure Observability · SLA Alerting', es: 'Observabilidad de Infraestructura · Alertas SLA' },
    summary: {
      en: 'Dedicated server and network observability platform collecting host metrics, switch counters, logs, and traces via Telegraf, Prometheus, OTEL Collector, Loki, and Grafana.',
      es: 'Sistema dedicado de monitoreo de servidores, switches y servicios usando agentes Telegraf, SNMP, Prometheus, InfluxDB, OTEL Collector, Loki, Fluent Bit y Grafana.',
    },
    architecture: {
      en: [
        'Telegraf host agents and SNMP switch collectors shipping Linux/Windows server and Cisco interface metrics.',
        'Prometheus and InfluxDB time-series storage paired with Fluent Bit, OTEL Collector, and Loki for structured logs and traces.',
        'Grafana operational dashboards and automated SLA alerting for proactive incident response.',
      ],
      es: [
        'Agentes Telegraf y sondeo SNMP recopilando métricas de servidores Linux/Windows y puertos de switches Cisco.',
        'Almacenamiento de series de tiempo en Prometheus e InfluxDB junto a trazas y logs en OTEL Collector, Fluent Bit y Loki.',
        'Tableros operativos y alertas SLA en Grafana para respuesta proactiva del equipo técnico.',
      ],
    },
    outcomes: {
      en: [
        'Early detection of link flaps, disk pressure, and service degradation before user tickets arrive.',
        'Unified metrics, logs, and topology visibility across hospital servers and switches.',
      ],
      es: [
        'Detección temprana de caídas de enlaces, saturación de discos o servicios antes de reportes de usuarios.',
        'Visibilidad completa de métricas, logs y topología sobre servidores y red corporativa.',
      ],
    },
    modelAlt: {
      en: 'Infrastructure telemetry server rack hardware render',
      es: 'Render de rack de servidores monitoreado por Telegraf, Prometheus y Grafana',
    },
  },
  {
    id: 'crms-erps',
    code: 'ER',
    tone: '3',
    statusKind: 'open',
    modelSrc: '/models/server-rack.webp',
    tools: [
      { id: 'vue', label: 'Vue.js' },
      { id: 'nodejs', label: 'Node.js' },
      { id: 'postgres', label: 'PostgreSQL' },
      { id: 'typescript', label: 'TypeScript' },
    ],
    owner: { en: 'CRMs & Enterprise ERPs', es: 'CRMs y ERPs a Medida' },
    title: { en: 'CRMs & ERPs: Travel, Livestock & Hospital', es: 'CRMs y ERPs: Viajes, Ganadería y Hospital' },
    shortSub: { en: 'Vue, Node, PostgreSQL & ERP modules', es: 'Vue, Node, PostgreSQL y módulos ERP' },
    status: { en: 'Active', es: 'Activo' },
    scope: { en: 'Full-Stack Development · Production & Active', es: 'Desarrollo Full-Stack · Producción y En Desarrollo' },
    summary: {
      en: 'Design and full-stack development of business CRMs and ERPs for travel agencies, livestock ranches, and hospital ERP modules built on normalized relational schemas.',
      es: 'Desarrollo full-stack de sistemas CRM y ERP para agencias de viajes, haciendas ganaderas y módulos de ERP hospitalario sobre bases de datos relacionales normalizadas.',
    },
    architecture: {
      en: [
        'Custom CRM and ERP platforms supporting travel agency operations, livestock ranch traceability, and active hospital ERP development.',
        'Front-end operational workflows in Vue.js and Angular paired with structured Node.js and .NET REST APIs.',
        'Normalized PostgreSQL schemas preserving transactional consistency across clients, inventory, suppliers, and billing.',
      ],
      es: [
        'Plataformas CRM y ERP para operación de agencias de viajes, gestión de haciendas ganaderas y ERP hospitalario en desarrollo.',
        'Interfaces operativas en Vue.js y Angular conectadas a APIs REST en Node.js y .NET.',
        'Esquemas PostgreSQL normalizados garantizando integridad entre clientes, inventario, proveedores y facturación.',
      ],
    },
    outcomes: {
      en: [
        'Replaced fragmented spreadsheets with centralized, queryable domain platforms across three industries.',
        'Clean separation between UI modules, API validation rules, and relational data constraints.',
      ],
      es: [
        'Reemplazo de planillas dispersas por sistemas centrales consultables en múltiples rubros.',
        'Separación limpia entre módulos de interfaz, reglas de negocio API y restricciones relacionales.',
      ],
    },
    modelAlt: {
      en: 'Application server rack hosting CRM and ERP production workloads',
      es: 'Render de rack de servidores ejecutando aplicaciones CRM y ERP',
    },
  },
  {
    id: 'cicd-qa',
    code: 'CI',
    tone: '5',
    statusKind: 'done',
    modelSrc: '/models/split-keyboard.webp',
    tools: [
      { id: 'git', label: { en: 'Git & CI/CD', es: 'Git y CI/CD' } },
      { id: 'docker', label: 'Docker' },
      { id: 'postman', label: 'Postman' },
      { id: 'cypress', label: 'Cypress' },
    ],
    owner: { en: 'CI/CD & API Testing', es: 'CI/CD y API Testing' },
    title: { en: 'CI/CD Pipelines, API Testing & QA Automation', es: 'Pipelines CI/CD, API Testing y QA Automatizado' },
    shortSub: { en: 'GitLab CI, Postman suites & Cypress', es: 'GitLab CI, baterías Postman y Cypress' },
    status: { en: 'Active', es: 'Activo' },
    scope: { en: 'CI/CD Automation · ERP & API QA', es: 'Automatización CI/CD · QA de ERP y APIs' },
    summary: {
      en: 'Automated CI/CD build, test, and container deployment pipelines paired with Postman API testing and database integrity audits across CRM and hospital ERP releases.',
      es: 'Pipelines automatizados de compilación, pruebas y despliegue CI/CD junto a baterías de API testing en Postman y depuración de bases de datos para CRMs y ERP hospitalario.',
    },
    architecture: {
      en: [
        'CI/CD pipelines (GitLab CI/CD and GitHub Actions) automating dependency builds, Docker images, and zero-surprise rollouts.',
        'Comprehensive Postman API test collections and Cypress E2E suites validating endpoints and contracts before production.',
        'Pre-release PostgreSQL integrity audits preventing schema drift and runtime regressions.',
      ],
      es: [
        'Pipelines CI/CD (GitLab CI/CD y GitHub Actions) automatizando builds, contenedores Docker y despliegues reproducibles.',
        'Colecciones automatizadas de API testing en Postman y pruebas E2E en Cypress antes de cada pase a producción.',
        'Auditorías de integridad en PostgreSQL para evitar regresiones y fallos en producción.',
      ],
    },
    outcomes: {
      en: [
        'Repeatable build-test-deploy pipelines catching API and database regressions before release.',
        'Faster, safer production iterations across web platforms and internal hospital services.',
      ],
      es: [
        'Entregas repetibles que detectan errores de contratos API y datos antes del despliegue.',
        'Iteraciones más rápidas y seguras en plataformas web y servicios hospitalarios internos.',
      ],
    },
    modelAlt: {
      en: 'Custom mechanical split keyboard used for CI/CD engineering and API testing',
      es: 'Teclado mecánico split RP2040 usado para ingeniería CI/CD y API testing',
    },
  },
];

function buildSystems(lang: PageLang): WorkbenchSystem[] {
  return SYSTEM_SPECS.map((s) => ({
    id: s.id,
    code: s.code,
    tone: s.tone,
    statusKind: s.statusKind,
    modelSrc: s.modelSrc,
    tools: s.tools.map((t) => ({
      id: t.id,
      label: typeof t.label === 'string' ? t.label : t.label[lang],
    })),
    owner: s.owner[lang],
    title: s.title[lang],
    shortSub: s.shortSub[lang],
    status: s.status[lang],
    scope: s.scope[lang],
    summary: s.summary[lang],
    architecture: s.architecture[lang],
    outcomes: s.outcomes[lang],
    modelAlt: s.modelAlt[lang],
  }));
}

function buildDgxDiagram(lang: PageLang) {
  return {
    layout: 'hub',
    alt:
      lang === 'en'
        ? 'Bifrost coordinates vLLM, llama.cpp RPC, Python RAG, Docker, Kubernetes, and six NVIDIA DGX Spark nodes over 100GbE QSFP28.'
        : 'Bifrost coordina vLLM, llama.cpp RPC, Python RAG, Docker, Kubernetes y seis nodos NVIDIA DGX Spark sobre 100GbE QSFP28.',
    center: { label: 'Bifrost', icon: 'nvidia' },
    spokes: [
      { label: 'vLLM', icon: 'ui:cpu' },
      { label: 'RPC', icon: 'ui:network' },
      { label: 'Python', icon: 'python' },
      { label: 'Docker', icon: 'docker' },
      { label: 'K8s', icon: 'kubernetes' },
      { label: '6x DGX', icon: 'ui:server' },
    ],
  };
}

function buildHospitalDiagram(lang: PageLang) {
  return {
    layout: 'fanin',
    alt:
      lang === 'en'
        ? 'Custom Go BMS services, Rustlyzer state analyzer, MQTT building devices, and Telegraf server collectors feed Prometheus and Grafana.'
        : 'Servicios BMS en Go, analizador Rustlyzer en Rust, dispositivos MQTT edilicios y agentes Telegraf en servidores alimentan Prometheus y Grafana.',
    sources: [
      { label: 'Go BMS API', icon: 'go', sub: lang === 'en' ? 'Core & WS' : 'Core y WS' },
      { label: 'Rustlyzer', icon: 'rust', sub: lang === 'en' ? 'Analyzer' : 'Analizador' },
      { label: 'MQTT / IoT', icon: 'mqtt', sub: lang === 'en' ? 'Facility' : 'Edificio' },
      { label: 'Telegraf', icon: 'linux-tux', sub: lang === 'en' ? 'Servers' : 'Servidores' },
    ],
    target: { label: 'Prometheus', icon: 'prometheus' },
    then: { label: 'Grafana', icon: 'grafana', meta: lang === 'en' ? 'SLA live' : 'SLA activo' },
  };
}

function buildTerminal(lang: PageLang) {
  const en = lang === 'en';
  return {
    title: 'hospital/ops',
    branch: 'prod',
    cwdParent: 'hospital/',
    cwdLeaf: 'ops',
    cmd: 'ops-check --env all',
    count: en ? '4 of 4 suites' : '4 de 4 bloques',
    steps: [
      { path: 'proxmox/pbs-sync.sh', n: en ? '2 sites' : '2 sitios', t: '380ms' },
      { path: 'vmware/veeam-jobs.sh', n: 'ESXi DR', t: '295ms' },
      { path: 'mirth/hl7-bridge.sh', n: 'RIS↔LIS', t: '214ms' },
      { path: 'bms/telegraf-prom.sh', n: 'Grafana', t: '410ms' },
    ],
    sum1Key: en ? 'Stacks' : 'Entornos',
    sum1Val: en ? '4 separate' : '4 separados',
    sum1Dim: '(4)',
    sum2Key: en ? 'Checks' : 'Controles',
    sum2Val: en ? '32 passed' : '32 correctos',
    sum2Dim: '(32)',
    doneLabel: en ? 'Done' : 'Listo',
    doneTime: en ? 'in 1.30s' : 'en 1.30s',
  };
}

function buildPipeline(lang: PageLang) {
  const en = lang === 'en';
  const queued = en ? 'Queued' : 'En cola';
  return {
    repo: 'eduardo/erp-core-api',
    ref: 'main',
    run: '#418',
    total: '1m 14s',
    chipRunning: en ? 'Running' : 'Ejecutando',
    chipDone: en ? 'Passed' : 'Aprobado',
    commitMsg: en ? 'Validate ERP billing & API contracts' : 'Validar módulos ERP y contratos API',
    sha: '7c4e2a9',
    btnCancel: en ? 'Cancel' : 'Cancelar',
    btnRerun: en ? 'Re-run' : 'Re-ejecutar',
    steps: [
      { id: 'checkout', icon: 'git', name: 'Checkout', cmd: 'git fetch --depth 1', time: '3s', displayTime: '3s', state: 'done' as const },
      { id: 'install', icon: 'npm', name: en ? 'CI Build' : 'Build CI', cmd: 'npm ci && npm run build', time: '24s', displayTime: '24s', state: 'done' as const },
      { id: 'test', icon: 'postman', name: 'API Test', cmd: 'newman run erp-api.json', time: '31s', displayTime: '19s', state: 'run' as const },
      { id: 'e2e', icon: 'cypress', name: en ? 'E2E QA' : 'QA E2E', cmd: 'cypress run --headless', time: '42s', displayTime: queued, state: 'wait' as const },
      { id: 'deploy', icon: 'docker', name: en ? 'CD Rollout' : 'CD Deploy', cmd: 'docker compose up -d', time: '16s', displayTime: queued, state: 'wait' as const },
    ],
    logs: [
      { step: 'checkout', cmd: true, text: 'git fetch --depth 1 origin main' },
      { step: 'checkout', text: en ? 'HEAD is now at 7c4e2a9 Validate ERP billing & API contracts' : 'HEAD en 7c4e2a9 Validar módulos ERP y contratos API' },
      { step: 'install', cmd: true, text: 'npm ci && npm run build' },
      { step: 'install', text: en ? 'compiled CRM/ERP bundle in 4s' : 'paquete CRM/ERP compilado en 4s' },
      { step: 'test', cmd: true, text: 'newman run postman/erp-api.json', on: true },
      { step: 'test', text: en ? 'hospital-erp/orders: 28 assertions passed' : 'erp-hospital/ordenes: 28 aserciones aprobadas', on: true },
      { step: 'test', text: en ? 'travel-livestock-crm: 22 assertions passed' : 'crm-viajes-ganaderia: 22 aserciones aprobadas', on: true },
      { step: 'e2e', cmd: true, text: 'cypress run --headless' },
      { step: 'e2e', text: en ? 'All 14 browser specs passed' : '14 pruebas E2E aprobadas' },
      { step: 'deploy', cmd: true, text: 'docker compose up -d' },
      { step: 'deploy', text: en ? 'CI/CD container rollout healthy' : 'despliegue CI/CD en contenedores activo' },
    ],
  };
}

export function getPortfolioCopy(lang: PageLang): PortfolioCopy {
  const en = lang === 'en';
  const cvHref = en ? '/cv/' : '/cv/?lang=es';
  const otherLangHref = en ? '/es/' : '/';

  return {
    lang,
    otherLangLabel: en ? 'Español' : 'English',
    otherLangHref,
    cvHref,
    title: en
      ? 'Eduardo: IT infrastructure and full-stack engineering'
      : 'Eduardo: infraestructura TI e ingeniería full-stack',
    description: en
      ? 'Systems administrator leading a 4-person hospital IT team in Santa Cruz, Bolivia, operating Proxmox HA clusters, HL7 clinical routing, 100GbE local AI, and full-stack software.'
      : 'Administrador de sistemas liderando un equipo TI de 4 personas en un hospital universitario de Santa Cruz, Bolivia: Proxmox HA, HL7 clínico, IA local en 100GbE y software web.',
    skipLink: en ? 'Skip to content' : 'Ir al contenido',
    nav: {
      ariaLabel: en ? 'Main' : 'Principal',
      menuLabel: en ? 'Menu' : 'Menú',
      systems: en ? 'Systems' : 'Sistemas',
      architecture: en ? 'Architecture' : 'Arquitectura',
      experience: en ? 'Experience' : 'Experiencia',
      lab: 'Lab',
      stack: 'Stack',
      primaryCta: en ? 'Download CV' : 'Descargar CV',
      megaCol1Label: en ? 'Production' : 'Producción',
      megaCol1Items: [
        {
          href: '#workbench',
          title: en ? 'Systems console' : 'Consola de sistemas',
          sub: en ? 'Virtualization, AD, networks and apps' : 'Virtualización, AD, redes y aplicaciones',
        },
        {
          href: '#architecture',
          title: en ? 'Network topologies' : 'Topologías de red',
          sub: en ? '100GbE DGX cluster and isolated HL7' : 'Clúster DGX 100GbE y plano HL7 aislado',
        },
        {
          href: '#experience',
          title: en ? 'Career ledger' : 'Trayectoria',
          sub: en ? 'Hospital IT lead, QA and teaching' : 'Líder TI hospitalario, QA y docencia',
        },
      ],
      megaCol2Label: en ? 'Engineering' : 'Ingeniería',
      megaCol2Items: [
        {
          href: '#craft',
          title: en ? 'Open source' : 'Open source',
          sub: en ? 'Theme Picker and Input Remapper' : 'Theme Picker e Input Remapper',
        },
        {
          href: '#lab',
          title: en ? 'Hardware bench' : 'Laboratorio y hardware',
          sub: en ? 'Proxmox homelab and QMK keyboard' : 'Homelab Proxmox y teclado QMK',
        },
        {
          href: '#faq',
          title: en ? 'Stack and FAQ' : 'Stack y preguntas',
          sub: en ? 'Languages, availability and references' : 'Lenguajes, disponibilidad y referencias',
        },
      ],
      megaCardTitle: '6x NVIDIA DGX Spark',
      megaCardSub: en ? '768 GB local LLM cluster on 100GbE QSFP28' : 'Clúster LLM local de 768 GB en 100GbE QSFP28',
      megaCardAlt: en
        ? 'Six-node NVIDIA DGX Spark local inference cluster hardware render'
        : 'Render de hardware del clúster local de 6 nodos NVIDIA DGX Spark',
    },
    hero: {
      pillLead: en ? 'Hospital IT Team Lead' : 'Líder de Infraestructura TI',
      pillSub: SITE_CONFIG.location,
      h1: en ? 'IT infrastructure and systems engineering' : 'Infraestructura TI e ingeniería de sistemas',
      lead: en
        ? 'Leading a 4-person hospital IT team in Santa Cruz, Bolivia. Separate Proxmox VE/PBS and VMware ESXi/Veeam stacks, custom Mirth HL7 middleware, Go/Rust BMS, 100GbE local AI, CI/CD, and ERPs.'
        : 'Lidero un equipo TI de 4 personas en un hospital universitario. Entornos Proxmox VE/PBS y VMware ESXi/Veeam, middleware HL7, BMS propio en Go/Rust, IA local 100GbE, CI/CD y ERPs.',
      primaryCta: en ? 'Download CV' : 'Descargar CV',
      secondaryCta: en ? 'See systems' : 'Ver sistemas',
      facts: [
        { label: en ? 'Virtualization & DR' : 'Virtualización y DR', value: 'Proxmox VE/PBS · ESXi/Veeam' },
        { label: en ? 'Clinical Middleware' : 'Middleware Clínico', value: 'Mirth HL7 · RIS/PACS ↔ LIS' },
        { label: en ? 'BMS & Monitoring' : 'BMS y Monitoreo', value: 'Go · Rust · Telegraf · Grafana' },
        { label: en ? 'AI & Software' : 'IA y Software', value: '6x DGX 100GbE · CI/CD · ERPs' },
      ],
    },
    workbench: {
      heading: en ? 'Four production domains in one console' : 'Cuatro dominios productivos en una consola',
      lead: en
        ? 'Select any system row to inspect the protocols, hardware boundaries, and outcomes across hospital operations, local AI clusters, and web software.'
        : 'Selecciona cualquier fila para revisar los protocolos, el aislamiento de red y los resultados en operación hospitalaria, IA local y desarrollo web.',
      linkLabel: en ? 'See topologies' : 'Ver topologías',
      appAriaLabel: en
        ? 'Interactive systems console listing nine production infrastructure and software environments beside the selected architecture detail'
        : 'Consola interactiva listando nueve entornos reales de infraestructura y software junto al detalle arquitectónico seleccionado',
      winCrumbRoot: en ? 'Systems' : 'Sistemas',
      winCrumbLeaf: en ? 'Production' : 'Producción',
      winSearch: en ? 'Search' : 'Buscar',
      sideItems: [
        { label: en ? 'All' : 'Todos', count: '9', active: true },
        { label: 'Hospital', count: '5' },
        { label: en ? 'AI' : 'IA', count: '1' },
        { label: 'Software', count: '3' },
      ],
      sideViewsLabel: en ? 'Planes' : 'Planos',
      sideViews: en ? ['Virtualization', 'Security', 'Telemetry'] : ['Virtualización', 'Seguridad', 'Telemetría'],
      colSystem: en ? 'System' : 'Sistema',
      colScope: en ? 'Scope' : 'Alcance',
      colState: en ? 'State' : 'Estado',
      colPlane: en ? 'Plane' : 'Plano',
      detailArchLabel: en ? 'Architecture' : 'Arquitectura',
      detailOutcomeLabel: en ? 'Operational result' : 'Resultado operativo',
      detailToolsLabel: en ? 'Tools in production' : 'Herramientas en uso',
      systems: buildSystems(lang),
    },
    architecture: {
      heading: en ? 'Network topologies and verification runs.' : 'Topologías de red y verificaciones.',
      headingMuted: en
        ? 'Two live system diagrams and two automated checks.'
        : 'Dos diagramas reales y dos flujos automatizados.',
      cards: en
        ? [
            {
              title: 'DGX Spark 100GbE inference',
              body: 'Bifrost fronts vLLM and llama.cpp RPC across six 128 GB NVIDIA DGX Spark nodes for private models and local RAG.',
            },
            {
              title: 'Backups and infrastructure checks',
              body: 'Automated runs verify Proxmox PBS replication, separate VMware Veeam jobs, Mirth HL7 middleware, and Telegraf collectors.',
            },
            {
              title: 'Custom BMS and server monitoring',
              body: 'Standalone Go, Rust (rustlyzer), and MQTT building platform alongside Telegraf, SNMP, Prometheus, and Grafana monitoring.',
            },
            {
              title: 'CI/CD pipelines and API tests',
              body: 'CRM and ERP releases run automated CI/CD builds, Postman API suites, Cypress flows, and Docker rollouts.',
            },
          ]
        : [
            {
              title: 'Inferencia LLM en 6x DGX Spark 100GbE',
              body: 'Bifrost enruta vLLM y llama.cpp RPC sobre seis nodos NVIDIA DGX Spark de 128 GB para modelos privados y RAG local.',
            },
            {
              title: 'Respaldos y controles de infraestructura',
              body: 'Controles automatizados validan replicación Proxmox PBS, trabajos Veeam en ESXi, middleware HL7 y agentes Telegraf.',
            },
            {
              title: 'BMS propio y monitoreo de servidores',
              body: 'Plataforma BMS en Go, Rust (rustlyzer) y MQTT junto al monitoreo con Telegraf, Prometheus y Grafana.',
            },
            {
              title: 'Pipelines CI/CD y API testing',
              body: 'Los despliegues de CRMs y ERPs ejecutan builds CI/CD, baterías Postman, flujos Cypress y publicación en Docker.',
            },
          ],
      dgxDiagram: buildDgxDiagram(lang),
      hospitalDiagram: buildHospitalDiagram(lang),
      terminal: buildTerminal(lang),
      pipeline: buildPipeline(lang),
    },
    craft: {
      statement: en ? 'Bare metal to production code' : 'Del fierro al código en producción',
      lead: en
        ? 'Open-source Linux tools I build and contribute to for terminal ergonomics and programmable input devices.'
        : 'Herramientas open-source para Linux que desarrollo y mantengo para ergonomía en terminal y periféricos programables.',
      cards: [
        {
          kind: 'theme-picker',
          href: SITE_CONFIG.themePickerUrl,
          title: en ? 'Open Theme Picker on GitHub' : 'Abrir Theme Picker en GitHub',
          body: en
            ? 'Interactive Oh My Zsh theme switcher built to preview and apply shell prompts across Linux workstations in seconds.'
            : 'Selector interactivo de temas para Oh My Zsh creado para previsualizar y aplicar prompts en estaciones Linux al instante.',
          imgAlt: en
            ? 'Theme Picker interactive Oh My Zsh terminal theme switcher preview'
            : 'Vista previa de la interfaz de terminal de Theme Picker para Oh My Zsh',
        },
        {
          kind: 'input-remapper',
          href: SITE_CONFIG.inputRemapperUrl,
          title: en ? 'See Input Remapper contributions' : 'Ver aportes a Input Remapper',
          body: en
            ? 'Open-source contributions to the Linux input-device remapper for custom key layers, macros, and hardware ergonomics.'
            : 'Contribuciones open-source a la herramienta de remapeo de entrada en Linux para capas personalizadas, macros y ergonomía.',
          imgAlt: en
            ? 'Input Remapper Linux device mapping configuration preview'
            : 'Vista previa de configuración de remapeo de dispositivos en Input Remapper para Linux',
        },
      ],
    },
    experience: {
      heading: en ? 'Hospital IT and engineering experience' : 'Experiencia y formación',
      roles: [
        {
          org: 'Hospital Universitario Martín Dockweiler',
          role: en
            ? 'IT Infrastructure & Systems Admin (Team Lead)'
            : 'Administrador de Infraestructura y Sistemas TI (Líder)',
          detail: en
            ? '4-person IT team, Linux/Win2019 AD, separate Proxmox VE/PBS and VMware ESXi/Veeam environments, custom Mirth HL7 RIS/PACS↔LIS middleware, and Go/Rust BMS + Telegraf/Prometheus monitoring.'
            : 'Equipo de 4 personas, Linux/Win2019 AD, entornos separados Proxmox VE/PBS y VMware ESXi/Veeam, middleware HL7 RIS/PACS↔LIS en Mirth Connect, y BMS propio en Go/Rust + monitoreo Telegraf/Prometheus.',
          period: en ? 'Dec 2025 – Present' : 'Dic 2025 – Presente',
        },
        {
          org: 'Puntocom S.R.L.',
          role: en ? 'Front-End & QA (API Testing) Intern' : 'Pasante Desarrollador Front-End y QA (API Testing)',
          detail: en
            ? 'UX improvements, automated Postman API test collections, and production database integrity audits.'
            : 'Mejoras de UX, baterías automatizadas de pruebas API con Postman y depuración de integridad en bases de datos.',
          period: en ? 'Apr – Oct 2025' : 'Abr – Oct 2025',
        },
        {
          org: 'Universidad de Aquino Bolivia (UDABOL)',
          role: en ? 'Programming I & II Teaching Assistant' : 'Auxiliar de Programación I y II',
          detail: en
            ? 'Taught programming foundations, debugging, and algorithms to two cohorts of roughly 30 students each.'
            : 'Enseñanza de fundamentos lógicos, depuración y algoritmos a dos grupos de aproximadamente 30 estudiantes.',
          period: en ? 'Oct 2024 – Apr 2025' : 'Oct 2024 – Abr 2025',
        },
        {
          org: 'Teatro René Moreno',
          role: en ? 'Sales Advisor & Operations Supervisor' : 'Asesor de Ventas y Supervisor Operativo',
          detail: en
            ? 'Commercial operations, inventory control, supplier coordination, and supervision of a 3-person team.'
            : 'Estrategias comerciales, control de inventario, trato con proveedores y supervisión de un equipo de 3 personas.',
          period: en ? 'Apr 2021 – Oct 2024' : 'Abr 2021 – Oct 2024',
        },
      ],
      credentialsHeading: en ? 'Education and certifications' : 'Formación y certificaciones',
      credentials: [
        {
          title: en ? 'B.S. in Systems Engineering (Thesis Stage)' : 'Ingeniería de Sistemas (Etapa de Tesis)',
          detail: 'UDABOL · Santa Cruz de la Sierra',
          period: en ? 'Aug 2022 – Present' : 'Ago 2022 – En curso',
        },
        {
          title: en
            ? 'Networking Basics (Cisco Networking Academy — CCNA)'
            : 'Conceptos Básicos de Redes (Cisco Networking Academy — CCNA)',
          detail: en ? 'Routing, switching, and VLAN fundamentals' : 'Fundamentos de routing, switching y VLANs',
          period: 'May 2024',
        },
        {
          title: en
            ? 'XXIX International Congress of Computer Science (CICC)'
            : 'XXIX Congreso Internacional de Ciencias de la Computación',
          detail: en
            ? 'UDABOL · AI & Blockchain Bootcamp at UPSA (Sep 2024)'
            : 'UDABOL · Bootcamp IA y Blockchain en UPSA (Sep 2024)',
          period: 'Jun 2025',
        },
        {
          title: en ? 'English Program (Complete)' : 'Programa Completo de Inglés',
          detail: en
            ? 'Centro Boliviano Americano (CBA) · Spanish Native, English Advanced'
            : 'Centro Boliviano Americano (CBA) · Español nativo, inglés avanzado',
          period: '2021',
        },
      ],
      rackAlt: en
        ? 'Enterprise virtualization server rack hardware render'
        : 'Render de hardware de rack de servidores empresariales',
    },
    lab: {
      heading: en ? 'Proxmox homelab and QMK keyboard' : 'Laboratorio personal y hardware',
      lead: en
        ? 'Self-hosted infrastructure and custom electronics maintained outside working hours.'
        : 'Infraestructura autoalojada y proyectos de electrónica mantenidos fuera del horario de trabajo.',
      homelabHeading: en ? 'Proxmox homelab and DIY bench' : 'Homelab Proxmox y banco DIY',
      homelabText: en
        ? 'Dedicated Proxmox host, redundant OpenMediaVault NAS, OPNsense firewall, automated encrypted Alpine Linux + Kopia backups, Nextcloud, Immich, AdGuard Home, and zero-port access over Tailscale and Cloudflare Tunnels.'
        : 'Servidor Proxmox dedicado, NAS redundante en OpenMediaVault, firewall OPNsense, respaldos cifrados en Alpine Linux + Kopia, Nextcloud, Immich, AdGuard Home y acceso sin puertos abiertos por Tailscale y Cloudflare Tunnels.',
      diyItems: en
        ? [
            'Hand-soldered RP2040 / QMK ergonomic split keyboard',
            'ESP8266 / WLED ambient lighting nodes and local weather sensors',
            'Custom antennas for Software-Defined Radio (SDR) and DIY audio',
          ]
        : [
            'Teclado mecánico split RP2040 / QMK soldado a mano',
            'Nodos de iluminación ESP8266 / WLED y sensores meteorológicos locales',
            'Antenas artesanales para SDR y proyectos de audio DIY',
          ],
      keyboardImgAlt: en
        ? 'Hand-soldered RP2040 split ergonomic mechanical keyboard hardware render'
        : 'Render de hardware del teclado mecánico split RP2040 soldado a mano',
      qmkHeading: en ? 'Interactive RP2040 / QMK matrix' : 'Matriz interactiva RP2040 / QMK',
      qmkHint: en
        ? 'Type on your keyboard or click any key to test BASE, SYM, and NAV layers.'
        : 'Escribe en tu teclado físico o haz clic en las teclas para probar capas BASE, SYM y NAV.',
      qmkLayerLabel: en ? 'QMK layers' : 'Capas QMK',
      qmkSoundOn: en ? 'Sound on' : 'Sonido activo',
      qmkSoundOff: en ? 'Sound off' : 'Sin sonido',
    },
    faq: {
      heading: en ? 'Technical stack and recruiter FAQ' : 'Stack técnico y preguntas frecuentes',
      stackHeading: en ? 'Full technical index' : 'Índice técnico completo',
      stackRows: [
        {
          category: en ? 'Languages' : 'Lenguajes',
          items: 'Java, C, C#, TypeScript, JavaScript, Python, Rust, Go, SQL',
        },
        {
          category: en ? 'Frameworks, CI/CD & QA' : 'Frameworks, CI/CD y QA',
          items: en
            ? 'Vue.js, Angular, Node.js, .NET, PostgreSQL (pgAdmin, Supabase), CI/CD (GitLab CI, GitHub Actions), Postman API Testing, Cypress'
            : 'Vue.js, Angular, Node.js, .NET, PostgreSQL (pgAdmin, Supabase), CI/CD (GitLab CI, GitHub Actions), API Testing (Postman), Cypress',
        },
        {
          category: en ? 'Systems & Virtualization' : 'Sistemas y Virtualización',
          items: 'Linux (Debian, Ubuntu, Arch, NixOS), Windows Server / AD, Proxmox VE/PBS/PDM, VMware ESXi, Veeam Backup, Docker, Podman, Kubernetes',
        },
        {
          category: en ? 'Networking & Security' : 'Redes y Seguridad',
          items: en
            ? 'Cisco, MikroTik, L3 VLANs, WatchGuard, OPNsense, WireGuard, Tailscale, Cloudflare Tunnels, DNS'
            : 'Cisco, MikroTik, VLANs Capa 3, WatchGuard, OPNsense, WireGuard, Tailscale, Cloudflare Tunnels, DNS',
        },
        {
          category: en ? 'Clinical Middleware, BMS & AI' : 'Middleware Clínico, BMS e IA',
          items: en
            ? 'Mirth Connect HL7 + custom RIS/PACS↔LIS middleware, Go/Rust BMS (MQTT, Kafka, PostGIS, InfluxDB), Telegraf, Prometheus, Grafana, OTEL/Loki, 6x DGX Spark, vLLM, llama.cpp, Bifrost'
            : 'Mirth Connect HL7 + middleware propio RIS/PACS↔LIS, BMS propio en Go/Rust (MQTT, Kafka, PostGIS, InfluxDB), Telegraf, Prometheus, Grafana, OTEL/Loki, 6x DGX Spark, vLLM, llama.cpp, Bifrost',
        },
      ],
      stackIcons: STACK_ICONS,
      items: en
        ? [
            {
              q: 'Which infrastructure and software roles fit?',
              a: 'Infrastructure and systems engineering, on-premise AI cluster deployment, and full-stack web consulting for remote or hybrid teams.',
            },
            {
              q: 'Where in Bolivia and which languages?',
              a: 'Santa Cruz de la Sierra, Bolivia (UTC-4). Native Spanish, advanced English (CBA complete program), and basic Portuguese.',
            },
            {
              q: 'How does the printable A4 CV work?',
              a: 'Open the dedicated A4 CV page from any Download CV button to switch between English and Spanish and print or save as PDF.',
            },
            {
              q: 'Hospital and client references',
              a: 'Verifiable references from Hospital Universitario Martín Dockweiler, Puntocom S.R.L., and Teatro René Moreno are available on request.',
            },
          ]
        : [
            {
              q: '¿Qué tipo de roles y proyectos buscas?',
              a: 'Ingeniería de infraestructura y SysAdmin, arquitectura de clústeres de IA local y consultoría full-stack para equipos remotos o híbridos.',
            },
            {
              q: '¿Dónde te encuentras y en qué idiomas trabajas?',
              a: 'Santa Cruz de la Sierra, Bolivia (UTC-4). Español nativo, inglés avanzado (programa completo CBA) y portugués básico.',
            },
            {
              q: '¿Cómo descargar una versión lista para imprimir en PDF?',
              a: 'Abre la vista A4 desde cualquier botón Descargar CV para alternar entre español e inglés e imprimir o guardar como PDF.',
            },
            {
              q: '¿Tienes referencias laborales disponibles?',
              a: 'Referencias verificables del Hospital Universitario Martín Dockweiler, Puntocom S.R.L. y Teatro René Moreno disponibles a solicitud.',
            },
          ],
    },
    footer: {
      closeHeading: en ? 'Download the full A4 CV' : 'Descarga el CV completo en A4',
      closeLead: en
        ? 'Bilingual English and Spanish résumé formatted for print, or reach out directly for remote and hybrid infrastructure work.'
        : 'Currículum bilingüe en español e inglés listo para imprimir o guardar en PDF, o escribe directamente para proyectos remotos e híbridos.',
      primaryCta: en ? 'Download CV' : 'Descargar CV',
      lede: en
        ? 'IT infrastructure, Health IT routing, local AI clusters, and full-stack software from Santa Cruz, Bolivia.'
        : 'Infraestructura TI, integración clínica HL7, IA local y desarrollo full-stack en Santa Cruz, Bolivia.',
      cols: [
        {
          heading: en ? 'Systems' : 'Sistemas',
          links: [
            { label: en ? 'Console' : 'Consola', href: '#workbench' },
            { label: en ? 'Topologies' : 'Topologías', href: '#architecture' },
            { label: en ? 'Hardware lab' : 'Laboratorio', href: '#lab' },
          ],
        },
        {
          heading: en ? 'Background' : 'Perfil',
          links: [
            { label: en ? 'Experience' : 'Experiencia', href: '#experience' },
            { label: 'Open source', href: '#craft' },
            { label: en ? 'Stack & FAQ' : 'Stack y FAQ', href: '#faq' },
          ],
        },
        {
          heading: en ? 'Résumé' : 'Currículum',
          links: [
            { label: en ? 'Printable CV' : 'CV imprimible', href: cvHref },
            { label: en ? 'Versión en español' : 'English version', href: otherLangHref, switchLang: en ? 'es' : 'en' },
          ],
        },
        {
          heading: en ? 'Direct' : 'Contacto',
          links: [
            { label: en ? 'Email Eduardo' : 'Escribir por correo', href: `mailto:${SITE_CONFIG.email}` },
            { label: 'GitHub', href: SITE_CONFIG.githubUrl, external: true },
            { label: 'LinkedIn', href: SITE_CONFIG.linkedinUrl, external: true },
          ],
        },
      ],
      legalCvLabel: en ? 'Printable CV' : 'CV imprimible',
      credits: en
        ? 'Product names and logos are trademarks of their owners'
        : 'Los nombres y logotipos de productos son marcas de sus respectivos dueños',
    },
  };
}
