export type PageLang = 'en' | 'es';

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

export interface ExperienceRow {
  role: string;
  org: string;
  detail: string;
  period: string;
}

export interface CredentialRow {
  title: string;
  detail: string;
  period: string;
}

export interface StackRow {
  category: string;
  items: string;
}

export interface FaqRow {
  q: string;
  a: string;
}

export interface PortfolioCopy {
  lang: PageLang;
  otherLangLabel: string;
  otherLangHref: string;
  cvHref: string;
  assetPrefix: string;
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
    sideItems: { label: string; count?: string; active?: boolean }[];
    sideViewsLabel: string;
    sideViews: string[];
    colSystem: string;
    colScope: string;
    colState: string;
    colPlane: string;
    detailScopeLabel: string;
    detailArchLabel: string;
    detailOutcomeLabel: string;
    detailToolsLabel: string;
    systems: WorkbenchSystem[];
  };
  architecture: {
    heading: string;
    headingMuted: string;
    lead: string;
    cards: {
      title: string;
      body: string;
    }[];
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
    cards: {
      title: string;
      body: string;
      href: string;
      imgSrc: string;
      imgAlt: string;
    }[];
  };
  experience: {
    heading: string;
    roles: ExperienceRow[];
    credentialsHeading: string;
    credentials: CredentialRow[];
    rackAlt: string;
  };
  lab: {
    heading: string;
    lead: string;
    homelabHeading: string;
    homelabText: string;
    diyHeading: string;
    diyItems: string[];
    keyboardImgAlt: string;
    qmkHeading: string;
    qmkHint: string;
    qmkLayerLabel: string;
    qmkSoundOn: string;
    qmkSoundOff: string;
    marqueeItems: string[];
  };
  faq: {
    heading: string;
    stackHeading: string;
    stackRows: StackRow[];
    stackIcons: { id: string; name: string }[];
    questionsHeading: string;
    items: FaqRow[];
  };
  footer: {
    closeHeading: string;
    closeLead: string;
    primaryCta: string;
    lede: string;
    cols: {
      heading: string;
      links: { label: string; href: string; external?: boolean }[];
    }[];
    legalCvLabel: string;
    credits: string;
  };
}

