/* ============================================================
   PORTFOLIO DATA — KANNAN THANGAVEL
   Single source of truth for all content across the site.
   ============================================================ */

export const PERSONAL = {
  name: 'Kannan Thangavel',
  role: 'UI/UX & Product Designer',
  location: 'Tamil Nadu, India',
  email: 'kannanthangavel.work@gmail.com',
  phone: '+91 95146 98072',
  linkedin: 'linkedin.com/in/kannanthangavel22',
  behance: 'behance.net/kannanvel',
  availability: 'Open to full-time opportunities',
};

export const TIMELINE = [
  {
    id: 'san-tech',
    period: 'July 8, 2025 — Present',
    role: 'UI/UX & Product Designer',
    org: 'SAN Technovation Pvt. Ltd.',
    type: 'work',
    current: true,
    summary:
      'Joined as the product designer responsible for CareerConnect AI, a recruitment platform built from the ground up. Work spans UX architecture, ATS flow design, dashboard systems, developer collaboration, and UI/UX mentorship.',
    highlights: [
      'Lead product design for CareerConnect AI recruitment platform',
      'Designed end-to-end ATS workflows and candidate onboarding experiences',
      'Collaborated directly with developers through implementation and testing',
      'Mentored junior team members on design principles and product thinking',
      'Handled client requirement discussions and translated business goals into UX decisions',
    ],
  },
  {
    id: 'certifications',
    period: '2023 — 2026',
    role: 'Continuous Learning & Certification',
    org: 'Fortune Innovatives / IBM / Accenture',
    type: 'learning',
    current: false,
    summary:
      'After deciding to transition into product design, completed a structured UI/UX course at Fortune Innovatives in January 2024, then continued with IBM SkillsBuild and Accenture UX programs to strengthen the foundation.',
    highlights: [
      'UI/UX Designer Certification — Fortune Innovatives (Jan 2024)',
      'UX Design Fundamentals — IBM SkillsBuild (Mar 2026)',
      'Digital Skills: User Experience — Accenture + FutureLearn',
    ],
  },
  {
    id: 'udhayam',
    period: '2020 — 2023',
    role: 'Store Operations Manager',
    org: 'Udhayam Agencies',
    type: 'work',
    current: false,
    summary:
      'Started as a salesman after completing BBA and grew into managing full store operations — staff coordination, customer handling, accounts, and day-to-day workflow management. This period built a strong understanding of how real businesses operate, which directly shapes design thinking today.',
    highlights: [
      'Promoted from salesman to full operations manager',
      'Managed staff coordination, customer relationships, and accounts',
      'Developed interest in digital products and UX during this period',
      'Understood real customer behavior and operational decision-making',
    ],
  },
  {
    id: 'bba',
    period: '2017 — 2020',
    role: 'Bachelor of Business Administration',
    org: 'Anbu Arts & Science College, Periyar University',
    type: 'education',
    current: false,
    summary:
      'Built a foundation in business strategy, operations, and management — an education that turned out to be genuinely useful when making product and UX decisions later.',
    highlights: [
      'Business strategy and organizational management',
      'Customer behavior and market analysis',
      'Operational systems and stakeholder communication',
    ],
  },
];

export const SKILLS = {
  ux: [
    'User Research',
    'User Flow Mapping',
    'Information Architecture',
    'UX Strategy',
    'Wireframing',
    'Interaction Design',
    'Usability Testing',
    'ATS Flow Optimization',
    'Onboarding Systems',
    'Design Thinking',
  ],
  ui: [
    'Dashboard Design',
    'SaaS UI',
    'Typography Systems',
    'Design Systems',
    'Accessibility',
    'Responsive Design',
    'Mobile-first Design',
    'Component Architecture',
    'Visual Hierarchy',
    'Micro-interactions',
  ],
  tools: [
    'Figma',
    'Adobe XD',
    'Photoshop',
    'Illustrator',
    'Framer',
    'Webflow',
    'Miro',
    'Notion',
    'Canva',
    'DaVinci Resolve',
    'Relume',
    'Visily',
  ],
  frontend: ['HTML', 'CSS', 'Responsive Layout Systems'],
  product: [
    'MVP Prioritization',
    'Business-aware UX',
    'Stakeholder Management',
    'Developer Collaboration',
    'Cross-functional Thinking',
  ],
};

