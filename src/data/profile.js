import { resolvePortfolioAsset } from '../utils/assetLoader'

export const PROFILE_DATA = {
  name: 'Kannan Thangavel',
  rolePill: 'UI/UX Designer · Product Designer',
  logoSrc: resolvePortfolioAsset('kannan-logo.png'),
  portraitSrc: resolvePortfolioAsset('kannan-portrait.png'),
  hero: {
    headline: 'Design shaped by how real people actually decide.',
    intro:
      "I'm Kannan Thangavel, a UI/UX & Product Designer simplifying hiring platforms, enterprise web architecture, and connected tools—bridging real business and customer insight with structured digital execution.",
    primaryCta: 'Explore Case Studies',
    secondaryCta: 'Download Resume',
    scrollLabel: 'Scroll to explore',
  },
  statement: "I didn't start in design. I started in business.",
  statementSequence: [
    "I didn't start in design. I started in business.",
    'For years, I watched why people choose, hesitate, and walk away.',
    'Those questions followed me straight into digital products.',
    'Why does one screen feel confusing while another earns immediate trust?',
    'I began designing clearer answers.',
    'Today, I work where business logic meets interface structure.',
    'Every screen I design carries a clear reason to exist.',
    'That is not a slogan. It is how I practice design.',
  ],
  philosophy: {
    eyebrow: 'Design Philosophy',
    headline: 'Good design starts by understanding the person holding the screen.',
    body: 'Visual polish only works when the underlying structure respects how people think. I start by finding where choices stall, simplifying unnecessary steps, and aligning user needs with clear business goals so every product feels deliberate and straightforward.',
  },
  journeyIntro: {
    eyebrow: 'From Business to Product Design',
    headline: 'How business and retail experience shaped my transition to UI/UX.',
    body: 'Working directly with buyers in business and retail sales taught me to spot hesitation quickly, simplify choices in plain language, and earn trust before asking for action. Moving into UI/UX design gave me the tools to turn those instincts into structured interfaces.',
  },
  featuredSection: {
    eyebrow: 'Selected Work',
    headline: 'Focused work built around real product problems.',
    body: 'From simplifying hiring workflows in CareerConnect Ai to restructuring SAN Technovation online and leading digital direction for WORLDCon\'27, each project pairs clear structure with practical execution.',
  },
  skillsSection: {
    eyebrow: 'Expertise & Tools',
    headline: 'Thinking sets the direction. Tools bring it to life.',
  },
  bio: 'UI/UX and Product Designer based in Tamil Nadu, India. Starting with a BBA from Periyar University and hands-on retail sales leadership, I bring practical customer insight into web interfaces, core-industry workflows, and brand systems built for clarity.',
  currentRole: {
    label: 'Current Role',
    company: 'SAN Technovation Pvt Ltd.',
    title: 'UI/UX & Product Designer',
  },
  foundation: {
    label: 'Academic Foundation',
    degree: 'Bachelor of Business Administration (BBA)',
    institution: 'Periyar University · 2020',
  },
  designApproach: [
    {
      step: 'Empathize',
      description: 'Listen to user questions, friction points, and decision habits.',
      color: '#F100CB',
    },
    {
      step: 'Define',
      description: 'Isolate the core usability gap and align around project goals.',
      color: '#00BAE2',
    },
    {
      step: 'Ideate',
      description: 'Map cleaner task flows and lower-effort pathways.',
      color: '#FF8709',
    },
    {
      step: 'Design',
      description: 'Build balanced interfaces grounded in visual hierarchy.',
      color: '#A855F7',
    },
    {
      step: 'Validate',
      description: 'Review interactions closely with users and engineers.',
      color: '#0AE448',
    },
  ],
  tools: [
    { name: 'Figma', short: 'Fg', role: 'Interface & Systems', bg: '#1E1E1E', fg: '#FFFFFF', iconSrc: resolvePortfolioAsset('icons/figma.svg') },
    { name: 'FigJam', short: 'Fj', role: 'Flows & Workshops', bg: '#A259FF', fg: '#FFFFFF', iconSrc: resolvePortfolioAsset('icons/figjam.svg') },
    { name: 'Adobe XD', short: 'Xd', role: 'Screen Prototyping', bg: '#470137', fg: '#FF61F6', iconSrc: resolvePortfolioAsset('icons/xd.svg') },
    { name: 'Adobe Photoshop', short: 'Ps', role: 'Visual Mockups', bg: '#001E36', fg: '#31A8FF', iconSrc: resolvePortfolioAsset('icons/ps.svg') },
    { name: 'Adobe Illustrator', short: 'Ai', role: 'Brand & Vectors', bg: '#330000', fg: '#FF9A00', iconSrc: resolvePortfolioAsset('icons/ai.svg') },
    { name: 'Notion', short: 'N', role: 'Research & Specs', bg: '#191919', fg: '#FFFFFF', iconSrc: resolvePortfolioAsset('icons/notion.svg') },
  ],
  letsTalk: {
    heading: 'Have a problem worth solving?',
    lead: "Let's create something meaningful together.",
    body: "Whether you're hiring a UI/UX Designer for your product team or scoping a clearer website or interface collaboration, reach out directly.",
    placeholder: 'you@company.com',
    buttonLabel: 'Send Message',
  },
}
