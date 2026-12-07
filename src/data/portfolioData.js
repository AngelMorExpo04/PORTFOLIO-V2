export const PROFILE = {
  name: 'Ángel Moreno Expósito',
  shortName: 'ÁNGEL MORENO',
  handle: '@AngelMorExpo04',
  dob: '28 · 08 · 2004',
  location: {
    es: 'Granada, España (Natural de Andújar, Jaén)',
    en: 'Granada, Spain (Originally from Andújar, Jaén)',
    coords: '37.1773° N · 3.5986° W',
  },
  email: 'angelmorexpo@gmail.com',
  phone: '+34 610 276 371',
  avatar: '/assets/profile/angel_avatar.png',
  ugrLogo: '/assets/profile/ugr-logo.png',
  cv: '/cv/CV_Angel_Moreno_Exposito_ES.pdf',
  socials: [
    { name: 'GitHub', label: 'github.com/AngelMorExpo04', url: 'https://github.com/AngelMorExpo04' },
    { name: 'LinkedIn', label: 'in/angel-moreno-exposito', url: 'https://www.linkedin.com/in/angel-moreno-exposito' },
    { name: 'Email', label: 'angelmorexpo@gmail.com', url: 'mailto:angelmorexpo@gmail.com' },
    { name: 'Instagram', label: '@aangelmoex', url: 'https://www.instagram.com/aangelmoex/' },
  ],
  headline: {
    es: 'Ingeniería del Dato, Cloud, SRE e Inteligencia Artificial',
    en: 'Data Engineering, Cloud, SRE & Artificial Intelligence',
  },
  availability: {
    es: 'Disponible para prácticas extracurriculares desde Enero 2027',
    en: 'Available for extracurricular internships starting January 2027',
  },
  bio: {
    es: 'Estudiante de 4.º de Ingeniería Informática en la Universidad de Granada (ETSIIT) orientado a Ingeniería del Dato, Arquitectura Cloud/SRE y Sistemas con IA. Construyo pipelines ETL/ELT idempotentes con Python, dbt, Dagster y pgvector, infraestructuras distribuidas de alta disponibilidad con Docker y Nginx, servidores MCP para agentes y experiencias web/3D interactivas de alto rendimiento.',
    en: '4th-year Computer Engineering student at the University of Granada (ETSIIT) focused on Data Engineering, Cloud/SRE Architecture, and AI Systems. I build idempotent ETL/ELT pipelines with Python, dbt, Dagster, and pgvector, high-availability distributed infrastructures with Docker and Nginx, local MCP agent servers, and high-performance interactive web & 3D applications.',
  },
  quickFacts: [
    {
      label: { es: 'Formación', en: 'Education' },
      value: { es: '4.º Ing. Informática · UGR', en: '4th Yr Computer Eng. · UGR' },
    },
    {
      label: { es: 'Idiomas', en: 'Languages' },
      value: { es: 'Español (Nativo) · Inglés C1 (Trinity)', en: 'Spanish (Native) · English C1 (Trinity)' },
    },
    {
      label: { es: 'Disponibilidad', en: 'Availability' },
      value: { es: 'Prácticas desde Enero 2027', en: 'Internships from Jan 2027' },
    },
    {
      label: { es: 'Movilidad', en: 'Mobility' },
      value: { es: 'Permiso B + Vehículo propio', en: 'Class B License + Own Vehicle' },
    },
  ],
  education: {
    institution: 'Universidad de Granada (UGR) — ETSIIT',
    degree: {
      es: 'Grado en Ingeniería Informática (4.º Curso)',
      en: 'B.S. in Computer Engineering (4th Year)',
    },
    period: { es: 'Septiembre 2022 – Presente', en: 'September 2022 – Present' },
    tfg: {
      title: {
        es: 'TFG en curso: Simulador en Realidad Virtual (VR) de Vehículos Articulados',
        en: 'B.S. Thesis (WIP): Virtual Reality (VR) Articulated Vehicle Simulator',
      },
      description: {
        es: 'Desarrollo en Godot Engine de un simulador inmersivo en Realidad Virtual (VR) para el entrenamiento de maniobras complejas y estacionamiento de vehículos articulados y caravanas con física realista.',
        en: 'Building an immersive Virtual Reality (VR) simulator in Godot Engine for complex maneuvering and parking training of articulated vehicles and caravans with realistic physics.',
      },
    },
  },
  skillGroups: [
    {
      id: 'data',
      title: { es: 'Ingeniería del Dato & BBDD', en: 'Data Engineering & Databases' },
      accent: '#38bdf8',
      items: ['Python 3.11+', 'SQL', 'PostgreSQL 16', 'pgvector (HNSW)', 'dbt', 'Dagster', 'Pydantic', 'ETL / ELT', 'Pandas', 'SQLAlchemy', 'BigQuery', 'MySQL / MariaDB', 'Tableau'],
    },
    {
      id: 'ai',
      title: { es: 'IA, Agentes & Voz Local', en: 'AI, Agents & Local Voice' },
      accent: '#a78bfa',
      items: ['FastMCP / MCP Servers', 'Embeddings Locales', 'Búsqueda Vectorial', 'LangGraph', 'LangChain', 'Claude Code', 'Piper Neural TTS (ONNX)', 'Prompt Engineering', 'Responsible AI'],
    },
    {
      id: 'cloud',
      title: { es: 'Cloud, DevOps, Redes & Ciber', en: 'Cloud, DevOps, Networks & Sec' },
      accent: '#34d399',
      items: ['Docker & Compose', 'GitHub Actions (CI/CD)', 'Nginx (Load Balancing)', 'Apache', 'iptables', 'SSL/TLS & PKI', 'Wireshark (TCP/OSI)', 'Locust', 'Splunk SIEM', 'Azure · AWS · GCP', 'Databricks', 'SRE'],
    },
    {
      id: 'web',
      title: { es: 'Full-Stack, Móvil & Desktop', en: 'Full-Stack, Mobile & Desktop' },
      accent: '#fb923c',
      items: ['Laravel 12 (PHP 8.2)', 'React 19', 'Vite', 'Streamlit', 'Node.js / Express', 'Tailwind CSS v4', 'Framer Motion', 'Kotlin (Jetpack Compose)', 'Electron', 'Java / C++'],
    },
    {
      id: 'creative',
      title: { es: '3D, XR & Creative Coding', en: '3D, XR & Creative Coding' },
      accent: '#f472b6',
      items: ['Three.js / R3F', 'Blender Python (bpy)', 'Cycles PBR Shaders', 'Godot Engine (VR)', 'WebGL / GLSL', 'Web Audio API', 'PWA / Neumorphism', 'Illustrator & Photoshop'],
    },
  ],
  certifications: [
    {
      title: 'DevOps Essentials for Data Engineering',
      issuer: 'Databricks',
      category: 'Data & Cloud',
      logo: '/assets/profile/databrick_logo.png',
      url: 'https://drive.google.com/file/d/1yEOwA5oevJwhdjpC_nWcoOdFgfWBLLlI/view',
    },
    {
      title: 'Introduction to LangGraph — Python',
      issuer: 'LangChain Academy',
      category: 'AI & Agents',
      logo: '/assets/profile/langchain_logo.png',
      url: 'https://academy.langchain.com/certificates/wyspqum58h',
    },
    {
      title: 'Claude Code in Action',
      issuer: 'Anthropic',
      category: 'AI & Agents',
      logo: '/assets/profile/anthropic_logo.png',
      url: 'https://verify.skilljar.com/c/ooy43bxwpekq',
    },
    {
      title: 'Developing a Site Reliability Engineering (SRE) Strategy',
      issuer: 'Microsoft',
      category: 'Cloud & SRE',
      logo: '/assets/profile/microsoft_logo.png',
      url: 'https://learn.microsoft.com/es-es/users/ngelmorenoexpsito-5618/achievements/8vedr4gw',
    },
    {
      title: 'Introduction to Azure Infrastructure',
      issuer: 'Microsoft',
      category: 'Cloud & SRE',
      logo: '/assets/profile/microsoft_logo.png',
      url: 'https://learn.microsoft.com/es-es/users/ngelmorenoexpsito-5618/achievements/cr7p7bx9',
    },
    {
      title: 'AWS Foundations of Prompt Engineering',
      issuer: 'AWS Training',
      category: 'AI & Agents',
      logo: '/assets/profile/aws_logo.webp',
      url: 'https://drive.google.com/file/d/1fw1y5kqA0-UbAovz7JRo7a8Wr4tWB7DH/view',
    },
    {
      title: 'Responsible AI: Applying AI Principles with Google Cloud',
      issuer: 'Google Cloud Skills',
      category: 'AI & Cloud',
      logo: '/assets/profile/google_logo.png',
      url: 'https://www.skills.google/public_profiles/b24c3e5c-c20e-4280-9e45-274769c4f581/badges/25284041',
    },
    {
      title: 'Data Analytics Job Simulation',
      issuer: 'Deloitte · The Forage',
      category: 'Data Analytics',
      logo: '/assets/profile/deloitte_logo.webp',
      url: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a50c13105431bd3f6bc59d6_1783683429876_completion_certificate.pdf',
    },
    {
      title: 'Introduction to Cybersecurity Job Simulation',
      issuer: 'Commonwealth Bank · The Forage',
      category: 'Cybersecurity',
      logo: '/assets/profile/Commonwealth_logo.svg',
      url: 'https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/x52Jy9s26xNbZkTQ7_2sNmYuurxgpFYawco_6a50c13105431bd3f6bc59d6_1784108635936_completion_certificate.pdf',
    },
    {
      title: 'Robotics and Controls Job Simulation',
      issuer: 'Johnson & Johnson MedTech',
      category: 'Robotics & Software',
      logo: '/assets/profile/jonhson_logo.png',
      url: 'https://www.theforage.com/completion-certificates/3w79S9RRBtn9noDWZ/q8m3gpN4ETXnjapPq_3w79S9RRBtn9noDWZ_6a50c13105431bd3f6bc59d6_1783969084541_completion_certificate.pdf',
    },
    {
      title: 'Front-End Software Engineering Simulation',
      issuer: 'Skyscanner · The Forage',
      category: 'Software Eng.',
      logo: '/assets/profile/skyscanner_logo.png',
      url: 'https://www.theforage.com/completion-certificates/skoQmxqhtgWmKv2pm/km4rw7dihDr3etqom_skoQmxqhtgWmKv2pm_6a50c13105431bd3f6bc59d6_1783705398549_completion_certificate.pdf',
    },
    {
      title: 'English C1 Certified (ISE III) & Content Marketing',
      issuer: 'Trinity College London · HubSpot',
      category: 'Languages & Comms',
      logo: '/assets/profile/hubspot_logo.png',
      url: 'https://app-eu1.hubspot.com/academy/achievements/v6qh8l1q/es/1/angel-moreno/marketing-de-contenidos',
    },
  ],
};

