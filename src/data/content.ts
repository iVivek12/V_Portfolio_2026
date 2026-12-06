// Single source of truth — every fact below is taken from Vivek_Palaparthy_Resume_2026.pdf.
// Edit here to update the site.

export const profile = {
  name: 'Vivek Palaparthy',
  first: 'VIVEK',
  last: 'PALAPARTHY',
  role: 'Associate Software Engineer',
  disciplines: ['DevOps', 'Cloud Engineering', 'AI & Automation'],
  tagline: 'Building the bridge between code, automation and production.',
  motto: 'From Code to Cloud. From Build to Production.',
  location: 'Visakhapatnam, India',
  email: 'vivekpalaparthy1246@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vivek-palaparthy-63927b448/',
  github: 'https://github.com/iVivek12',
  githubHandle: 'iVivek12',
  resume: '/Vivek_Palaparthy_Resume_2026.pdf',
  photo: '/assets/vivek.png',
}

export const sections = [
  { id: 'home', label: 'Home', env: 'SYSTEM INIT' },
  { id: 'about', label: 'About', env: 'ENGINEERING WORLD' },
  { id: 'pipeline', label: 'DevOps', env: 'CI/CD PIPELINE' },
  { id: 'infra', label: 'Infra', env: 'INFRASTRUCTURE LAB' },
  { id: 'cloud', label: 'Cloud', env: 'CLOUD ENVIRONMENT' },
  { id: 'experience', label: 'Experience', env: 'ENTERPRISE OPS' },
  { id: 'projects', label: 'Projects', env: 'AI ENGINEERING LAB' },
  { id: 'skills', label: 'Skills', env: 'TECH ECOSYSTEM' },
  { id: 'credentials', label: 'Credentials', env: 'CREDENTIAL VAULT' },
  { id: 'contact', label: 'Contact', env: 'NEXT BUILD' },
] as const

export type SectionId = (typeof sections)[number]['id']

export const highlights = [
  { k: 'Jun 2025', v: 'Associate Software Engineer, Infinite Computer Solutions' },
  { k: '4', v: 'Enterprise Avaya products deployed & released — CM, SMGR, SM, AES' },
  { k: '2', v: 'Teams: Build & Critical Solutions · Release Management' },
  { k: '8.63', v: 'B.Tech CSE GPA (out of 10), ANITS — April 2025' },
]

export const lifecycle = [
  { id: 'dev', label: 'Development', note: 'React · TypeScript · Python · FastAPI' },
  { id: 'build', label: 'Build', note: 'Jenkins pipelines · build management' },
  { id: 'test', label: 'Testing', note: 'Release validation · version checks' },
  { id: 'deploy', label: 'Deployment', note: 'Automated deployments · patching' },
  { id: 'prod', label: 'Production', note: 'Maintenance · troubleshooting' },
]

export const pipelineStages = [
  {
    id: 'code', name: 'CODE', tool: 'VS Code · React · Python',
    desc: 'Application code written across React.js, TypeScript and FastAPI services.',
  },
  {
    id: 'scm', name: 'SOURCE CONTROL', tool: 'Git · GitHub',
    desc: 'Changes versioned and pushed — the trigger for every automated build.',
  },
  {
    id: 'build', name: 'BUILD', tool: 'Jenkins',
    desc: 'Jenkins-based pipelines streamline build and integration workflows.',
  },
  {
    id: 'test', name: 'TEST', tool: 'Validation',
    desc: 'Release validation and version verification before anything ships.',
  },
  {
    id: 'package', name: 'PACKAGE', tool: 'Docker',
    desc: 'Workloads containerised for consistent, repeatable environments.',
  },
  {
    id: 'deploy', name: 'DEPLOY', tool: 'Kubernetes · Shell',
    desc: 'Automated deployments, patches and version upgrades across client environments.',
  },
  {
    id: 'prod', name: 'PRODUCTION', tool: 'Linux · Monitoring',
    desc: 'Maintenance releases, incident troubleshooting and operational stability.',
  },
]

