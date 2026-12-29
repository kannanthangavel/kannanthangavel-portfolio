export const UX_TIPS = [
  {
    law: "Hick's Law",
    tip: 'Group choices cleanly: fewer initial options help users act without hesitation.',
  },
  {
    law: "Fitts's Law",
    tip: 'Primary actions need generous size and thumb-zone proximity to minimize reach error.',
  },
  {
    law: 'Progressive Disclosure',
    tip: 'Surface essential actions first; reveal advanced settings only when users request them.',
  },
  {
    law: 'WCAG AA Contrast',
    tip: 'Maintain at least 4.5:1 contrast for body copy so clarity never fails in bright light.',
  },
  {
    law: "Jakob's Law",
    tip: 'Reuse familiar navigation expectations so users spend mental energy on tasks, not learning UI.',
  },
  {
    law: "Miller's Law",
    tip: 'Chunk related form fields into small 3–5 item groups to ease cognitive working memory.',
  },
  {
    law: 'Doherty Threshold',
    tip: 'Respond to user input within 400ms so flows feel connected, immediate, and trustworthy.',
  },
  {
    law: 'Feedback Loops',
    tip: 'Confirm every critical hardware or form state explicitly so users never guess what happened.',
  },
]

export const UX_QUIZ_BANK = [
  {
    question: "Why does trimming initial sign-up fields reduce first-screen drop-off?",
    options: [
      { id: 'a', label: 'Progressive Disclosure reduces early effort', correct: true },
      { id: 'b', label: 'Hiding all navigation improves branding', correct: false },
    ],
    explanation:
      'Progressive Disclosure defers secondary fields until after users experience core product value.',
  },
  {
    question: "Which UX principle explains why placing mobile Stop/Start controls in the lower half speeds one-handed reach?",
    options: [
      { id: 'a', label: 'Von Restorff Isolation', correct: false },
      { id: 'b', label: "Fitts's Law (target size & distance)", correct: true },
    ],
    explanation:
      "Fitts's Law shows acquisition time drops when buttons are larger and closer to the natural thumb zone.",
  },
  {
    question: 'What minimum contrast ratio does WCAG AA specify for standard body text?',
    options: [
      { id: 'a', label: '4.5 : 1 contrast ratio', correct: true },
      { id: 'b', label: '1.8 : 1 contrast ratio', correct: false },
    ],
    explanation:
      'WCAG 2.1 Level AA requires at least 4.5:1 for normal text so copy stays legible on every screen.',
  },
  {
    question: 'Why does separating services into scannable categories help enterprise buyers decide faster?',
    options: [
      { id: 'a', label: "Hick's Law lowers decision paralysis", correct: true },
      { id: 'b', label: 'Auto-playing carousels boost comprehension', correct: false },
    ],
    explanation:
      "Hick's Law proves structured, fewer top-level paths lower comparison fatigue and speed selection.",
  },
]
