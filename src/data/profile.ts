/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  Edit this file to update anything on the website: personal info, links,
 *  skills, experience, projects, achievements and education.
 *  Components only render what is defined here.
 *
 *  Source: Azza_Garsaa_general-v2.pdf (October 2026), cross-checked with the
 *  LinkedIn profile export. Nothing here should go beyond what the CV states.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type {
  Achievement,
  Certification,
  Diagram,
  Education,
  Experience,
  Language,
  Profile,
  Project,
  SkillGroup,
} from './types';

/* ───────────────────────────── Personal info ───────────────────────────── */

export const profile: Profile = {
  name: 'Azza Garsaa',
  firstName: 'Azza',
  role: 'Senior Full Stack Engineer',
  roleTags: ['Web & Mobile', 'Tech Lead'],
  tagline:
    'Building scalable web applications, reliable backend systems, and user-focused digital solutions.',
  intro:
    'Full stack engineer with 8+ years of professional experience delivering enterprise web and mobile platforms for clients in Germany and France — from Angular front ends to NestJS, Node.js and Go back ends.',
  location: 'Sousse, Tunisia',
  timezone: 'UTC+1',
  availability: 'Available immediately for freelance and fully remote roles',
  yearsOfExperience: '8+',

  email: 'azza.garsaa@gmail.com',
  linkedin: 'https://linkedin.com/in/azza-garsaa-898749b2',
  /**
   * GitHub profile URL. Leave empty ('') to hide every GitHub link on the site.
   * Example: 'https://github.com/your-username'
   */
  github: '',

  cv: {
    /** File lives in /public/cv/. Replace the PDF to update the download. */
    href: '/cv/Azza_Garsaa_CV.pdf',
    fileName: 'Azza_Garsaa_CV.pdf',
    updated: 'October 2026',
  },

  seo: {
    title: 'Azza Garsaa — Senior Full Stack Engineer (Angular, NestJS, Node.js, Go)',
    description:
      'Senior Full Stack Engineer with 8+ years building enterprise web and mobile platforms for clients in Germany and France. Angular, NestJS, Node.js, Go, Docker and CI/CD. Available for freelance and remote roles.',
    keywords: [
      'Senior Full Stack Engineer',
      'Angular developer',
      'NestJS developer',
      'Node.js',
      'Go developer',
      'Remote software engineer',
      'Freelance full stack developer',
      'Tunisia',
    ],
  },
};

/* ───────────────────────────────── About ───────────────────────────────── */

export const about = {
  paragraphs: [
    'I’m a full stack engineer based in Sousse, Tunisia. I started as a work-study developer during my engineering degree and have spent the years since building enterprise web and mobile platforms for clients in Germany and France.',
    'Today I work remotely with a German team at Auerswald, developing Comtrexx Control Center — the platform used to manage their telecom systems. I led its backend migration from Express.js to NestJS, built the CI/CD pipelines, integrated secure remote access with NetBird, and designed a Go-based tool that migrates legacy PBX configurations.',
    'Before that, I spent four years at ContinuousNet as a team lead: mentoring developers, running Scrum ceremonies, estimating effort and reviewing code — while shipping APIs, real-time dashboards and mobile apps that talk to BLE devices, RFID readers and SAP.',
    'I enjoy the problems where correctness matters: migrations that must not lose data, integrations between systems that were never designed to talk to each other, and codebases that need to stay maintainable for years.',
  ],
  /** "Expertise" line from the CV. */
  focusAreas: [
    'Full-stack architecture',
    'API design',
    'Legacy migration',
    'CI/CD',
    'Offline-first mobile',
    'BLE / RFID device integration',
    'Secure networking',
    'Technical leadership',
  ],
};