export type InfraNode = {
  id: string
  layer: string
  name: string
  color: string
  summary: string
  points: string[]
}

export const infraLayers: { id: string; title: string; color: string; nodes: InfraNode[] }[] = [
  {
    id: 'containers', title: 'Containerization', color: '#22d3ee',
    nodes: [
      {
        id: 'docker', layer: 'Containerization', name: 'Docker', color: '#22d3ee',
        summary: 'Used in day-to-day troubleshooting of build failures and environment incidents.',
        points: ['Troubleshot deployment & environment issues with Docker', 'Containerization listed among core infra skills'],
      },
      {
        id: 'compose', layer: 'Containerization', name: 'Docker Compose', color: '#22d3ee',
        summary: 'Multi-container setups for local and project environments.',
        points: ['Listed in tools & platforms', 'Container workflows for repeatable environments'],
      },
    ],
  },
  {
    id: 'orchestration', title: 'Orchestration', color: '#818cf8',
    nodes: [
      {
        id: 'k8s', layer: 'Orchestration', name: 'Kubernetes', color: '#818cf8',
        summary: 'Part of the toolset used to resolve critical build and deployment issues.',
        points: ['Supported reliable product deployments, upgrades & maintenance', 'Container orchestration concepts'],
      },
    ],
  },
  {
    id: 'automation', title: 'Build & Automation', color: '#fbbf24',
    nodes: [
      {
        id: 'jenkins', layer: 'Build & Automation', name: 'Jenkins', color: '#fbbf24',
        summary: 'Managed Jenkins-based CI/CD pipelines for enterprise Avaya products.',
        points: ['Automated deployments for CM, SMGR, SM & AES', 'Streamlined build, integration & release workflows'],
      },
      {
        id: 'shell', layer: 'Build & Automation', name: 'Shell Scripting', color: '#fbbf24',
        summary: 'Linux and shell scripting used to diagnose and fix pipeline and environment problems.',
        points: ['Resolved critical build failures', 'Automated deployment workflows with client teams'],
      },
    ],
  },
  {
    id: 'release', title: 'Release Management', color: '#34d399',
    nodes: [
      {
        id: 'patch', layer: 'Release Management', name: 'Patch & Upgrades', color: '#34d399',
        summary: 'Executed product patching, version upgrades and maintenance releases.',
        points: ['Multiple enterprise client environments', 'Timely patch deployments with minimal disruption'],
      },
      {
        id: 'validate', layer: 'Release Management', name: 'Release Validation', color: '#34d399',
        summary: 'Client environment audits, version verification and upgrade readiness.',
        points: ['Ensured version consistency & product compatibility', 'Deployment stability across customer environments'],
      },
    ],
  },
]

export const avayaProducts = [
  { code: 'CM', name: 'Communication Manager' },
  { code: 'SMGR', name: 'System Manager' },
  { code: 'SM', name: 'Session Manager' },
  { code: 'AES', name: 'Avaya Aura Experience Server' },
]

export const experience = {
  company: 'Infinite Computer Solutions',
  title: 'Associate Software Engineer',
  period: 'June 2025 — Present',
  location: 'Visakhapatnam, India',
  teams: [
    {
      id: 'build',
      name: 'Build & Critical Solutions',
      accent: '#fbbf24',
      tags: ['Jenkins', 'CI/CD', 'Docker', 'Kubernetes', 'Linux', 'Shell'],
      flow: ['Trigger', 'Build', 'Integrate', 'Deploy', 'Stabilise'],
      bullets: [
        'Managed Jenkins-based CI/CD pipelines and automated deployments for enterprise Avaya products across multiple client environments.',
        'Troubleshot and resolved critical build failures, deployment issues and environment incidents using Jenkins, Docker, Kubernetes, Linux and Shell Scripting.',
        'Worked with cross-functional engineering and client teams to automate deployment workflows and resolve production-related issues.',
      ],
    },
    {
      id: 'release',
      name: 'Release Management',
      accent: '#34d399',
      tags: ['Patching', 'Version Upgrades', 'Audits', 'Validation'],
      flow: ['Audit', 'Verify', 'Readiness', 'Patch / Upgrade', 'Validate', 'Maintain'],
      bullets: [
        'Managed end-to-end release activities — product patching, version upgrades and maintenance releases — across enterprise client environments.',
        'Performed client environment audits, product version verification, upgrade readiness assessments and release validation.',
        'Coordinated client-specific release cycles and production maintenance, minimising operational disruption.',
      ],
    },
  ],
}