export const CERTIFICATIONS = [
  {
    id: 'fortune',
    title: 'UI/UX Designer Certification',
    issuer: 'Fortune Innovatives',
    badge: 'ISO Certified',
    date: 'Completed January 2024',
    skills: ['UI Design', 'UX Design', 'Wireframing', 'Responsive Design', 'User Research', 'Design Systems'],
  },
  {
    id: 'ibm',
    title: 'User Experience Design Fundamentals',
    issuer: 'IBM SkillsBuild',
    badge: 'IBM Certified',
    date: 'Issued March 17, 2026',
    skills: ['UX Fundamentals', 'User-centered Design', 'UX Strategy', 'Usability Principles', 'Product UX Thinking'],
  },
  {
    id: 'accenture',
    title: 'Digital Skills: User Experience',
    issuer: 'Accenture + FutureLearn',
    badge: 'Verified',
    date: '2024',
    skills: ['UX Research', 'Interaction Design', 'Prototype Testing', 'Digital Product Thinking'],
  },
];

export const PROJECTS = [
  {
    id: 'careerconnect',
    title: 'CareerConnect AI',
    tagline: 'Designing a scalable recruitment platform for modern hiring workflows.',
    tags: ['SaaS Platform', 'Recruitment', 'ATS', 'Dashboard UX', 'Onboarding'],
    role: 'Product Designer',
    timeline: '2025 — Present',
    company: 'SAN Technovation',
    featured: true,
    href: '/case-study',
    color: '#7C5CFF',
  },
  {
    id: 'san-website',
    title: 'SAN Technovation Website',
    tagline: 'Modernizing a training institutes digital presence through structured UX.',
    tags: ['Web Design', 'UX', 'Responsive'],
    role: 'UI/UX Designer',
    timeline: '2025',
    featured: false,
    href: '/projects',
  },
  {
    id: 'vpls',
    title: 'VPLS Website',
    tagline: 'Conversion-oriented corporate web experience with clear information hierarchy.',
    tags: ['Corporate', 'Conversion UX', 'IA'],
    role: 'UI/UX Designer',
    timeline: '2025',
    featured: false,
    href: '/projects',
  },
  {
    id: 'motor',
    title: 'Motor Starting Mobile App',
    tagline: 'Simplifying industrial motor control with mobile-first interaction design.',
    tags: ['Mobile UX', 'Industrial', 'Interaction Design'],
    role: 'UI/UX Designer',
    timeline: '2025',
    featured: false,
    href: '/projects',
  },
];

export const PHILOSOPHY = [
  {
    num: '01',
    category: 'Research First',
    title: 'Start with real understanding.',
    body: 'Design begins by genuinely understanding how people interact with a product — their mental models, friction points, and actual goals — before a single screen gets drafted.',
  },
  {
    num: '02',
    category: 'Friction Reduction',
    title: 'Remove, then refine.',
    body: 'Every unnecessary step, label, or visual element is a tax on the user. The best interfaces feel effortless — where complexity is managed behind the scenes, not dumped onto the screen.',
  },
  {
    num: '03',
    category: 'System Thinking',
    title: 'Design for tomorrow too.',
    body: 'Components and patterns are designed not just for the current sprint, but for the product\'s next phase of growth. Scalability is a design decision, not an engineering afterthought.',
  },
  {
    num: '04',
    category: 'Implementation Reality',
    title: 'Balance ideals with feasibility.',
    body: 'The best design decision is one that can actually be built. Real product design means preserving UX quality while working honestly within engineering constraints.',
  },
  {
    num: '05',
    category: 'Business Awareness',
    title: 'UX that earns its place.',
    body: 'Every design decision should be defensible from both a user and a business perspective. UX clarity and business goals are natural partners — not competing forces.',
  },
  {
    num: '06',
    category: 'Collaboration',
    title: 'Design is a team sport.',
    body: 'The strongest product outcomes come from close collaboration with developers, stakeholders, and users — openly, early, and often throughout the process.',
  },
];