export const CATEGORIES = [
  { id: 'all', label: { es: 'Todos', en: 'All Works' } },
  { id: 'featured', label: { es: 'Destacados ★', en: 'Featured ★' } },
  { id: 'data-ai', label: { es: 'Data & IA', en: 'Data & AI' } },
  { id: 'cloud-sec', label: { es: 'Cloud, Redes & Ciber', en: 'Cloud, Net & Sec' } },
  { id: 'fullstack-web', label: { es: 'Web & Full-Stack', en: 'Web & Full-Stack' } },
  { id: 'apps-3d-iot', label: { es: '3D, Apps & IoT', en: '3D, Apps & IoT' } },
];

const RAW_PROJECTS = [
  {
    id: 'personal-finance-ai',
    index: '01',
    shortTitle: 'FINANCE DATA & AI',
    title: {
      es: 'Plataforma de Datos de Finanzas Personales con IA',
      en: 'AI Personal Finance Data Platform',
    },
    folder: 'personal-finance-data-platform',
    category: 'data-ai',
    featured: true,
    year: '2026',
    accent: '#38bdf8',
    role: { es: 'Data Engineering & AI Architecture', en: 'Data Engineering & AI Architecture' },
    summary: {
      es: 'Plataforma ETL/ELT 100 % local y privada con PostgreSQL 16 + pgvector, dbt, Dagster, Streamlit y servidor MCP para categorización híbrida de gastos con 97,6 % de precisión.',
      en: '100% local, privacy-first ETL/ELT data platform powered by PostgreSQL 16 + pgvector, dbt, Dagster, Streamlit, and a local MCP server achieving 97.6% expense classification precision.',
    },
    description: {
      es: 'Arquitectura de ingeniería del dato de punta a punta contenerizada con Docker Compose (5 servicios). Ingesta extractos CSV bancarios de forma idempotente mediante hashes SHA-256 y validación estricta con Pydantic, clasifica movimientos combinando reglas exactas con embeddings locales de 384 dimensiones (HNSW k-NN coseno en pgvector + clustering Union-Find) con cola de revisión humana, transforma capas staging/marts en dbt (cashflow, suscripciones, anomalías por z-score e IQR), orquesta sensores con Dagster y expone consultas seguras mediante un servidor MCP local.',
      en: 'End-to-end containerized Data Engineering architecture orchestrated with Docker Compose across 5 services. Performs idempotent SHA-256 bank CSV ingestion validated with Pydantic, classifies expenses via a hybrid engine (exact rules + 384-d local embeddings with HNSW cosine k-NN in pgvector + Union-Find clustering) with a human-in-the-loop review queue, models staging/marts in dbt (cashflow, subscriptions, z-score/IQR anomalies), schedules sensors in Dagster, and exposes read-only tools via a local MCP server.',
    },
    metrics: ['97.6% Precision', '56% Auto-Coverage', '51 Pytest + CI'],
    stack: ['Python 3.11', 'PostgreSQL 16', 'pgvector (HNSW)', 'dbt', 'Dagster', 'Streamlit', 'FastMCP', 'Docker Compose', 'Pydantic', 'GitHub Actions'],
    highlights: {
      es: [
        'Ingesta ETL idempotente (ON CONFLICT DO NOTHING + SHA-256) con cuarentena de filas rechazadas.',
        'Clasificador IA local con umbrales calibrados (>=0.85 auto, 0.65–0.85 revisión humana) sobre 150 gastos etiquetados.',
        'Modelado analítico en dbt: detección automática de suscripciones olvidadas, anomalías (z-score + IQR) y previsión de cierre mensual.',
        'Calidad de producción: 51 tests automatizados (pytest), linter Ruff, documentación LaTeX de 13 páginas y CI en GitHub Actions.',
      ],
      en: [
        'Idempotent ETL ingestion (ON CONFLICT DO NOTHING + SHA-256) with rejected-row quarantine tables.',
        'Calibrated local vector classifier (>=0.85 auto, 0.65–0.85 review queue) evaluated on 150 labeled transactions.',
        'Analytical dbt marts: recurring subscription detection, z-score + IQR anomaly alerts, and monthly close forecasting.',
        'Production grade: 51 pytest unit/integration tests, Ruff static analysis, 13-page LaTeX technical spec, and GitHub Actions CI.',
      ],
    },
    architecture: {
      nodes: ['CSV Inbox', 'Python + Pydantic ETL', 'PostgreSQL 16 + pgvector', 'Hybrid k-NN Classifier', 'dbt Staging & Marts', 'Dagster + Streamlit + MCP'],
      codePreview: `@asset(group_name="elt_finance")\ndef classify_transactions(raw_txs):\n  # Exact Rule -> HNSW Cosine k-NN (k=5)\n  sim = pgvector_hnsw_search(embedding_384)\n  if sim >= 0.85: return AUTO_ASSIGN\n  if sim >= 0.65: return HUMAN_REVIEW_QUEUE`,
    },
    images: [
      { src: '/assets/projects/FDI.png', caption: { es: 'Identidad oficial — Plataforma de Finanzas, Datos e IA', en: 'Official brand mark — AI Personal Finance Data Platform' }, fit: 'contain' },
    ],
    links: {
      github: 'https://github.com/AngelMorExpo04/personal-finance-data-platform',
    },
  },
  {
    id: 'ha-web-architecture',
    index: '02',
    shortTitle: 'HA WEB FARM',
    title: {
      es: 'Granja Web de Alta Disponibilidad & Análisis OSI',
      en: 'High-Availability Web Farm & Traffic Analysis',
    },
    folder: 'High-Availability-Web-Architecture',
    category: 'cloud-sec',
    featured: true,
    year: '2026',
    accent: '#34d399',
    role: { es: 'SRE, Networking & Security Infra', en: 'SRE, Networking & Security Infra' },
    summary: {
      es: 'Despliegue distribuido con balanceador Nginx SSL/TLS, 8 nodos Apache en subredes aisladas, PKI propia (Root/Sub CA), firewall iptables, benchmarking con Locust y análisis TCP en Wireshark.',
      en: 'Distributed HA cluster featuring an Nginx SSL/TLS load balancer, 8 horizontally scaled Apache nodes across isolated Docker subnets, custom Root/Sub CA PKI, iptables firewalling, Locust stress tests, and Wireshark TCP analysis.',
    },
    description: {
      es: 'Infraestructura de alta disponibilidad diseñada bajo principios SRE y DevOps. Un proxy inverso Nginx con terminación HTTPS y cadena de confianza PKI propia balancea tráfico hacia 8 servidores Apache escalados horizontalmente sobre redes Docker segmentadas (red_web 192.168.10.0/24 y red_servicios 192.168.20.0/24). Incluye reglas perimetrales iptables con capacidades NET_ADMIN, estudio comparativo frente a HAProxy, Caddy y Gobetween, pruebas de estrés con Locust y auditoría de paquetes TCP/TLS con Wireshark.',
      en: 'High-availability web infrastructure engineered around core SRE practices. An Nginx reverse proxy with SSL termination and a custom multi-tier PKI certificate chain balances traffic across 8 Apache nodes isolated into dedicated Docker networks (red_web & red_servicios). Includes iptables perimeter hardening, proxy benchmarks against HAProxy, Caddy, and Gobetween, Locust load testing, and deep TCP/TLS handshake inspection in Wireshark.',
    },
    metrics: ['1 Nginx + 8 Apache', 'Custom PKI SSL/TLS', 'Locust + Wireshark'],
    stack: ['Docker Compose', 'Nginx', 'Apache', 'iptables', 'SSL/TLS PKI', 'Wireshark', 'Locust', 'HAProxy', 'Caddy', 'TCP/OSI'],
    highlights: {
      es: [
        'Balanceo de carga L7 con terminación SSL/TLS mediante cadena completa de certificados (Root CA -> Sub CA -> Server).',
        'Aislamiento de red en dos planos (DMZ pública red_web y red interna red_servicios) con filtrado perimetral iptables.',
        'Comparativa técnica de arquitecturas de proxy (Nginx vs HAProxy, Caddy y Gobetween).',
        'Pruebas de carga concurrente con Locust (locustfile_avanzado.py) e inspección de handshakes TCP en Wireshark.',
      ],
      en: [
        'L7 load balancing with SSL/TLS termination backed by a full custom certificate chain (Root CA -> Sub CA -> Server).',
        'Dual-plane network isolation (public DMZ red_web & backend red_servicios) hardened with custom iptables scripts.',
        'Comparative proxy feasibility benchmark across Nginx, HAProxy, Caddy, and Gobetween.',
        'Concurrent user stress testing via Locust and packet-level TCP handshake analysis in Wireshark.',
      ],
    },
    architecture: {
      nodes: ['HTTPS :443 Client', 'iptables Firewall', 'Nginx SSL Balancer', 'red_web DMZ', '8x Apache Nodes', 'Locust + Wireshark'],
      codePreview: `Client ──TLS 1.3 (:443)──▶ [Nginx LB 192.168.10.50]\n                              ├──▶ web1..web4 (Apache + iptables)\n                              └──▶ web5..web8 (red_servicios)`,
    },
    images: [],
    links: {
      github: 'https://github.com/AngelMorExpo04/High-Availability-Web-Architecture',
    },
  },
  {
    id: 'vinylink-iot',
    index: '03',
    shortTitle: 'VINYLINK NFC',
    title: {
      es: 'VINYLINK — Tocadiscos Físico IoT con NFC y Cloud',
      en: 'VINYLINK — Smart IoT NFC Turntable & Cloud Panel',
    },
    folder: 'TOCADISCOS',
    category: 'apps-3d-iot',
    featured: true,
    year: '2026',
    accent: '#f59e0b',
    role: { es: 'IoT Hardware + Full-Stack Laravel', en: 'IoT Hardware + Full-Stack Laravel' },
    summary: {
      es: 'Sistema phygital que une vinilos físicos con etiquetas NFC y una Raspberry Pi 3 Model A+ con un panel neumórfico en Laravel 12 y streaming en Backblaze B2 (S3).',
      en: 'Phygital music ecosystem bridging NFC-tagged physical vinyl discs and a Raspberry Pi 3 Model A+ reader with a neumorphic Laravel 12 web control panel and Backblaze B2 cloud audio storage.',
    },
    description: {
      es: 'Proyecto interdisciplinar que revive la experiencia táctil del vinilo conectándola con la nube. Al posar un disco físico con tag NFC sobre el tocadiscos gobernado por una Raspberry Pi 3 Model A+, el sistema lee su UID único, consulta el backend en Laravel 12 y reproduce al instante la pista almacenada en un bucket S3 de Backblaze B2 por altavoz Bluetooth. Incluye interfaz web neumórfica para catalogar discos, asociar UIDs y subir masters de audio.',
      en: 'Interdisciplinary hardware + cloud system reviving the tactile magic of vinyl records. Placing an NFC-tagged physical disc onto a modified turntable powered by a Raspberry Pi 3 Model A+ reads the tag UID, queries the Laravel 12 backend, and streams high-bitrate audio directly from Backblaze B2 (S3) to Bluetooth speakers.',
    },
    metrics: ['Raspberry Pi 3 A+', 'NFC UID Trigger', 'Backblaze B2 S3'],
    stack: ['Laravel 12', 'PHP 8.2', 'Raspberry Pi 3 A+', 'NFC', 'Tailwind CSS v4', 'Backblaze B2 (S3)', 'MySQL / SQLite', 'Neumorphism'],
    highlights: {
      es: [
        'Integración hardware-software en tiempo real entre lector físico NFC en Raspberry Pi 3 Model A+ y API web.',
        'Almacenamiento desacoplado de objetos de audio pesados (MP3/WAV) en Backblaze B2 mediante driver S3 Flysystem.',
        'Interfaz de control táctil con diseño neumórfico avanzado construida con Blade, Tailwind CSS v4 y Vite.',
      ],
      en: [
        'Seamless hardware-to-cloud bridge connecting an NFC reader on Raspberry Pi 3 Model A+ to a Laravel REST backend.',
        'Decoupled cloud object storage in Backblaze B2 via S3 Flysystem so heavy WAV/MP3 files never bloat the DB.',
        'Tactile neumorphic web control panel built with Laravel 12, Blade, and Tailwind CSS v4.',
      ],
    },
    architecture: {
      nodes: ['Physical Vinyl + NFC', 'Raspberry Pi 3 A+', 'Laravel 12 API', 'MySQL UID Registry', 'Backblaze B2 S3', 'Bluetooth Audio'],
      codePreview: `NFC Tag UID Detected -> GET /api/songs/{uid}\n<- 200 OK { artist, track, s3_stream_url }\n-> Raspberry Pi Audio Daemon -> Play Stream`,
    },
    images: [
      { src: '/assets/projects/vinylink-logo.svg', caption: { es: 'Identidad visual y emblema de VINYLINK', en: 'VINYLINK visual identity & emblem' }, fit: 'contain' },
    ],
    links: {
      github: 'https://github.com/AngelMorExpo04/VINYLINK',
    },
  },
  {
    id: 'guauhub-laravel',
    index: '04',
    shortTitle: 'GUAUHUB PORTAL',
    title: {
      es: 'GuauHub — Plataforma Oficial Protectora de Animales',
      en: 'GuauHub — Animal Shelter Full-Stack Portal',
    },
    folder: 'TW-PROTECTORA (CV & GitHub)',
    category: 'fullstack-web',
    featured: true,
    year: '2026',
    accent: '#fb923c',
    role: { es: 'Backend Lead, DB Design & Deployment', en: 'Backend Lead, DB Design & Deployment' },
    summary: {
      es: 'Desarrollo integral y despliegue en producción del portal web oficial de una protectora de animales en Laravel y SQL con gestión de adopciones y coordinación ágil.',
      en: 'End-to-end development and production deployment of an official animal shelter web platform built with Laravel and relational SQL databases.',
    },
    description: {
      es: 'Plataforma web completa en producción creada en equipo bajo metodologías ágiles para digitalizar la gestión y adopción responsable de una protectora de animales. Lideré el modelado relacional SQL, la arquitectura limpia del backend en Laravel (PHP) y la puesta en producción, coordinando ramas, revisiones e hitos de entrega en Git/GitHub.',
      en: 'Production full-stack web portal built collaboratively using agile methodologies for an animal shelter. Designed the normalized SQL relational schema, implemented a clean MVC backend in Laravel (PHP), and handled production deployment and Git/GitHub team workflows.',
    },
    metrics: ['Laravel MVC', 'SQL Relational DB', 'Production Deployed'],
    stack: ['Laravel', 'PHP', 'SQL / MySQL', 'Blade', 'HTML5 / CSS3', 'JavaScript', 'Git / GitHub', 'Agile'],
    highlights: {
      es: [
        'Diseño completo del esquema relacional SQL para fichas de animales, solicitudes de adopción, voluntarios y seguimiento.',
        'Arquitectura backend limpia, segura y mantenible en Laravel con control de sesiones y validación de formularios.',
        'Coordinación ágil de equipo cumpliendo plazos estrictos y despliegue real en entorno de producción.',
      ],
      en: [
        'Normalized relational SQL schema covering animal profiles, adoption workflows, volunteers, and shelter records.',
        'Clean, maintainable Laravel MVC backend architecture with role-based access and server-side validation.',
        'Agile team coordination, Git branching workflows, and live production deployment.',
      ],
    },
    architecture: {
      nodes: ['Public Portal UI', 'Laravel Controllers', 'Auth & Middleware', 'Eloquent ORM', 'Normalized MySQL DB', 'Production Server'],
      codePreview: `Schema::create('adoptions', function (Blueprint $table) {\n  $table->id();\n  $table->foreignId('animal_id')->constrained();\n  $table->foreignId('user_id')->constrained();\n  $table->enum('status', ['pending','approved']);\n});`,
    },
    images: [
      { src: '/assets/projects/logo_guauhub.png', caption: { es: 'Identidad oficial de GuauHub', en: 'Official GuauHub brand logo' }, fit: 'contain' },
    ],
    links: {
      github: 'https://github.com/AngelMorExpo04/TW-PROTECTORA',
    },
  },
  {
    id: 'xyron-fitness',
    index: '05',
    shortTitle: 'XYRON FITNESS',
    title: {
      es: 'XYRON — App Minimalista de Entrenamiento & HIIT',
      en: 'XYRON — High-Performance Fitness & HIIT PWA',
    },
    folder: 'neon-fit',
    category: 'fullstack-web',
    featured: true,
    year: '2026',
    accent: '#a3e635',
    role: { es: 'Product Design & Frontend Engineering', en: 'Product Design & Frontend Engineering' },
    summary: {
      es: 'PWA deportiva de estética dark-glassmorphism y verde lima neón con planificador mensual, temporizador HIIT Tabata, control de descanso de fuerza y Wake Lock API.',
      en: 'Dark-glassmorphism & neon-lime fitness PWA featuring a workout calendar planner, dynamic Tabata HIIT engine, strength rest timer, and Screen Wake Lock API.',
    },
    description: {
      es: 'Aplicación web progresiva de alto rendimiento desplegada en Vercel, concebida para entrenar sin distracciones. Integra tres módulos sincronizados en LocalStorage: Planner (calendario de rutinas y constancia), Tabata (intervalos HIIT configurables con señales acústicas) y Strength/Rest (control milimétrico de recuperación entre series pesadas), manteniendo la pantalla activa mediante la Screen Wake Lock API.',
      en: 'High-performance Progressive Web App deployed on Vercel for distraction-free training. Combines three LocalStorage-persisted modules: Planner (routine calendar), Tabata (custom HIIT work/rest intervals with audio cues), and Strength/Rest recovery timer, powered by Framer Motion layout transitions and the Screen Wake Lock API.',
    },
    metrics: ['Live on Vercel', 'Wake Lock API', 'React 19 + Motion'],
    stack: ['React 19', 'Vite', 'Tailwind CSS v4', 'Framer Motion', 'Wake Lock API', 'PWA', 'LocalStorage'],
    highlights: {
      es: [
        'Sistema de diseño dark-mode estricto con glassmorphism y acentos neón de alto contraste para lectura rápida entrenando.',
        'Integración nativa con Screen Wake Lock API y señales de audio para transiciones manos libres en Tabata y Fuerza.',
        'Animaciones fluidas de layout y dibujo vectorial SVG con Framer Motion.',
      ],
      en: [
        'High-contrast dark glassmorphism + neon lime design system tailored for mid-workout legibility.',
        'Native Screen Wake Lock API integration prevents mobile sleep during active HIIT & strength sets.',
        'Fluid layout morphing and SVG splash animations orchestrated with Framer Motion.',
      ],
    },
    architecture: {
      nodes: ['PWA Manifest', 'React 19 Router', 'Workout Planner', 'Tabata HIIT Engine', 'Wake Lock + Audio', 'LocalStorage Sync'],
      codePreview: `const wakeLock = await navigator.wakeLock.request('screen');\n// Keeps mobile display awake across HIIT work/rest phases`,
    },
    images: [
      { src: '/assets/projects/xyron-logo.png', caption: { es: 'Identidad visual neón de XYRON', en: 'XYRON neon brand mark' }, fit: 'contain' },
    ],
    links: {
      github: 'https://github.com/AngelMorExpo04/XYRON',
      demo: 'https://xyron-pearl.vercel.app/',
    },
  },
  {
    id: 'why-now-ecommerce',
    index: '06',
    shortTitle: 'WHY-NOW 3D WEB',
    title: {
      es: 'WHY-NOW — E-Commerce Streetwear Interactivo en 3D',
      en: 'WHY-NOW — Interactive 3D Streetwear E-Commerce',
    },
    folder: 'WEB WHY-NOW',
    category: 'fullstack-web',
    featured: true,
    year: '2026',
    accent: '#c084fc',
    role: { es: '3D Web Dev & Full-Stack Architecture', en: '3D Web Dev & Full-Stack Architecture' },
    summary: {
      es: 'Tienda online inmersiva con apertura de puerta de garaje industrial, prendas 3D interactivas (.glb) con Three.js / React Three Fiber, autenticación Firebase y backend Node.js.',
      en: 'Immersive streetwear e-commerce featuring an animated garage-door entrance, interactive 3D .glb garment viewers via Three.js & R3F, Firebase Auth, and a Node.js backend.',
    },
    description: {
      es: 'Experiencia e-commerce para la firma emergente WHY-NOW que rompe con las rejillas planas tradicionales: recibe al visitante con una puerta metálica de garaje animada, permite inspeccionar cada camiseta en 3D real (.glb) en 360° junto a vistas frontal/trasera de estudio, gestiona carrito persistente, soporte multi-idioma, suscripciones y autenticación híbrida (Firebase + acceso invitado) respaldada por API en Node.js.',
      en: ' experiential e-commerce built for streetwear label WHY-NOW. Greets users with an animated industrial garage door, renders interactive 360° 3D garments (.glb) via React Three Fiber & Google Model-Viewer alongside studio front/back views, and includes cart state, bilingual context, subscriptions, Firebase Auth, and a Node.js API.',
    },
    metrics: ['6 Modelos 3D .GLB', 'React Three Fiber', 'Firebase + Node API'],
    stack: ['React 18', 'Three.js', '@react-three/fiber', '@react-three/drei', 'Model-Viewer', 'Firebase', 'Node.js / Express', 'Vite'],
    highlights: {
      es: [
        'Inspección interactiva 3D en tiempo real de prendas personalizadas (Animated Walking Tshirt y colección cápsula de 6 camisetas).',
        'Transición escénica GarageDoor, físicas pendulares de etiquetas colgantes y acceso rápido como invitado o cuenta Firebase.',
        'Arquitectura modular con contextos dedicados de Idioma, Autenticación y Carrito conectada a servidor backend con seeders.',
      ],
      en: [
        'Real-time 3D inspection of 6 custom .glb garments including an animated walking t-shirt showcase.',
        'Signature industrial GarageDoor intro animation, swinging pendant physics, and Firebase + Guest auth.',
        'Modular Context architecture (Language, Auth, Cart) paired with a custom Node.js backend.',
      ],
    },
    architecture: {
      nodes: ['GarageDoor Intro', 'React Router SPA', 'R3F / Three.js 3D', 'Cart & i18n Context', 'Firebase Auth', 'Node.js REST API'],
      codePreview: `<model-viewer src={product.model} camera-controls auto-rotate shadow-intensity="1" />`,
    },
    images: [
      { src: '/assets/projects/LOGO_NOMBRE_WHYNOW.svg', caption: { es: 'Identidad oficial de WHY-NOW', en: 'Official WHY-NOW brand logo' }, fit: 'contain', invertOnDark: true },
      { src: '/assets/projects/whynow-tee-green.png', caption: { es: 'Prenda 3D — Green Midsummer Night', en: '3D Garment — Green Midsummer Night' }, fit: 'contain' },
      { src: '/assets/projects/whynow-tee-purple.png', caption: { es: 'Prenda 3D — Grey x Dusk Capsule', en: '3D Garment — Grey x Dusk Capsule' }, fit: 'contain' },
      { src: '/assets/projects/whynow-tee-brown.png', caption: { es: 'Prenda 3D — Brown Nomad Now', en: '3D Garment — Brown Nomad Now' }, fit: 'contain' },
    ],
    links: {},
  },
  {
    id: 'pictura-pwa',
    index: '08',
    shortTitle: 'PICTURA PWA',
    title: {
      es: 'Pictura (ColorHunt) — PWA Creativa de Fotografía y Color',
      en: 'Pictura (ColorHunt) — Neumorphic Color-Hunting Camera PWA',
    },
    folder: 'COLORHUNT-GRID-MASTER',
    category: 'apps-3d-iot',
    featured: true,
    year: '2026',
    accent: '#f43f5e',
    role: { es: 'UX/UI Neumorphism & React PWA', en: 'UX/UI Neumorphism & React PWA' },
    summary: {
      es: 'PWA instalable donde una ruleta elige un color real y el usuario fotografía objetos de ese tono para armar lienzos 2x2, 3x3 o 4x4 con tematización neumórfica matemática y exportación.',
      en: 'Installable mobile PWA where a color roulette challenges you to photograph matching real-world hues into 2x2, 3x3, or 4x4 drag-and-drop grids with dynamic neumorphic theming.',
    },
    description: {
      es: 'Aplicación web progresiva pensada para sentirse como app nativa en iOS y Android. La Ruleta del Destino selecciona un color objetivo y desencadena una transición líquida tras la cual toda la interfaz neumórfica recalcula dinámicamente sus luces, sombras y contraste WCAG mediante luminancia relativa. Permite capturar fotos con cámara, recortarlas, reordenar el lienzo con Drag & Drop (@dnd-kit) y exportar el póster final con marcos de estudio.',
      en: 'Mobile-first Progressive Web App engineered for native-like iOS/Android home-screen installation. Spinning the color wheel triggers a liquid wave transition that mathematically recomputes all neumorphic extrusions, shadows, and relative-luminance text contrast around the target RGB hue. Includes live camera capture, cropping, @dnd-kit drag-and-drop sorting, and studio-framed image export.',
    },
    metrics: ['Dynamic Neumorphism', 'WCAG Luminance Math', 'Drag & Drop Export'],
    stack: ['React 18', 'Vite', 'Tailwind CSS v4', 'Framer Motion', '@dnd-kit', 'react-easy-crop', 'Canvas Export', 'PWA'],
    highlights: {
      es: [
        'Motor de tematización neumórfica en tiempo real con cálculo automático de luminancia relativa para contraste blanco/negro.',
        'Cuadrículas interactivas 2x2, 3x3 y 4x4 reordenables por tacto (@dnd-kit) con recorte integrado y lluvia de confeti.',
        'Renderizador interno a imagen de alta resolución con grosor y color de marco personalizables.',
      ],
      en: [
        'Real-time mathematical neumorphic shadow engine with automatic relative-luminance text contrast.',
        'Touch-friendly 2x2, 3x3, and 4x4 sortable photo grids (@dnd-kit) with built-in cropper and confetti celebration.',
        'High-resolution studio frame renderer exporting share-ready artwork.',
      ],
    },
    architecture: {
      nodes: ['Color Roulette', 'Luminance Theme Engine', 'Mobile Camera API', 'Easy-Crop Modal', 'dnd-kit Sortable Grid', 'Studio PNG Exporter'],
      codePreview: `const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;\nconst fgColor = luminance > 0.52 ? '#0f172a' : '#f8fafc';`,
    },
    images: [
      { src: '/assets/projects/pictura-logo.svg', caption: { es: 'Logotipo e icono adaptativo PWA de Pictura', en: 'Pictura adaptive PWA brand logo' }, fit: 'contain' },
    ],
    links: {
      github: 'https://github.com/AngelMorExpo04/PICTURA',
    },
  },
  {
    id: 'kuanta-finance',
    index: '09',
    shortTitle: 'KUANTA DUAL APP',
    title: {
      es: 'Kuanta — Ecosistema Dual Android Nativo & Web Financiera',
      en: 'Kuanta — Dual Native Android & Web Personal Finance',
    },
    folder: 'PROYECTO KUANTA',
    category: 'apps-3d-iot',
    featured: true,
    year: '2026',
    accent: '#14b8a6',
    role: { es: 'Android (Jetpack Compose) + Web Dev', en: 'Android (Jetpack Compose) + Web Dev' },
    summary: {
      es: 'Plataforma financiera minimalista con doble implementación: App Android nativa (Kotlin, Jetpack Compose, Room, MVVM) y Web App multidispositivo con gráficos Chart.js en tiempo real.',
      en: 'Clean-minimalism personal finance solution built across two platforms: native Android (Kotlin, Jetpack Compose, Room DB, MVVM) and a multi-device Web App with Chart.js analytics.',
    },
    description: {
      es: 'Solución integral de control financiero bajo filosofía Clean Minimalism. Combina una aplicación nativa para Android desarrollada con Jetpack Compose, Room Database y Kotlin Coroutines bajo arquitectura MVVM, junto con una réplica exacta en aplicación web estática (Tailwind CSS v4 + Chart.js + persistencia local) que ofrece análisis interactivo de gasto diario, desglose porcentual por categorías y evolución mensual de tasa de ahorro en modo claro y oscuro.',
      en: 'Dual-platform personal finance tracker designed with a Slate Clean Minimalism aesthetic. Pairs a native Android app (Kotlin, Jetpack Compose, Room DB, Coroutines, MVVM) with a standalone multi-device Web App featuring real-time Chart.js visualizations (7-day spending trend, category doughnut breakdown, monthly savings rate) and reactive dark mode.',
    },
    metrics: ['Kotlin + Compose', 'Chart.js Analytics', 'Clean Minimalism'],
    stack: ['Kotlin', 'Jetpack Compose', 'Room DB', 'Coroutines (MVVM)', 'HTML5', 'Tailwind CSS v4', 'Chart.js', 'LocalStorage'],
    highlights: {
      es: [
        'Arquitectura dual coherente: experiencia nativa Android compilable a APK y portal web instantáneo.',
        'Tres vistas analíticas dinámicas en Chart.js: curva de 7 días, rosquilla de categorías y tasa de ahorro.',
        'Buscador instantáneo de movimientos y modo oscuro reactivo.',
      ],
      en: [
        'Cohesive dual implementation spanning native Android (MVVM + Room) and zero-latency browser persistence.',
        'Three interactive Chart.js analytics views: 7-day trend, category breakdown, and savings rate evolution.',
        'Instant transaction search and slate-toned dark mode.',
      ],
    },
    architecture: {
      nodes: ['Android Jetpack Compose', 'Room SQLite + MVVM', 'Web App Shell', 'Chart.js Analytics', 'Reactive Dark Theme', 'Local Persistence'],
      codePreview: `// Dual-platform Clean Minimalism Finance\nTabs: [DailySpendLine, CategoryDoughnut, SavingsRateMonthly]`,
    },
    images: [
      { src: '/assets/projects/kuanta-icon.png', caption: { es: 'Icono de aplicación móvil Kuanta', en: 'Kuanta Mobile App Icon' }, fit: 'contain' },
      { src: '/assets/projects/kuanta-banner.png', caption: { es: 'Identidad de Kuanta — Gestión Financiera Inteligente', en: 'Kuanta Brand Banner — Smart Financial Management' }, fit: 'contain' },
    ],
    links: {
      github: 'https://github.com/AngelMorExpo04/KUANTA_WEB',
    },
  },
  {
    id: 'piper-tts-local',
    index: '11',
    shortTitle: 'NEURAL TTS STUDIO',
    title: {
      es: 'Texto a Audio Local — Estudio Neural TTS Offline (Piper)',
      en: 'Local Neural TTS Studio — Offline PDF/Text to Audio',
    },
    folder: 'texto_a_audio',
    category: 'data-ai',
    featured: true,
    year: '2026',
    accent: '#60a5fa',
    role: { es: 'Local AI Inference & Node.js Backend', en: 'Local AI Inference & Node.js Backend' },
    summary: {
      es: 'Conversor 100 % offline de texto, .TXT y .PDF a MP3/M4A impulsado por modelos neuronales ONNX (Piper TTS + espeak-ng) en español e inglés con índice interactivo de capítulos.',
      en: '100% offline Text/TXT/PDF-to-MP3/M4A neural speech studio powered by local ONNX voice models (Piper TTS) in Spanish and English with clickable chapter indexing.',
    },
    description: {
      es: 'Aplicación web local construida con Node.js (Express 5) e inferencia neuronal nativa en ONNX Runtime mediante Piper TTS y espeak-ng. Convierte apuntes largos, libros TXT o documentos PDF de hasta 25 MB en archivos MP3 o M4A sin enviar ningún dato a la nube. Incorpora voces neuronales en español (davefx, sharvard) e inglés (lessac), control de velocidad (0.5x–2.0x), barra de progreso cancelable y generación automática de índices de capítulos clicables usando marcas (#, >> y [MARCA:] silenciosa).',
      en: 'Privacy-first local web studio running Express 5 and native ONNX Runtime neural speech synthesis via Piper TTS. Converts raw text, TXT, and PDF documents (up to 25 MB) into MP3/M4A completely offline with Spanish and English neural voices, adjustable 0.5x–2.0x speed, live chunk progress, and automatic clickable chapter timestamps.',
    },
    metrics: ['100% Offline ONNX', 'PDF -> MP3 / M4A', 'Auto Chapter Index'],
    stack: ['Node.js', 'Express 5', 'Piper TTS', 'ONNX Runtime', 'espeak-ng', 'pdf-parse', 'Multer', 'FFmpeg'],
    highlights: {
      es: [
        'Síntesis neuronal de baja latencia 100 % en CPU local con 3 modelos ONNX preconfigurados (ES/EN).',
        'Extracción automática de texto desde PDFs de hasta 25 MB y segmentación por lotes con progreso en vivo.',
        'Sistema de marcadores inteligentes ([MARCA: Tema] crea salto de capítulo en el reproductor sin leer la etiqueta en voz alta).',
      ],
      en: [
        'Zero-cloud neural voice synthesis powered by local ONNX Runtime models in Spanish and English.',
        'Drag-and-drop PDF/TXT parsing up to 25 MB with chunked synthesis progress and cancellation.',
        'Smart chapter marker syntax ([MARCA:] inserts silent audio timestamps into an interactive chapter list).',
      ],
    },
    architecture: {
      nodes: ['PDF / TXT Dropzone', 'Express 5 + Multer', 'Chapter Marker Parser', 'Piper ONNX Runtime', 'FFmpeg MP3/M4A Muxer', 'Chapter Audio Player'],
      codePreview: `Voices: es_ES-davefx-medium.onnx | es_ES-sharvard | en_US-lessac\nMarkers: "# Heading" (spoken) | "[MARCA: Topic]" (silent timestamp)`,
    },
    images: [],
    links: {},
  },
  {
    id: 'outfitazo-studio',
    index: '13',
    shortTitle: 'OUTFITAZO STUDIO',
    title: {
      es: 'OUTFItazo — Armario Virtual Isométrico & Generador Retro',
      en: 'OUTFItazo — Retro-Arcade Virtual Wardrobe & Studio',
    },
    folder: 'PROYECTO OUTFITAZO',
    category: 'fullstack-web',
    featured: false,
    year: '2026',
    accent: '#fbbf24',
    role: { es: 'Creative Frontend & CSS 3D UI', en: 'Creative Frontend & CSS 3D UI' },
    summary: {
      es: 'Simulador web interactivo sin dependencias con puertas de armario 3D, maniquí multicapa rotable y cajón retro de prendas coleccionables estilo "Tazos" de los 90.',
      en: 'Zero-dependency interactive virtual closet featuring 3D wooden wardrobe doors, a rotatable multi-layer mannequin studio, and 90s "Tazos" pixel-art garment tokens.',
    },
    description: {
      es: 'Aplicación creativa construida puramente con HTML5, CSS3 avanzado y JavaScript Vanilla (más de 43 KB de hojas de estilo artesanales). Combina puertas de madera abatibles en 3D, un estudio de maniquí donde las prendas vuelan al equiparse por capas (top, outerwear, pantalón y calzado) con rotación de vista y tooltips, un cajón arcade donde la ropa se colecciona como Tazos con filtro pixel-art y formularios con textura de etiqueta kraft.',
      en: 'Creative front-end simulator crafted in pure vanilla HTML5, CSS3, and JavaScript without external frameworks. Blends 3D swinging closet doors, a multi-layer rotatable mannequin stage, a 90s retro drawer cataloging clothes as pixel-art collectible "Tazos", and kraft-paper boutique garment tags.',
    },
    metrics: ['Zero Dependencies', 'CSS3 3D + Pixel Art', 'PWA Ready'],
    stack: ['HTML5', 'CSS3 3D Transforms', 'Vanilla JavaScript', 'Glassmorphism', 'PWA'],
    highlights: {
      es: [
        'Animación de vuelo y equipado multicapa sobre maniquí virtual con rotación de prenda e inspección en tooltip.',
        'Estética táctil híbrida: cristal esmerilado, madera realista, etiquetas de cartón kraft y filtros pixel-art.',
        'Optimizado como Web App móvil instalable sin requerir backend externo.',
      ],
      en: [
        'Multi-layer garment equipping animations with front/back rotation and interactive tooltips.',
        'Tactile skeuomorphic + retro-arcade aesthetic combining glassmorphism, wood textures, kraft tags, and pixel-art.',
        'Lightweight zero-dependency architecture ready for instant static hosting and iOS home-screen install.',
      ],
    },
    architecture: {
      nodes: ['3D Closet Stage', 'Multi-Layer Mannequin', '90s Tazos Drawer', 'Kraft Tag Creator', 'CSS3 3D Engine', 'Local Wardrobe State'],
      codePreview: `layers: ['#layer-top', '#layer-outerwear', '#layer-bottom', '#layer-shoes']`,
    },
    images: [
      { src: '/assets/projects/outfitazo-banner.png', caption: { es: 'Logotipo retro-arcade de OUTFItazo', en: 'OUTFItazo retro-arcade logo' }, fit: 'contain' },
      { src: '/assets/projects/outfitazo-icon.png', caption: { es: 'Emblema de app OUTFItazo', en: 'OUTFItazo app emblem' }, fit: 'contain' },
    ],
    links: {
      github: 'https://github.com/AngelMorExpo04/OUTFItazo',
    },
  },
  {
    id: 'tfgtimer-electron',
    index: '14',
    shortTitle: 'TFGTIMER DESKTOP',
    title: {
      es: 'TFGtimer (RelojNotas) — App Desktop de Sesiones y Memoria',
      en: 'TFGtimer — Electron Research Timer & Markdown Logger',
    },
    folder: 'RELOJNOTAS',
    category: 'apps-3d-iot',
    featured: false,
    year: '2026',
    accent: '#2dd4bf',
    role: { es: 'Desktop App Engineering (Electron)', en: 'Desktop App Engineering (Electron)' },
    summary: {
      es: 'Aplicación nativa de escritorio para Windows en Electron que registra sesiones del TFG (cronómetro y Pomodoro), gestiona notas con deshacer y exporta informes directos en Markdown.',
      en: 'Native Windows desktop application built with Electron to track thesis engineering hours, manage categorized session notes with undo, and export structured Markdown reports.',
    },
    description: {
      es: 'Herramienta de productividad de escritorio empaquetada a ejecutable nativo win32-x64 con Electron. Permite alternar entre cronómetro ascendente y temporizador regresivo (25m, 45m, 60m o personalizado), categorizar cada bloque de investigación del TFG, filtrar por rangos de fechas y palabras clave, deshacer borrados accidentales, realizar copias de seguridad en %APPDATA% (.json) y generar al instante tablas resumen y diario cronológico en Markdown para la memoria académica.',
      en: 'Standalone Windows desktop application packaged with Electron for tracking thesis research and coding sessions. Features stopwatch & custom countdown modes, keyword/date range filtering, non-destructive editing with undo, %APPDATA% JSON backups, and one-click chronological Markdown report export.',
    },
    metrics: ['Win32 Native .EXE', 'Markdown Exporter', 'Electron + JSON'],
    stack: ['Electron', 'Node.js IPC', 'JavaScript', 'HTML5 / CSS3', 'Markdown Generator', 'JSON Backup'],
    highlights: {
      es: [
        'Persistencia local directa en sistema de archivos (%APPDATA%\\TFGtimer) sin depender de navegadores ni nube.',
        'Generador automático de informes Markdown con totales acumulados, desglose por categorías e historial.',
        'Edición granular de sesiones (borrar solo nota conservando tiempo, entrada manual y sistema Undo).',
      ],
      en: [
        'Direct native filesystem persistence in %APPDATA%\\TFGtimer with JSON backup & restore.',
        'Automated Markdown report generator producing category breakdown tables and chronological logs.',
        'Granular session history management with manual entry, note-only clearing, and undo.',
      ],
    },
    architecture: {
      nodes: ['Electron Main Process', 'Preload IPC Bridge', 'Stopwatch / Pomodoro UI', 'Search & Date Filter', '%APPDATA% JSON Store', 'Markdown Report Engine'],
      codePreview: `electron-packager . TFGtimer --platform=win32 --arch=x64\n// Exports structured .md thesis progress tables`,
    },
    images: [
      { src: '/assets/projects/tfgtimer-icon.png', caption: { es: 'Icono oficial de escritorio de TFGtimer', en: 'TFGtimer Windows Desktop App Icon' }, fit: 'contain' },
    ],
    links: {},
  },
  {
    id: 'markdown-all-desktop',
    index: '15',
    shortTitle: 'MARKITDOWN SUITE',
    title: {
      es: 'Convertir a Markdown — Utilidad Desktop Universal con IA',
      en: 'MarkItDown Desktop — Universal Document-to-Markdown Suite',
    },
    folder: 'MARKDOWN ALL',
    category: 'apps-3d-iot',
    featured: false,
    year: '2026',
    accent: '#94a3b8',
    role: { es: 'Python Desktop Packaging & Tooling', en: 'Python Desktop Packaging & Tooling' },
    summary: {
      es: 'Aplicación de escritorio para Windows con instalador nativo Inno Setup que convierte PDF, DOCX, PPTX, XLSX, EPUB, HTML y audio a Markdown limpio con Microsoft MarkItDown y Google Magika.',
      en: 'Windows desktop utility with an Inno Setup installer converting PDF, Office, EPUB, HTML, images, and audio directly into clipboard-ready Markdown via MarkItDown and Magika.',
    },
    description: {
      es: 'Herramienta nativa de escritorio en Python (Tkinter multihilo) compilada con PyInstaller y distribuida mediante un instalador profesional de Windows creado en Inno Setup (Instalar_ConvertirAMarkdown.exe). Integra el motor MarkItDown junto con detección neuronal de tipos de archivo Google Magika para transformar instantáneamente lotes de PDFs, Word, PowerPoint, Excel, EPUB o correos .msg en Markdown estructurado listo para copiar al portapapeles o alimentar LLMs.',
      en: 'Multithreaded Python desktop GUI compiled with PyInstaller and packaged into a modern Windows installer via Inno Setup. Combines Microsoft MarkItDown and Google Magika deep-learning file detection to batch-convert PDFs, Word, PowerPoint, Excel, EPUB, and Outlook files into clean clipboard-ready Markdown.',
    },
    metrics: ['18+ File Formats', 'Magika AI MIME', 'Inno Setup .EXE'],
    stack: ['Python', 'Microsoft MarkItDown', 'Google Magika', 'Tkinter Threading', 'PyInstaller', 'Inno Setup'],
    highlights: {
      es: [
        'Soporte simultáneo para más de 18 formatos de oficina, documentos electrónicos, datos estructurados y multimedia.',
        'Ejecución asíncrona en hilos secundarios para mantener la interfaz fluida durante conversiones pesadas.',
        'Empaquetado completo sin consola (--windowed) e instalador en español con compresión LZMA2.',
      ],
      en: [
        'Supports 18+ document, spreadsheet, presentation, e-book, and media formats out of the box.',
        'Non-blocking worker threads keep the GUI responsive while parsing multi-file batches.',
        'Packaged as a standalone LZMA2-compressed Windows installer with Inno Setup.',
      ],
    },
    architecture: {
      nodes: ['Multi-File Picker', 'Background Thread', 'Google Magika Detector', 'MarkItDown Converters', 'Live Consolas Preview', 'One-Click Clipboard'],
      codePreview: `pyinstaller --windowed --collect-all markitdown --collect-all magika convertir_gui.py`,
    },
    images: [
      { src: '/assets/projects/pdf-to-markdown.png', caption: { es: 'Icono oficial — Convertir documentos a Markdown', en: 'Official icon — Universal Document-to-Markdown Suite' }, fit: 'contain' },
    ],
    links: {},
  },
  {
    id: 'langgraph-agents-lab',
    index: '16',
    shortTitle: 'LANGGRAPH AGENTS',
    title: {
      es: 'Sistemas Multi-Agente & Memoria con LangGraph',
      en: 'Stateful Multi-Agent Systems & LangGraph Studio',
    },
    folder: 'langchain-academy',
    category: 'data-ai',
    featured: false,
    year: '2026',
    accent: '#10b981',
    role: { es: 'Agentic AI Workflows & State Graphs', en: 'Agentic AI Workflows & State Graphs' },
    summary: {
      es: 'Implementación práctica de 6 módulos de ingeniería de agentes en Python con LangGraph: grafos con estado, SQLite checkpointers, human-in-the-loop, time-travel, Map-Reduce y memoria a largo plazo.',
      en: '6-module agentic engineering implementation in Python covering stateful graphs, SQLite checkpointers, human-in-the-loop breakpoints, time-travel debugging, Map-Reduce research agents, and memory stores.',
    },
    description: {
      es: 'Laboratorio completo de arquitecturas agénticas sobre LangGraph, LangSmith y Tavily Search. Abarca desde enrutadores condicionales y reductores de estado hasta memoria persistente externa en SQLite, interrupciones dinámicas Human-in-the-Loop con edición de estado y viaje en el tiempo (time-travel), asistentes de investigación paralelos con subgrafos y Map-Reduce, esquemas de memoria semántica a largo plazo (Trustcall) y despliegue de agentes.',
      en: 'Comprehensive agentic workflow suite built with LangGraph, LangSmith, and Tavily RAG. Spans conditional routers, state reducers, SQLite external memory checkpointers, human-in-the-loop breakpoints, time-travel state replay, parallel Map-Reduce multi-agent research assistants, long-term profile/collection memory stores, and LangGraph Studio deployment.',
    },
    metrics: ['6 Agent Modules', 'Map-Reduce RAG', 'SQLite Checkpoints'],
    stack: ['Python', 'LangGraph', 'LangChain', 'LangSmith', 'SQLite', 'Tavily API', 'Trustcall', 'Jupyter'],
    highlights: {
      es: [
        'Asistente de investigación multi-agente paralelo usando sub-grafos y patrón Map-Reduce con búsqueda web Tavily.',
        'Control de flujo avanzado: breakpoints dinámicos, retroceso temporal de estados (Time-Travel) y feedback humano.',
        'Persistencia de memoria conversacional corta (SQLite) y memoria estructurada de largo plazo (Memory Store).',
      ],
      en: [
        'Parallel multi-agent research assistant built with sub-graphs, Map-Reduce orchestration, and Tavily search.',
        'Human-in-the-loop dynamic breakpoints, state editing, and time-travel debugging in LangGraph Studio.',
        'Dual short-term SQLite checkpointing and long-term structured memory schemas.',
      ],
    },
    architecture: {
      nodes: ['User Query', 'Router Graph', 'Parallel Sub-Agents', 'Tavily + Wikipedia RAG', 'Human Breakpoint', 'SQLite + Memory Store'],
      codePreview: `builder = StateGraph(ResearchState)\nbuilder.add_conditional_edges("planner", initiate_parallel_interviews)\ngraph = builder.compile(checkpointer=SqliteSaver(conn))`,
    },
    images: [],
    links: {
      demo: 'https://academy.langchain.com/certificates/wyspqum58h',
    },
  },
  {
    id: 'commbank-cybersecurity',
    index: '17',
    shortTitle: 'SPLUNK FRAUD SIEM',
    title: {
      es: 'Commonwealth Bank — Detección de Fraude Bancario en Splunk',
      en: 'Commonwealth Bank — Splunk Fraud Detection & SIEM',
    },
    folder: 'COMMONWELTH BANK - CIBERSECURITY',
    category: 'cloud-sec',
    featured: false,
    year: '2026',
    accent: '#eab308',
    role: { es: 'Cybersecurity & SIEM Data Analyst', en: 'Cybersecurity & SIEM Data Analyst' },
    summary: {
      es: 'Simulación técnica de ciberseguridad bancaria limpiando datasets transaccionales y diseñando un dashboard SIEM en Splunk Enterprise para detectar patrones de fraude financiero.',
      en: 'Financial cybersecurity engineering simulation cleansing payment datasets and building an interactive Splunk Enterprise SIEM dashboard to surface fraud anomalies.',
    },
    description: {
      es: 'Proyecto práctico de ciberseguridad y análisis antifraude desarrollado para la simulación técnica de Commonwealth Bank. Incluye la preparación y saneamiento de registros transaccionales bancarios (edad, género, código postal, comercio, categoría, importe y flag de fraude) y su ingesta en Splunk Enterprise 10.4 para construir paneles visuales de detección de vectores fraudulentos y alertas operativas.',
      en: 'Cybersecurity & financial crime analytics project completed for the Commonwealth Bank simulation. Sanitized and structured raw payment transaction logs across customer demographics, merchants, and categories, ingesting them into Splunk Enterprise to build real-time fraud monitoring dashboards.',
    },
    metrics: ['Splunk Enterprise', 'SIEM Dashboards', 'Fraud Vector Analysis'],
    stack: ['Splunk Enterprise', 'SPL Queries', 'Data Cleansing', 'CSV / Excel', 'SIEM', 'Fraud Analytics'],
    highlights: {
      es: [
        'Normalización y limpieza previa de campos corruptos en logs transaccionales bancarios (prepared_data.csv).',
        'Consultas SPL en Splunk para correlacionar comercios de alto riesgo, importes atípicos y distribución demográfica del fraude.',
        'Elaboración de informe ejecutivo en PDF (fraud_detection_dashboard) orientado a respuesta ante incidentes.',
      ],
      en: [
        'Sanitized malformed delimiter and quote artifacts across raw banking transaction logs.',
        'Authored Splunk SPL queries correlating high-risk merchants, transaction amounts, and fraud incidence.',
        'Delivered an executive SIEM fraud detection dashboard report.',
      ],
    },
    architecture: {
      nodes: ['Raw Bank Logs', 'Data Sanitization', 'Splunk Indexer', 'SPL Fraud Queries', 'Risk Correlation', 'Executive SIEM Dashboard'],
      codePreview: `index="bank_txs" fraud=1\n| stats count sum(amount) as fraud_vol by merchant, category\n| sort - fraud_vol`,
    },
    images: [
      { src: '/assets/projects/logo_comun_bank.jpg', caption: { es: 'Commonwealth Bank — Cybersecurity & Fraud SIEM', en: 'Commonwealth Bank — Cybersecurity & Fraud SIEM' }, fit: 'contain' },
    ],
    links: {
      demo: 'https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/x52Jy9s26xNbZkTQ7_2sNmYuurxgpFYawco_6a50c13105431bd3f6bc59d6_1784108635936_completion_certificate.pdf',
    },
  },
  {
    id: 'deloitte-telemetry',
    index: '18',
    shortTitle: 'DELOITTE IOT BI',
    title: {
      es: 'Deloitte — Analítica de Telemetría Industrial IoT (61 MB)',
      en: 'Deloitte — Industrial IoT Telemetry & BI Analytics',
    },
    folder: 'DELOITTE',
    category: 'data-ai',
    featured: false,
    year: '2026',
    accent: '#84cc16',
    role: { es: 'Data Analytics & Tableau BI', en: 'Data Analytics & Tableau BI' },
    summary: {
      es: 'Análisis de más de 61 MB de logs JSON de telemetría industrial (fábricas Daikibo en Japón) en Tableau y auditoría forense de equidad salarial en Excel.',
      en: 'Data analytics case processing 61+ MB of Daikibo factory IoT JSON telemetry in Tableau alongside forensic pay-equality classification models in Excel.',
    },
    description: {
      es: 'Simulación de consultoría analítica de Deloitte estructurada en dos retos reales de datos: primero, la ingesta y modelado en Tableau de un archivo JSON masivo de 61,2 MB con telemetría de sensores de temperatura y estado de maquinaria CNC en cuatro factorías de Daikibo (Tokio, Osaka, Berlín y Shenzhen) para diagnosticar paradas críticas; segundo, la clasificación algorítmica de equidad retributiva en Excel.',
      en: 'Deloitte data analytics consulting simulation tackling two real-world datasets: modeling a 61.2 MB JSON stream of industrial CNC sensor telemetry across Daikibo factories in Tableau to isolate machine breakdown root causes, and constructing forensic pay-equality classification tables in Excel.',
    },
    metrics: ['61.3 MB JSON Logs', 'Tableau Dashboards', 'Forensic Analytics'],
    stack: ['Tableau', 'JSON Telemetry', 'Data Modeling', 'Advanced Excel', 'Business Intelligence'],
    highlights: {
      es: [
        'Procesamiento jerárquico de telemetría JSON (deviceID, deviceType, timestamp, factory, section, status, temperature).',
        'Identificación visual en Tableau de la fábrica y sección exacta con mayor índice de fallos mecánicos.',
        'Construcción de tabla auditable de clasificación de igualdad salarial.',
      ],
      en: [
        'Parsed nested industrial IoT JSON telemetry across device types, factory zones, timestamps, and health states.',
        'Built interactive Tableau telemetry dashboards pinpointing critical CNC downtime hotspots.',
        'Engineered auditable pay-equality classification formulas in Excel.',
      ],
    },
    architecture: {
      nodes: ['61MB IoT JSON Stream', 'Schema Flattening', 'Tableau Data Model', 'Downtime Root-Cause', 'Excel Forensic Audit', 'Client Insights'],
      codePreview: `{ "deviceType": "CNC", "factory": "daikibo-factory-meiyo",\n  "data": { "status": "healthy", "temperature": 27 } }`,
    },
    images: [
      { src: '/assets/projects/icono_deloitte.jpg', caption: { es: 'Deloitte — Data Analytics Job Simulation', en: 'Deloitte — Data Analytics Job Simulation' }, fit: 'contain' },
    ],
    links: {
      demo: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a50c13105431bd3f6bc59d6_1783683429876_completion_certificate.pdf',
    },
  },
  {
    id: 'jnj-robotics-controls',
    index: '19',
    shortTitle: 'J&J ROBOTICS LAB',
    title: {
      es: 'Johnson & Johnson MedTech — Control y Simulación de Brazo Robótico',
      en: 'Johnson & Johnson MedTech — Surgical Robotic Arm Controls',
    },
    folder: 'Johnson-Johnson-Robotics-Controls',
    category: 'data-ai',
    featured: false,
    year: '2026',
    accent: '#ef4444',
    role: { es: 'Robotics Control & Python Simulation', en: 'Robotics Control & Python Simulation' },
    summary: {
      es: 'Diagnóstico en Python de cuellos de botella de latencia en actuadores de un brazo robótico quirúrgico y simulación matemática de mejoras estructurales y tiempos de respuesta.',
      en: 'Python diagnostics of actuator latency bottlenecks in a surgical robotic arm paired with mathematical design-optimization simulations for response time and durability.',
    },
    description: {
      es: 'Simulación de ingeniería robótica y sistemas de control de Johnson & Johnson MedTech ejecutada en notebooks científicos de Python. En la Fase 1 se audita el lazo de control identificando retardos críticos en primitivas cinemáticas (rotate_joint, move_arm y adjust_grip); en la Fase 2 se modelan modificaciones de refuerzo estructural frente a eficiencia dinámica para optimizar precisión y durabilidad.',
      en: 'Robotics and control systems engineering simulation with Johnson & Johnson MedTech in Python/Jupyter. Diagnosed command latency across kinematic primitives (rotate_joint, move_arm, adjust_grip) and simulated structural reinforcement vs. actuator response-time trade-offs.',
    },
    metrics: ['Control Diagnostics', 'Kinematic Latency', 'Python Simulation'],
    stack: ['Python', 'Jupyter Notebook', 'Matplotlib', 'Control Systems', 'Simulation Modeling'],
    highlights: {
      es: [
        'Perfilado cuantitativo de latencias en comandos de rotación articular, desplazamiento y pinza quirúrgica.',
        'Simulación paramétrica en Python evaluando el equilibrio entre refuerzo mecánico y velocidad de actuación.',
        'Redacción de informe técnico de diagnóstico e ingeniería de diseño.',
      ],
      en: [
        'Profiled actuator command delays across joint rotation, arm translation, and grip adjustment.',
        'Simulated parametric design trade-offs balancing mechanical durability and real-time responsiveness.',
        'Authored structured engineering diagnostics documentation.',
      ],
    },
    architecture: {
      nodes: ['Kinematic Telemetry', 'Latency Profiler', 'rotate_joint / adjust_grip', 'Parametric Sim', 'Durability vs Speed', 'Optimization Report'],
      codePreview: `commands = ['rotate_joint', 'move_arm', 'adjust_grip']\n# Optimize actuator control loop & structural reinforcement`,
    },
    images: [
      { src: '/assets/projects/jnj-logo.png', caption: { es: 'Simulación de Ingeniería Johnson & Johnson MedTech', en: 'Johnson & Johnson MedTech Engineering Simulation' }, fit: 'contain' },
      { src: '/assets/projects/jnj-robotics-sim.png', caption: { es: 'Gráfica de simulación y diagnóstico del brazo robótico', en: 'Robotic arm control diagnostics & simulation plot' }, fit: 'contain' },
    ],
    links: {
      demo: 'https://www.theforage.com/completion-certificates/3w79S9RRBtn9noDWZ/q8m3gpN4ETXnjapPq_3w79S9RRBtn9noDWZ_6a50c13105431bd3f6bc59d6_1783969084541_completion_certificate.pdf',
    },
  },
  {
    id: 'skyscanner-backpack',
    index: '20',
    shortTitle: 'SKYSCANNER UI',
    title: {
      es: 'Skyscanner — Interfaz de Vuelos con Sistema de Diseño Backpack',
      en: 'Skyscanner — Flight Schedule Web App (Backpack Design System)',
    },
    folder: 'SKYSCANNER - WEB',
    category: 'fullstack-web',
    featured: false,
    year: '2026',
    accent: '#0ea5e9',
    role: { es: 'Frontend Software Engineering', en: 'Frontend Software Engineering' },
    summary: {
      es: 'Aplicación web en React 19 y SCSS Modules construida sobre el sistema de diseño oficial Backpack de Skyscanner para selección accesible de fechas de vuelo.',
      en: 'React 19 and SCSS Modules web application built with Skyscanner’s official Backpack design system for accessible flight-schedule selection.',
    },
    description: {
      es: 'Proyecto de ingeniería front-end de la simulación oficial de Skyscanner. Implementa el flujo interactivo de selección de calendario de vuelos integrando los paquetes corporativos @skyscanner/backpack-web (BpkCalendar, BpkButton, BpkText, bpk-tokens y bpk-mixins), garantizando accesibilidad por teclado, formateo internacional con date-fns, compilación de producción limpia y tests automatizados.',
      en: 'Front-end software engineering project using Skyscanner’s internal Backpack React ecosystem (@skyscanner/backpack-web, bpk-tokens, bpk-mixins). Implements stateful flight date selection, localized date-fns formatting, modular SCSS styling, and production build verification.',
    },
    metrics: ['Backpack Design Sys', 'React 19 + SCSS', 'Accessible UI'],
    stack: ['React 19', 'Skyscanner Backpack', 'Sass (SCSS Modules)', 'date-fns', 'Jest'],
    highlights: {
      es: [
        'Integración real con tokens de diseño corporativos (bpk-tokens) y utilidades CSS Modules de Skyscanner.',
        'Gestión de estado de calendario interactivo con formato accesible completo en cabeceras y navegación mensual.',
        'Build de producción optimizado y verificado.',
      ],
      en: [
        'Integrated official Skyscanner Backpack design tokens, mixins, and accessible React calendar components.',
        'Implemented clean stateful date-selection architecture with date-fns localization.',
        'Verified production bundle compilation and component tests.',
      ],
    },
    architecture: {
      nodes: ['Backpack Tokens', 'SCSS Modules', 'React 19 State', 'BpkCalendar Widget', 'date-fns Formatter', 'Production Bundle'],
      codePreview: `<BpkCalendar id="calendar" onDateSelect={handleDateSelect}\n  selectionConfiguration={selectionConfiguration} weekStartsOn={1} />`,
    },
    images: [
      { src: '/assets/projects/log_skyscanner.png', caption: { es: 'Skyscanner — Backpack Design System UI', en: 'Skyscanner — Backpack Design System UI' }, fit: 'contain' },
    ],
    links: {
      demo: 'https://www.theforage.com/completion-certificates/skoQmxqhtgWmKv2pm/km4rw7dihDr3etqom_skoQmxqhtgWmKv2pm_6a50c13105431bd3f6bc59d6_1783705398549_completion_certificate.pdf',
    },
  },
  {
    id: 'programa-banco-pdf',
    index: '21',
    shortTitle: 'BANK PDF PARSER',
    title: {
      es: 'Procesador Bancario PDF — Automatización Contable por Bloques',
      en: 'Automated Bank PDF Statement Parser & Block Aggregator',
    },
    folder: 'PROGRAMA BANCO',
    category: 'data-ai',
    featured: false,
    year: '2026',
    accent: '#38bdf8',
    role: { es: 'Python Automation & Financial Parsing', en: 'Python Automation & Financial Parsing' },
    summary: {
      es: 'Herramienta en Python (pdfplumber + RegEx + Tkinter + PyInstaller) que extrae movimientos de extractos bancarios en PDF y calcula automáticamente bloques de abonos y comisiones entre transferencias.',
      en: 'Python desktop automation tool (pdfplumber + RegEx + PyInstaller) parsing multi-page bank PDF statements to segment and sum credit/fee blocks bounded by wire transfers.',
    },
    description: {
      es: 'Utilidad de automatización contable creada para eliminar el cuadre manual de extractos bancarios en PDF. Extrae texto página por página con pdfplumber, identifica líneas válidas de movimientos mediante expresiones regulares adaptadas al formato numérico español (puntos de miles y coma decimal) y aplica una máquina de estados de "Parada y Suma" que agrupa y totaliza abonos y comisiones cada vez que detecta un corte por transferencia.',
      en: 'Financial automation utility eliminating manual reconciliation of multi-page bank PDF statements. Uses pdfplumber and Spanish-locale numeric regular expressions with a stateful "Stop & Sum" accumulator that groups credits and fees into clean accounting blocks separated by wire transfers, packaged as a standalone .exe.',
    },
    metrics: ['pdfplumber + RegEx', 'Stateful Accounting', 'Standalone .EXE'],
    stack: ['Python', 'pdfplumber', 'Regular Expressions', 'Tkinter FileDialog', 'PyInstaller'],
    highlights: {
      es: [
        'Parseo exacto de importes en formato europeo (-1.500,00 -> float) sobre tablas PDF multipágina.',
        'Algoritmo de corte automático de bloques contables al colisionar con operaciones de TRANSFERENCIA.',
        'Doble interfaz: script directo de consola y ejecutable interactivo con selector emergente de archivos.',
      ],
      en: [
        'Accurate regex extraction of European-formatted currency strings across multi-page bank PDFs.',
        'Stateful block-segmentation logic automatically closing accounting periods upon wire transfer events.',
        'Packaged with PyInstaller and native Tkinter file-picker dialog for non-technical users.',
      ],
    },
    architecture: {
      nodes: ['Bank Statement PDF', 'pdfplumber Extractor', 'Locale RegEx Parser', 'Transfer Block FSM', 'Credits & Fees Sum', 'Accounting Summary'],
      codePreview: `patron = r"^(\\d{2}/\\d{2}/\\d{4})\\s+(.+?)\\s+(\\d{2}/\\d{2}/\\d{4})\\s+([-\\d\\.,]+)"`,
    },
    images: [],
    links: {},
  },
  {
    id: 'youtube-audio-cli',
    index: '23',
    shortTitle: 'AUDIO EXTRACTOR CLI',
    title: {
      es: 'YouTube Audio Extractor — Pipeline CLI con yt-dlp & FFmpeg',
      en: 'YouTube Audio Extractor — Automated yt-dlp & FFmpeg CLI',
    },
    folder: 'youtube-mp3-converter',
    category: 'apps-3d-iot',
    featured: false,
    year: '2026',
    accent: '#fb7185',
    role: { es: 'Python Media Automation', en: 'Python Media Automation' },
    summary: {
      es: 'Utilidad CLI en Python que automatiza la descarga del mejor flujo de audio disponible y su transcodificación directa a MP3 (192 kbps) mediante FFmpeg para bibliotecas musicales como VINYLINK.',
      en: 'Streamlined Python CLI automating best-stream audio demuxing and 192 kbps MP3 transcoding via yt-dlp and FFmpeg.',
    },
    description: {
      es: 'Script de automatización multimedia en Python creado como herramienta de apoyo para preparar pistas limpias destinadas a colecciones locales y proyectos como VINYLINK. Negocia automáticamente el stream de mayor fidelidad con yt-dlp, invoca el postprocesador FFmpegExtractAudio a 192 kbps constantes y organiza la salida en directorios locales de discos.',
      en: 'Lightweight Python media pipeline built to prepare clean audio tracks for local libraries and IoT projects like VINYLINK. Automatically negotiates optimal audio streams via yt-dlp, runs FFmpeg post-processing to 192 kbps MP3, and organizes output folders.',
    },
    metrics: ['yt-dlp Engine', 'FFmpeg 192kbps', 'Automated CLI'],
    stack: ['Python', 'yt-dlp', 'FFmpeg', 'CLI Automation'],
    highlights: {
      es: [
        'Selección automática del flujo bestaudio y postprocesado transparente a MP3 con FFmpeg.',
        'Gestión automática de directorios de salida y metadatos de título.',
      ],
      en: [
        'Automated bestaudio stream negotiation and 192 kbps MP3 transcoding via FFmpeg.',
        'Zero-friction CLI workflow organizing local discography folders.',
      ],
    },
    architecture: {
      nodes: ['URL Input CLI', 'yt-dlp Stream Resolver', 'BestAudio Demux', 'FFmpeg Transcoder', '192kbps MP3 Output', 'Discos Library'],
      codePreview: `postprocessors: [{ 'key': 'FFmpegExtractAudio', 'preferredcodec': 'mp3', 'preferredquality': '192' }]`,
    },
    images: [],
    links: {},
  },
  {
    id: 'masterportfolio-v1',
    index: '24',
    shortTitle: 'PORTFOLIO V1',
    title: {
      es: 'Portfolio v1 — React, GraphQL GitHub Sync & Docker',
      en: 'Portfolio v1 — Legacy React, GraphQL Sync & Docker',
    },
    folder: 'masterPortfolio',
    category: 'fullstack-web',
    featured: false,
    year: '2026',
    accent: '#64748b',
    role: { es: 'Frontend Customization, Docker & CI', en: 'Frontend Customization, Docker & CI' },
    summary: {
      es: 'Primera versión de mi portfolio personal en React con sincronización automatizada de datos de GitHub vía GraphQL, contenedorización Docker y workflows en GitHub Actions.',
      en: 'First-generation personal portfolio in React featuring automated GitHub GraphQL data fetching, multi-theme support, Docker containerization, and GitHub Actions CI.',
    },
    description: {
      es: 'Primera iteración de mi web personal construida y personalizada sobre React, Styled Components y BaseUI. Incorpora scripts Node.js (.mjs) conectados a la API GraphQL de GitHub mediante GitHub Actions para actualizar métricas de repositorios y pull requests, contenedorización con Docker Compose y sistema multitema; hoy evolucionada hacia esta nueva arquitectura WebGL y 3D.',
      en: 'First iteration of my personal developer portfolio customized with React, Styled Components, and BaseUI. Included automated Node.js GraphQL fetchers running on GitHub Actions, Docker containerization, and multi-theme support—now succeeded by this custom WebGL & 3D kinetic portfolio.',
    },
    metrics: ['GitHub GraphQL', 'Dockerized React', 'GitHub Actions'],
    stack: ['React', 'GraphQL', 'Styled Components', 'BaseUI', 'Chart.js', 'Docker', 'GitHub Actions'],
    highlights: {
      es: [
        'Automatización con GitHub Actions (pullRequestsDataFetcher.yml) consultando la API de GitHub.',
        'Entorno reproducible mediante Dockerfile y docker-compose.',
        'Base de partida que motivó el salto al actual diseño generativo en WebGL y tipografía 3D.',
      ],
      en: [
        'Automated GitHub Actions workflow fetching repository and PR metadata via GraphQL.',
        'Containerized local development via Dockerfile and Docker Compose.',
        'Predecessor to the current bespoke WebGL shader & 3D perspective portfolio.',
      ],
    },
    architecture: {
      nodes: ['GitHub GraphQL API', 'Actions Data Fetcher', 'JSON Data Store', 'React + BaseUI', 'Multi-Theme Engine', 'Docker / Vercel'],
      codePreview: `node git_data_fetcher.mjs // Automated via GitHub Actions workflow`,
    },
    images: [
      { src: '/assets/projects/logo_portfoliov1.png', caption: { es: 'Identidad oficial — Portfolio v1', en: 'Official brand mark — Portfolio v1' }, fit: 'contain' },
    ],
    links: {
      github: 'https://github.com/AngelMorExpo04/PORTFOLIO',
    },
  },
];

export const PROJECTS = RAW_PROJECTS.map((project, idx) => ({
  ...project,
  index: String(idx + 1).padStart(2, '0'),
}));
