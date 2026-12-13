// Every fact on the site lives here. It comes from the resume
// (public/resume/NgKaiZheng_Resume.pdf) or from the owner directly: the
// resume is trimmed to fit its page, so some details and examples only
// appear here. Presentation hints such as diagram variants or edge lists
// only describe how a fact is drawn.

// BASE_URL keeps the canonical resume path correct under the GitHub Pages
// project subpath (/portfolio/) without hard-coding the deployment root.
export const resumeHref = `${import.meta.env.BASE_URL}resume/NgKaiZheng_Resume.pdf`

export const profile = {
  name: 'Ng Kai Zheng',
  nameLines: ['NG KAI', 'ZHENG'],
  role: 'Full-Stack Software Engineer',
  roles: ['Full-Stack Software Engineer', '.NET + React', 'Azure + LLM Integration'],
  tagline:
    '1 year building enterprise systems on Azure. Core developer of an internal HRMS used by 7,000+ Maybank Group employees, and owner of its recruitment module.',
  location: 'Johor, Malaysia',
  relocation: 'Malaysian citizen, ready to relocate to Singapore',
  email: 'kaizheng.tech@gmail.com',
  phone: '+60 14-6850705',
  phoneHref: 'tel:+60146850705',
  github: 'https://github.com/ngkaizheng',
  githubLabel: 'github.com/ngkaizheng',
  linkedin: 'https://www.linkedin.com/in/kai-zheng-ng-tech',
  linkedinLabel: 'linkedin.com/in/kai-zheng-ng-tech',
}

export const heroStats = [
  { value: 7, suffix: 'K+', decimals: 0, label: 'Internal users' },
  { value: 4, suffix: '', decimals: 0, label: 'Person core team' },
  { value: 8, suffix: '/8', decimals: 0, label: "Dean's List semesters" },
  { value: 4, suffix: '', decimals: 1, label: 'CGPA at UTM' },
]

/* ─── Experience ─────────────────────────────────────────── */

export interface PipelineShowcase {
  type: 'pipeline'
  title: string
  stages: string[]
  description: string
}

export interface CompareShowcase {
  type: 'compare'
  title: string
  before: { label: string; value: string; sublabel: string }
  after: { label: string; value: string; sublabel: string }
  improvement: string
}

export interface ModulesShowcase {
  type: 'modules'
  title: string
  modules: { name: string; scope: string[] }[]
  facts: { label: string; value: string }[]
}

// Stacked layers: the first row feeds every row below it.
export interface TiersShowcase {
  type: 'tiers'
  title: string
  tiers: { name: string; note?: string }[][]
}

export interface AbacShowcase {
  type: 'abac'
  title: string
  inputs: string[]
  policy: string
  decisions: [string, string]
  enforce: string[]
}

// Drawn by the particle swarm itself rather than a DOM diagram.
export interface SceneShowcase {
  type: 'scene'
  scene: 'gateway' | 'observe' | 'talk'
  title: string
  labels: string[]
}

export type Showcase =
  | PipelineShowcase
  | CompareShowcase
  | ModulesShowcase
  | TiersShowcase
  | AbacShowcase
  | SceneShowcase

export interface CaseStudy {
  id: string
  title: string
  subtitle: string
  problem: string
  solution: string
  result: string
  tech: string[]
  metric: string
  metricLabel: string
  showcase: Showcase
}