/* ──────────────────────────────── Skills ───────────────────────────────── */
// Grouped, no percentage bars. Only technologies listed in the CV.

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages & Frameworks',
    icon: 'code-xml',
    skills: ['TypeScript', 'JavaScript', 'Go', 'Angular (2–17)', 'NestJS', 'Node.js', 'Express.js', 'React Native', 'Ionic', 'SQL', 'HTML5', 'CSS3 / Sass'],
  },
  {
    title: 'Frontend',
    icon: 'layout-panel-top',
    skills: ['RxJS', 'Angular Universal (SSR)', 'Tailwind CSS', 'Bootstrap', 'Highcharts'],
  },
  {
    title: 'Backend & Architecture',
    icon: 'server',
    skills: ['REST APIs', 'Microservices', 'Authentication (OAuth, social login)', 'API integrations', 'SOAP', 'Vendure'],
  },
  {
    title: 'Databases',
    icon: 'database',
    skills: ['MySQL', 'MongoDB', 'SQL Server', 'Firebase'],
  },
  {
    title: 'DevOps & Infrastructure',
    icon: 'container',
    skills: ['Docker', 'CI/CD', 'GitLab CI', 'Git', 'AWS (EC2, S3)', 'Portainer', 'PM2', 'NetBird', 'Linux'],
  },
  {
    title: 'AI & Ways of Working',
    icon: 'bot',
    skills: ['Claude Code', 'AI-assisted development', 'Agile / Scrum', 'Code review', 'Mentoring'],
  },
];

/* ────────────────────────────── Experience ─────────────────────────────── */
// Dates follow the CV exactly. The freelance engagement overlaps with CASE
// Tunisia and is rendered as a parallel, part-time entry (see `parallelTo`).

export const experience: Experience[] = [
  {
    id: 'case',
    company: 'CASE Tunisia',
    role: 'Senior Full Stack Developer',
    period: { start: 'Jul 2022', end: 'Present' },
    location: 'Sousse, Tunisia · Remote with a German team',
    client: 'Auerswald GmbH & Co. KG (Germany)',
    summary:
      'Full stack development on Auerswald’s telecom management products, in a fully remote Scrum team.',
    highlights: [
      'Develop and maintain Comtrexx Control Center, the client’s enterprise platform for managing telecom systems (Angular 17, NestJS, MySQL).',
      'Led the backend migration from Express.js to NestJS, restructuring the codebase into modular, maintainable and extensible services.',
      'Optimized the application architecture for performance and scalability, with RxJS-based asynchronous data handling.',
      'Integrated NetBird for secure, WireGuard-based remote access to customer systems, automating setup keys, peer groups and access policies via the NetBird API.',
      'Built CI/CD pipelines with automated testing and Docker-based deployment.',
      'Designed and built the CTX Migration Tool in Go and Angular to convert legacy PBX configuration backups into an import-ready format.',
      'Use Claude Code for AI-assisted development, refactoring and debugging.',
    ],
    projects: ['comtrexx', 'ctx'],
    stack: ['Angular 17', 'NestJS', 'MySQL', 'Go', 'Docker', 'CI/CD', 'NetBird', 'Claude Code'],
  },
  {
    id: 'freelance',
    company: 'Self-employed',
    role: 'Freelance Full Stack Developer',
    period: { start: 'Sep 2023', end: 'Dec 2023' },
    location: 'Remote',
    note: 'Part-time, alongside CASE Tunisia',
    parallelTo: 'case',
    summary: 'End-to-end delivery of an NFT marketplace.',
    highlights: [
      'Delivered an NFT marketplace end to end with custom integration APIs on Vendure.',
      'Implemented Stripe card payments alongside WalletConnect crypto wallets.',
    ],
    projects: ['nft'],
    stack: ['Node.js', 'TypeScript', 'Vendure', 'Angular', 'Stripe', 'WalletConnect'],
  },
  {
    id: 'continuousnet',
    company: 'ContinuousNet',
    role: 'Team Lead / Senior Full Stack & Mobile Developer',
    period: { start: 'Aug 2018', end: 'Jul 2022' },
    location: 'Sousse, Tunisia',
    summary:
      'Led a development team while building web platforms, real-time APIs and mobile apps for clients including a remote French team.',
    highlights: [
      'Led and mentored a development team: coordinated Scrum ceremonies, estimated project effort, reviewed code and supervised trainees.',
      'Planilog — built the authentication module and core features of a real-time planning and scheduling system (Angular), with a remote French team.',
      'EVP — designed Node.js/MongoDB REST APIs in a microservices architecture, integrated Wowza live streaming and notifications; ran the platform on AWS EC2 and S3 with PM2.',
      'DIP — built real-time factory monitoring APIs and Angular/Highcharts dashboards, deployed with Docker, Portainer and GitLab CI/CD.',
      'Pallet Tracking — offline-first Ionic RFID inventory app with SAP synchronization over SOAP and Zebra barcode/RFID reader integration.',
      'Shipped React Native and Ionic apps (YepWego, BiodyConnect, BiodyLife) to iOS and Android, with BLE device sync, OAuth/social login and offline mode.',
    ],
    projects: ['planilog', 'evp', 'dip', 'pallet', 'biody'],
    stack: ['Angular', 'Node.js', 'MongoDB', 'React Native', 'Ionic', 'AWS', 'Docker', 'GitLab CI', 'SOAP / SAP'],
  },
  {
    id: 'xeconcepts',
    company: 'XeConcepts',
    role: 'Web & Mobile Developer',
    period: { start: 'Oct 2017', end: 'Aug 2018' },
    location: 'Sousse, Tunisia',
    note: 'Work-study, alongside the engineering degree',
    summary: 'Web platform and hybrid mobile development.',
    highlights: [
      'Built a digital marketing platform with Angular 5 and Node.js.',
      'Added Angular Universal server-side rendering for SEO.',
      'Developed hybrid mobile apps with Ionic 3 and Firebase.',
    ],
    stack: ['Angular 5', 'Angular Universal', 'Node.js', 'MongoDB', 'Ionic 3', 'Firebase'],
  },
];