export const PORTFOLIO_COPY: Record<PageLang, PortfolioCopy> = {
  en: {
    lang: 'en',
    otherLangLabel: 'Español',
    otherLangHref: 'es/',
    cvHref: 'cv/',
    assetPrefix: '',
    title: 'Eduardo: IT infrastructure and full-stack engineering',
    description:
      'Systems administrator leading a 4-person hospital IT team in Santa Cruz, Bolivia, operating Proxmox HA clusters, HL7 clinical routing, 100GbE local AI, and full-stack software.',
    skipLink: 'Skip to content',
    nav: {
      ariaLabel: 'Main',
      menuLabel: 'Menu',
      systems: 'Systems',
      architecture: 'Architecture',
      experience: 'Experience',
      lab: 'Lab',
      stack: 'Stack',
      primaryCta: 'Download CV',
      megaCol1Label: 'Production',
      megaCol1Items: [
        { href: '#workbench', title: 'Systems console', sub: 'Virtualization, AD, networks and apps' },
        { href: '#architecture', title: 'Network topologies', sub: '100GbE DGX cluster and isolated HL7' },
        { href: '#experience', title: 'Career ledger', sub: 'Hospital IT lead, QA and teaching' },
      ],
      megaCol2Label: 'Engineering',
      megaCol2Items: [
        { href: '#craft', title: 'Open source', sub: 'Theme Picker and Input Remapper' },
        { href: '#lab', title: 'Hardware bench', sub: 'Proxmox homelab and QMK keyboard' },
        { href: '#faq', title: 'Stack and FAQ', sub: 'Languages, availability and references' },
      ],
      megaCardTitle: '6x NVIDIA DGX Spark',
      megaCardSub: '768 GB local LLM cluster on 100GbE QSFP28',
      megaCardAlt: 'Six-node NVIDIA DGX Spark local inference cluster hardware render',
    },
    hero: {
      pillLead: 'Hospital IT Team Lead',
      pillSub: 'Santa Cruz, Bolivia',
      h1: 'IT infrastructure and systems engineering',
      lead: 'Leading a 4-person hospital IT team in Santa Cruz, Bolivia. Separate Proxmox VE/PBS and VMware ESXi/Veeam stacks, custom Mirth HL7 middleware, Go/Rust BMS, 100GbE local AI, CI/CD, and ERPs.',
      primaryCta: 'Download CV',
      secondaryCta: 'See systems',
      facts: [
        { label: 'Virtualization & DR', value: 'Proxmox VE/PBS · ESXi/Veeam' },
        { label: 'Clinical Middleware', value: 'Mirth HL7 · RIS/PACS ↔ LIS' },
        { label: 'BMS & Monitoring', value: 'Go · Rust · Telegraf · Grafana' },
        { label: 'AI & Software', value: '6x DGX 100GbE · CI/CD · ERPs' },
      ],
    },
    workbench: {
      heading: 'Four production domains in one console',
      lead: 'Select any system row to inspect the protocols, hardware boundaries, and outcomes across hospital operations, local AI clusters, and web software.',
      linkLabel: 'See topologies',
      appAriaLabel: 'Interactive systems console listing nine production infrastructure and software environments beside the selected architecture detail',
      winCrumbRoot: 'Systems',
      winCrumbLeaf: 'Production',
      winSearch: 'Search',
      sideItems: [
        { label: 'All', count: '9', active: true },
        { label: 'Hospital', count: '5' },
        { label: 'AI', count: '1' },
        { label: 'Software', count: '3' },
      ],
      sideViewsLabel: 'Planes',
      sideViews: ['Virtualization', 'Security', 'Telemetry'],
      colSystem: 'System',
      colScope: 'Scope',
      colState: 'State',
      colPlane: 'Plane',
      detailScopeLabel: 'Environment',
      detailArchLabel: 'Architecture',
      detailOutcomeLabel: 'Operational result',
      detailToolsLabel: 'Tools in production',
      systems: [
        {
          id: 'proxmox-ha',
          code: 'PV',
          tone: '1',
          owner: 'Virtualization & Backups',
          title: 'Proxmox VE/PBS & VMware ESXi/Veeam',
          shortSub: 'Separate hypervisors, PBS & Veeam DR',
          status: 'Active',
          statusKind: 'done',
          scope: '24/7 Hospital · Separate Environments',
          summary:
            'Independent virtualization environments and backup controls across Proxmox VE (PBS/PDM) and VMware ESXi (Veeam Backup & Replication).',
          architecture: [
            'Proxmox VE clusters protected with automated backups, verification, and multi-site replication via Proxmox Backup Server (PBS) and Proxmox Datacenter Manager (PDM).',
            'Separate VMware ESXi environments managed with dedicated Veeam Backup & Replication policies, jobs, and restore checks.',
            'Containerized internal services on Docker and Podman operated under team SLA targets.',
          ],
          outcomes: [
            'Independent, tested restore paths per virtualization stack (PBS for Proxmox VE, Veeam for VMware ESXi).',
            'Coordinated 4-person IT operations covering escalation, patching, and incident response.',
          ],
          tools: [
            { id: 'proxmox', label: 'Proxmox VE / PBS' },
            { id: 'vmware', label: 'VMware ESXi / Veeam' },
            { id: 'linux-tux', label: 'Linux' },
            { id: 'docker', label: 'Docker' },
          ],
          modelSrc: 'models/server-rack.webp',
          modelAlt: 'Enterprise virtualization server rack hardware render',
        },
        {
          id: 'dgx-cluster',
          code: 'DG',
          tone: '3',
          owner: '6x NVIDIA DGX Spark',
          title: 'On-Premise Local AI Inference Cluster',
          shortSub: '768 GB unified memory over 100GbE QSFP28',
          status: 'Benchmarked',
          statusKind: 'done',
          scope: '6 nodes · 100GbE QSFP28 · Off-cloud',
          summary:
            'Assembled, networked at 100 Gbps, and benchmarked six 128 GB NVIDIA DGX Spark nodes serving private LLMs and local RAG completely on-premise.',
          architecture: [
            'Six 128 GB unified-memory NVIDIA DGX Spark nodes (768 GB aggregate) linked over 100GbE QSFP28.',
            'Distributed llama.cpp RPC workers and vLLM deployments tested with speculative decoding across 1-node and 6-node topologies.',
            'Unified OpenAI-compatible routing proxy via Bifrost fronting internal applications and local RAG pipelines.',
          ],
          outcomes: [
            'Private multi-hundred-billion parameter inference running inside local network boundaries.',
            'Single Bifrost endpoint lets client tooling switch models without rewriting integrations.',
          ],
          tools: [
            { id: 'nvidia', label: 'NVIDIA' },
            { id: 'python', label: 'Python' },
            { id: 'docker', label: 'Docker' },
            { id: 'kubernetes', label: 'Kubernetes' },
          ],
          modelSrc: 'models/dgx-cluster.webp',
          modelAlt: 'Six-node NVIDIA DGX Spark 100GbE AI cluster hardware render',
        },
        {
          id: 'core-net',
          code: 'NW',
          tone: '4',
          owner: 'Core Switching & VLANs',
          title: 'Segmented Corporate Networking & Firewalls',
          shortSub: 'Cisco, MikroTik & OPNsense',
          status: 'Active',
          statusKind: 'done',
          scope: 'Multi-site L2/L3 · Zero-Trust',
          summary:
            'Physical switching, branch routing, strict VLAN isolation, and encrypted zero-port access built on Cisco, MikroTik, WatchGuard, and OPNsense.',
          architecture: [
            'Cisco switching and MikroTik routing separating medical, administrative, IoT, and management VLANs.',
            'Perimeter rule hardening, branch tunnels, and traffic inspection on WatchGuard and OPNsense firewalls.',
            'Zero-port remote administration using WireGuard, Tailscale, Cloudflare Tunnels, and internal DNS.',
          ],
          outcomes: [
            'Hard boundaries prevent facility IoT devices from reaching clinical or core server subnets.',
            'Encrypted administrative overlays eliminate exposed public management ports.',
          ],
          tools: [
            { id: 'cisco', label: 'Cisco' },
            { id: 'opnsense', label: 'OPNsense' },
            { id: 'mikrotik', label: 'MikroTik' },
            { id: 'wireguard', label: 'WireGuard' },
            { id: 'tailscale', label: 'Tailscale' },
            { id: 'cloudflare', label: 'Cloudflare' },
          ],
          modelSrc: 'models/network-switch.webp',
          modelAlt: 'Segmented enterprise network switch and firewall hardware render',
        },
        {
          id: 'ad-linux',
          code: 'AD',
          tone: '2',
          owner: 'Active Directory & Linux',
          title: 'Debian, Ubuntu, Arch, NixOS & Windows AD',
          shortSub: 'Redundant DCs, OUs and Linux hosts',
          status: 'Active',
          statusKind: 'done',
          scope: 'Identity & OS Administration',
          summary:
            'Day-to-day governance of Windows Server 2019 Active Directory alongside Debian, Ubuntu Server, Arch, and NixOS Linux hosts.',
          architecture: [
            'Redundant Windows Server 2019 domain controllers structured with department Organizational Units (OUs).',
            'Hardened Debian and Ubuntu Server production hosts with automated patching and SSH key governance.',
            'Reproducible workstation and lab configurations maintained across Arch Linux and NixOS.',
          ],
          outcomes: [
            'Consistent access control and directory availability across hospital workstations and services.',
            'Predictable host recovery using documented Linux configurations.',
          ],
          tools: [
            { id: 'linux-tux', label: 'Linux' },
            { id: 'debian', label: 'Debian' },
            { id: 'ubuntu', label: 'Ubuntu' },
            { id: 'archlinux', label: 'Arch Linux' },
            { id: 'nixos', label: 'NixOS' },
          ],
          modelSrc: 'models/server-rack.webp',
          modelAlt: 'Linux and Windows Server infrastructure rack hardware render',
        },
        {
          id: 'clinical-hl7',
          code: 'HL',
          tone: '5',
          owner: 'Clinical HL7 Middleware',
          title: 'Mirth Connect & Custom RIS/PACS ↔ LIS Bridge',
          shortSub: 'Custom middleware + Mirth HL7 channels',
          status: 'Active',
          statusKind: 'done',
          scope: 'Clinical Integration System · HIS / RIS / LIS',
          summary:
            'Dedicated clinical interoperability system built with Mirth Connect HL7 channels and a custom middleware interconnecting RIS/PACS imaging, LIS laboratory, and HIS workflows.',
          architecture: [
            'Mirth Connect channels transforming and routing HL7 messages (OML, ORM, ORU, PDF) between clinical systems.',
            'Custom-built integration middleware bridging RIS/PACS and LIS with the Hospital Information System (HIS) and PostgreSQL.',
            'Message queue validation, retry handling, and delivery auditing preventing lost diagnostic orders or lab results.',
          ],
          outcomes: [
            'Automated end-to-end order and result exchange between HIS, imaging (RIS/PACS), and laboratory (LIS).',
            'Eliminated manual re-entry across clinical departments with traceable HL7 delivery logs.',
          ],
          tools: [
            { id: 'postgres', label: 'PostgreSQL' },
            { id: 'nodejs', label: 'Middleware' },
            { id: 'linux-tux', label: 'Linux' },
            { id: 'docker', label: 'Docker' },
          ],
          modelSrc: 'models/network-switch.webp',
          modelAlt: 'Clinical HL7 middleware and Mirth Connect integration hardware render',
        },
        {
          id: 'bms-iot',
          code: 'BM',
          tone: '4',
          owner: 'Custom Hospital BMS',
          title: 'Go, Rust & Next.js Building Management System',
          shortSub: 'Go APIs, Rustlyzer, MQTT, Kafka & PostGIS',
          status: 'Active',
          statusKind: 'done',
          scope: 'Independent Software System · Facility',
          summary:
            'Custom-engineered Building Management System (BMS) built as a standalone platform for real-time floor maps, lighting/HVAC automation, rules engine, and facility control.',
          architecture: [
            'Microservices backend in Go (api-core, api-stream WebSockets, automation & notification services) paired with a Rust state analyzer (rustlyzer).',
            'Interactive floor-map frontend in Next.js, React, TypeScript, Leaflet, and Cytoscape with Authentik OIDC and Traefik.',
            'Mosquitto MQTT (Sonoff/Tasmota relays) and Kafka event pipeline backed by PostgreSQL/PostGIS, InfluxDB, and Redis.',
          ],
          outcomes: [
            'Real-time hospital floor control, automated lighting/HVAC schedules, and rule-driven alerts (email, Telegram, FreePBX).',
            'Purpose-built in-house BMS engineered cleanly apart from clinical systems.',
          ],
          tools: [
            { id: 'go', label: 'Go' },
            { id: 'rust', label: 'Rust' },
            { id: 'mqtt', label: 'MQTT' },
            { id: 'postgres', label: 'PostGIS' },
            { id: 'docker', label: 'Docker' },
          ],
          modelSrc: 'models/network-switch.webp',
          modelAlt: 'Custom hospital BMS infrastructure hardware render',
        },
        {
          id: 'telemetry',
          code: 'OB',
          tone: '1',
          owner: 'Server & Net Monitoring',
          title: 'Telegraf, Prometheus, Grafana & OTEL Stack',
          shortSub: 'Telegraf, Prometheus, SNMP, Loki & Grafana',
          status: 'Live',
          statusKind: 'done',
          scope: 'Infrastructure Observability · SLA Alerting',
          summary:
            'Dedicated server and network observability platform collecting host metrics, switch counters, logs, and traces via Telegraf, Prometheus, OTEL Collector, Loki, and Grafana.',
          architecture: [
            'Telegraf host agents and SNMP switch collectors shipping Linux/Windows server and Cisco interface metrics.',
            'Prometheus and InfluxDB time-series storage paired with Fluent Bit, OTEL Collector, and Loki for structured logs and traces.',
            'Grafana operational dashboards and automated SLA alerting for proactive incident response.',
          ],
          outcomes: [
            'Early detection of link flaps, disk pressure, and service degradation before user tickets arrive.',
            'Unified metrics, logs, and topology visibility across hospital servers and switches.',
          ],
          tools: [
            { id: 'prometheus', label: 'Prometheus' },
            { id: 'grafana', label: 'Grafana' },
            { id: 'cisco', label: 'SNMP / Cisco' },
            { id: 'linux-tux', label: 'Telegraf' },
          ],
          modelSrc: 'models/server-rack.webp',
          modelAlt: 'Infrastructure telemetry server rack hardware render',
        },
        {
          id: 'crms-erps',
          code: 'ER',
          tone: '3',
          owner: 'CRMs & Enterprise ERPs',
          title: 'CRMs & ERPs: Travel, Livestock & Hospital',
          shortSub: 'Vue, Node, PostgreSQL & ERP modules',
          status: 'Active',
          statusKind: 'open',
          scope: 'Full-Stack Development · Production & Active',
          summary:
            'Design and full-stack development of business CRMs and ERPs for travel agencies, livestock ranches, and hospital ERP modules built on normalized relational schemas.',
          architecture: [
            'Custom CRM and ERP platforms supporting travel agency operations, livestock ranch traceability, and active hospital ERP development.',
            'Front-end operational workflows in Vue.js and Angular paired with structured Node.js and .NET REST APIs.',
            'Normalized PostgreSQL schemas preserving transactional consistency across clients, inventory, suppliers, and billing.',
          ],
          outcomes: [
            'Replaced fragmented spreadsheets with centralized, queryable domain platforms across three industries.',
            'Clean separation between UI modules, API validation rules, and relational data constraints.',
          ],
          tools: [
            { id: 'vue', label: 'Vue.js' },
            { id: 'nodejs', label: 'Node.js' },
            { id: 'postgres', label: 'PostgreSQL' },
            { id: 'typescript', label: 'TypeScript' },
          ],
          modelSrc: 'models/server-rack.webp',
          modelAlt: 'Application server rack hosting CRM and ERP production workloads',
        },
        {
          id: 'cicd-qa',
          code: 'CI',
          tone: '5',
          owner: 'CI/CD & API Testing',
          title: 'CI/CD Pipelines, API Testing & QA Automation',
          shortSub: 'GitLab CI, Postman suites & Cypress',
          status: 'Active',
          statusKind: 'done',
          scope: 'CI/CD Automation · ERP & API QA',
          summary:
            'Automated CI/CD build, test, and container deployment pipelines paired with Postman API testing and database integrity audits across CRM and hospital ERP releases.',
          architecture: [
            'CI/CD pipelines (GitLab CI/CD and GitHub Actions) automating dependency builds, Docker images, and zero-surprise rollouts.',
            'Comprehensive Postman API test collections and Cypress E2E suites validating endpoints and contracts before production.',
            'Pre-release PostgreSQL integrity audits preventing schema drift and runtime regressions.',
          ],
          outcomes: [
            'Repeatable build-test-deploy pipelines catching API and database regressions before release.',
            'Faster, safer production iterations across web platforms and internal hospital services.',
          ],
          tools: [
            { id: 'git', label: 'Git & CI/CD' },
            { id: 'docker', label: 'Docker' },
            { id: 'postman', label: 'Postman' },
            { id: 'cypress', label: 'Cypress' },
          ],
          modelSrc: 'models/split-keyboard.webp',
          modelAlt: 'Custom mechanical split keyboard used for CI/CD engineering and API testing',
        },
      ],
    },
    architecture: {
      heading: 'Network topologies and verification runs.',
      headingMuted: 'Two live system diagrams and two automated checks.',
      lead: 'How traffic is routed, isolated, and verified across the 100GbE AI cluster, hospital VLANs, and full-stack releases.',
      cards: [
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
      ],
      dgxDiagram: {
        layout: 'hub',
        alt: 'Bifrost coordinates vLLM, llama.cpp RPC, Python RAG, Docker, Kubernetes, and six NVIDIA DGX Spark nodes over 100GbE QSFP28.',
        center: { label: 'Bifrost', icon: 'nvidia' },
        spokes: [
          { label: 'vLLM', icon: 'ui:cpu' },
          { label: 'RPC', icon: 'ui:network' },
          { label: 'Python', icon: 'python' },
          { label: 'Docker', icon: 'docker' },
          { label: 'K8s', icon: 'kubernetes' },
          { label: '6x DGX', icon: 'ui:server' },
        ],
      },
      hospitalDiagram: {
        layout: 'fanin',
        alt: 'Custom Go BMS services, Rustlyzer state analyzer, MQTT building devices, and Telegraf server collectors feed Prometheus and Grafana.',
        sources: [
          { label: 'Go BMS API', icon: 'go', sub: 'Core & WS' },
          { label: 'Rustlyzer', icon: 'rust', sub: 'Analyzer' },
          { label: 'MQTT / IoT', icon: 'mqtt', sub: 'Facility' },
          { label: 'Telegraf', icon: 'linux-tux', sub: 'Servers' },
        ],
        target: { label: 'Prometheus', icon: 'prometheus' },
        then: { label: 'Grafana', icon: 'grafana', meta: 'SLA live' },
      },
      terminal: {
        title: 'hospital/ops',
        branch: 'prod',
        cwdParent: 'hospital/',
        cwdLeaf: 'ops',
        cmd: 'ops-check --env all',
        count: '4 of 4 suites',
        steps: [
          { path: 'proxmox/pbs-sync.sh', n: '2 sites', t: '380ms' },
          { path: 'vmware/veeam-jobs.sh', n: 'ESXi DR', t: '295ms' },
          { path: 'mirth/hl7-bridge.sh', n: 'RIS↔LIS', t: '214ms' },
          { path: 'bms/telegraf-prom.sh', n: 'Grafana', t: '410ms' },
        ],
        sum1Key: 'Stacks',
        sum1Val: '4 separate',
        sum1Dim: '(4)',
        sum2Key: 'Checks',
        sum2Val: '32 passed',
        sum2Dim: '(32)',
        doneLabel: 'Done',
        doneTime: 'in 1.30s',
      },
      pipeline: {
        repo: 'eduardo/erp-core-api',
        ref: 'main',
        run: '#418',
        total: '1m 14s',
        chipRunning: 'Running',
        chipDone: 'Passed',
        commitMsg: 'Validate ERP billing & API contracts',
        sha: '7c4e2a9',
        btnCancel: 'Cancel',
        btnRerun: 'Re-run',
        steps: [
          { id: 'checkout', icon: 'git', name: 'Checkout', cmd: 'git fetch --depth 1', time: '3s', displayTime: '3s', state: 'done' },
          { id: 'install', icon: 'npm', name: 'CI Build', cmd: 'npm ci && npm run build', time: '24s', displayTime: '24s', state: 'done' },
          { id: 'test', icon: 'postman', name: 'API Test', cmd: 'newman run erp-api.json', time: '31s', displayTime: '19s', state: 'run' },
          { id: 'e2e', icon: 'cypress', name: 'E2E QA', cmd: 'cypress run --headless', time: '42s', displayTime: 'Queued', state: 'wait' },
          { id: 'deploy', icon: 'docker', name: 'CD Rollout', cmd: 'docker compose up -d', time: '16s', displayTime: 'Queued', state: 'wait' },
        ],
        logs: [
          { step: 'checkout', cmd: true, text: 'git fetch --depth 1 origin main' },
          { step: 'checkout', text: 'HEAD is now at 7c4e2a9 Validate ERP billing & API contracts' },
          { step: 'install', cmd: true, text: 'npm ci && npm run build' },
          { step: 'install', text: 'compiled CRM/ERP bundle in 4s' },
          { step: 'test', cmd: true, text: 'newman run postman/erp-api.json', on: true },
          { step: 'test', text: 'hospital-erp/orders: 28 assertions passed', on: true },
          { step: 'test', text: 'travel-livestock-crm: 22 assertions passed', on: true },
          { step: 'e2e', cmd: true, text: 'cypress run --headless' },
          { step: 'e2e', text: 'All 14 browser specs passed' },
          { step: 'deploy', cmd: true, text: 'docker compose up -d' },
          { step: 'deploy', text: 'CI/CD container rollout healthy' },
        ],
      },
    },
    craft: {
      statement: 'Bare metal to production code',
      lead: 'Open-source Linux tools I build and contribute to for terminal ergonomics and programmable input devices.',
      cards: [
        {
          title: 'Open Theme Picker on GitHub',
          body: 'Interactive Oh My Zsh theme switcher built to preview and apply shell prompts across Linux workstations in seconds.',
          href: 'https://github.com/Odraude-2/omyzsh-theme-pickerv2',
          imgSrc: 'theme-picker-ui',
          imgAlt: 'Theme Picker interactive Oh My Zsh terminal theme switcher preview',
        },
        {
          title: 'See Input Remapper contributions',
          body: 'Open-source contributions to the Linux input-device remapper for custom key layers, macros, and hardware ergonomics.',
          href: 'https://github.com/sezanzeb/input-remapper',
          imgSrc: 'input-remapper-ui',
          imgAlt: 'Input Remapper Linux device mapping configuration preview',
        },
      ],
    },
    experience: {
      heading: 'Hospital IT and engineering experience',
      roles: [
        {
          role: 'IT Infrastructure & Systems Admin (Team Lead)',
          org: 'Hospital Universitario Martín Dockweiler',
          detail: '4-person IT team, Linux/Win2019 AD, separate Proxmox VE/PBS and VMware ESXi/Veeam environments, custom Mirth HL7 RIS/PACS↔LIS middleware, and Go/Rust BMS + Telegraf/Prometheus monitoring.',
          period: 'Dec 2025 – Present',
        },
        {
          role: 'Front-End & QA (API Testing) Intern',
          org: 'Puntocom S.R.L.',
          detail: 'UX improvements, automated Postman API test collections, and production database integrity audits.',
          period: 'Apr – Oct 2025',
        },
        {
          role: 'Programming I & II Teaching Assistant',
          org: 'Universidad de Aquino Bolivia (UDABOL)',
          detail: 'Taught programming foundations, debugging, and algorithms to two cohorts of roughly 30 students each.',
          period: 'Oct 2024 – Apr 2025',
        },
        {
          role: 'Sales Advisor & Operations Supervisor',
          org: 'Teatro René Moreno',
          detail: 'Commercial operations, inventory control, supplier coordination, and supervision of a 3-person team.',
          period: 'Apr 2021 – Oct 2024',
        },
      ],
      credentialsHeading: 'Education and certifications',
      credentials: [
        {
          title: 'B.S. in Systems Engineering (Thesis Stage)',
          detail: 'UDABOL · Santa Cruz de la Sierra',
          period: 'Aug 2022 – Present',
        },
        {
          title: 'Networking Basics (Cisco Networking Academy — CCNA)',
          detail: 'Routing, switching, and VLAN fundamentals',
          period: 'May 2024',
        },
        {
          title: 'XXIX International Congress of Computer Science (CICC)',
          detail: 'UDABOL · AI & Blockchain Bootcamp at UPSA (Sep 2024)',
          period: 'Jun 2025',
        },
        {
          title: 'English Program (Complete)',
          detail: 'Centro Boliviano Americano (CBA) · Spanish Native, English Advanced',
          period: '2021',
        },
      ],
      rackAlt: 'Enterprise virtualization server rack hardware render',
    },
    lab: {
      heading: 'Proxmox homelab and QMK keyboard',
      lead: 'Self-hosted infrastructure and custom electronics maintained outside hospital hours.',
      homelabHeading: 'Proxmox homelab and DIY bench',
      homelabText:
        'Dedicated Proxmox host, redundant OpenMediaVault NAS, OPNsense firewall, automated encrypted Alpine Linux + Kopia backups, Nextcloud, Immich, AdGuard Home, and zero-port access over Tailscale and Cloudflare Tunnels.',
      diyHeading: 'Electronics and radio builds',
      diyItems: [
        'Hand-soldered RP2040 / QMK ergonomic split keyboard',
        'ESP8266 / WLED ambient lighting nodes and local weather sensors',
        'Custom antennas for Software-Defined Radio (SDR) and DIY audio',
      ],
      keyboardImgAlt: 'Hand-soldered RP2040 split ergonomic mechanical keyboard hardware render',
      qmkHeading: 'Interactive RP2040 / QMK matrix',
      qmkHint: 'Type on your keyboard or click any key to test BASE, SYM, and NAV layers.',
      qmkLayerLabel: 'QMK layers',
      qmkSoundOn: 'Sound on',
      qmkSoundOff: 'Sound off',
      marqueeItems: [
        'Proxmox VE',
        'VMware ESXi',
        'Active Directory',
        'Debian',
        'Arch Linux',
        'NixOS',
        'Cisco',
        'MikroTik',
        'WatchGuard',
        'OPNsense',
        'WireGuard',
        'Tailscale',
        'Cloudflare Tunnels',
        'Mirth Connect HL7',
        'MQTT',
        'Modbus',
        'Telegraf',
        'Prometheus',
        'Grafana',
        'NVIDIA DGX Spark',
        'vLLM',
        'llama.cpp',
        'Bifrost',
        'Vue.js',
        'Node.js',
        'PostgreSQL',
        'Rust',
        'Go',
        'Python',
        'QMK',
      ],
    },
    faq: {
      heading: 'Technical stack and recruiter FAQ',
      stackHeading: 'Full technical index',
      stackRows: [
        { category: 'Languages', items: 'Java, C, C#, TypeScript, JavaScript, Python, Rust, Go, SQL' },
        { category: 'Frameworks, CI/CD & QA', items: 'Vue.js, Angular, Node.js, .NET, PostgreSQL (pgAdmin, Supabase), CI/CD (GitLab CI, GitHub Actions), Postman API Testing, Cypress' },
        { category: 'Systems & Virtualization', items: 'Linux (Debian, Ubuntu, Arch, NixOS), Windows Server / AD, Proxmox VE/PBS/PDM, VMware ESXi, Veeam Backup, Docker, Podman, Kubernetes' },
        { category: 'Networking & Security', items: 'Cisco, MikroTik, L3 VLANs, WatchGuard, OPNsense, WireGuard, Tailscale, Cloudflare Tunnels, DNS' },
        { category: 'Clinical Middleware, BMS & AI', items: 'Mirth Connect HL7 + custom RIS/PACS↔LIS middleware, Go/Rust BMS (MQTT, Kafka, PostGIS, InfluxDB), Telegraf, Prometheus, Grafana, OTEL/Loki, 6x DGX Spark, vLLM, llama.cpp, Bifrost' },
      ],
      stackIcons: [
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
      ],
      questionsHeading: 'Recruiter questions',
      items: [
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
      ],
    },
    footer: {
      closeHeading: 'Download the full A4 CV',
      closeLead: 'Bilingual English and Spanish résumé formatted for print, or reach out directly for remote and hybrid infrastructure work.',
      primaryCta: 'Download CV',
      lede: 'IT infrastructure, Health IT routing, local AI clusters, and full-stack software from Santa Cruz, Bolivia.',
      cols: [
        {
          heading: 'Systems',
          links: [
            { label: 'Console', href: '#workbench' },
            { label: 'Topologies', href: '#architecture' },
            { label: 'Hardware lab', href: '#lab' },
          ],
        },
        {
          heading: 'Background',
          links: [
            { label: 'Experience', href: '#experience' },
            { label: 'Open source', href: '#craft' },
            { label: 'Stack & FAQ', href: '#faq' },
          ],
        },
        {
          heading: 'Résumé',
          links: [
            { label: 'Printable CV', href: 'cv/' },
            { label: 'Versión en español', href: 'es/' },
          ],
        },
        {
          heading: 'Direct',
          links: [
            { label: 'Email Eduardo', href: 'mailto:eduarrpp02@gmail.com' },
            { label: 'GitHub', href: 'https://github.com/Odraude-2', external: true },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eduardo-castillo-vargas/', external: true },
          ],
        },
      ],
      legalCvLabel: 'Printable CV',
      credits: 'Product names and logos are trademarks of their owners',
    },
  },
  es: {
    lang: 'es',
    otherLangLabel: 'English',
    otherLangHref: '../',
    cvHref: '../cv/?lang=es',
    assetPrefix: '../',
    title: 'Eduardo: infraestructura TI e ingeniería full-stack',
    description:
      'Administrador de sistemas liderando un equipo TI de 4 personas en un hospital universitario de Santa Cruz, Bolivia: Proxmox HA, HL7 clínico, IA local en 100GbE y software web.',
    skipLink: 'Ir al contenido',
    nav: {
      ariaLabel: 'Principal',
      menuLabel: 'Menú',
      systems: 'Sistemas',
      architecture: 'Arquitectura',
      experience: 'Experiencia',
      lab: 'Lab',
      stack: 'Stack',
      primaryCta: 'Descargar CV',
      megaCol1Label: 'Producción',
      megaCol1Items: [
        { href: '#workbench', title: 'Consola de sistemas', sub: 'Virtualización, AD, redes y aplicaciones' },
        { href: '#architecture', title: 'Topologías de red', sub: 'Clúster DGX 100GbE y plano HL7 aislado' },
        { href: '#experience', title: 'Trayectoria', sub: 'Líder TI hospitalario, QA y docencia' },
      ],
      megaCol2Label: 'Ingeniería',
      megaCol2Items: [
        { href: '#craft', title: 'Open source', sub: 'Theme Picker e Input Remapper' },
        { href: '#lab', title: 'Laboratorio y hardware', sub: 'Homelab Proxmox y teclado QMK' },
        { href: '#faq', title: 'Stack y preguntas', sub: 'Lenguajes, disponibilidad y referencias' },
      ],
      megaCardTitle: '6x NVIDIA DGX Spark',
      megaCardSub: 'Clúster LLM local de 768 GB en 100GbE QSFP28',
      megaCardAlt: 'Render de hardware del clúster local de 6 nodos NVIDIA DGX Spark',
    },
    hero: {
      pillLead: 'Líder de Infraestructura TI',
      pillSub: 'Santa Cruz, Bolivia',
      h1: 'Infraestructura TI e ingeniería de sistemas',
      lead: 'Lidero un equipo TI de 4 personas en un hospital universitario. Entornos Proxmox VE/PBS y VMware ESXi/Veeam, middleware HL7, BMS propio en Go/Rust, IA local 100GbE, CI/CD y ERPs.',
      primaryCta: 'Descargar CV',
      secondaryCta: 'Ver sistemas',
      facts: [
        { label: 'Virtualización y DR', value: 'Proxmox VE/PBS · ESXi/Veeam' },
        { label: 'Middleware Clínico', value: 'Mirth HL7 · RIS/PACS ↔ LIS' },
        { label: 'BMS y Monitoreo', value: 'Go · Rust · Telegraf · Grafana' },
        { label: 'IA y Software', value: '6x DGX 100GbE · CI/CD · ERPs' },
      ],
    },
    workbench: {
      heading: 'Cuatro dominios productivos en una consola',
      lead: 'Selecciona cualquier fila para revisar los protocolos, el aislamiento de red y los resultados en operación hospitalaria, IA local y desarrollo web.',
      linkLabel: 'Ver topologías',
      appAriaLabel: 'Consola interactiva listando nueve entornos reales de infraestructura y software junto al detalle arquitectónico seleccionado',
      winCrumbRoot: 'Sistemas',
      winCrumbLeaf: 'Producción',
      winSearch: 'Buscar',
      sideItems: [
        { label: 'Todos', count: '9', active: true },
        { label: 'Hospital', count: '5' },
        { label: 'IA', count: '1' },
        { label: 'Software', count: '3' },
      ],
      sideViewsLabel: 'Planos',
      sideViews: ['Virtualización', 'Seguridad', 'Telemetría'],
      colSystem: 'Sistema',
      colScope: 'Alcance',
      colState: 'Estado',
      colPlane: 'Plano',
      detailScopeLabel: 'Entorno',
      detailArchLabel: 'Arquitectura',
      detailOutcomeLabel: 'Resultado operativo',
      detailToolsLabel: 'Herramientas en uso',
      systems: [
        {
          id: 'proxmox-ha',
          code: 'PV',
          tone: '1',
          owner: 'Virtualización y Backups',
          title: 'Proxmox VE/PBS y VMware ESXi/Veeam',
          shortSub: 'Entornos separados: PBS y Veeam Backup',
          status: 'Activo',
          statusKind: 'done',
          scope: 'Hospital 24/7 · Entornos Separados',
          summary:
            'Administración de entornos independientes de virtualización y control de respaldos: Proxmox VE con PBS/PDM y VMware ESXi con Veeam Backup & Replication.',
          architecture: [
            'Clústeres Proxmox VE protegidos con respaldos automatizados, verificación y replicación multisitio mediante Proxmox Backup Server (PBS) y Proxmox Datacenter Manager (PDM).',
            'Entornos separados de VMware ESXi gestionados con políticas de respaldo, retención y recuperación en Veeam Backup & Replication.',
            'Cargas contenerizadas en Docker y Podman supervisadas bajo SLAs operativos del equipo.',
          ],
          outcomes: [
            'Rutas de recuperación verificadas e independientes por tecnología (PBS para Proxmox VE, Veeam para VMware ESXi).',
            'Dirección y coordinación operativa de un equipo técnico de 4 personas.',
          ],
          tools: [
            { id: 'proxmox', label: 'Proxmox VE / PBS' },
            { id: 'vmware', label: 'VMware ESXi / Veeam' },
            { id: 'linux-tux', label: 'Linux' },
            { id: 'docker', label: 'Docker' },
          ],
          modelSrc: '../models/server-rack.webp',
          modelAlt: 'Render de hardware de rack de servidores de virtualización',
        },
        {
          id: 'dgx-cluster',
          code: 'DG',
          tone: '3',
          owner: '6x NVIDIA DGX Spark',
          title: 'Clúster de Inferencia de IA Local',
          shortSub: '768 GB unificados sobre red 100GbE QSFP28',
          status: 'Medido',
          statusKind: 'done',
          scope: '6 nodos · 100GbE QSFP28 · 100% local',
          summary:
            'Ensamblaje, red a 100 Gbps y benchmarking de seis nodos NVIDIA DGX Spark de 128 GB ejecutando modelos LLM privados y RAG local.',
          architecture: [
            'Seis nodos NVIDIA DGX Spark de 128 GB (768 GB totales) unidos por enlaces 100GbE QSFP28.',
            'Pruebas de rendimiento con llama.cpp RPC distribuido, vLLM y decodificación especulativa.',
            'Enrutamiento unificado mediante Bifrost exponiendo modelos locales a flujos RAG internos.',
          ],
          outcomes: [
            'Inferencia de modelos grandes 100% en local sin fuga de datos hacia terceros.',
            'Un único endpoint compatible con OpenAI para intercambiar modelos sin tocar clientes.',
          ],
          tools: [
            { id: 'nvidia', label: 'NVIDIA' },
            { id: 'python', label: 'Python' },
            { id: 'docker', label: 'Docker' },
            { id: 'kubernetes', label: 'Kubernetes' },
          ],
          modelSrc: '../models/dgx-cluster.webp',
          modelAlt: 'Render de hardware del clúster de 6 nodos NVIDIA DGX Spark',
        },
        {
          id: 'core-net',
          code: 'NW',
          tone: '4',
          owner: 'Redes Core y VLANs',
          title: 'Segmentación VLAN y Seguridad Perimetral',
          shortSub: 'Cisco, MikroTik, WatchGuard y OPNsense',
          status: 'Activo',
          statusKind: 'done',
          scope: 'Multisitio L2/L3 · Zero-Trust',
          summary:
            'Diseño y endurecimiento de red corporativa sobre switches Cisco, routers MikroTik, firewalls WatchGuard y OPNsense.',
          architecture: [
            'Switching Cisco y routing MikroTik aislando VLANs clínica, administrativa, IoT y gestión.',
            'Políticas perimetrales, inspección y enlaces entre sucursales en WatchGuard y OPNsense.',
            'Acceso administrativo sin puertos públicos vía WireGuard, Tailscale y Cloudflare Tunnels.',
          ],
          outcomes: [
            'Fronteras estrictas impiden que el IoT edilicio alcance subredes médicas o servidores.',
            'Túneles cifrados para soporte remoto seguro.',
          ],
          tools: [
            { id: 'cisco', label: 'Cisco' },
            { id: 'opnsense', label: 'OPNsense' },
            { id: 'mikrotik', label: 'MikroTik' },
            { id: 'wireguard', label: 'WireGuard' },
            { id: 'tailscale', label: 'Tailscale' },
            { id: 'cloudflare', label: 'Cloudflare' },
          ],
          modelSrc: '../models/network-switch.webp',
          modelAlt: 'Render de hardware de switch corporativo y firewall perimetral',
        },
        {
          id: 'ad-linux',
          code: 'AD',
          tone: '2',
          owner: 'Active Directory y Linux',
          title: 'Debian, Ubuntu, Arch, NixOS y Windows AD',
          shortSub: 'Controladores redundantes, OUs y Linux',
          status: 'Activo',
          statusKind: 'done',
          scope: 'Identidad y Sistemas Operativos',
          summary:
            'Gobierno de Windows Server 2019 Active Directory junto a servidores Linux Debian, Ubuntu Server, Arch y NixOS.',
          architecture: [
            'Controladores de dominio redundantes con Unidades Organizacionales (OUs) por departamento.',
            'Servidores Debian y Ubuntu Server endurecidos con parches y acceso por llaves SSH.',
            'Entornos reproducibles mantenidos en Arch Linux y NixOS.',
          ],
          outcomes: [
            'Control de acceso consistente y alta disponibilidad de directorio en el hospital.',
            'Recuperación predecible de hosts documentados.',
          ],
          tools: [
            { id: 'linux-tux', label: 'Linux' },
            { id: 'debian', label: 'Debian' },
            { id: 'ubuntu', label: 'Ubuntu' },
            { id: 'archlinux', label: 'Arch Linux' },
            { id: 'nixos', label: 'NixOS' },
          ],
          modelSrc: '../models/server-rack.webp',
          modelAlt: 'Render de rack de servidores Linux y Windows Server',
        },
        {
          id: 'clinical-hl7',
          code: 'HL',
          tone: '5',
          owner: 'Middleware Clínico HL7',
          title: 'Mirth Connect y Middleware RIS/PACS ↔ LIS',
          shortSub: 'Middleware propio + canales HL7 en Mirth',
          status: 'Activo',
          statusKind: 'done',
          scope: 'Sistema de Integración Clínica · HIS / RIS / LIS',
          summary:
            'Sistema dedicado de interoperabilidad clínica construido con canales HL7 en Mirth Connect y un middleware propio para interconectar RIS/PACS, laboratorio (LIS) y el HIS.',
          architecture: [
            'Canales en Mirth Connect para transformación y enrutamiento de mensajería HL7 (OML, ORM, ORU, PDF) entre sistemas clínicos.',
            'Middleware a medida conectando RIS/PACS (imagenología) y LIS (laboratorio) con el sistema hospitalario (HIS) sobre PostgreSQL.',
            'Validación de colas, reintentos controlados y auditoría de entrega para evitar pérdidas de órdenes o resultados.',
          ],
          outcomes: [
            'Intercambio automatizado de órdenes e informes entre HIS, imagenología (RIS/PACS) y laboratorio (LIS).',
            'Eliminación de doble carga manual con trazabilidad completa por mensaje HL7.',
          ],
          tools: [
            { id: 'postgres', label: 'PostgreSQL' },
            { id: 'nodejs', label: 'Middleware' },
            { id: 'linux-tux', label: 'Linux' },
            { id: 'docker', label: 'Docker' },
          ],
          modelSrc: '../models/network-switch.webp',
          modelAlt: 'Render de infraestructura para integración clínica HL7 y Mirth Connect',
        },
        {
          id: 'bms-iot',
          code: 'BM',
          tone: '4',
          owner: 'BMS Hospitalario Propio',
          title: 'Plataforma BMS en Go, Rust y Next.js',
          shortSub: 'APIs Go, Rustlyzer, MQTT, Kafka y PostGIS',
          status: 'Activo',
          statusKind: 'done',
          scope: 'Sistema Independiente · Automatización Edilicia',
          summary:
            'Building Management System (BMS) desarrollado a medida como plataforma independiente para mapas interactivos por piso, control de iluminación/HVAC, motor de reglas y alertas.',
          architecture: [
            'Backend de microservicios en Go (api-core, api-stream WebSockets, automatización y notificaciones) junto a un analizador de estado en Rust (rustlyzer).',
            'Frontend interactivo de mapas y topología en Next.js, React, TypeScript, Leaflet y Cytoscape detrás de Traefik y Authentik OIDC.',
            'Mensajería sobre Mosquitto MQTT (Sonoff/Tasmota) y Kafka con persistencia en PostgreSQL/PostGIS, InfluxDB y Redis.',
          ],
          outcomes: [
            'Control en tiempo real por piso, horarios de iluminación/HVAC y alertas multicanal (email, Telegram, FreePBX).',
            'Sistema edilicio diseñado e implementado de forma independiente a la integración clínica.',
          ],
          tools: [
            { id: 'go', label: 'Go' },
            { id: 'rust', label: 'Rust' },
            { id: 'mqtt', label: 'MQTT' },
            { id: 'postgres', label: 'PostGIS' },
            { id: 'docker', label: 'Docker' },
          ],
          modelSrc: '../models/network-switch.webp',
          modelAlt: 'Render de hardware para plataforma BMS hospitalaria propia',
        },
        {
          id: 'telemetry',
          code: 'OB',
          tone: '1',
          owner: 'Monitoreo Servidores y Red',
          title: 'Telegraf, Prometheus, Grafana y OTEL',
          shortSub: 'Telegraf, Prometheus, SNMP, Loki y Grafana',
          status: 'En vivo',
          statusKind: 'done',
          scope: 'Observabilidad de Infraestructura · Alertas SLA',
          summary:
            'Sistema dedicado de monitoreo de servidores, switches y servicios usando agentes Telegraf, SNMP, Prometheus, InfluxDB, OTEL Collector, Loki, Fluent Bit y Grafana.',
          architecture: [
            'Agentes Telegraf y sondeo SNMP recopilando métricas de servidores Linux/Windows y puertos de switches Cisco.',
            'Almacenamiento de series de tiempo en Prometheus e InfluxDB junto a trazas y logs en OTEL Collector, Fluent Bit y Loki.',
            'Tableros operativos y alertas SLA en Grafana para respuesta proactiva del equipo técnico.',
          ],
          outcomes: [
            'Detección temprana de caídas de enlaces, saturación de discos o servicios antes de reportes de usuarios.',
            'Visibilidad completa de métricas, logs y topología sobre servidores y red corporativa.',
          ],
          tools: [
            { id: 'prometheus', label: 'Prometheus' },
            { id: 'grafana', label: 'Grafana' },
            { id: 'cisco', label: 'SNMP / Cisco' },
            { id: 'linux-tux', label: 'Telegraf' },
          ],
          modelSrc: '../models/server-rack.webp',
          modelAlt: 'Render de rack de servidores monitoreado por Telegraf, Prometheus y Grafana',
        },
        {
          id: 'crms-erps',
          code: 'ER',
          tone: '3',
          owner: 'CRMs y ERPs a Medida',
          title: 'CRMs y ERPs: Viajes, Ganadería y Hospital',
          shortSub: 'Vue, Node, PostgreSQL y módulos ERP',
          status: 'Activo',
          statusKind: 'open',
          scope: 'Desarrollo Full-Stack · Producción y En Desarrollo',
          summary:
            'Desarrollo full-stack de sistemas CRM y ERP para agencias de viajes, haciendas ganaderas y módulos de ERP hospitalario sobre bases de datos relacionales normalizadas.',
          architecture: [
            'Plataformas CRM y ERP para operación de agencias de viajes, gestión de haciendas ganaderas y ERP hospitalario en desarrollo.',
            'Interfaces operativas en Vue.js y Angular conectadas a APIs REST en Node.js y .NET.',
            'Esquemas PostgreSQL normalizados garantizando integridad entre clientes, inventario, proveedores y facturación.',
          ],
          outcomes: [
            'Reemplazo de planillas dispersas por sistemas centrales consultables en múltiples rubros.',
            'Separación limpia entre módulos de interfaz, reglas de negocio API y restricciones relacionales.',
          ],
          tools: [
            { id: 'vue', label: 'Vue.js' },
            { id: 'nodejs', label: 'Node.js' },
            { id: 'postgres', label: 'PostgreSQL' },
            { id: 'typescript', label: 'TypeScript' },
          ],
          modelSrc: '../models/server-rack.webp',
          modelAlt: 'Render de rack de servidores ejecutando aplicaciones CRM y ERP',
        },
        {
          id: 'cicd-qa',
          code: 'CI',
          tone: '5',
          owner: 'CI/CD y API Testing',
          title: 'Pipelines CI/CD, API Testing y QA Automatizado',
          shortSub: 'GitLab CI, baterías Postman y Cypress',
          status: 'Activo',
          statusKind: 'done',
          scope: 'Automatización CI/CD · QA de ERP y APIs',
          summary:
            'Pipelines automatizados de compilación, pruebas y despliegue CI/CD junto a baterías de API testing en Postman y depuración de bases de datos para CRMs y ERP hospitalario.',
          architecture: [
            'Pipelines CI/CD (GitLab CI/CD y GitHub Actions) automatizando builds, contenedores Docker y despliegues reproducibles.',
            'Colecciones automatizadas de API testing en Postman y pruebas E2E en Cypress antes de cada pase a producción.',
            'Auditorías de integridad en PostgreSQL para evitar regresiones y fallos en producción.',
          ],
          outcomes: [
            'Entregas repetibles que detectan errores de contratos API y datos antes del despliegue.',
            'Iteraciones más rápidas y seguras en plataformas web y servicios hospitalarios internos.',
          ],
          tools: [
            { id: 'git', label: 'Git y CI/CD' },
            { id: 'docker', label: 'Docker' },
            { id: 'postman', label: 'Postman' },
            { id: 'cypress', label: 'Cypress' },
          ],
          modelSrc: '../models/split-keyboard.webp',
          modelAlt: 'Teclado mecánico split RP2040 usado para ingeniería CI/CD y API testing',
        },
      ],
    },
    architecture: {
      heading: 'Topologías de red y verificaciones.',
      headingMuted: 'Dos diagramas reales y dos flujos automatizados.',
      lead: 'Cómo se enruta, aísla y verifica el tráfico en el clúster de IA a 100GbE, las VLANs hospitalarias y los despliegues web.',
      cards: [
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
          body: 'Plataforma BMS independiente en Go, Rust (rustlyzer) y MQTT junto al monitoreo de servidores con Telegraf, Prometheus y Grafana.',
        },
        {
          title: 'Pipelines CI/CD y API testing',
          body: 'Los despliegues de CRMs y ERPs ejecutan builds CI/CD, baterías Postman, flujos Cypress y publicación en Docker.',
        },
      ],
      dgxDiagram: {
        layout: 'hub',
        alt: 'Bifrost coordina vLLM, llama.cpp RPC, Python RAG, Docker, Kubernetes y seis nodos NVIDIA DGX Spark sobre 100GbE QSFP28.',
        center: { label: 'Bifrost', icon: 'nvidia' },
        spokes: [
          { label: 'vLLM', icon: 'ui:cpu' },
          { label: 'RPC', icon: 'ui:network' },
          { label: 'Python', icon: 'python' },
          { label: 'Docker', icon: 'docker' },
          { label: 'K8s', icon: 'kubernetes' },
          { label: '6x DGX', icon: 'ui:server' },
        ],
      },
      hospitalDiagram: {
        layout: 'fanin',
        alt: 'Servicios BMS en Go, analizador Rustlyzer en Rust, dispositivos MQTT edilicios y agentes Telegraf en servidores alimentan Prometheus y Grafana.',
        sources: [
          { label: 'Go BMS API', icon: 'go', sub: 'Core y WS' },
          { label: 'Rustlyzer', icon: 'rust', sub: 'Analizador' },
          { label: 'MQTT / IoT', icon: 'mqtt', sub: 'Edificio' },
          { label: 'Telegraf', icon: 'linux-tux', sub: 'Servidores' },
        ],
        target: { label: 'Prometheus', icon: 'prometheus' },
        then: { label: 'Grafana', icon: 'grafana', meta: 'SLA activo' },
      },
      terminal: {
        title: 'hospital/ops',
        branch: 'prod',
        cwdParent: 'hospital/',
        cwdLeaf: 'ops',
        cmd: 'ops-check --env all',
        count: '4 de 4 bloques',
        steps: [
          { path: 'proxmox/pbs-sync.sh', n: '2 sitios', t: '380ms' },
          { path: 'vmware/veeam-jobs.sh', n: 'ESXi DR', t: '295ms' },
          { path: 'mirth/hl7-bridge.sh', n: 'RIS↔LIS', t: '214ms' },
          { path: 'bms/telegraf-prom.sh', n: 'Grafana', t: '410ms' },
        ],
        sum1Key: 'Entornos',
        sum1Val: '4 separados',
        sum1Dim: '(4)',
        sum2Key: 'Controles',
        sum2Val: '32 correctos',
        sum2Dim: '(32)',
        doneLabel: 'Listo',
        doneTime: 'en 1.30s',
      },
      pipeline: {
        repo: 'eduardo/erp-core-api',
        ref: 'main',
        run: '#418',
        total: '1m 14s',
        chipRunning: 'Ejecutando',
        chipDone: 'Aprobado',
        commitMsg: 'Validar módulos ERP y contratos API',
        sha: '7c4e2a9',
        btnCancel: 'Cancelar',
        btnRerun: 'Re-ejecutar',
        steps: [
          { id: 'checkout', icon: 'git', name: 'Checkout', cmd: 'git fetch --depth 1', time: '3s', displayTime: '3s', state: 'done' },
          { id: 'install', icon: 'npm', name: 'Build CI', cmd: 'npm ci && npm run build', time: '24s', displayTime: '24s', state: 'done' },
          { id: 'test', icon: 'postman', name: 'API Test', cmd: 'newman run erp-api.json', time: '31s', displayTime: '19s', state: 'run' },
          { id: 'e2e', icon: 'cypress', name: 'QA E2E', cmd: 'cypress run --headless', time: '42s', displayTime: 'En cola', state: 'wait' },
          { id: 'deploy', icon: 'docker', name: 'CD Deploy', cmd: 'docker compose up -d', time: '16s', displayTime: 'En cola', state: 'wait' },
        ],
        logs: [
          { step: 'checkout', cmd: true, text: 'git fetch --depth 1 origin main' },
          { step: 'checkout', text: 'HEAD en 7c4e2a9 Validar módulos ERP y contratos API' },
          { step: 'install', cmd: true, text: 'npm ci && npm run build' },
          { step: 'install', text: 'paquete CRM/ERP compilado en 4s' },
          { step: 'test', cmd: true, text: 'newman run postman/erp-api.json', on: true },
          { step: 'test', text: 'erp-hospital/ordenes: 28 aserciones aprobadas', on: true },
          { step: 'test', text: 'crm-viajes-ganaderia: 22 aserciones aprobadas', on: true },
          { step: 'e2e', cmd: true, text: 'cypress run --headless' },
          { step: 'e2e', text: '14 pruebas E2E aprobadas' },
          { step: 'deploy', cmd: true, text: 'docker compose up -d' },
          { step: 'deploy', text: 'despliegue CI/CD en contenedores activo' },
        ],
      },
    },
    craft: {
      statement: 'Del fierro al código en producción',
      lead: 'Herramientas open-source para Linux que desarrollo y mantengo para ergonomía en terminal y periféricos programables.',
      cards: [
        {
          title: 'Abrir Theme Picker en GitHub',
          body: 'Selector interactivo de temas para Oh My Zsh creado para previsualizar y aplicar prompts en estaciones Linux al instante.',
          href: 'https://github.com/Odraude-2/omyzsh-theme-pickerv2',
          imgSrc: 'theme-picker-ui',
          imgAlt: 'Vista previa de la interfaz de terminal de Theme Picker para Oh My Zsh',
        },
        {
          title: 'Ver aportes a Input Remapper',
          body: 'Contribuciones open-source a la herramienta de remapeo de entrada en Linux para capas personalizadas, macros y ergonomía.',
          href: 'https://github.com/sezanzeb/input-remapper',
          imgSrc: 'input-remapper-ui',
          imgAlt: 'Vista previa de configuración de remapeo de dispositivos en Input Remapper para Linux',
        },
      ],
    },
    experience: {
      heading: 'Experiencia y formación',
      roles: [
        {
          role: 'Administrador de Infraestructura y Sistemas TI (Líder)',
          org: 'Hospital Universitario Martín Dockweiler',
          detail: 'Equipo de 4 personas, Linux/Win2019 AD, entornos separados Proxmox VE/PBS y VMware ESXi/Veeam, middleware HL7 RIS/PACS↔LIS en Mirth Connect, y BMS propio en Go/Rust + monitoreo Telegraf/Prometheus.',
          period: 'Dic 2025 – Presente',
        },
        {
          role: 'Pasante Desarrollador Front-End y QA (API Testing)',
          org: 'Puntocom S.R.L.',
          detail: 'Mejoras de UX, baterías automatizadas de pruebas API con Postman y depuración de integridad en bases de datos.',
          period: 'Abr – Oct 2025',
        },
        {
          role: 'Auxiliar de Programación I y II',
          org: 'Universidad de Aquino Bolivia (UDABOL)',
          detail: 'Enseñanza de fundamentos lógicos, depuración y algoritmos a dos grupos de aproximadamente 30 estudiantes.',
          period: 'Oct 2024 – Abr 2025',
        },
        {
          role: 'Asesor de Ventas y Supervisor Operativo',
          org: 'Teatro René Moreno',
          detail: 'Estrategias comerciales, control de inventario, trato con proveedores y supervisión de un equipo de 3 personas.',
          period: 'Abr 2021 – Oct 2024',
        },
      ],
      credentialsHeading: 'Formación y certificaciones',
      credentials: [
        {
          title: 'Ingeniería de Sistemas (Etapa de Tesis)',
          detail: 'UDABOL · Santa Cruz de la Sierra',
          period: 'Ago 2022 – En curso',
        },
        {
          title: 'Conceptos Básicos de Redes (Cisco Networking Academy — CCNA)',
          detail: 'Fundamentos de routing, switching y VLANs',
          period: 'May 2024',
        },
        {
          title: 'XXIX Congreso Internacional de Ciencias de la Computación',
          detail: 'UDABOL · Bootcamp IA y Blockchain en UPSA (Sep 2024)',
          period: 'Jun 2025',
        },
        {
          title: 'Programa Completo de Inglés',
          detail: 'Centro Boliviano Americano (CBA) · Español nativo, inglés avanzado',
          period: '2021',
        },
      ],
      rackAlt: 'Render de hardware de rack de servidores empresariales',
    },
    lab: {
      heading: 'Laboratorio personal y hardware',
      lead: 'Infraestructura autoalojada y proyectos de electrónica mantenidos fuera del horario hospitalario.',
      homelabHeading: 'Homelab Proxmox y banco DIY',
      homelabText:
        'Servidor Proxmox dedicado, NAS redundante en OpenMediaVault, firewall OPNsense, respaldos cifrados en Alpine Linux + Kopia, Nextcloud, Immich, AdGuard Home y acceso sin puertos abiertos por Tailscale y Cloudflare Tunnels.',
      diyHeading: 'Electrónica y radio definida por software',
      diyItems: [
        'Teclado mecánico split RP2040 / QMK soldado a mano',
        'Nodos de iluminación ESP8266 / WLED y sensores meteorológicos locales',
        'Antenas artesanales para SDR y proyectos de audio DIY',
      ],
      keyboardImgAlt: 'Render de hardware del teclado mecánico split RP2040 soldado a mano',
      qmkHeading: 'Matriz interactiva RP2040 / QMK',
      qmkHint: 'Escribe en tu teclado físico o haz clic en las teclas para probar capas BASE, SYM y NAV.',
      qmkLayerLabel: 'Capas QMK',
      qmkSoundOn: 'Sonido activo',
      qmkSoundOff: 'Sin sonido',
      marqueeItems: [
        'Proxmox VE',
        'VMware ESXi',
        'Active Directory',
        'Debian',
        'Arch Linux',
        'NixOS',
        'Cisco',
        'MikroTik',
        'WatchGuard',
        'OPNsense',
        'WireGuard',
        'Tailscale',
        'Cloudflare Tunnels',
        'Mirth Connect HL7',
        'MQTT',
        'Modbus',
        'Telegraf',
        'Prometheus',
        'Grafana',
        'NVIDIA DGX Spark',
        'vLLM',
        'llama.cpp',
        'Bifrost',
        'Vue.js',
        'Node.js',
        'PostgreSQL',
        'Rust',
        'Go',
        'Python',
        'QMK',
      ],
    },
    faq: {
      heading: 'Stack técnico y preguntas frecuentes',
      stackHeading: 'Índice técnico completo',
      stackRows: [
        { category: 'Lenguajes', items: 'Java, C, C#, TypeScript, JavaScript, Python, Rust, Go, SQL' },
        { category: 'Frameworks, CI/CD y QA', items: 'Vue.js, Angular, Node.js, .NET, PostgreSQL (pgAdmin, Supabase), CI/CD (GitLab CI, GitHub Actions), API Testing (Postman), Cypress' },
        { category: 'Sistemas y Virtualización', items: 'Linux (Debian, Ubuntu, Arch, NixOS), Windows Server / AD, Proxmox VE/PBS/PDM, VMware ESXi, Veeam Backup, Docker, Podman, Kubernetes' },
        { category: 'Redes y Seguridad', items: 'Cisco, MikroTik, VLANs Capa 3, WatchGuard, OPNsense, WireGuard, Tailscale, Cloudflare Tunnels, DNS' },
        { category: 'Middleware Clínico, BMS e IA', items: 'Mirth Connect HL7 + middleware propio RIS/PACS↔LIS, BMS propio en Go/Rust (MQTT, Kafka, PostGIS, InfluxDB), Telegraf, Prometheus, Grafana, OTEL/Loki, 6x DGX Spark, vLLM, llama.cpp, Bifrost' },
      ],
      stackIcons: [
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
      ],
      questionsHeading: 'Preguntas frecuentes',
      items: [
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
      closeHeading: 'Descarga el CV completo en A4',
      closeLead: 'Currículum bilingüe en español e inglés listo para imprimir o guardar en PDF, o escribe directamente para proyectos remotos e híbridos.',
      primaryCta: 'Descargar CV',
      lede: 'Infraestructura TI, integración clínica HL7, IA local y desarrollo full-stack en Santa Cruz, Bolivia.',
      cols: [
        {
          heading: 'Sistemas',
          links: [
            { label: 'Consola', href: '#workbench' },
            { label: 'Topologías', href: '#architecture' },
            { label: 'Laboratorio', href: '#lab' },
          ],
        },
        {
          heading: 'Perfil',
          links: [
            { label: 'Experiencia', href: '#experience' },
            { label: 'Open source', href: '#craft' },
            { label: 'Stack y FAQ', href: '#faq' },
          ],
        },
        {
          heading: 'Currículum',
          links: [
            { label: 'CV imprimible', href: '../cv/?lang=es' },
            { label: 'English version', href: '../' },
          ],
        },
        {
          heading: 'Contacto',
          links: [
            { label: 'Escribir por correo', href: 'mailto:eduarrpp02@gmail.com' },
            { label: 'GitHub', href: 'https://github.com/Odraude-2', external: true },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eduardo-castillo-vargas/', external: true },
          ],
        },
      ],
      legalCvLabel: 'CV imprimible',
      credits: 'Los nombres y logotipos de productos son marcas de sus respectivos dueños',
    },
  },
};
