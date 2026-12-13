import { resolvePortfolioAsset } from '../utils/assetLoader'

export const PROFILE_DATA = {
  name: 'Kannan Thangavel',
  rolePill: 'UI/UX Design · Product Design',
  logoSrc: resolvePortfolioAsset('kannan-logo.png'),
  portraitSrc: resolvePortfolioAsset('kannan-portrait.png'),
  letsTalkIllustrationSrc: null,
  hero: {
    headline: 'Designing digital experiences with clarity, purpose, and intent.',
    intro:
      "I'm Kannan Thangavel, a UI/UX Designer focused on transforming complex ideas into intuitive digital experiences. I combine user-centered thinking, business understanding, and visual design to create products that are practical, purposeful, and easy to use.",
    primaryCta: 'Explore My Work',
    secondaryCta: 'Download Resume',
  },
  statement: "I didn't start in design. I started in business.",
  statementSequence: [
    "I didn't start in design. I started in business.",
    'I spent years figuring out why people choose, hesitate, and leave.',
    "Those questions didn't stop. They led me to digital products.",
    'Why does this screen feel confusing? Why does that one feel right?',
    'I started designing answers.',
    'Today, I work where business logic meets interface clarity.',
    'Every screen I design has a reason to exist.',
    "That's not a philosophy. That's a practice.",
  ],
  philosophy: {
    headline: 'Good design starts with understanding the problem.',
    body: 'I believe effective design goes beyond appearance. It begins with understanding people, identifying friction, and making complex interactions easier to navigate. My approach brings together usability, visual clarity, and thoughtful product decisions.',
  },
  journeyIntro: {
    headline: 'My journey into design started with business.',
    body: 'My background in business and retail helped me understand customer behavior, communication, and real-world decision-making. Moving into UI/UX design gave me a way to combine those insights with creativity and technology.',
  },
  featuredSection: {
    eyebrow: 'Selected Work',
    headline: 'Selected work. Thoughtful solutions.',
    body: 'A collection of digital experiences, product interfaces, and creative projects shaped by research, problem-solving, and visual exploration.',
  },
  skillsSection: {
    eyebrow: 'Skills & Process',
    headline: 'Tools are part of the process. Thinking drives the outcome.',
  },
  bio: 'UI/UX and Product Designer based in Tamil Nadu, India. Coming from a Business Administration background (BBA, Periyar University, 2020) and retail customer-facing work, I bring real-world insight into how people compare, hesitate, and decide—turning complex requirements into clear, structured digital products.',
  currentRole: {
    label: 'Currently Working At',
    company: 'SAN Technovation Pvt Ltd.',
    title: 'UI/UX & Product Designer',
  },
  foundation: {
    label: 'Foundation',
    degree: 'B. Business Administration',
    institution: 'Periyar University · 2020',
  },
  designApproach: [
    {
      step: 'Empathize',
      description: 'Understand user behavior, goals, and real friction points.',
      color: '#F100CB',
    },
    {
      step: 'Define',
      description: 'Frame core usability problems and product priorities.',
      color: '#00BAE2',
    },
    {
      step: 'Ideate',
      description: 'Explore structured flows and clearer task pathways.',
      color: '#FF8709',
    },
    {
      step: 'Design',
      description: 'Craft clean interfaces with disciplined hierarchy.',
      color: '#A855F7',
    },
    {
      step: 'Test & Validate',
      description: 'Review interactions and refine clarity with teams.',
      color: '#0AE448',
    },
  ],
  tools: [
    { name: 'Figma', short: 'Fg', bg: '#1E1E1E', fg: '#FFFFFF', iconSrc: resolvePortfolioAsset('icons/figma.svg') },
    { name: 'Webflow', short: 'W', bg: '#146EF5', fg: '#FFFFFF', iconSrc: resolvePortfolioAsset('icons/webflow.svg') },
    { name: 'Miro', short: 'M', bg: '#FFD02F', fg: '#050038', iconSrc: resolvePortfolioAsset('icons/miro.svg') },
    { name: 'Adobe XD', short: 'Xd', bg: '#470137', fg: '#FF61F6', iconSrc: resolvePortfolioAsset('icons/xd.svg') },
    { name: 'Illustrator', short: 'Ai', bg: '#330000', fg: '#FF9A00', iconSrc: resolvePortfolioAsset('icons/ai.svg') },
    { name: 'Photoshop', short: 'Ps', bg: '#001E36', fg: '#31A8FF', iconSrc: resolvePortfolioAsset('icons/ps.svg') },
    { name: 'Framer', short: 'Fr', bg: '#111111', fg: '#FFFFFF', iconSrc: resolvePortfolioAsset('icons/framer.svg') },
    { name: 'Notion', short: 'N', bg: '#191919', fg: '#FFFFFF', iconSrc: resolvePortfolioAsset('icons/notion.svg') },
    { name: 'Claude', short: 'Cl', bg: '#D97757', fg: '#FFFFFF', iconSrc: resolvePortfolioAsset('icons/claude.svg') },
  ],
  letsTalk: {
    heading: "Let's Talk",
    lead: 'Have a meaningful problem to solve?',
    body: "I'm always interested in connecting with people who value thoughtful design, useful products, and meaningful digital experiences.",
    placeholder: 'Enter your Email',
    buttonLabel: 'Send',
  },
}
