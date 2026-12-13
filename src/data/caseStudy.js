import { resolvePortfolioAsset } from '../utils/assetLoader'

export const CAREERCONNECT_CASE_STUDY = {
  breadcrumbParent: 'Projects',
  breadcrumbCurrent: 'CareerConnect Ai',
  eyebrow: 'Product Design · Job Portal Concept',
  title: 'CareerConnect Ai',
  overview:
    'CareerConnect Ai is a job portal concept designed for experienced professionals across Mechanical, IT, Embedded, and Electrical engineering. My role focused on turning an overwhelming multi-step entry flow into an approachable candidate journey alongside a structured recruiter dashboard.',
  tags: ['UX Audit', 'User Flows', 'UX Writing', 'Candidate & Employer UI'],
  heroImageSrc: resolvePortfolioAsset('projects/careerconnect-ai.png'),
  metadata: [
    { label: 'Role', value: 'Product Designer' },
    { label: 'Product', value: 'CareerConnect Ai (Concept UI)' },
    { label: 'Industries', value: 'Mechanical, IT, Embedded, Electrical' },
    { label: 'Timeline', value: 'July – Aug 2025' },
    { label: 'Scope', value: 'UX Audit, Flows & Screen UI' },
  ],
  disclaimer:
    'Note on Product Name & Scope: "Ai" is part of the CareerConnect Ai product name only—no automated or AI-powered functionality is implemented or claimed here. All screens reflect designed UI concepts and UX workflows prepared for engineering collaboration.',
  challenge: {
    number: '01',
    title: 'Product Background & Design Challenge',
    headline: 'Candidates faced a wall of questions before seeing a single relevant role.',
    body: 'Specialists in Mechanical, Embedded, Electrical, and IT roles often switch tabs the moment a job portal asks for ten minutes of form entry upfront. Meanwhile, recruiters on the other side of CareerConnect Ai needed a calm dashboard to track active openings, applicants, shortlisted talent, and interviews without scanning dense spreadsheets.',
    imageSrc: resolvePortfolioAsset('case-study/challenge-tablet.png'),
  },
  goal: {
    number: '02',
    title: 'Design Objectives & Role',
    headline: 'Separate essential sign-up from domain profiling so value appears early.',
    body: 'As Product Designer, I audited the initial flows, mapped candidate and employer tasks side by side, rewrote confusing field prompts, and designed progressive profile steps so job seekers explore matched domain roles sooner while recruiters retain structured applicant data.',
    imageSrc: resolvePortfolioAsset('case-study/goal-visual.png'),
  },
  process: {
    number: '03',
    title: 'Design Process',
    headline: 'Solving flow order and wording problems before styling final components.',
    steps: [
      {
        title: 'UX Audit',
        description: 'Flagged high-friction fields, duplicate inputs, and vague labels in the opening sequence.',
        bg: '#D9FF26',
        text: '#191919',
      },
      {
        title: 'Flow Mapping',
        description: 'Aligned experienced candidate job discovery alongside employer applicant review tasks.',
        bg: '#16C4FF',
        text: '#0E100F',
      },
      {
        title: 'Progressive Entry',
        description: 'Separated quick account setup from deeper Mechanical, IT, Embedded, and Electrical skills.',
        bg: '#0AE448',
        text: '#0E100F',
      },
      {
        title: 'UX Writing',
        description: 'Replaced vague prompts with conversational labels explaining why each detail helps.',
        bg: '#EAB308',
        text: '#191919',
      },
      {
        title: 'UI & Handoff',
        description: 'Defined clean spacing tokens, card states, and layout notes ready for developers.',
        bg: '#B833FF',
        text: '#FFFCE1',
      },
    ],
  },
  improvements: {
    number: '04',
    title: 'User Flows & Interface Decisions',
    items: [
      {
        title: 'Shortened First-Run Onboarding',
        description:
          'Trimmed initial registration down to core account credentials so experienced professionals enter the portal with minimal friction.',
      },
      {
        title: 'Domain-Specific Role Cards',
        description:
          'Highlighted engineering discipline tags, years of experience, compensation bands, and location clearly on every job card.',
      },
      {
        title: 'Calm Recruiter Pipeline Overview',
        description:
          'Structured active posts, newly received applicants, shortlisted profiles, and interview invites into four scannable summary blocks.',
      },
      {
        title: 'Plain-Language Microcopy',
        description:
          'Added reassuring hints under optional inputs so users know what is mandatory right now versus helpful later.',
      },
    ],
  },
  beforeAfter: {
    number: '05',
    title: 'Key Screens: Before vs. After',
    summaryPair: {
      beforeTitle: 'Before · Initial Structure',
      beforePoints: [
        'Long registration screen before job preview',
        'Unclear distinction between required and optional inputs',
        'Heavy form labels slowing visual scanning',
        'No clear progression cue inside multi-step entry',
        'Abrupt landing screen after sign-up',
      ],
      afterTitle: 'After · Redesigned Flows',
      afterPoints: [
        'Focused account creation followed by role discovery',
        'Progressive profile enrichment inside the portal',
        'Clear core-industry filters for Mechanical, IT, Embedded & Electrical',
        'Readable microcopy explaining how profile details are used',
        'Dedicated candidate picks and employer status views',
      ],
    },
    screenPairs: [
      { label: 'Registration Entry', beforeSrc: resolvePortfolioAsset('case-study/before-1.png'), afterSrc: resolvePortfolioAsset('case-study/after-1.png') },
      { label: 'Core-Industry Profile', beforeSrc: resolvePortfolioAsset('case-study/before-2.png'), afterSrc: resolvePortfolioAsset('case-study/after-2.png') },
      { label: 'Job Discovery & Filters', beforeSrc: resolvePortfolioAsset('case-study/before-3.png'), afterSrc: resolvePortfolioAsset('case-study/after-3.png') },
      { label: 'Employer Pipeline View', beforeSrc: resolvePortfolioAsset('case-study/before-4.png'), afterSrc: resolvePortfolioAsset('case-study/after-4.png') },
    ],
  },
  expectedImpact: {
    number: '06',
    title: 'Intended UX Outcomes',
    note: 'Prepared for engineering build and usability validation; these structural decisions target:',
    tracks: [
      { left: 'Lower first-screen abandonment', right: 'Faster access to core engineering openings' },
      { left: 'Clearer applicant status hierarchy', right: 'Simpler recruiter shortlisting workflows' },
    ],
  },
  learnings: {
    number: '07',
    title: 'Design Learnings',
    items: [
      {
        title: 'Sequence shapes trust more than decoration.',
        description:
          'Asking only for essential details first respects a busy professional’s time and earns willingness to complete deeper profile steps.',
      },
      {
        title: 'Core engineering hiring speaks a specific language.',
        description:
          'Mechanical, Embedded, Electrical, and IT roles each benefit from crisp skill pills and transparent role parameters.',
      },
      {
        title: 'UX writing is half of form usability.',
        description:
          'Rewriting three-word helper lines prevented more confusion than adding extra tooltips or icons.',
      },
    ],
  },
  reflection: {
    number: '08',
    title: 'Closing Reflection',
    body: 'Working through CareerConnect Ai reinforced that enterprise hiring tools do not need visual complexity to feel capable. Grouping flows around what job seekers and recruiters actually want to decide next turned dense data into calm, usable screens.',
    pills: [
      'UX Audit',
      'Journey Mapping',
      'Progressive Onboarding',
      'UX Writing',
      'Dashboard Structure',
      'Developer Handoff',
    ],
  },
}
