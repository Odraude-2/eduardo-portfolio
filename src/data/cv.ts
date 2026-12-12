import type { Bilingual } from './site';

export interface CvBullet {
  lead?: string;
  text: string;
}

export interface CvExperienceRole {
  id: string;
  role: Bilingual;
  org: string;
  location: string;
  period: Bilingual;
  bullets: {
    en: CvBullet[];
    es: CvBullet[];
  };
}

export interface CvProject {
  id: string;
  title: Bilingual;
  description: Bilingual;
}

export interface CvEducationItem {
  degree: Bilingual;
  institution: string;
  location: string;
  period: Bilingual;
}

export interface CvCertItem {
  title: Bilingual;
  issuer?: string;
  date: Bilingual;
}

export interface CvSkillGroup {
  label: Bilingual;
  items: Bilingual;
}

export const CV_DATA = {
  headline: {
    en: 'Systems Engineering (Thesis Stage) · IT Infrastructure, SysAdmin & Full-Stack Developer',
    es: 'Ingeniería de Sistemas (Estudiante en Tesis) · Infraestructura TI, SysAdmin y Desarrollo Full-Stack',
  },
  subheadline: {
    en: 'Web Development Consultant | IT Infrastructure & Systems Administration Specialist',
    es: 'Consultor en Desarrollo Web | Profesional de TI y Soporte de Sistemas',
  },
  location: 'Santa Cruz de la Sierra, Bolivia',
  sections: {
    profile: { en: 'Professional Profile', es: 'Perfil Profesional' },
    experience: { en: 'Work Experience', es: 'Experiencia Laboral' },
    projects: { en: 'Featured Technical Projects', es: 'Proyectos Técnicos Destacados' },
    education: { en: 'Education', es: 'Formación Académica' },
    certifications: { en: 'Certifications & Training', es: 'Formación Complementaria y Certificaciones' },
    technicalSkills: { en: 'Technical Skills', es: 'Habilidades Técnicas' },
    softSkills: { en: 'Soft Skills', es: 'Habilidades Personales' },
    languages: { en: 'Languages', es: 'Idiomas' },
    hobbies: { en: 'Interests', es: 'Intereses' },
    references: { en: 'References', es: 'Referencias' },
  },
  profileIntro: {
    en: 'SysAdmin, IT Infrastructure Specialist, and Full-Stack Developer in the final thesis stage of Systems Engineering, with proven experience operating high-availability environments and leading technical teams.',
    es: 'SysAdmin, Especialista en Infraestructura TI y Desarrollador Full-Stack en etapa de tesis de Ingeniería de Sistemas, con experiencia demostrable operando entornos de alta disponibilidad y liderando equipos técnicos.',
  },
  profilePillars: {
    en: [
      {
        lead: 'Infrastructure & On-Premise/Cloud:',
        text: 'Advanced administration of Linux (Debian, Ubuntu, Arch, NixOS) and Windows Server / Active Directory. Migration and management of mission-critical virtualization on Proxmox VE/PBS/PDM and VMware ESXi.',
      },
      {
        lead: 'Networking & Cybersecurity:',
        text: 'Corporate network architecture and hardening with Cisco, MikroTik, WatchGuard, and OPNsense, strict VLAN segmentation, and encrypted tunnels (WireGuard, Tailscale, Cloudflare Tunnels).',
      },
      {
        lead: 'Software, Data, Local AI & Automation:',
        text: 'CRMs, ERPs (travel agencies, livestock ranches, and hospital ERP in active development), and management platforms with Java, C, C#, TypeScript, JavaScript, Python, Rust, Go, Vue.js, Angular, Node.js, .NET, and PostgreSQL, plus CI/CD pipelines and QA/API Testing. Hands-on deployment of local AI inference clusters (vLLM, llama.cpp over 100GbE), isolated clinical HL7 channels (Mirth Connect), building BMS/IoT (MQTT, Modbus), and cross-stack observability (Telegraf, SNMP, Prometheus, Grafana).',
      },
    ],
    es: [
      {
        lead: 'Infraestructura & Cloud/On-Premise:',
        text: 'Administración avanzada de Linux (Debian, Ubuntu, Arch, NixOS) y Windows Server / Active Directory. Migración y gestión de virtualización crítica sobre Proxmox VE/PBS/PDM y VMware ESXi.',
      },
      {
        lead: 'Redes & Ciberseguridad:',
        text: 'Arquitectura y endurecimiento de redes con Cisco, MikroTik, WatchGuard y OPNsense, segmentación por VLANs y túneles seguros (WireGuard, Tailscale, Cloudflare Tunnels).',
      },
      {
        lead: 'Desarrollo, Datos, IA Local & Automatización:',
        text: 'Desarrollo de CRMs y ERPs (agencias de viajes, haciendas ganaderas y ERP hospitalario en desarrollo) y aplicaciones web con Java, C, C#, TypeScript, JavaScript, Python, Rust, Go, Vue.js, Angular, Node.js, .NET y PostgreSQL, además de pipelines CI/CD y QA/API Testing. Experiencia en despliegue de inferencia de IA local (vLLM, llama.cpp sobre redes de 100 Gbps), canales clínicos HL7 (Mirth Connect), automatización BMS/IoT (MQTT, Modbus) y monitoreo transversal (Telegraf, SNMP, Prometheus, Grafana).',
      },
    ],
  },
  profileClosing: {
    en: 'Focused on solving complex problems from the physical layer up to application code—optimizing uptime, cost, and security through automation and sound engineering practices.',
    es: 'Me caracterizo por resolver problemas complejos desde la capa física hasta el código, optimizando costos y tiempos mediante automatización, alta disponibilidad y buenas prácticas de seguridad.',
  },
  experience: [
    {
      id: 'hospital',
      role: {
        en: 'IT Support Specialist / Systems & Infrastructure Administrator',
        es: 'Auxiliar de Soporte de TI / Administrador de Infraestructura y Sistemas',
      },
      org: 'Hospital Universitario Martín Dockweiler',
      location: 'Santa Cruz de la Sierra',
      period: { en: 'Dec 2025 – Present (Full-Time)', es: 'Diciembre 2025 – Presente (Tiempo Completo)' },
      bullets: {
        en: [
          {
            lead: 'Server Administration & Active Directory:',
            text: 'End-to-end management of Linux servers (Debian, Ubuntu Server) and Windows Server 2019 / Active Directory infrastructure, implementing Organizational Units (OUs) and redundant domain controllers to ensure access control and service availability.',
          },
          {
            lead: 'Virtualization & Critical Infrastructure:',
            text: 'Deployment and administration of enterprise hypervisors on Proxmox VE and VMware ESXi, strengthening business continuity through automated backups and multi-site replication with Proxmox Backup Server (PBS) and Proxmox Datacenter Manager (PDM).',
          },
          {
            lead: 'Core Networking & Perimeter Security:',
            text: 'Corporate network architecture and support (Cisco switches, MikroTik routers), strict VLAN segmentation, branch connectivity, and security policy hardening on WatchGuard and OPNsense firewalls.',
          },
          {
            lead: 'Clinical Interoperability, Building BMS & Observability:',
            text: 'Maintained isolated Mirth Connect HL7 channels (HIS ↔ RIS/PACS) on the medical plane, separate building BMS automation (lighting, HVAC & power via Sonoff/Tasmota, MQTT & Modbus), and cross-stack read-only monitoring via Telegraf, SNMP & APIs into Prometheus and Grafana.',
          },
          {
            lead: 'IT Leadership & Operations Management:',
            text: 'Directing, coordinating, and supervising a 4-person technical team, ensuring SLA compliance and fast incident resolution across hospital infrastructure.',
          },
        ],
        es: [
          {
            lead: 'Administración de Servidores y Directorio Activo:',
            text: 'Gestión integral de servidores Linux (Debian, Ubuntu Server) e infraestructura Windows Server 2019 / Active Directory, implementando Unidades Organizacionales (OUs) y controladores de dominio redundantes para garantizar el control de acceso y la disponibilidad del servicio.',
          },
          {
            lead: 'Virtualización e Infraestructura Crítica:',
            text: 'Despliegue y administración de hipervisores empresariales con Proxmox VE y VMware ESXi, optimizando la continuidad operativa mediante respaldos automatizados e interconexión multisitio con Proxmox Backup Server (PBS) y Proxmox Datacenter Manager (PDM).',
          },
          {
            lead: 'Redes Core y Seguridad Perimetral:',
            text: 'Diseño y soporte de red corporativa (switches Cisco, routers MikroTik), segmentación segura mediante VLANs, conectividad entre sucursales y endurecimiento de políticas de seguridad en firewalls WatchGuard y OPNsense.',
          },
          {
            lead: 'Integración Clínica, BMS y Monitoreo:',
            text: 'Operación de canales clínicos HL7 en Mirth Connect (HIS ↔ RIS/PACS) en red médica aislada, automatización edilicia independiente (iluminación, aires y consumo vía Sonoff/Tasmota, MQTT y Modbus) y observabilidad transversal por Telegraf, SNMP y APIs en Prometheus y Grafana.',
          },
          {
            lead: 'Liderazgo y Gestión de TI:',
            text: 'Dirección, coordinación y supervisión operativa de un equipo técnico de 4 personas, asegurando el cumplimiento de SLAs y la resolución eficiente de incidencias en la infraestructura de la institución.',
          },
        ],
      },
    },
    {
      id: 'puntocom',
      role: {
        en: 'Front-End Developer & QA (API Testing) Intern',
        es: 'Pasante Desarrollador Front-End / QA (API Testing)',
      },
      org: 'Puntocom S.R.L.',
      location: 'Santa Cruz de la Sierra',
      period: { en: 'Apr 2025 – Oct 2025 (7 mos, Part-Time)', es: 'Abril 2025 – Octubre 2025 (7 meses, Medio Tiempo)' },
      bullets: {
        en: [
          { text: 'Implemented user-facing UX improvements across web workflows.' },
          { text: 'Created and optimized automated API test suites using Postman.' },
          { text: 'Performed production database audits and cleanup to enforce data integrity and prevent runtime errors.' },
        ],
        es: [
          { text: 'Implementación de mejoras en UX.' },
          { text: 'Creación y optimización de una batería de pruebas de API con Postman.' },
          { text: 'Depuración de base de datos para asegurar integridad y evitar errores en producción.' },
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
      location: 'Santa Cruz de la Sierra',
      period: { en: 'Oct 2024 – Apr 2025 (7 mos)', es: 'Octubre 2024 – Abril 2025 (7 meses)' },
      bullets: {
        en: [
          { text: 'Academic support for Programming I and Programming II coursework.' },
          { text: 'Taught core programming fundamentals to two cohorts of approximately 30 students each.' },
          { text: 'Assisted with troubleshooting, assignment tracking, and reinforcing logical and algorithmic foundations.' },
        ],
        es: [
          { text: 'Apoyo académico en las materias de Programación I y Programación II.' },
          { text: 'Enseñanza de bases de programación a dos grupos de aproximadamente 30 estudiantes cada uno.' },
          { text: 'Asistencia en aclaración de dudas, seguimiento de tareas y reforzamiento de fundamentos lógicos y algorítmicos.' },
        ],
      },
    },
    {
      id: 'teatro',
      role: {
        en: 'Sales Advisor & Operations Supervisor',
        es: 'Asesor de Ventas',
      },
      org: 'Teatro René Moreno',
      location: 'Santa Cruz de la Sierra',
      period: { en: 'Apr 2021 – Oct 2024 (3 yrs 7 mos)', es: 'Abril 2021 – Octubre 2024 (3 años y 7 meses)' },
      bullets: {
        en: [
          { text: 'Applied commercial strategies to increase sales performance.' },
          { text: 'Managed inventory tracking and stock control.' },
          { text: 'Coordinated directly with suppliers and supervised a 3-person team.' },
        ],
        es: [
          { text: 'Aplicación de estrategias para mejorar las ventas.' },
          { text: 'Gestión y control de inventarios.' },
          { text: 'Coordinación y trato directo con proveedores.' },
          { text: 'Supervisión de un equipo de 3 personas.' },
        ],
      },
    },
  ] as CvExperienceRole[],
  projects: [
    {
      id: 'dgx',
      title: {
        en: 'High-Performance On-Premise AI Inference Cluster (6× NVIDIA DGX Spark)',
        es: 'Clúster de Inferencia de IA Local de Alto Rendimiento (6× NVIDIA DGX Spark)',
      },
      description: {
        en: 'Assembly, 100GbE QSFP28 networking, and benchmarking of a distributed 6-node NVIDIA DGX Spark cluster (768 GB unified memory) running vLLM, llama.cpp (distributed RPC & speculative decoding), and Bifrost routing for private LLMs and local RAG pipelines.',
        es: 'Ensamblaje, configuración de red a 100 Gbps (QSFP28) y benchmarking de un clúster distribuido de 6 nodos NVIDIA DGX Spark (768 GB) utilizando vLLM, llama.cpp (RPC distribuido y decodificación especulativa) y proxy Bifrost para modelos LLM y pipelines RAG locales.',
      },
    },
    {
      id: 'homelab-oss',
      title: {
        en: 'Homelab, Self-Hosting Infrastructure, Open Source & DIY Hardware',
        es: 'Infraestructura Homelab & Self-Hosting, Open Source y Hardware DIY',
      },
      description: {
        en: 'Dedicated Proxmox server and redundant OpenMediaVault NAS with Docker, Portainer, OPNsense, automated encrypted Alpine/Kopia backups, Prometheus/Grafana monitoring, self-hosted services (Nextcloud, Immich, AdGuard Home), and zero-trust ingress via Cloudflare Tunnels & WireGuard. Creator of Theme Picker, contributor to Linux Input Remapper, and builder of a hand-soldered RP2040/QMK split keyboard.',
        es: 'Diseño y administración de laboratorio propio sobre Proxmox, servidor dedicado y NAS redundante con Docker, Portainer y OpenMediaVault, respaldos cifrados Alpine/Kopia, monitoreo con Prometheus/Grafana, servicios autoalojados (Nextcloud, Immich, AdGuard Home) y exposición segura mediante Cloudflare Tunnels y WireGuard. Creador de Theme Picker, colaborador en Input Remapper y teclado split RP2040/QMK soldado a mano.',
      },
    },
    {
      id: 'fullstack',
      title: {
        en: 'CRM & ERP Systems, API Testing & CI/CD Pipelines',
        es: 'Desarrollo de CRMs y ERPs, API Testing y Pipelines CI/CD',
      },
      description: {
        en: 'Development and API testing of business CRMs and ERPs for travel agencies, livestock ranches, and an in-development hospital ERP using Vue.js, Node.js, .NET, normalized PostgreSQL schemas, Postman/Cypress QA suites, and automated CI/CD pipelines.',
        es: 'Desarrollo y API testing de sistemas CRM y ERP para agencias de viajes, haciendas ganaderas y ERP hospitalario en desarrollo con Vue.js, Node.js, .NET, esquemas PostgreSQL normalizados, baterías QA en Postman/Cypress y pipelines CI/CD automatizados.',
      },
    },
  ] as CvProject[],
  education: [
    {
      degree: { en: 'B.S. in Systems Engineering (Thesis Stage)', es: 'Ingeniería de Sistemas (Licenciatura)' },
      institution: 'UDABOL',
      location: 'Santa Cruz de la Sierra',
      period: { en: 'Aug 2022 – Present', es: 'Agosto 2022 – En Curso' },
    },
    {
      degree: { en: 'High School Diploma in Humanities', es: 'Bachiller en Humanidades' },
      institution: 'Colegio Madre Vicenta Uboldi',
      location: 'Santa Cruz de la Sierra',
      period: { en: 'Jan 2009 – Sep 2021', es: 'Enero 2009 – Septiembre 2021' },
    },
  ] as CvEducationItem[],
  certifications: [
    {
      title: { en: 'Networking Basics (Cisco Networking Academy — CCNA)', es: 'Conceptos Básicos de Redes (Networking Academy — CCNA)' },
      date: { en: 'May 2024', es: 'Mayo 2024' },
    },
    {
      title: { en: 'XXIX International Congress of Computer Science — CICC 2025', es: 'XXIX Congreso Internacional de Ciencias de la Computación — CICC 2025' },
      issuer: 'UDABOL',
      date: { en: 'Jun 2025', es: 'Junio 2025' },
    },
    {
      title: { en: 'Artificial Intelligence & Blockchain Bootcamp', es: 'Bootcamp de Inteligencia Artificial y Blockchain' },
      issuer: 'Universidad Privada de Santa Cruz de la Sierra (UPSA)',
      date: { en: 'Sep 2024', es: 'Septiembre 2024' },
    },
    {
      title: { en: 'English Program', es: 'Inglés (Curso Completo)' },
      issuer: 'Centro Boliviano Americano (CBA)',
      date: { en: 'Jan – Sep 2021', es: 'Ene – Sep 2021' },
    },
  ] as CvCertItem[],
  technicalSkills: [
    {
      label: { en: 'Operating Systems & Virtualization', es: 'Sistemas Operativos & Virtualización' },
      items: {
        en: 'Linux (Debian, Ubuntu Server, Arch, NixOS — Advanced), Windows Server / Active Directory (Advanced), Proxmox VE / PBS / PDM (Advanced), VMware ESXi, Docker / Podman (Advanced), Kubernetes (Basic), Portainer.',
        es: 'Linux (Debian, Ubuntu Server, Arch, NixOS — Avanzado), Windows Server / Active Directory (Avanzado), Proxmox VE / PBS / PDM (Avanzado), VMware ESXi, Docker / Podman (Avanzado), Kubernetes (Básico), Portainer.',
      },
    },
    {
      label: { en: 'Networking & Cybersecurity', es: 'Redes & Ciberseguridad' },
      items: {
        en: 'Routing & Switching (Cisco, MikroTik), Firewalls (WatchGuard, OPNsense — Advanced), VLAN Segmentation, VPNs (WireGuard, Tailscale), Cloudflare Tunnels, DNS.',
        es: 'Routing & Switching (Cisco, MikroTik), Firewalls (WatchGuard, OPNsense — Avanzado), Segmentación VLAN, VPNs (WireGuard, Tailscale), Cloudflare Tunnels, DNS.',
      },
    },
    {
      label: { en: 'Languages, Frameworks, CI/CD & QA', es: 'Lenguajes, Frameworks, CI/CD y QA' },
      items: {
        en: 'Languages: Java, C, C#, TypeScript, JavaScript, Python, Rust, Go, SQL. Frameworks, CI/CD & QA: Vue.js, Angular, Node.js (Advanced), .NET, PostgreSQL (pgAdmin, Supabase), CI/CD (GitLab CI, GitHub Actions), API Testing (Postman, Cypress).',
        es: 'Lenguajes: Java, C, C#, TypeScript, JavaScript, Python, Rust, Go, SQL. Frameworks, CI/CD y QA: Vue.js, Angular, Node.js (Avanzado), .NET, PostgreSQL (pgAdmin, Supabase), CI/CD (GitLab CI, GitHub Actions), API Testing (Postman, Cypress).',
      },
    },
    {
      label: { en: 'Health IT, BMS, Telemetry & Local AI', es: 'Health IT, BMS, Monitoreo e IA Local' },
      items: {
        en: 'Mirth Connect (HL7 · RIS/PACS), MQTT / Modbus (Advanced), Telegraf / SNMP / Prometheus / Grafana, Local LLM Inference (6× NVIDIA DGX Spark, vLLM, llama.cpp RPC, Bifrost).',
        es: 'Mirth Connect (HL7 · RIS/PACS), MQTT / Modbus (Avanzado), Telegraf / SNMP / Prometheus / Grafana, Inferencia de IA Local (6× NVIDIA DGX Spark, vLLM, llama.cpp RPC, Bifrost).',
      },
    },
  ] as CvSkillGroup[],
  softSkills: {
    en: [
      'Critical Thinking',
      'Effective Communication',
      'Problem Solving',
      'Teamwork',
      'Team Leadership',
      'Adaptability',
      'Incident & SLA Management',
      'Attention to Detail',
    ],
    es: [
      'Pensamiento crítico',
      'Comunicación efectiva',
      'Resolución de problemas',
      'Trabajo en equipo',
      'Liderazgo de equipos',
      'Adaptabilidad',
      'Gestión de incidencias / SLA',
      'Atención al detalle',
    ],
  },
  languages: {
    en: 'Spanish (Native) · English (Advanced) · Portuguese (Basic)',
    es: 'Español (Nativo) · Inglés (Avanzado) · Portugués (Básico)',
  },
  hobbies: {
    en: 'Homelabbing · Running · Cycling · Traveling · Cooking',
    es: 'Homelabing · Running · Ciclismo · Viajar · Cocinar',
  },
  referencesNote: {
    en: 'Professional references from Hospital Universitario Martín Dockweiler, Puntocom S.R.L., and Teatro René Moreno are available upon request.',
    es: 'Referencias laborales verificables (Hospital Universitario Martín Dockweiler, Puntocom S.R.L. y Teatro René Moreno) disponibles a solicitud.',
  },
};
