export type Locale = "es" | "en";

export type ProjectCategory = "all" | "fullstack" | "backend-iot" | "institutional";

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  organization: string;
  period: string;
  category: Exclude<ProjectCategory, "all">;
  role: Record<Locale, string>;
  tagline: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  stack: string[];
  githubUrl: string;
  status: Record<Locale, string>;
}

export interface ServicePillar {
  index: string;
  id: "backend" | "fullstack" | "iot" | "devops";
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: Record<Locale, string>;
  period: Record<Locale, string>;
  details: Record<Locale, string>;
  location: string;
}

export const PROFILE = {
  name: "Yuri Mamani Machaca",
  shortName: "Yuri Mamani",
  location: "Arequipa, Perú",
  email: "aqpyur20081@gmail.com",
  phoneDisplay: "+51 931 597 970",
  phoneHref: "tel:+51931597970",
  whatsappHref: "https://wa.me/51931597970",
  github: "https://github.com/mzl-commits",
  githubHandle: "@mzl-commits",
  linkedin: "https://linkedin.com/in/yuri-mamani",
  linkedinHandle: "in/yuri-mamani",
};

export const UI_COPY: Record<
  Locale,
  {
    nav: {
      projects: string;
      services: string;
      philosophy: string;
      education: string;
      contact: string;
    };
    hero: {
      eyebrow: string;
      headlineLines: [string, string, string];
      subtitleLine1: string;
      subtitleLine2: string;
      ctaLabel: string;
      pillars: string[];
    };
    projects: {
      rail: string;
      filters: Record<ProjectCategory, string>;
      repoLabel: string;
      highlightsLabel: string;
      moreLabel: string;
      moreSub: string;
    };
    services: {
      rail: string;
    };
    metrics: {
      items: { value: string; label: string }[];
      sealText: string;
    };
    philosophy: {
      rail: string;
      headlinePrefix: string;
      headlineAccent: string;
      body: string;
      cardTag: string;
      cardTitle: string;
      cardLines: string[];
    };
    education: {
      rail: string;
      languagesLabel: string;
      languages: string;
    };
    contact: {
      rail: string;
      headlineLine1: string;
      headlineLine2: string;
      headlineAccent: string;
      body: string;
      sendLabel: string;
      copyLabel: string;
      copiedLabel: string;
    };
    footer: {
      center: string;
      backToTop: string;
    };
  }