export const currentRole = {
  company: 'Etiqa Insurance and Takaful (Maybank Group)',
  role: '.NET Developer',
  period: 'Nov 2025 – Present',
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'hrms',
    title: 'Internal HRMS (Full SDLC)',
    subtitle: 'Used by 7,000+ Maybank Group employees',
    problem:
      'The Maybank Group needed an internal HRMS for recruitment, OKR performance and staff management, built by a small team.',
    solution:
      'Delivered the first version as a core developer in a 4-person team, from requirements through deployment and production monitoring.',
    result: 'Now used by 7,000+ employees across the Maybank Group.',
    tech: ['.NET', 'React', 'Azure', 'Full SDLC'],
    metric: '7K+',
    metricLabel: 'internal users',
    showcase: {
      type: 'modules',
      title: 'Platform Modules Delivered',
      modules: [
        { name: 'Recruitment', scope: ['Application', 'Shortlisting', 'Selection'] },
        { name: 'OKR Performance', scope: ['Goals', 'Tracking', 'Reviews'] },
        { name: 'Staff Management', scope: [] },
      ],
      facts: [
        { label: 'Team', value: '4 people' },
        { label: 'Users', value: '7,000+' },
      ],
    },
  },
  {
    id: 'recruitment-module',
    title: 'Recruitment Module',
    subtitle: 'Owned from requirements to deployment',
    problem:
      'Hiring needed to be digitalised, from candidate applications through line-manager shortlisting to recruiter-led selection.',
    solution:
      'Owned the recruitment module end to end: gathered requirements, built it and deployed it, digitalising the full hiring flow.',
    result: 'Presented the module to HR and senior management.',
    tech: ['.NET', 'React', 'Requirements Gathering', 'Stakeholder Demos'],
    metric: 'Owner',
    metricLabel: 'end to end',
    showcase: {
      type: 'pipeline',
      title: 'Digitalised Hiring Flow',
      stages: ['Candidate application', 'Line-manager shortlist', 'Recruiter selection'],
      description: 'One flow in the HRMS, from the candidate applying to the recruiter selecting.',
    },
  },
  {
    id: 'ai-recruitment',
    title: 'AI Candidate Screening',
    subtitle: 'LLM-based screening in the recruitment module',
    problem:
      'Manual candidate screening was time-consuming and inconsistent. Recruiters needed a quick way to assess candidates and spot potential red flags.',
    solution:
      'Integrated LLM-based screening into the recruitment module: match scoring, red-flag detection and résumé summarisation.',
    result: 'Reduced manual review effort for recruiters.',
    tech: ['.NET', 'React', 'LLM Integration'],
    metric: 'LLM',
    metricLabel: 'candidate screening',
    showcase: {
      type: 'pipeline',
      title: 'AI Screening Pipeline',
      stages: ['Résumé', 'LLM analysis', 'Match score', 'Red flags', 'Summary'],
      description: 'One LLM analysis returns a match score, red flags and a summary for each candidate.',
    },
  },
  {
    id: 'design-system',
    title: 'Design System Migration',
    subtitle: 'Shared component library & design tokens',
    problem: 'The HRMS frontend had to move onto a redesigned design system.',
    solution:
      'Migrated the HRMS frontend to the redesigned design system, built on a shared component library and design tokens.',
    result: 'Improved UI consistency and readability across modules.',
    tech: ['React', 'TypeScript', 'Design Tokens', 'Component Library'],
    metric: 'UI',
    metricLabel: 'consistent across modules',
    showcase: {
      type: 'tiers',
      title: 'Design System Layers',
      tiers: [
        [{ name: 'Design tokens' }],
        [{ name: 'Shared component library' }],
        [{ name: 'Recruitment' }, { name: 'OKR performance' }, { name: 'Staff management' }],
      ],
    },
  },
  {
    id: 'mfe-migration',
    title: 'Micro-frontend Migration',
    subtitle: 'Module Federation architecture',
    problem:
      'A monolithic frontend slowed deployment cycles: a change in one module meant regression testing and redeploying the entire application.',
    solution:
      'Led the transition to a micro-frontend (MFE) architecture using Module Federation. Each module is built and deployed on its own.',
    result: 'Each module releases independently, with zero downtime for unaffected modules.',
    tech: ['React', 'Module Federation', 'TypeScript'],
    metric: 'Zero',
    metricLabel: 'downtime for unaffected modules',
    showcase: {
      type: 'compare',
      title: 'Deployment Model Transformation',
      before: { label: 'Monolith', value: 'Coordinated', sublabel: 'All modules release together' },
      after: { label: 'MFE', value: 'Independent', sublabel: 'Each module deploys anytime' },
      improvement: 'Independent deploys',
    },
  },
  {
    id: 'microservices',
    title: 'Backend Microservices',
    subtitle: '.NET 8 / .NET 10 on Clean Architecture',
    problem: 'Backend services needed asynchronous messaging, secure secret handling, caching and rate limiting.',
    solution:
      'Developed backend microservices on .NET 8 / .NET 10 using Clean Architecture, with Azure Service Bus for asynchronous messaging, Azure Key Vault for secrets management, and caching and rate limiting.',
    result: 'Services message each other asynchronously, and secrets are managed in Key Vault.',
    tech: ['.NET 10', 'Clean Architecture', 'Azure Service Bus', 'Azure Key Vault'],
    metric: 'Async',
    metricLabel: 'Service Bus messaging',
    showcase: {
      type: 'tiers',
      title: 'Service Building Blocks',
      tiers: [
        [{ name: '.NET microservices', note: 'Clean Architecture' }],
        [
          { name: 'Service Bus', note: 'async messaging' },
          { name: 'Key Vault', note: 'secrets' },
          { name: 'Caching' },
          { name: 'Rate limiting' },
        ],
      ],
    },
  },
  {
    id: 'auth',
    title: 'Granular Authorization',
    subtitle: 'Secure APIs with least-privilege access',
    problem: 'Role checks alone were too coarse: access also depends on who owns the resource.',
    solution:
      'Implemented secure API authentication and least-privilege access control in .NET: RBAC, policy-based authorization and resource-level ownership checks. The API returns capability DTOs, so the React UI shows only what the user is allowed to do.',
    result: 'One permission model, decided in the .NET API and reflected in the React UI.',
    tech: ['.NET', 'React', 'RBAC', 'Policy-based Authorization', 'Least Privilege', 'JWT'],
    metric: 'RBAC',
    metricLabel: '+ policy-based authorization',
    showcase: {
      type: 'abac',
      title: 'Policy-Based Decisions',
      inputs: ['User role', 'Action', 'Resource', 'Resource owner'],
      policy: 'Auth policy',
      decisions: ['Permit', 'Deny'],
      enforce: ['React UI', '.NET API'],
    },
  },
  {
    id: 'api-gateway',
    title: 'API Gateway',
    subtitle: '.NET-based reverse proxy',
    problem: 'Incoming requests needed a single, controlled entry point.',
    solution:
      'Built a .NET-based gateway repository that handles routing, token-bucket rate limiting, and TLS termination.',
    result: 'Routing, rate limiting, and TLS termination are centralized in one .NET gateway.',
    tech: ['.NET', 'Reverse Proxy', 'Rate Limiting', 'TLS'],
    metric: 'TLS',
    metricLabel: 'termination',
    showcase: {
      type: 'scene',
      scene: 'gateway',
      title: 'Gateway Traffic Flow',
      labels: ['Token-bucket rate limiting', 'TLS termination', 'Routing'],
    },
  },
  {
    id: 'observability',
    title: 'Observability',
    subtitle: 'Azure Monitor (Application Insights)',
    problem: 'Production issues had to be detected and diagnosed quickly.',
    solution: 'Set up Azure Monitor (Application Insights) logging, alerting and distributed tracing.',
    result: 'Logs, alerts and request traces in one place for production diagnostics.',
    tech: ['Azure Monitor', 'Application Insights', 'Distributed Tracing', 'Alerting'],
    metric: 'Traces',
    metricLabel: 'logs · alerts · tracing',
    showcase: {
      type: 'scene',
      scene: 'observe',
      title: 'Production Diagnostics',
      labels: ['Alerting', 'Centralized logging', 'Distributed tracing'],
    },
  },
  {
    id: 'domain-design',
    title: 'Tech & Business Analysis',
    subtitle: 'Domain design with the Customer Data Hub team',
    problem: 'Employee data needed a single source of truth.',
    solution: 'Collaborated with the Customer Data Hub team to define domain boundaries and ERDs.',
    result: 'Established a single source of truth for employee data.',
    tech: ['Domain-Driven Design', 'ERD', 'System Design'],
    metric: '1',
    metricLabel: 'source of truth',
    showcase: {
      type: 'scene',
      scene: 'talk',
      title: 'Domain Design Session',
      labels: ['Customer Data Hub team', 'Domain boundaries & ERDs', 'Single source of truth'],
    },
  },
  {
    id: 'copilot-docs',
    title: 'AI-Assisted Delivery',
    subtitle: 'Shared docs repo for GitHub Copilot agents',
    problem: 'AI-assisted changes needed to stay consistent with designs the team had already agreed on.',
    solution:
      'Championed a shared docs repository of architecture decision records (ADRs) and feature logic that GitHub Copilot agents read before each task.',
    result: 'AI-assisted changes stay consistent with agreed designs.',
    tech: ['GitHub Copilot', 'ADRs', 'Spec-Driven Development'],
    metric: 'ADRs',
    metricLabel: 'read before each task',
    showcase: {
      type: 'pipeline',
      title: 'Context Before Code',
      stages: ['Shared docs repo', 'ADRs + feature logic', 'Copilot agent', 'Consistent change'],
      description: 'Agents read the agreed designs before they write any code.',
    },
  },
]