export const releaseSteps = [
  { name: 'Audit', detail: 'Client environment audit — what is running where.' },
  { name: 'Verify', detail: 'Product version verification across CM, SMGR, SM and AES.' },
  { name: 'Readiness', detail: 'Upgrade readiness assessment and compatibility checks.' },
  { name: 'Patch / Upgrade', detail: 'Patches, version upgrades and maintenance releases applied.' },
  { name: 'Validate', detail: 'Release validation for version consistency and stability.' },
  { name: 'Maintain', detail: 'Production maintenance and release-issue resolution.' },
]

export type Project = {
  id: string
  name: string
  short: string
  date: string
  stack: string[]
  accent: string
  accent2: string
  pitch: string
  features: string[]
  metrics?: { v: string; k: string }[]
  links: { label: string; href: string }[]
  /** Drop a real screenshot at this path to replace the placeholder. */
  screenshot: string
  /** Render a designed concept mock instead of a screenshot. */
  mock?: 'ecommerce'
  /** Honest scope notes shown with the project. */
  notes?: { label: string; value: string; live: boolean }[]
  urlLabel?: string
}

export const projects: Project[] = [
  {
    id: 'cloudpilot',
    name: 'CloudPilot',
    short: 'Cloud infrastructure & DevOps intelligence',
    date: '2026',
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'SQLAlchemy', 'JWT', 'GitHub REST API', 'GitHub Actions', 'Pytest'],
    accent: '#d4a857',
    accent2: '#34d399',
    pitch: 'A full-stack cloud operations workspace that brings CI/CD visibility, infrastructure insight, Kubernetes and container views, observability, incidents, releases, Terraform review and AI-assisted investigation into one app.',
    features: ['GitHub repo & Actions run history', 'AWS-style inventory & cost views', 'Kubernetes nodes, pods & events', 'Incident ack, assign & resolve', 'Terraform plan review (no apply)', 'Release ledger & audit feed'],
    notes: [
      { label: 'GitHub integration', value: 'Real server-side API', live: true },
      { label: 'Auth & projects', value: 'JWT, implemented', live: true },
      { label: 'AWS · K8s · telemetry', value: 'Labelled demo providers', live: false },
    ],
    links: [],
    urlLabel: 'cloudpilot · workspace / overview',
    screenshot: '/assets/projects/cloudpilot.webp',
  },
  {
    id: 'review',
    name: 'AI Engineering Review Assistant',
    short: 'Multi-agent repository analysis',
    date: 'September 2026',
    stack: ['FastAPI', 'React', 'Llama 3', 'Multi-Agent AI'],
    accent: '#a78bfa',
    accent2: '#22d3ee',
    pitch: 'A multi-agent AI platform that reads a GitHub repository and returns architecture, security and cloud-readiness reviews — visualised in a React + FastAPI dashboard.',
    features: ['GitHub repository analysis', 'Architecture review agent', 'Security review agent', 'Cloud-readiness analysis', 'Engineering scores', 'AI-generated reports'],
    links: [{ label: 'GitHub', href: 'https://github.com/iVivek12/ai-engineering-review-assistantt' }],
    screenshot: '/assets/projects/review-assistant.webp',
  },
  {
    id: 'aether',
    name: 'Climate Hazard Observatory',
    short: 'AETHER — climate intelligence',
    date: 'October 2026',
    stack: ['Python', 'FastAPI', 'Vite', 'MongoDB', 'Vercel'],
    accent: '#fb923c',
    accent2: '#38bdf8',
    pitch: 'A full-stack platform analysing historical climate data (1961–present) from ERA5 datasets via Open-Meteo to identify heatwaves, heavy rainfall and dry spells.',
    features: ['Heatwave identification', 'Heavy rainfall analysis', 'Dry spell detection', 'Interactive trend visualisations', 'PDF · CSV · JSON exports', 'API caching & persistence'],
    links: [{ label: 'Live demo', href: 'https://climate-analyzer-aether-9qle-git-main-viveks-projects-8eb2ebf9.vercel.app/' }],
    screenshot: '/assets/projects/aether.webp',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Analytics Platform',
    short: 'Serverless cloud analytics',
    date: 'May 2025',
    stack: ['Serverless', 'Cloud Functions', 'Analytics Dashboard'],
    accent: '#60a5fa',
    accent2: '#34d399',
    pitch: 'Designed the end-to-end user journey for a cloud analytics dashboard, pairing UX-informed data pipeline design with optimised cloud function triggers.',
    features: ['Serverless architecture', 'Cloud function triggers', 'Analytics dashboard', 'Data pipeline design'],
    metrics: [
      { v: '25%', k: 'better data-driven decision accuracy, via UX-informed pipeline design' },
      { v: '35%', k: 'faster analytics response time, via optimised cloud function triggers' },
    ],
    links: [],
    screenshot: '',
    mock: 'ecommerce',
  },
]