> = {
  es: {
    nav: {
      projects: "Proyectos",
      services: "Qué hago",
      philosophy: "Enfoque",
      education: "Formación",
      contact: "Contacto",
    },
    hero: {
      eyebrow: "PORTAFOLIO DE INGENIERÍA DE SOFTWARE",
      headlineLines: ["CONSTRUYO", "SISTEMAS", "DIGITALES"],
      subtitleLine1: "FULL-STACK. PYTHON & POSTGRESQL. IOT & AUTOMATIZACIÓN.",
      subtitleLine2: "YURI MAMANI MACHACA — LÍDER TÉCNICO EN AREQUIPA, PERÚ.",
      ctaLabel: "VER PROYECTOS",
      pillars: ["FULL-STACK", "BACKEND & DATA", "IOT / AGV", "IA & AUTOMATIZACIÓN"],
    },
    projects: {
      rail: "PROYECTOS",
      filters: {
        all: "TODOS (05)",
        fullstack: "FULL-STACK & WEB",
        "backend-iot": "BACKEND & IOT",
        institutional: "INSTITUCIONAL",
      },
      repoLabel: "REPOSITORIO",
      highlightsLabel: "ARQUITECTURA Y LOGROS",
      moreLabel: "MÁS PROYECTOS",
      moreSub: "EN GITHUB",
    },
    services: {
      rail: "QUÉ HAGO",
    },
    metrics: {
      items: [
        { value: "05", label: "PROYECTOS CLAVE EN PRODUCCIÓN" },
        { value: "4–5", label: "DESARROLLADORES LIDERADOS" },
        { value: "3+", label: "ÁREAS: WEB, DATOS E IOT" },
      ],
      sealText: "INGENIERÍA • ARQUITECTURA • ",
    },
    philosophy: {
      rail: "MI ENFOQUE",
      headlinePrefix: "BUEN SOFTWARE ES PENSAMIENTO CLARO HECHO",
      headlineAccent: "REALIDAD.",
      body: "Creo que el desarrollo de software va más allá del código: es una herramienta para ordenar procesos complejos, garantizar la integridad de los datos y resolver problemas reales en industria, logística e instituciones. Diseño sistemas mantenibles de principio a fin, desde el modelo relacional hasta la interfaz en producción.",
      cardTag: "DEVPULSE // FOUNDING MEMBER",
      cardTitle: "End-to-End Ownership",
      cardLines: [
        "01 / Arquitectura modular y contratos API claros",
        "02 / Integridad de datos en PostgreSQL y auditoría",
        "03 / Testing automatizado, Docker y despliegue continuo",
      ],
    },
    education: {
      rail: "FORMACIÓN",
      languagesLabel: "IDIOMAS",
      languages: "Español (Nativo) · Inglés (Intermedio técnico y profesional)",
    },
    contact: {
      rail: "CONTACTO",
      headlineLine1: "¿TIENES UN PROYECTO",
      headlineLine2: "EN MENTE?",
      headlineAccent: "HABLEMOS.",
      body: "Disponible para oportunidades como Desarrollador Full-Stack, Backend Python/Django, automatización de datos y liderazgo técnico de proyectos.",
      sendLabel: "ENVIAR CORREO",
      copyLabel: "COPIAR CORREO",
      copiedLabel: "CORREO COPIADO",
    },
    footer: {
      center: "PORTAFOLIO DE SOFTWARE · NEXT.JS & VERCEL",
      backToTop: "SUBIR",
    },
  },
  en: {
    nav: {
      projects: "Work",
      services: "What I Do",
      philosophy: "Approach",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      eyebrow: "SOFTWARE ENGINEERING PORTFOLIO",
      headlineLines: ["I BUILD", "DIGITAL", "SYSTEMS"],
      subtitleLine1: "FULL-STACK. PYTHON & POSTGRESQL. IOT & AUTOMATION.",
      subtitleLine2: "YURI MAMANI MACHACA — TECHNICAL LEAD IN AREQUIPA, PERU.",
      ctaLabel: "VIEW MY WORK",
      pillars: ["FULL-STACK", "BACKEND & DATA", "IOT / AGV", "AI & AUTOMATION"],
    },
    projects: {
      rail: "FEATURED WORK",
      filters: {
        all: "ALL (05)",
        fullstack: "FULL-STACK & WEB",
        "backend-iot": "BACKEND & IOT",
        institutional: "INSTITUTIONAL",
      },
      repoLabel: "REPOSITORY",
      highlightsLabel: "ARCHITECTURE & HIGHLIGHTS",
      moreLabel: "MORE PROJECTS",
      moreSub: "ON GITHUB",
    },
    services: {
      rail: "WHAT I DO",
    },
    metrics: {
      items: [
        { value: "05", label: "KEY PRODUCTION PROJECTS" },
        { value: "4–5", label: "DEVELOPERS LED" },
        { value: "3+", label: "DOMAINS: WEB, DATA & IOT" },
      ],
      sealText: "ENGINEERING • ARCHITECTURE • ",
    },
    philosophy: {
      rail: "MY APPROACH",
      headlinePrefix: "GOOD SOFTWARE IS CLEAR THINKING MADE",
      headlineAccent: "VISIBLE.",
      body: "I believe software engineering is more than writing code—it is a discipline for structuring complex operations, safeguarding data integrity, and solving real problems across industry, logistics, and public institutions. I architect maintainable systems end to end, from PostgreSQL schemas to production interfaces.",
      cardTag: "DEVPULSE // FOUNDING MEMBER",
      cardTitle: "End-to-End Ownership",
      cardLines: [
        "01 / Modular architecture & strict REST contracts",
        "02 / PostgreSQL integrity, indexing & audit trails",
        "03 / Automated testing, Docker & production delivery",
      ],
    },
    education: {
      rail: "EDUCATION",
      languagesLabel: "LANGUAGES",
      languages: "Spanish (Native) · English (Intermediate — Technical & Professional)",
    },
    contact: {
      rail: "LET'S CONNECT",
      headlineLine1: "HAVE A PROJECT",
      headlineLine2: "IN MIND?",
      headlineAccent: "LET'S TALK.",
      body: "Open to Full-Stack Developer, Python/Django Backend, data automation roles, and high-impact engineering collaborations.",
      sendLabel: "SEND EMAIL",
      copyLabel: "COPY EMAIL",
      copiedLabel: "EMAIL COPIED",
    },
    footer: {
      center: "SOFTWARE PORTFOLIO · NEXT.JS & VERCEL",
      backToTop: "BACK TO TOP",
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "incalpaca",
    index: "01",
    name: "SGTB — Incalpaca TPX",
    organization: "Incalpaca TPX · Facility Management",
    period: "2026",
    category: "fullstack",
    role: {
      es: "Líder de Proyecto & Full-Stack",
      en: "Project Lead & Full-Stack",
    },
    tagline: {
      es: "Plataforma PWA offline-first para gestión de activos industriales y mantenimiento 5S.",
      en: "Offline-first PWA platform for enterprise industrial asset lifecycle and 5S maintenance.",
    },
    description: {
      es: "Arquitectura integral para controlar miles de activos industriales con jerarquía de 9 niveles, inspecciones, órdenes de trabajo (OT/OS/OL), escaneo QR, planos interactivos y pipelines automatizados de ingesta y reportería PDF/Excel.",
      en: "End-to-end platform tracking thousands of industrial assets across a 9-level hierarchy, inspections, work orders (OT/OS/OL), QR scanning, interactive floor plans, and automated PDF/Excel reporting pipelines.",
    },
    highlights: {
      es: [
        "PWA offline-first con React 19, TypeScript, TanStack Query v5 y Dexie/IndexedDB (WCAG 2.2 AA).",
        "API modular Django 5.2 + DRF + PostgreSQL 17 con Celery/Redis para tareas asíncronas.",
        "Ingesta y deduplicación de inventarios en Python (OpenPyXL / ReportLab) y testing E2E con Playwright.",
      ],
      en: [
        "Offline-first PWA with React 19, TypeScript, TanStack Query v5, and Dexie/IndexedDB (WCAG 2.2 AA).",
        "Modular Django 5.2 + DRF + PostgreSQL 17 API with Celery/Redis asynchronous workers.",
        "Python inventory ingestion & reporting (OpenPyXL / ReportLab) plus Vitest, Playwright & Pytest suites.",
      ],
    },
    stack: ["Django 5.2", "PostgreSQL 17", "React 19", "TypeScript", "PWA / Dexie", "Celery & Redis", "Docker"],
    githubUrl: "https://github.com/mzl-commits/IncalpacaFM",
    status: {
      es: "EMPRESARIAL / PRODUCCIÓN",
      en: "ENTERPRISE / PRODUCTION",
    },
  },
  {
    id: "logismart",
    index: "02",
    name: "LogiSmart — IoT Logistics",
    organization: "DevPulse · Sistema Logístico IoT",
    period: "2024 – 2025",
    category: "backend-iot",
    role: {
      es: "Arquitecto de Software & Líder Técnico",
      en: "Software Architect & Technical Lead",
    },
    tagline: {
      es: "Motor de optimización de almacenes (Slotting Engine v2.0) integrado con AGV ESP32, web y Android.",
      en: "Explainable warehouse slotting engine (v2.0) integrated with ESP32 AGV hardware, web, and Android.",
    },
    description: {
      es: "Sistema logístico inteligente basado en Django y NetworkX (emparejamiento bipartito de peso máximo y scoring multicriterio explicable) conectado a vehículos autónomos AGV (ESP32), dashboard React y app Kotlin.",
      en: "Intelligent warehouse platform powered by Django and NetworkX (maximum-weight bipartite matching & explainable multicriteria scoring) connected to autonomous ESP32 AGVs, React dashboard, and Kotlin Android app.",
    },
    highlights: {
      es: [
        "Slotting Engine v2.0 en Python + NetworkX con restricciones físicas y scoring explicable.",
        "Transacciones atómicas, row-level locking e índices compuestos en PostgreSQL.",
        "Integración hardware-software ESP32/IR/servomotores, MQTT/WebSockets y VPS Nginx con SSL.",
      ],
      en: [
        "Slotting Engine v2.0 in Python + NetworkX with physical constraints and explainable scoring.",
        "Atomic transactions, row-level locking, and composite indexing in PostgreSQL.",
        "ESP32 AGV hardware integration, MQTT/WebSockets, Kotlin Android coordination, and VPS Nginx/SSL.",
      ],
    },
    stack: ["Python", "NetworkX", "Django REST", "PostgreSQL", "React 19", "Kotlin", "ESP32 / IoT"],
    githubUrl: "https://github.com/mzl-commits/logismart",
    status: {
      es: "IOT & OPTIMIZACIÓN",
      en: "IOT & OPTIMIZATION",
    },
  },
  {
    id: "fama",
    index: "03",
    name: "FAMA Negocios — Web & CMS",
    organization: "FAMA Negocios · Sitio Institucional",
    period: "2026",
    category: "fullstack",
    role: {
      es: "Desarrollador Full-Stack — Astro + PHP",
      en: "Full-Stack Developer — Astro + PHP",
    },
    tagline: {
      es: "Web institucional en Astro y TypeScript con panel CMS ligero en PHP 8.1 y gestión de catálogos PDF.",
      en: "High-speed institutional site in Astro & TypeScript with a lightweight PHP 8.1 CMS and PDF catalog manager.",
    },
    description: {
      es: "Plataforma comercial organizada en tres divisiones que combina generación estática (SSG) con un panel administrativo seguro sin base de datos externa para editar contenidos, servicios, imágenes y catálogos PDF de hasta 12 MB.",
      en: "Institutional web platform structured across three business divisions, pairing static site generation (SSG) with a secure database-free admin panel to manage copy, services, images, and PDF catalogs up to 12 MB.",
    },
    highlights: {
      es: [
        "Frontend estático en Astro + TypeScript con hidratación dinámica desde content/site.json.",
        "Panel CMS en PHP 8.1+ (/admin/) con sesiones, protección CSRF, bloqueo de intentos y control de concurrencia.",
        "Endurecimiento Apache en uploads, endpoint de correo configurable / WhatsApp, Clarity y Docker.",
      ],
      en: [
        "Static frontend in Astro + TypeScript with live content hydration from content/site.json.",
        "Custom PHP 8.1+ admin panel (/admin/) with sessions, CSRF protection, throttling, and concurrency control.",
        "Apache hardening on uploads, configurable PHP mail/WhatsApp contact flow, Clarity, and Docker.",
      ],
    },
    stack: ["Astro", "TypeScript", "PHP 8.1+", "JSON CMS", "CSRF Security", "Apache", "Docker"],
    githubUrl: "https://github.com/mzl-commits/fama-negocios",
    status: {
      es: "WEB & CMS PROPIO",
      en: "WEB & CUSTOM CMS",
    },
  },
  {
    id: "municipalidad-choco",
    index: "04",
    name: "Sistema Municipal — Choco",
    organization: "Municipalidad de Choco · Arequipa",
    period: "2025",
    category: "institutional",
    role: {
      es: "Líder de Proyecto — Laravel",
      en: "Project Lead — Laravel",
    },
    tagline: {
      es: "Mesa de partes virtual con trazabilidad de trámites, roles multinivel y notificaciones asíncronas.",
      en: "Online municipal document submission portal with multi-role RBAC, tracking, and async notifications.",
    },
    description: {
      es: "Portal público institucional desarrollado y desplegado de inicio a fin para digitalizar la mesa de partes municipal: registro de entrada/salida, flujo de estados configurable y logs de auditoría.",
      en: "End-to-end municipal portal digitizing document submission and tracking, featuring incoming/outgoing registries, configurable status workflows, and full audit logging.",
    },
    highlights: {
      es: [
        "Roles multinivel (administrador, funcionario y ciudadano) con middleware de autorización.",
        "Tracking completo de solicitudes y logs de auditoría para transparencia institucional.",
        "Colas asíncronas de correo en Laravel y puesta en producción completa en cPanel.",
      ],
      en: [
        "Multi-level roles (admin, public official, citizen) with custom authorization middleware.",
        "Full request status tracking and audit trails for institutional transparency.",
        "Laravel asynchronous email queues and full production deployment on cPanel.",
      ],
    },
    stack: ["Laravel", "PHP", "MySQL", "Queues", "RBAC", "Audit Logs", "cPanel"],
    githubUrl: "https://github.com/mzl-commits",
    status: {
      es: "SECTOR PÚBLICO",
      en: "PUBLIC SECTOR",
    },
  },
  {
    id: "promube",
    index: "05",
    name: "PROMUBE — Becas",
    organization: "Plataforma Institucional PROMUBE",
    period: "2025",
    category: "institutional",
    role: {
      es: "Líder de Proyecto — Laravel 12 + Livewire",
      en: "Project Lead — Laravel 12 + Livewire",
    },
    tagline: {
      es: "Plataforma institucional y sistema modular de becas con autenticación Fortify y Livewire Volt.",
      en: "Institutional scholarship platform with modular architecture, Fortify auth, and Livewire Volt.",
    },
    description: {
      es: "Plataforma web que centraliza la difusión, postulación en línea y seguimiento de becas y programas educativos, permitiendo gestión administrativa y generación de reportes para toma de decisiones.",
      en: "Web platform centralizing scholarship announcements, online applications, and status tracking while enabling administrative control and decision-making reports.",
    },
    highlights: {
      es: [
        "Autenticación multinivel con Laravel Fortify y middlewares personalizados por rol.",
        "Módulos CRUD reactivos con Livewire Volt, validación avanzada y gestión de archivos en storage.",
        "Compilación con Vite, flujo Git por ramas feature y despliegue en producción en cPanel.",
      ],
      en: [
        "Multi-level authentication using Laravel Fortify and custom role-based middleware.",
        "Reactive CRUD modules with Livewire Volt, validation, and file/image storage workflows.",
        "Vite bundling, Git feature-branch code reviews, and cPanel production deployment.",
      ],
    },
    stack: ["Laravel 12", "Livewire Volt", "Fortify", "Blade", "Vite", "Tailwind CSS", "cPanel"],
    githubUrl: "https://github.com/mzl-commits/promube",
    status: {
      es: "PLATAFORMA EDUCATIVA",
      en: "EDTECH PLATFORM",
    },
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    index: "01",
    id: "backend",
    title: {
      es: "BACKEND & DATOS",
      en: "BACKEND & DATA",
    },
    summary: {
      es: "APIs REST robustas, modelado relacional en PostgreSQL, ingesta de datos y reportería automatizada.",
      en: "Robust REST APIs, PostgreSQL relational modeling, data ingestion, and automated reporting.",
    },
    skills: ["Python", "Django 5.2 / DRF", "Laravel 12 / PHP", "PostgreSQL 17", "Celery & Redis", "OpenPyXL / Pandas"],
  },
  {
    index: "02",
    id: "fullstack",
    title: {
      es: "FULL-STACK & PWA",
      en: "FULL-STACK & PWA",
    },
    summary: {
      es: "Interfaces modernas, rápidas y accesibles con soporte offline-first y arquitecturas estáticas o SPA.",
      en: "Fast, accessible modern interfaces with offline-first PWA capabilities and static or SPA architectures.",
    },
    skills: ["React 19", "Next.js", "Astro", "TypeScript", "Tailwind CSS v4", "Dexie / IndexedDB"],
  },
  {
    index: "03",
    id: "iot",
    title: {
      es: "IOT & ALGORITMOS",
      en: "IOT & ALGORITHMS",
    },
    summary: {
      es: "Optimización con grafos (NetworkX), telemetría en tiempo real y sistemas conectados con ESP32 y Android.",
      en: "Graph-based optimization (NetworkX), real-time telemetry, and connected ESP32 & Android systems.",
    },
    skills: ["NetworkX", "Graph Matching", "ESP32 / AGV", "MQTT / WebSockets", "Kotlin Android", "Control Industrial"],
  },
  {
    index: "04",
    id: "devops",
    title: {
      es: "DEVOPS, QA & IA",
      en: "DEVOPS, QA & AI",
    },
    summary: {
      es: "Entornos reproducibles con Docker, testing automatizado E2E e ingeniería asistida con LLMs y MCP.",
      en: "Reproducible Docker deployments, automated E2E testing, and AI-assisted workflows with LLMs & MCP.",
    },
    skills: ["Docker Compose", "Nginx & VPS", "Playwright / Vitest", "Pytest", "Claude / Gemini", "MCP Integration"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "TECSUP",
    shortName: "TECSUP · AREQUIPA",
    degree: {
      es: "Diseño y Desarrollo de Software",
      en: "Software Design and Development",
    },
    period: {
      es: "2023 – PRESENTE",
      en: "2023 – PRESENT",
    },
    details: {
      es: "Tercio superior de la carrera. Enfoque en arquitectura de software, bases de datos y desarrollo full-stack.",
      en: "Top third of class. Focused on software architecture, databases, and full-stack engineering.",
    },
    location: "Arequipa, Perú",
  },
  {
    institution: "Universidad Nacional de Ingeniería (UNI)",
    shortName: "UNI · IA APLICADA",
    degree: {
      es: "Aplicaciones de Inteligencia Artificial",
      en: "Artificial Intelligence Applications",
    },
    period: {
      es: "2026 – PRESENTE",
      en: "2026 – PRESENT",
    },
    details: {
      es: "Estudios complementarios en integración MCP, modelos de lenguaje (LLMs) y automatización inteligente de procesos.",
      en: "Additional studies in MCP integration, large language models (LLMs), and intelligent process automation.",
    },
    location: "Perú",
  },
  {
    institution: "Universidad Nacional de San Agustín (UNSA)",
    shortName: "UNSA · AUTOMATIZACIÓN",
    degree: {
      es: "Automatización de Procesos Industriales",
      en: "Industrial Process Automation",
    },
    period: {
      es: "2026 – PRESENTE",
      en: "2026 – PRESENT",
    },
    details: {
      es: "Estudios complementarios en controladores, lazos de control, sensores, transmisores, actuadores y monitoreo industrial.",
      en: "Additional studies in controllers, control loops, sensors, actuators, and industrial process monitoring.",
    },
    location: "Arequipa, Perú",
  },
];