export const internship = {
  role: 'Game Developer Intern',
  company: 'AIO Synergy Sdn Bhd',
  period: 'Jun 2024 – Feb 2025',
  points: [
    'Built server-integrated game features in TypeScript, writing reusable, optimized code for game mechanics.',
    'Led backend integration for a Scratch Card game, implementing REST API calls for secure data handling, user progress tracking, and client-server communication through to a successful deployment.',
    'Collaborated in an Agile team using Git for version control, from debugging through testing and deployment.',
  ],
}

/* ─── Projects ───────────────────────────────────────────── */

export interface ArchNode {
  id: string
  label: string
  x: number
  y: number
}

export interface Project {
  id: string
  name: string
  tagline: string
  year: string
  tech: string[]
  summary: string
  details: string[]
  nodes: ArchNode[]
  edges: [string, string][]
}

// Node coordinates are in a 400 x 320 diagram space.
export const projects: Project[] = [
  {
    id: 'pet-appointment',
    name: 'Pet Appointment System',
    tagline: 'Full-Stack Cloud-Native Web App',
    year: '2025',
    tech: ['C#', '.NET', 'SQL Server', 'React', 'Azure'],
    summary:
      'A full-stack pet appointment management system built on Clean Architecture and deployed to Azure App Service.',
    details: [
      'Implemented secure authentication and authorization using JWT and OAuth 2.0 (Google).',
      'Designed optimized SQL Server schemas with triggers to enforce business rules.',
      'Wrote comprehensive unit tests.',
      'Automated appointment reminders using Quartz.NET scheduling with WhatsApp API integration.',
      'Deployed to Azure App Service.',
    ],
    nodes: [
      { id: 'web', label: 'React Frontend', x: 200, y: 34 },
      { id: 'api', label: '.NET Web API', x: 200, y: 104 },
      { id: 'app', label: 'Clean Architecture', x: 104, y: 178 },
      { id: 'orm', label: 'EF Core + Dapper', x: 296, y: 178 },
      { id: 'sql', label: 'SQL Server', x: 296, y: 254 },
      { id: 'quartz', label: 'Quartz.NET', x: 104, y: 254 },
      { id: 'wa', label: 'WhatsApp API', x: 200, y: 298 },
    ],
    edges: [
      ['web', 'api'],
      ['api', 'app'],
      ['app', 'orm'],
      ['orm', 'sql'],
      ['quartz', 'sql'],
      ['quartz', 'wa'],
    ],
  },
  {
    id: 'rag-chat',
    name: 'AI-Powered RAG Chat Demo',
    tagline: 'Retrieval-Augmented Generation',
    year: '2025',
    tech: ['.NET', 'Azure AI Services', 'RAG'],
    summary:
      'A .NET Web API implementing RAG using Azure AI services to answer queries contextually from a custom blog-post corpus.',
    details: [
      'Built a .NET Web API that processes user queries through Azure AI embeddings.',
      'Implemented retrieval-augmented generation to ground responses in a custom blog-post corpus.',
      'Used Azure AI chat orchestration to manage context and generate answers.',
    ],
    nodes: [
      { id: 'q', label: 'User Query', x: 200, y: 30 },
      { id: 'api', label: '.NET API', x: 200, y: 92 },
      { id: 'emb', label: 'Azure AI Embeddings', x: 104, y: 160 },
      { id: 'corpus', label: 'Blog-Post Corpus', x: 296, y: 160 },
      { id: 'chat', label: 'Chat Orchestration', x: 200, y: 228 },
      { id: 'res', label: 'Response', x: 200, y: 292 },
    ],
    edges: [
      ['q', 'api'],
      ['api', 'emb'],
      ['emb', 'corpus'],
      ['corpus', 'chat'],
      ['api', 'chat'],
      ['chat', 'res'],
    ],
  },
  {
    id: 'blockchain-game',
    name: 'Blockchain Multiplayer Game',
    tagline: 'Final Year Project',
    year: '2025',
    tech: ['Unity', 'Azure PlayFab', 'ThirdWeb', 'Polygon', 'Photon Fusion'],
    summary:
      'A multiplayer game with blockchain-verified NFT ownership, authoritative server networking, and scalable backend services.',
    details: [
      'Architected a scalable backend using Azure PlayFab for player data, authentication, and server-side logic.',
      'Integrated ThirdWeb smart contracts on Polygon, with secure server-side routines for NFT ownership verification and transactions.',
      'Used Photon Fusion for authoritative server networking with state synchronization.',
    ],
    nodes: [
      { id: 'unity', label: 'Unity Client', x: 150, y: 42 },
      { id: 'photon', label: 'Photon Fusion Server', x: 318, y: 42 },
      { id: 'playfab', label: 'Azure PlayFab', x: 110, y: 156 },
      { id: 'tw', label: 'ThirdWeb / Polygon', x: 290, y: 156 },
      { id: 'data', label: 'Player Data', x: 110, y: 270 },
      { id: 'nft', label: 'NFT Verification', x: 290, y: 270 },
    ],
    edges: [
      ['unity', 'photon'],
      ['unity', 'playfab'],
      ['playfab', 'tw'],
      ['playfab', 'data'],
      ['tw', 'nft'],
    ],
  },
]