/* ─────────────────────────────── Projects ──────────────────────────────── */
// All client projects are confidential: diagrams are abstract and show only
// what the CV states publicly. No screenshots, source code or internal details.

export const projects: Project[] = [
  {
    id: 'comtrexx',
    name: 'Comtrexx Control Center',
    context: 'Auerswald (Germany) · via CASE Tunisia',
    period: '2022 — Present',
    category: 'Enterprise platform',
    featured: true,
    confidential: true,
    summary:
      'The client’s enterprise platform for managing Comtrexx telecom systems, developed by a fully remote German–Tunisian Scrum team.',
    problem:
      'The backend had outgrown its Express.js structure, and support teams needed secure remote access to customer telecom systems without manual network setup.',
    contributions: [
      'Led the backend migration from Express.js to NestJS, restructuring it into modular, maintainable services.',
      'Analyzed and optimized the architecture for performance and scalability; RxJS-based async data handling on the front end.',
      'Integrated NetBird (WireGuard) and automated setup keys, peer groups and access policies through its API.',
      'Built CI/CD pipelines with automated testing and Docker-based deployment.',
    ],
    stack: ['Angular 17', 'RxJS', 'NestJS', 'MySQL', 'Docker', 'CI/CD', 'NetBird', 'WireGuard'],
    diagram: {
      caption: 'Simplified architecture — Angular client, modular NestJS API, CI/CD and NetBird-based remote access.',
      cols: 4,
      rows: 3,
      nodes: [
        { id: 'ci', label: 'CI/CD', sub: 'tests → Docker', col: 1, row: 0 },
        { id: 'ui', label: 'Angular 17', sub: 'Control Center UI', col: 0, row: 1 },
        { id: 'api', label: 'NestJS API', sub: 'modular services', col: 1, row: 1, kind: 'accent' },
        { id: 'db', label: 'MySQL', sub: 'persistence', col: 2, row: 0.5, kind: 'store' },
        { id: 'nb', label: 'NetBird API', sub: 'access automation', col: 2, row: 2, kind: 'external' },
        { id: 'peer', label: 'Customer system', sub: 'WireGuard peer', col: 3, row: 2 },
      ],
      edges: [
        { from: 'ci', to: 'api', dashed: true },
        { from: 'ui', to: 'api' },
        { from: 'api', to: 'db' },
        { from: 'api', to: 'nb' },
        { from: 'nb', to: 'peer', dashed: true },
      ],
    },
  },
  {
    id: 'ctx',
    name: 'CTX Migration Tool',
    context: 'Auerswald (Germany)',
    period: 'via CASE Tunisia',
    category: 'Data migration',
    featured: true,
    confidential: true,
    summary:
      'A web-based tool that converts legacy PBX configuration backups into an import-ready format for Comtrexx systems.',
    problem:
      'Legacy PBX configuration backups could not be imported into Comtrexx systems directly, and every critical telecom setting had to survive the conversion.',
    contributions: [
      'Designed and built the tool end to end: Go backend, Angular frontend.',
      'REST APIs covering the full workflow — upload, processing and download.',
      'XML parsing and transformation with PBX-specific encoding and decoding.',
      'Strict validation and error handling to preserve data integrity.',
    ],
    stack: ['Go', 'Angular', 'REST APIs', 'XML', 'Tailwind CSS', 'Bootstrap'],
    diagram: {
      caption: 'Conversion pipeline — from a legacy backup to an import-ready configuration.',
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'up', label: 'Upload', sub: 'legacy backup', col: 0, row: 0 },
        { id: 'dec', label: 'Decode', sub: 'PBX encoding', col: 1, row: 0, kind: 'accent' },
        { id: 'xml', label: 'Parse XML', sub: 'Go', col: 2, row: 0, kind: 'accent' },
        { id: 'tr', label: 'Transform', sub: 'map settings', col: 3, row: 0, kind: 'accent' },
        { id: 'val', label: 'Validate', sub: 'integrity checks', col: 3, row: 1, kind: 'accent' },
        { id: 'enc', label: 'Encode', sub: 'target format', col: 2, row: 1, kind: 'accent' },
        { id: 'dl', label: 'Download', sub: 'import-ready', col: 1, row: 1, kind: 'store' },
      ],
      edges: [
        { from: 'up', to: 'dec' },
        { from: 'dec', to: 'xml' },
        { from: 'xml', to: 'tr' },
        { from: 'tr', to: 'val' },
        { from: 'val', to: 'enc' },
        { from: 'enc', to: 'dl' },
      ],
    },
  },
  {
    id: 'pallet',
    name: 'Pallet Tracking',
    context: 'ContinuousNet',
    period: '2018 — 2022',
    category: 'Enterprise mobile',
    confidential: true,
    summary: 'An offline-first RFID inventory app for tracking pallets, synchronized with SAP.',
    problem:
      'Inventory had to be captured with RFID and barcode hardware even without connectivity, and kept consistent with SAP.',
    contributions: [
      'Built the offline-first Ionic app with local storage and deferred sync.',
      'Integrated Zebra barcode/RFID readers, including tag encoding/decoding.',
      'Implemented SAP synchronization over SOAP services.',
    ],
    stack: ['Ionic', 'RFID', 'Zebra readers', 'SOAP', 'SAP'],
    diagram: {
      caption: 'Device → offline-first app → SAP.',
      cols: 3,
      rows: 1,
      nodes: [
        { id: 'rfid', label: 'Zebra reader', sub: 'RFID · barcode', col: 0, row: 0, kind: 'external' },
        { id: 'app', label: 'Ionic app', sub: 'offline-first', col: 1, row: 0, kind: 'accent' },
        { id: 'sap', label: 'SAP', sub: 'SOAP sync', col: 2, row: 0, kind: 'store' },
      ],
      edges: [
        { from: 'rfid', to: 'app' },
        { from: 'app', to: 'sap', dashed: true },
      ],
    },
  },
  {
    id: 'biody',
    name: 'BiodyConnect',
    context: 'ContinuousNet',
    period: '2018 — 2022',
    category: 'Mobile · iOS & Android',
    confidential: true,
    summary:
      'A cross-platform mobile app that syncs with a Bluetooth Low Energy device and keeps working offline.',
    problem:
      'Users needed reliable data sync from a BLE device, offline use, and an interface available in several languages.',
    contributions: [
      'Implemented Bluetooth Low Energy device communication and sync.',
      'Built offline features so the app remains usable without a connection.',
      'Added multi-language support and data visualization components.',
    ],
    stack: ['Mobile (iOS & Android)', 'Bluetooth LE', 'Offline mode', 'i18n', 'Data visualization'],
    diagram: {
      caption: 'BLE device sync with offline storage.',
      cols: 3,
      rows: 1,
      nodes: [
        { id: 'dev', label: 'BLE device', sub: 'Bluetooth LE', col: 0, row: 0, kind: 'external' },
        { id: 'app', label: 'Mobile app', sub: 'iOS · Android', col: 1, row: 0, kind: 'accent' },
        { id: 'local', label: 'Local data', sub: 'offline · charts', col: 2, row: 0, kind: 'store' },
      ],
      edges: [
        { from: 'dev', to: 'app', dashed: true },
        { from: 'app', to: 'local' },
      ],
    },
  },
  {
    id: 'planilog',
    name: 'Planilog',
    context: 'ContinuousNet · remote French team',
    period: '2018 — 2022',
    category: 'Real-time SaaS',
    confidential: true,
    summary: 'A real-time planning and scheduling system, built with a remote team in France.',
    problem: 'Teams needed to plan and schedule work collaboratively, with changes visible in real time.',
    contributions: [
      'Built the authentication module.',
      'Developed core planning and scheduling features in Angular.',
      'Took part in the remote Scrum process with the French team.',
    ],
    stack: ['Angular', 'Authentication', 'Real-time', 'Scrum'],
    diagram: {
      caption: 'Authenticated, real-time planning.',
      cols: 3,
      rows: 1,
      nodes: [
        { id: 'auth', label: 'Auth module', sub: 'sign-in · sessions', col: 0, row: 0, kind: 'accent' },
        { id: 'ui', label: 'Angular app', sub: 'planning UI', col: 1, row: 0, kind: 'accent' },
        { id: 'rt', label: 'Real-time', sub: 'schedule updates', col: 2, row: 0 },
      ],
      edges: [
        { from: 'auth', to: 'ui' },
        { from: 'ui', to: 'rt', dashed: true },
      ],
    },
  },
  {
    id: 'evp',
    name: 'EVP',
    context: 'ContinuousNet',
    period: '2018 — 2022',
    category: 'Real estate platform',
    confidential: true,
    summary: 'A real estate platform with live streaming and notifications, running on AWS.',
    problem: 'The platform needed live video and timely notifications on top of a scalable API.',
    contributions: [
      'Designed Node.js/MongoDB REST APIs in a microservices architecture.',
      'Integrated Wowza live streaming and notification systems.',
      'Ran the platform on AWS EC2 and S3, managed with PM2.',
    ],
    stack: ['Node.js', 'MongoDB', 'Microservices', 'Wowza', 'AWS EC2', 'AWS S3', 'PM2'],
    diagram: {
      caption: 'Microservice APIs with storage, live streaming and notifications.',
      cols: 2,
      rows: 3,
      nodes: [
        { id: 'api', label: 'REST APIs', sub: 'Node.js microservices', col: 0, row: 1, kind: 'accent' },
        { id: 'db', label: 'Storage', sub: 'MongoDB · AWS S3', col: 1, row: 0, kind: 'store' },
        { id: 'live', label: 'Wowza', sub: 'live streaming', col: 1, row: 1, kind: 'external' },
        { id: 'notif', label: 'Notifications', sub: 'user alerts', col: 1, row: 2 },
      ],
      edges: [
        { from: 'api', to: 'db' },
        { from: 'api', to: 'live' },
        { from: 'api', to: 'notif' },
      ],
    },
  },
  {
    id: 'dip',
    name: 'DIP',
    context: 'ContinuousNet',
    period: '2018 — 2022',
    category: 'Industrial monitoring',
    confidential: true,
    summary: 'An industrial platform for real-time factory monitoring.',
    problem: 'Factory data had to be processed and visualized in real time, with repeatable deployments.',
    contributions: [
      'Built real-time monitoring APIs.',
      'Developed Angular dashboards with Highcharts.',
      'Set up Docker deployments managed with Portainer and GitLab CI/CD.',
    ],
    stack: ['Angular', 'Highcharts', 'Node.js APIs', 'Docker', 'Portainer', 'GitLab CI/CD'],
    diagram: {
      caption: 'Real-time data → APIs → dashboards.',
      cols: 3,
      rows: 1,
      nodes: [
        { id: 'fac', label: 'Factory data', sub: 'real-time', col: 0, row: 0, kind: 'external' },
        { id: 'api', label: 'Monitoring API', sub: 'processing', col: 1, row: 0, kind: 'accent' },
        { id: 'dash', label: 'Dashboards', sub: 'Angular · Highcharts', col: 2, row: 0, kind: 'accent' },
      ],
      edges: [
        { from: 'fac', to: 'api', dashed: true },
        { from: 'api', to: 'dash' },
      ],
    },
  },
  {
    id: 'nft',
    name: 'NFT Marketplace',
    context: 'Freelance · part-time',
    period: 'Sep — Dec 2023',
    category: 'E-commerce · Web3',
    confidential: true,
    summary: 'An NFT marketplace delivered end to end, accepting both card payments and crypto wallets.',
    problem: 'Buyers needed to pay either by card or with a crypto wallet, through a single commerce backend.',
    contributions: [
      'Delivered backend, frontend and payment workflows end to end.',
      'Built custom integration APIs on the Vendure framework.',
      'Integrated Stripe payments and WalletConnect wallet connectivity.',
    ],
    stack: ['Node.js', 'TypeScript', 'Vendure', 'Angular', 'Stripe', 'WalletConnect'],
    diagram: {
      caption: 'One commerce backend, two payment paths.',
      cols: 3,
      rows: 2,
      nodes: [
        { id: 'ui', label: 'Angular store', sub: 'marketplace UI', col: 0, row: 0.5 },
        { id: 'v', label: 'Vendure', sub: 'custom APIs', col: 1, row: 0.5, kind: 'accent' },
        { id: 'stripe', label: 'Stripe', sub: 'card payments', col: 2, row: 0, kind: 'external' },
        { id: 'wc', label: 'WalletConnect', sub: 'crypto wallets', col: 2, row: 1, kind: 'external' },
      ],
      edges: [
        { from: 'ui', to: 'v' },
        { from: 'v', to: 'stripe' },
        { from: 'v', to: 'wc' },
      ],
    },
  },
];

