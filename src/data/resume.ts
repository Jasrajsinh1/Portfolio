export interface CareerEntry {
  badge: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface ProjectEntry {
  id: string;
  domain: string;
  title: string;
  impact: string;
  bullets: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  brand: 'JJ.DEV',
  name: 'Jasrajsinh Jethwa',
  status: 'Software Development Engineer @ Zignuts Technolab',
  roles: [
    'BACKEND ARCHITECT',
    'AI & RAG ENGINEER',
    'FINTECH INTEGRATOR',
    'FULL-STACK BUILDER',
  ],
  bio: '2+ years building production Node.js, NestJS & Python/Django backends, multi-tenant platforms, payment webhooks, and LangGraph RAG automation systems.',
  email: 'jasrajsinh123@gmail.com',
  phone: '+91 9106071429',
  location: 'Gandhinagar, Gujarat, India',
  timezone: 'IST',
  linkedin: 'https://www.linkedin.com/in/jasrajsinh-jethwa-64769a269',
  github: 'https://github.com/Jasrajsinh1',
  educationSummary:
    'B.E. in Information Technology · GEC Modasa (2020–2024) · CGPA 7.98/10',
};

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    badge: 'FULL-TIME · ZIGNUTS TECHNOLAB',
    role: 'Software Development Engineer',
    organization: 'Zignuts Technolab · Gandhinagar, Gujarat',
    period: 'FEB 2024 – OCT 2026',
    description:
      'Architecting scalable production backends, multi-tenant SaaS systems, payment pipelines, real-time WebSocket workflows, and AI-powered RAG/LangGraph automation across 5 enterprise client platforms. Collaborating in Agile sprints, leading code reviews, and shipping via Docker & CI/CD.',
    highlights: [
      '70% faster invoicing',
      '35+ multi-tenant orgs',
      '87% Jest coverage',
      '6,000+ payment events/mo',
      '91% RAG accuracy',
    ],
  },
  {
    badge: 'SUMMER INTERNSHIP',
    role: 'Software Development Intern',
    organization: 'Adri IT Solutions · Vadodara, Gujarat',
    period: 'APR – MAY 2023',
    description:
      'Engineered dynamic PHP modules with server-side validation and workflow automation, improving administrative efficiency, code maintainability, and overall user experience.',
    highlights: ['PHP', 'Server-Side Validation', 'Workflow Automation'],
  },
  {
    badge: 'COLLEGE QUALIFICATION',
    role: 'Bachelor of Engineering in Information Technology',
    organization: 'Government Engineering College (GEC), Modasa',
    period: '2020 – 2024',
    description:
      'Completed B.E. in Information Technology with strong foundations in data structures, DBMS, operating systems, computer networks, and full-stack software development.',
    highlights: ['CGPA: 7.98 / 10', 'Information Technology'],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'freightro',
    domain: 'LOGISTICS & MULTI-TENANT SAAS · ZIGNUTS',
    title: 'Freightro — Logistics Management Platform',
    impact:
      '70% faster invoice processing · 35+ tenant organizations · -45% request latency · -60% deployment time',
    bullets: [
      'Engineered invoice automation microservices in NestJS, eliminating a manual invoicing step and cutting processing time by 70%.',
      'Designed multi-tenant architecture & DB schema supporting 35+ tenant organizations with isolated data access on shared infrastructure.',
      'Implemented secure Stripe payment workflows and Redis caching (-45% average request latency).',
      'Containerized backend services with Docker and deployed to GCP via CI/CD pipelines, reducing deployment time by 60%.',
    ],
    stack: ['Node.js', 'NestJS', 'Redis', 'Stripe', 'Docker', 'GCP'],
  },
  {
    id: 'rubato',
    domain: 'HEALTHCARE DATA EXCHANGE · ZIGNUTS',
    title: 'Rubato — Healthcare Integration Platform',
    impact:
      '-40% data transfer errors · -45% latency across 15+ endpoints · 87% Jest coverage · -85% issue detection time',
    bullets: [
      'Spearheaded secure PointClickCare integrations, cutting data transfer errors by 40% for reliable healthcare data exchange.',
      'Optimized MySQL schema design and queries, reducing critical query latency by 45% across 15+ API endpoints.',
      'Designed an automated Jest test suite, increasing code coverage to 87% and reducing production incidents.',
      'Set up centralized error monitoring with Sentry and Slack alerting, cutting issue detection time by 85%.',
    ],
    stack: ['Node.js', 'NestJS', 'MySQL', 'Jest', 'Sentry', 'PointClickCare'],
  },
  {
    id: 'co-tasker',
    domain: 'REAL-TIME COLLABORATION & FINTECH · ZIGNUTS',
    title: 'Co-Tasker — Real-Time Collaboration Platform',
    impact:
      '500+ concurrent WebSocket sessions · 1,500+ transactions/mo · 6,000+ idempotent payment events/mo',
    bullets: [
      'Diagnosed and resolved critical WebSocket synchronization issues across 500+ concurrent sessions.',
      'Integrated Apple Pay, PayPal, and gateways via Mangopay, supporting 1,500+ transactions/month.',
      'Built idempotent webhook processing and full transaction lifecycle management (authorize, capture, refund) for 6,000+ payment events/month.',
    ],
    stack: ['Node.js', 'Sails.js', 'WebSockets', 'Mangopay', 'Apple Pay', 'PayPal'],
  },
  {
    id: 'ai-semantic-search',
    domain: 'GENAI, VECTOR SEARCH & AGENTS · ZIGNUTS',
    title: 'AI-Powered Semantic Search & Automation',
    impact:
      '+35% search relevance · -50% query latency · -60% manual ops across 5+ workflows · 91% task accuracy',
    bullets: [
      'Built a NestJS semantic search backend combining pgvector embeddings, hybrid lexical search, and Redis caching (+35% relevance, -50% latency).',
      'Architected RAG pipelines and multi-agent workflows with LangChain & LangGraph, automating 5+ multi-step workflows and cutting manual time by 60%.',
      'Integrated OpenAI models for intent-aware responses, achieving 91% task accuracy across 200+ evaluated queries.',
    ],
    stack: ['NestJS', 'pgvector', 'Redis', 'LangChain', 'LangGraph', 'OpenAI'],
  },
  {
    id: 'label',
    domain: 'MUSIC FINTECH & ANALYTICS · ZIGNUTS',
    title: 'Label — Music Industry Platform',
    impact:
      '20 hours saved weekly · 55% faster dashboards for 150+ users across 20+ teams',
    bullets: [
      'Built secure JWT authentication and granular RBAC across 6 distinct roles and 3 integrated services.',
      'Connected Meta Ads Manager, QuickBooks, and Plaid APIs for unified marketing and financial reporting, saving 20 hours weekly.',
      'Optimized PostgreSQL queries and indexing, cutting dashboard and report response time by 55% for 150+ users across 20+ teams.',
    ],
    stack: ['Python', 'Django', 'PostgreSQL', 'AWS', 'Plaid', 'QuickBooks'],
  },
  {
    id: 'wordle-clone',
    domain: 'FULL-STACK CONSUMER APP · PERSONAL',
    title: 'Wordle Clone — Full-Stack Word Game',
    impact:
      '12,000+ validated dictionary words · 70% less duplicated state logic · Persistent stats & guest mode',
    bullets: [
      'Built a full-stack Wordle application using Next.js 14 and Django REST Framework with JWT authentication, persistent game statistics, and guest play support.',
      'Implemented a two-pass letter-evaluation algorithm and external dictionary validation supporting 12,000+ validated words with graceful fallback handling.',
      'Designed a reusable React hook encapsulating game state, turn management, keyboard tracking, and async validation, cutting duplicated state logic by 70%.',
    ],
    stack: ['Next.js 14', 'React', 'Django REST Framework', 'PostgreSQL', 'JWT'],
  },
  {
    id: '3d-developer-portfolio',
    domain: 'INTERACTIVE 3D WEB & SHADERS · PERSONAL',
    title: 'Interactive 3D Developer Portfolio',
    impact:
      'Real-time 60 FPS WebGL 3D mascot with custom GLSL hand-wave & beckon shader, scroll-driven timeline, and 100% static Next.js build',
    bullets: [
      'Built an interactive 3D hero scene in Next.js 14 and React Three Fiber featuring a Tripo3D character grounded on a glowing neon pedestal with 360° OrbitControls.',
      'Authored a custom GLSL vertex shader (onBeforeCompile) driving rigid multi-axis hand animations (side-to-side Hi wave reverting smoothly from a Y–Z Follow-Me beckon on scroll).',
      'Implemented a scroll-synchronized career timeline, bidirectional swipeable project showcase, and CI/CD linting & build pipeline.',
    ],
    stack: ['Next.js 14', 'React Three Fiber', 'Three.js', 'GLSL', 'TypeScript', 'Tailwind CSS'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages & Backend',
    items: [
      'TypeScript',
      'JavaScript (ES6+)',
      'Python',
      'SQL',
      'PHP',
      'Node.js',
      'NestJS',
      'Express.js',
      'Sails.js',
      'Django / DRF',
      'Microservices',
      'WebSockets',
      'JWT / RBAC',
    ],
  },
  {
    title: 'Databases & Caching',
    items: [
      'PostgreSQL',
      'pgvector',
      'MySQL',
      'MongoDB',
      'Redis',
      'Schema Design',
      'Indexing',
      'Query Optimization',
    ],
  },
  {
    title: 'AI & Search Orchestration',
    items: [
      'LangChain',
      'LangGraph',
      'OpenAI',
      'RAG Pipelines',
      'Semantic Search',
      'Vector Embeddings',
      'AI Agents',
    ],
  },
  {
    title: 'Payments & 3rd-Party APIs',
    items: [
      'Stripe',
      'Mangopay',
      'PayPal',
      'Apple Pay',
      'Plaid',
      'QuickBooks',
      'Meta Ads API',
      'PointClickCare',
    ],
  },
  {
    title: 'Cloud, DevOps & Testing',
    items: [
      'Docker',
      'CI/CD Pipelines',
      'AWS',
      'GCP',
      'Jest',
      'Mocha / Chai',
      'Sentry',
      'Postman',
      'Git / GitHub',
    ],
  },
  {
    title: 'Frontend & Additional Skills',
    items: [
      'React',
      'Next.js 14',
      'HTML5',
      'CSS3',
      'English',
      'Hindi',
      'Gujarati',
      'German (Beginner)',
    ],
  },
];

export const INTERESTS: { label: string; icon: string; subtitle: string }[] = [
  { label: 'Football', icon: '⚽', subtitle: 'Teamwork & strategy on the pitch' },
  { label: 'Swimming', icon: '🏊', subtitle: 'Endurance, focus & reset' },
  { label: 'Reading', icon: '📚', subtitle: 'Engineering, tech & continuous learning' },
  { label: 'Travelling', icon: '✈️', subtitle: 'Exploring new places & cultures' },
];