/* ─── Skills & education ─────────────────────────────────── */

export const skillCategories: { name: string; skills: string[] }[] = [
  { name: 'Languages', skills: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'C++', 'Java'] },
  {
    name: 'Backend',
    skills: ['.NET 8 / .NET 10', 'ASP.NET Core', 'EF Core', 'Dapper', 'SQL Server', 'REST APIs', 'Microservices', 'Quartz.NET'],
  },
  {
    name: 'Frontend',
    skills: ['React', 'Micro-frontends (MFE)', 'Module Federation', 'Design Systems', 'Redux', 'Zustand', 'Tailwind CSS'],
  },
  {
    name: 'AI & LLM',
    skills: ['GitHub Copilot', 'Claude Code', 'LLM Integration', 'RAG', 'Azure AI Services', 'Spec-Driven Development'],
  },
  {
    name: 'Architecture & Practices',
    skills: ['Clean Architecture', 'DDD', 'ADRs', 'Result Pattern', 'Agile / Scrum', 'Unit Testing', 'SIT / UAT', 'Secure SDLC'],
  },
  {
    name: 'Security',
    skills: ['RBAC', 'Policy-based Authorization', 'Least-privilege Access', 'Secrets Management', 'OAuth 2.0', 'JWT'],
  },
  {
    name: 'Cloud & DevOps',
    skills: [
      'Azure App Service',
      'Azure Service Bus',
      'Azure Key Vault',
      'Azure Monitor / Application Insights',
      'Azure Storage',
      'Docker',
      'Git',
      'Jira',
    ],
  },
]