/** Smaller apps listed under the project grid. */
export const otherWork = [
  { name: 'YepWego', description: 'Cross-platform React Native app with social login and backend integration.' },
  { name: 'BiodyLife', description: 'Mobile app shipped to iOS and Android.' },
  { name: 'Digital marketing platform', description: 'Angular 5 + Node.js with Angular Universal SSR for SEO (XeConcepts).' },
];

/* ───────────────────────────── Achievements ────────────────────────────── */

export const achievements: Achievement[] = [
  {
    icon: 'git-merge',
    title: 'Express.js → NestJS migration',
    description:
      'Led the backend migration of Comtrexx Control Center into modular, maintainable and extensible NestJS services.',
  },
  {
    icon: 'rocket',
    title: 'CI/CD & containerized delivery',
    description:
      'Built pipelines with automated testing and Docker-based deployment at CASE; earlier set up Docker, Portainer and GitLab CI/CD for DIP.',
  },
  {
    icon: 'repeat',
    title: 'PBX configuration migration',
    description:
      'Designed the CTX Migration Tool: XML transformation and PBX-specific encoding with strict validation to preserve every critical setting.',
  },
  {
    icon: 'shield-check',
    title: 'Secure remote connectivity',
    description:
      'Integrated NetBird for WireGuard-based access to customer systems, automating keys, peer groups and access policies via its API.',
  },
  {
    icon: 'radio',
    title: 'Hardware & enterprise integration',
    description:
      'Connected apps to BLE devices, Zebra RFID/barcode readers and SAP over SOAP — with offline-first data handling.',
  },
  {
    icon: 'users',
    title: 'Technical leadership',
    description:
      'Four years leading and mentoring a team: Scrum ceremonies, effort estimation, code reviews and trainee supervision.',
  },
];

