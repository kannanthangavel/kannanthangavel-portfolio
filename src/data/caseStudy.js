import { resolvePortfolioAsset } from '../utils/assetLoader'

export const CAREERCONNECT_CASE_STUDY = {
  breadcrumbParent: 'Projects',
  breadcrumbCurrent: 'CareerConnect Ai',
  eyebrow: 'Job Portal · Product Design',
  title: 'CareerConnect Ai',
  overview:
    'CareerConnect Ai is a job portal concept focused on experienced professionals and core engineering & technology industries—including Mechanical, IT, Embedded, and Electrical roles. My work focused on simplifying candidate onboarding, structuring job discovery, and clarifying employer dashboard workflows.',
  tags: ['UX Audit', 'Job Portal UX', 'UX Writing', 'Candidate & Employer Flows'],
  heroImageSrc: resolvePortfolioAsset('projects/careerconnect-ai.png'),
  metadata: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Product', value: 'CareerConnect Ai (Concept & UI)' },
    { label: 'Target Sectors', value: 'Mechanical, IT, Embedded, Electrical' },
    { label: 'Timeline', value: 'July – Aug 2025' },
    { label: 'Status', value: 'Designed UI Concept · Awaiting Build' },
  ],
  disclaimer:
    'Note on Scope: CareerConnect Ai is the product name. All screens, dashboards, and onboarding improvements shown here represent designed product concepts and UX specifications awaiting engineering implementation—no unverified live AI behavior or production metrics are claimed.',
  challenge: {
    number: '01',
    title: 'The Challenge',
    headline: 'Too many questions before proving value.',
    body: 'Experienced candidates across Mechanical, Embedded, Electrical, and IT backgrounds often abandoned dense multi-field registration screens before ever reaching relevant core-industry job listings. At the same time, recruiters needed structured applicant status tracking without wading through cluttered tables.',
    imageSrc: resolvePortfolioAsset('case-study/challenge-tablet.png'),
  },
  goal: {
    number: '02',
    title: 'My Goal',
    headline: 'Reduce friction while keeping job discovery and screening structured.',
    body: 'Separate initial account entry from detailed domain profiling so candidates reach personalized job picks quickly, while giving employers a calm dashboard to track active posts, shortlisted candidates, interviews, and onboarding status.',
    imageSrc: resolvePortfolioAsset('case-study/goal-visual.png'),
  },
  process: {
    number: '03',
    title: 'Process',
    headline: 'Understanding candidate and employer journeys before redesigning screens.',
    steps: [
      {
        title: 'UX Audit',
        description: 'Reviewed early registration and job search steps to pinpoint friction and cognitive overload.',
        bg: '#D9FF26',
        text: '#191919',
      },
      {
        title: 'Journey Analysis',
        description: 'Mapped both experienced candidate job discovery and employer applicant-review journeys.',
        bg: '#16C4FF',
        text: '#0E100F',
      },
      {
        title: 'Flow Restructuring',
        description: 'Split essential account entry from progressive skill & domain profile completion.',
        bg: '#0AE448',
        text: '#0E100F',
      },
      {
        title: 'UX Writing',
        description: 'Rewrote form prompts and status labels into concise, direct language.',
        bg: '#EAB308',
        text: '#191919',
      },
      {
        title: 'Developer Details',
        description: 'Documented responsive grids, states, and component specs for engineering handoff.',
        bg: '#B833FF',
        text: '#FFFCE1',
      },
    ],
  },
  improvements: {
    number: '04',
    title: 'Key Design Decisions',
    items: [
      {
        title: 'Streamlined Entry for Experienced Professionals',
        description:
          'Reduced initial sign-up to core essentials so engineers and specialists can explore relevant roles before filling lengthy histories.',
      },
      {
        title: 'Structured Core-Industry Job Discovery',
        description:
          'Designed scannable job pick cards displaying role title, company, location, compensation range, and domain skill tags at a glance.',
      },
      {
        title: 'Employer Pipeline Dashboard Clarity',
        description:
          'Organized recruiter overview cards (Active Job Posts, New Applicants, Shortlisted, Invited) alongside clear application status bars.',
      },
      {
        title: 'Human-Centered UX Writing',
        description:
          'Replaced vague technical prompts with plain guidance clarifying why domain and experience details improve job relevance.',
      },
    ],
  },
  beforeAfter: {
    number: '05',
    title: 'Before vs After',
    summaryPair: {
      beforeTitle: 'Before (Audit Findings)',
      beforePoints: [
        'Long upfront registration form',
        'Too many mandatory fields before job discovery',
        'Text-heavy labels & unclear guidance',
        'Higher cognitive load',
        'Abrupt post-signup transition',
      ],
      afterTitle: 'After (Designed Concept)',
      afterPoints: [
        'Short and focused entry flow',
        'Clearer visual hierarchy for job cards',
        'Plain, helpful UX writing',
        'Progressive profile completion inside portal',
        'Structured candidate & recruiter dashboards',
      ],
    },
    screenPairs: [
      { label: 'Registration Entry', beforeSrc: resolvePortfolioAsset('case-study/before-1.png'), afterSrc: resolvePortfolioAsset('case-study/after-1.png') },
      { label: 'Core-Domain Profile Step', beforeSrc: resolvePortfolioAsset('case-study/before-2.png'), afterSrc: resolvePortfolioAsset('case-study/after-2.png') },
      { label: 'Job Discovery & Picks', beforeSrc: resolvePortfolioAsset('case-study/before-3.png'), afterSrc: resolvePortfolioAsset('case-study/after-3.png') },
      { label: 'Employer Dashboard View', beforeSrc: resolvePortfolioAsset('case-study/before-4.png'), afterSrc: resolvePortfolioAsset('case-study/after-4.png') },
    ],
  },
  expectedImpact: {
    number: '06',
    title: 'Design Intent (Awaiting Implementation)',
    note: 'Once built and validated with users, these structural changes are designed to support:',
    tracks: [
      { left: 'Lower upfront registration friction', right: 'Faster path to core-industry job search' },
      { left: 'Clearer applicant status visibility', right: 'More structured employer screening workflows' },
    ],
  },
  learnings: {
    number: '07',
    title: 'What I Learned',
    items: [
      {
        title: 'Removing unnecessary steps often helps more than adding UI widgets.',
        description:
          'Respecting an experienced candidate’s time upfront improved flow clarity without sacrificing profile depth later.',
      },
      {
        title: 'Domain specificity matters in job portals.',
        description:
          'Mechanical, Embedded, Electrical, and IT roles each rely on clear skill tags, compensation transparency, and crisp role metadata.',
      },
      {
        title: 'Words and hierarchy work together.',
        description:
          'Thoughtful microcopy paired with clean card spacing makes both candidate job discovery and employer dashboards calmer to scan.',
      },
    ],
  },
  reflection: {
    number: '08',
    title: 'Final Reflection',
    body: 'Designing CareerConnect Ai clarified how critical the opening experience is for both sides of a hiring marketplace. Structuring the candidate onboarding around progressive disclosure and aligning the employer dashboard around clear pipeline states produced a practical, build-ready concept.',
    pills: [
      'UX Audit',
      'Journey Analysis',
      'Job Discovery UX',
      'UX Writing',
      'Dashboard Design',
      'Developer Handoff',
    ],
  },
}