export const CASE_STUDY = {
  title: 'Designing a Scalable Recruitment Platform for Modern Hiring',
  subtitle:
    'CareerConnect AI is a recruitment and hiring platform built to simplify candidate onboarding, ATS workflows, and employer-side hiring operations — designed at SAN Technovation to solve real fragmentation problems in modern talent acquisition.',
  role: 'Product Designer',
  timeline: '2025 — Present',
  company: 'SAN Technovation Pvt. Ltd.',
  platform: 'Web SaaS, Responsive',
  problem: {
    heading: 'Why recruitment platforms break at scale',
    body: [
      'Recruitment workflows fragment as products grow. Candidates face unclear onboarding with no visible progress. Recruiters navigate dashboards that bury actionable information under layers of data. Hiring teams lose track of where candidates actually stand.',
      'The result: high drop-off during candidate signup, recruiter frustration with cluttered ATS views, and a platform that creates friction rather than removing it.',
    ],
    painPoints: [
      {
        icon: '🔄',
        title: 'Fragmented onboarding',
        text: 'Multi-step signup with no progress visibility caused candidates to abandon before completing their profiles.',
      },
      {
        icon: '📊',
        title: 'Dashboard overload',
        text: 'Information-dense dashboards prioritized data volume over actionable insight, slowing recruiters down.',
      },
      {
        icon: '🔍',
        title: 'Poor ATS clarity',
        text: 'Pipeline stages lacked visual hierarchy, making it hard to prioritize candidate review actions.',
      },
      {
        icon: '📱',
        title: 'Weak mobile experience',
        text: 'Broken layouts and inaccessible upload flows on mobile limited candidate reach significantly.',
      },
    ],
  },
  research: {
    heading: 'Understanding the problem space',
    body: 'Research combined competitive benchmarking with direct observation during platform development and ATS flow testing — giving access to real implementation feedback rather than theoretical assumptions.',
    metrics: [
      { val: '4', label: 'User types mapped across the full hiring lifecycle' },
      { val: '3', label: 'Competitor platforms benchmarked for workflow patterns' },
      { val: '6+', label: 'Core user flows designed and iteratively refined' },
    ],
  },
  uxStrategy: {
    heading: 'Designing for clarity, not comprehensiveness',
    body: 'The strategic direction focused on reducing cognitive load at every stage — progressive disclosure, clear CTA hierarchy, and modular dashboard architecture over information density. Each screen should answer one primary question before revealing secondary context.',
    flows: [
      {
        icon: '👤',
        title: 'Candidate signup & progressive onboarding',
        text: 'Multi-step onboarding broken into digestible sections with visible progress — reducing cognitive load and improving completion rates.',
      },
      {
        icon: '📄',
        title: 'Resume upload & profile completion',
        text: 'Clear upload states, validation feedback, and profile strength indicators guide candidates through completion without dead ends.',
      },
      {
        icon: '🔎',
        title: 'Job discovery & application flow',
        text: 'Simplified job search with contextual filters, minimal-click application, and transparent status tracking post-submission.',
      },
      {
        icon: '🏢',
        title: 'Recruiter dashboard & ATS pipeline',
        text: 'Modular dashboard with stage-based pipeline visualization and structured action hierarchy — designed around recruiter tasks, not data architecture.',
      },
      {
        icon: '✅',
        title: 'Employer hiring operations',
        text: 'Job posting, candidate shortlisting, and hiring team collaboration as a cohesive workflow, not a disconnected feature list.',
      },
    ],
  },
  evolution: {
    heading: 'Balancing ideal UX with real product constraints',
    body: [
      'The original onboarding was designed as a compact, UX-first architecture — minimal steps, smart defaults, and a tight progression toward profile completion. This was the ideal from a pure UX standpoint.',
      'As the platform evolved, the onboarding architecture expanded into a more flexible MVP structure to support backend scalability, internal operations, and practical engineering timelines.',
      'This is normal in professional product development. Navigating the tension between UX ideal and product reality is a core product designer skill — not a failure.',
    ],
    before: [
      'Compact, minimal onboarding flow',
      'Tight progression with smart defaults',
      'Maximum cognitive load reduction',
      'Pure UX-first prioritization',
    ],
    after: [
      'Flexible architecture for backend scalability',
      'Modular structure supporting future expansion',
      'Engineering practicality preserved',
      'Business workflow adaptability maintained',
    ],
    quote:
      'The best product designers are not the ones who protect their designs at all costs — they are the ones who understand when and how to intelligently adapt them. Balancing UX quality with technical feasibility is not a compromise. It is the actual job.',
  },
  outcomes: [
    { val: 'Clearer', label: 'Candidate onboarding with visible progress and progressive disclosure' },
    { val: 'Simpler', label: 'Recruiter navigation with modular dashboard and structured pipeline views' },
    { val: 'Scalable', label: 'Component system and interaction patterns built for platform growth' },
  ],
};