/**
 * Optional headline numbers shown above the achievements.
 * Only add figures you can back up in an interview. Empty array = hidden.
 *
 * Older CV versions (April 2026) mentioned "release cycles reduced by ~40%"
 * after CI/CD; the current CV no longer does, so it is not shown. Example:
 *   { value: '~40%', label: 'shorter release cycles after introducing CI/CD' },
 */
export const metrics: { value: string; label: string }[] = [];

/* ──────────────────────── Education & certifications ───────────────────── */

export const education: Education[] = [
  {
    degree: 'Engineering Degree in Computer Science (Software Development)',
    school: 'EPI',
    location: 'Sousse, Tunisia',
    period: '2015 — 2018',
    note: 'Work-study track — working as a web and mobile developer alongside studies from 2016.',
  },
  {
    degree: 'Fundamental Licence in Computer Science',
    school: 'ESSTHS — Higher School of Sciences and Technology',
    location: 'Hammam Sousse, Tunisia',
    period: '2012 — 2015',
  },
];

export const certifications: Certification[] = [
  { name: 'Scrum Master Certified (SMC™)', issuer: 'ScrumStudy', year: '2015' },
];

export const languages: Language[] = [
  { name: 'Arabic', level: 'Native' },
  { name: 'French', level: 'Professional working' },
  { name: 'English', level: 'Professional working' },
];

