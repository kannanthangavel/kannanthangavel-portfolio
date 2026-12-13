import { resolvePortfolioAsset } from '../utils/assetLoader'

export const HOME_JOURNEY_TIMELINE = [
  {
    year: '2020',
    title: 'The Business Foundation',
    description:
      'Completed a Bachelor of Business Administration (BBA) at Periyar University. Learned how businesses structure offers, how buyers weigh choices, and why clear communication drives decisions.',
  },
  {
    year: '2023',
    title: 'Retail Sales & Team Leadership',
    description:
      'Worked on the floor in retail sales and team leadership roles. Watching real customers pause over unclear details and supporting teammates daily showed me how small friction points decide whether people stay or leave.',
  },
  {
    year: '2024',
    title: 'Stepping Into UI/UX Design',
    description:
      'Earned UI/UX Designer Certification at Fortune Innovatives. Translated years of customer observation into user research, information architecture, wireframing, and interface craft.',
  },
  {
    year: '2025',
    title: 'Product & Web Design in Practice',
    description:
      'Joined SAN Technovation Pvt Ltd as a UI/UX & Product Designer—partnering with engineers on corporate web redesigns, learning platforms, mobile IoT controls, and product concepts including CareerConnect Ai.',
  },
  {
    year: '2026',
    title: 'Systems Thinking & Brand Leadership',
    description:
      "Completed UX Design Fundamentals with IBM SkillsBuild and stepped into Design and Marketing Lead duties for WORLDCon'27 while strengthening design systems and UX writing practice.",
  },
]

export const CERTIFICATIONS_DATA = [
  {
    issuer: 'Fortune Innovatives',
    title: 'UI/UX Designer Certification',
    year: '2024',
    imageSrc: resolvePortfolioAsset('certificates/fortune-innovatives.png'),
  },
  {
    issuer: 'Accenture · FutureLearn',
    title: 'Digital Skills: User Experience',
    year: '2025',
    imageSrc: resolvePortfolioAsset('certificates/accenture-futurelearn.png'),
  },
  {
    issuer: 'IBM SkillsBuild',
    title: 'UX Design Fundamentals',
    year: '2026',
    imageSrc: resolvePortfolioAsset('certificates/ibm-skillsbuild.png'),
  },
]

export const ABOUT_STORY = {
  heroImageSrc: resolvePortfolioAsset('about-hero-backpose.png'),
  templeImageSrc: resolvePortfolioAsset('about-temple.png'),
  heroTitle: 'A little about me.',
  heroSubtitle: 'How business foundations, retail conversations, and product curiosity shaped my approach to UI/UX design.',
  sectionEyebrow: 'Background',
  sectionSubtitle: 'From customer conversations on the sales floor to structured digital interfaces.',
  greeting: "Hello, I'm",
  headlineName: 'Kannan Thangavel.',
  locationLabel: 'Perundurai, Erode · Tamil Nadu, India',
  paragraphs: [
    "I'm a UI/UX and Product Designer focused on making websites and digital workflows feel clearer, calmer, and easier to act on.",
    'Before working in Figma, I completed my BBA at Periyar University in 2020 and spent time in retail sales and client-facing roles. That experience taught me to read people closely—noticing where explanations fall short and turning those moments into simpler product decisions.',
  ],
}

export const ABOUT_RETAIL_BRIDGE = {
  eyebrow: 'Business & Retail Roots',
  headline: 'What retail sales and leadership taught me about usability.',
  body: 'On a busy retail floor, you quickly learn that customers rarely ask a second time if an answer feels vague. Supporting buyers and guiding teammates required listening first, organizing options honestly, and removing doubt step by step—habits I carry directly into user flows and interface design.',
  pillars: [
    {
      title: 'Listening Before Suggesting',
      note: 'Good sales and good UX start with the same skill: noticing where someone hesitates before proposing an answer.',
    },
    {
      title: 'Guiding Without Pressure',
      note: 'Ordering information clearly builds confidence faster than crowding every detail onto one screen.',
    },
    {
      title: 'Writing in Plain English',
      note: 'Direct labels and honest guidance remove friction far better than technical jargon.',
    },
  ],
}