export const marqueeWords = [
  '.NET',
  'React',
  'TypeScript',
  'Azure',
  'LLM Integration',
  'Clean Architecture',
  'DDD',
  'Micro-frontends',
  'Design Systems',
  'RAG',
]

export const education = {
  degree: 'Bachelor of Computer Science (Graphics and Multimedia Software)',
  school: 'Universiti Teknologi Malaysia',
  period: 'Oct 2021 – Jul 2025',
  cgpa: '4.0',
  award: "Dean's List",
  awardDetail: 'All Semesters (1–8)',
  semesters: 8,
}

/* ─── /now and /uses pages ───────────────────────────────── */

// Items marked `todo` are placeholders for the owner to fill in. They show
// (flagged) in `npm run dev` only and are left out of production builds.
export interface InfoItem {
  label: string
  text: string
  todo?: boolean
}

export interface InfoPageContent {
  title: string
  intro: string
  updated: string
  sections: { title: string; items: InfoItem[] }[]
}

export const nowPage: InfoPageContent = {
  title: 'Now',
  intro: 'What I am focused on at the moment.',
  updated: 'Dec 2026',
  sections: [
    {
      title: 'Work',
      items: [{ label: currentRole.company, text: `${currentRole.role}, ${currentRole.period}.` }],
    },
    {
      title: 'Next',
      items: [{ label: 'Singapore', text: `Open to software engineering roles in Singapore. ${profile.relocation}.` }],
    },
    {
      title: 'Learning',
      items: [
        {
          label: 'RAG',
          text: 'RAG in practice: retrieval, reranking and evals that show whether a change actually helps.',
        },
      ],
    },
    {
      title: 'Building',
      items: [
        { label: 'RAGLens', text: 'A RAG demo that visualizes each step of the pipeline.' },
        { label: 'Indie game', text: 'A roguelike for Steam, prototyped on the web first, with Unity next.' },
      ],
    },
  ],
}

export const usesPage: InfoPageContent = {
  title: 'Uses',
  intro: 'The stack I build with, and how I work with AI.',
  updated: 'Dec 2026',
  sections: [
    {
      title: 'Stack',
      items: skillCategories.map((c) => ({ label: c.name, text: c.skills.join(', ') })),
    },
    {
      title: 'Workflow',
      items: [
        {
          label: 'Spec-driven, AI-assisted',
          text: 'OpenSpec + Obsidian keep requirements and coding standards up to date, so context carries across sessions.',
        },
        {
          label: 'Docs before code',
          text: 'ADRs and feature logic live in a shared docs repo that GitHub Copilot agents read before each task.',
        },
      ],
    },
    {
      title: 'Setup',
      items: [
        { label: 'Editor / IDE', text: 'TODO', todo: true },
        { label: 'Terminal', text: 'TODO', todo: true },
        { label: 'Machine', text: 'TODO', todo: true },
        { label: 'AI tools', text: 'GitHub Copilot, Claude Code' },
      ],
    },
  ],
}