/* ───────────────────────────── Navigation ──────────────────────────────── */

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

/* ───────────────────────────── Hero visual ─────────────────────────────── */
// Abstract illustration of the kind of systems Azza works on (not a real system).

export const heroDiagram: Diagram = {
  caption: 'Illustration: web and mobile clients, an API layer, databases, integrations and secure access.',
  cols: 3,
  rows: 3,
  nodes: [
    { id: 'web', label: 'Web clients', sub: 'Angular · RxJS', col: 0, row: 0.5 },
    { id: 'mobile', label: 'Mobile apps', sub: 'Ionic · React Native', col: 0, row: 1.5 },
    { id: 'api', label: 'API layer', sub: 'NestJS · Node.js · Go', col: 1, row: 1, kind: 'accent' },
    { id: 'ci', label: 'CI/CD', sub: 'tests · Docker', col: 1, row: 2 },
    { id: 'db', label: 'Databases', sub: 'MySQL · MongoDB', col: 2, row: 0, kind: 'store' },
    { id: 'ext', label: 'Integrations', sub: 'SAP · Stripe · devices', col: 2, row: 1, kind: 'external' },
    { id: 'net', label: 'Secure access', sub: 'NetBird · WireGuard', col: 2, row: 2, kind: 'external' },
  ],
  edges: [
    { from: 'web', to: 'api' },
    { from: 'mobile', to: 'api' },
    { from: 'api', to: 'db' },
    { from: 'api', to: 'ext' },
    { from: 'api', to: 'net', dashed: true },
    { from: 'ci', to: 'api', dashed: true },
  ],
};