export const ABOUT_EDUCATION_CARDS = [
  {
    institution: 'Periyar University',
    badge: 'Degree',
    program: 'Bachelor of Business Administration (BBA)',
    year: 'Graduated 2020',
  },
  {
    institution: 'Fortune Innovatives',
    badge: 'Certification',
    program: 'UI/UX Designer Certification',
    year: 'Completed 2024',
  },
  {
    institution: 'IBM SkillsBuild',
    badge: 'Certification',
    program: 'UX Design Fundamentals',
    year: 'Completed 2026',
  },
]

export const ABOUT_EXPERIENCE_CARDS = [
  {
    company: 'SAN Technovation Pvt Ltd.',
    role: 'UI/UX & Product Designer',
    period: '2025 – Present',
    badge: 'Current Role',
    accentColor: '#00BAE2',
    summary:
      'Designing responsive web experiences, structured service architectures, learning platform pages, and IoT interface concepts in close coordination with engineering teams.',
    tags: ['UI/UX Design', 'Corporate Web Redesign', 'Product Flows', 'Responsive Systems'],
  },
  {
    company: "WORLDCon'27 — International Summit on Advanced Coloproctology",
    role: 'Design and Marketing Lead',
    period: '2026 – 2027 (Event: March 18–21, 2027)',
    badge: 'Event Lead',
    accentColor: '#0AE448',
    summary:
      "Shaping event visual direction, website collaboration, delegate registration pathways, and multi-channel promotional materials for the summit at NIMHANS Convention Centre, Bengaluru.",
    tags: ['Event Branding', 'Website Direction', 'Registration UX', 'Digital Marketing'],
  },
  {
    company: 'Retail Sales & Team Operations',
    role: 'Retail Sales & Leadership',
    period: '2023',
    badge: 'Foundation',
    accentColor: '#FF8709',
    summary:
      'Handled direct customer consultations, sales workflows, and floor team coordination—building practical empathy for how real people evaluate information and make decisions.',
    tags: ['Customer Understanding', 'Team Leadership', 'Communication Clarity'],
  },
]

export const ABOUT_TIMELINE_MILESTONES = [
  {
    year: '2020',
    eyebrow: 'Academic Grounding',
    title: 'BBA — Periyar University',
    description:
      'Studied business operations, organizational principles, and consumer behavior.',
  },
  {
    year: '2023',
    eyebrow: 'Customer Reality',
    title: 'Retail Sales & Leadership Experience',
    description:
      'Learned firsthand what slows people down when comparing options and why trust starts with clear communication.',
  },
  {
    year: '2024',
    eyebrow: 'Formal Training',
    title: 'UI/UX Designer Certification — Fortune Innovatives',
    description:
      'Built core foundations in user flows, wireframing, visual hierarchy, and interface design in Figma.',
  },
  {
    year: 'July 2025',
    eyebrow: 'Applied Practice',
    title: 'UI/UX Designer — SAN Technovation',
    description:
      'Joined SAN Technovation as a UI/UX Designer, working across corporate websites, industrial service portals, LMS pages, IoT mobile controls, and CareerConnect Ai.',
  },
  {
    year: '2026',
    eyebrow: 'Systems & Brand Scope',
    title: "Product Design & WORLDCon'27 Lead",
    description:
      "Completed UX Design Fundamentals via IBM SkillsBuild and continued product design alongside Design and Marketing Lead work for WORLDCon'27 in Bengaluru.",
  },
]

export const DESIGN_PRINCIPLES = [
  {
    number: '01',
    title: 'Clarity over complexity.',
    description:
      'People come to digital products to finish a job or answer a question—never to decode unnecessary visual noise.',
  },
  {
    number: '02',
    title: 'Function before decoration.',
    description:
      'If information architecture and task sequence are confusing, surface polish alone cannot fix usability.',
  },
  {
    number: '03',
    title: 'Consistency builds trust.',
    description:
      'Predictable spacing, hierarchy, and clear language reduce hesitation across every screen and state.',
  },
  {
    number: '04',
    title: 'Every interaction should have a purpose.',
    description:
      'From microcopy to motion timing and developer handoff, every choice should serve user understanding.',
  },
]