export const skillGroups = [
  { id: 'devops', title: 'DevOps & Release', color: '#fbbf24', items: ['Jenkins', 'CI/CD Pipelines', 'Automated Deployments', 'Build Management', 'Release Management', 'Patch Management', 'Version Upgrades', 'Shell Scripting'] },
  { id: 'cloud', title: 'Cloud & Infrastructure', color: '#22d3ee', items: ['Docker', 'Kubernetes', 'Containerization', 'Serverless Architecture', 'Vercel', 'VirtualBox'] },
  { id: 'ai', title: 'AI & Automation', color: '#a78bfa', items: ['LLM Applications', 'Multi-Agent AI', 'Prompt Engineering', 'AI-Assisted Code Analysis', 'Workflow Automation', 'Claude Code'] },
  { id: 'backend', title: 'Backend', color: '#34d399', items: ['Python', 'FastAPI', 'REST APIs', 'Node.js'] },
  { id: 'frontend', title: 'Frontend', color: '#60a5fa', items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Vite'] },
  { id: 'data', title: 'Databases', color: '#f472b6', items: ['MongoDB', 'MySQL'] },
  { id: 'net', title: 'Networking', color: '#94a3b8', items: ['TCP/IP', 'DNS', 'HTTP/HTTPS', 'VPN', 'Firewalls', 'OSI Model'] },
  { id: 'tools', title: 'Tools', color: '#e2e8f0', items: ['Git', 'GitHub', 'Jenkins', 'Docker Compose', 'VS Code'] },
]

export const education = {
  degree: 'Bachelor of Technology — Computer Science Engineering',
  school: 'Anil Neerukonda Institute of Technology and Sciences',
  affiliation: 'Andhra University',
  date: 'April 2025',
  gpa: '8.63',
}

export const certifications = [
  { name: 'OCI Foundation Associate', issuer: 'Oracle', color: '#f87171' },
  { name: 'Python Essentials 1', issuer: 'Cisco Networking Academy', color: '#38bdf8' },
  { name: 'Prompt Engineering for Everyone', issuer: 'IBM Skills Network', color: '#818cf8' },
  { name: 'Fundamentals of AI & ML', issuer: 'AWS Skills Builder', color: '#fbbf24' },
]
