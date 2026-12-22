export const APP_CONFIG = {
  name: 'Vidhya Thrive',
  tagline: 'Clarity-driven JEE & NEET preparation',
  description:
    'A focused learning platform helping JEE and NEET aspirants build deep conceptual clarity, consistent practice habits, and calm exam readiness.',
  contactEmail: 'hello@vidhyathrive.in',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/#features' },
  { label: 'About', to: '/#about' },
  { label: 'Get Started', to: '/#get-started' },
];

export const EXAM_TRACKS = {
  jee: {
    id: 'jee',
    label: 'JEE Main & Advanced',
    shortLabel: 'JEE',
    badge: 'Engineering Track',
    accent: 'brand',
    summary:
      'Build problem-solving depth across Physics, Chemistry, and Maths with multi-concept drills and structured revision.',
    subjects: [
      {
        name: 'Physics',
        focus: 'Mechanics, Electromagnetism, Optics & Modern Physics',
      },
      {
        name: 'Chemistry',
        focus: 'Physical, Organic Mechanisms & Inorganic NCERT Mastery',
      },
      {
        name: 'Maths',
        focus: 'Calculus, Coordinate Geometry, Algebra & Vectors',
      },
    ],
    milestones: ['Concept Notes', 'Daily DPPs', 'PYQ Patterns', 'Mock Reviews'],
  },
  neet: {
    id: 'neet',
    label: 'NEET UG',
    shortLabel: 'NEET',
    badge: 'Medical Track',
    accent: 'growth',
    summary:
      'Master NCERT line-by-line recall and high-accuracy MCQ execution across Physics, Chemistry, and Biology.',
    subjects: [
      {
        name: 'Physics',
        focus: 'Concept-first numericals for speed and error reduction',
      },
      {
        name: 'Chemistry',
        focus: 'NCERT Inorganic, Organic Reactions & Physical Numericals',
      },
      {
        name: 'Biology',
        focus: 'Botany & Zoology with NCERT diagrams and assertion drills',
      },
    ],
    milestones: ['NCERT Maps', 'Daily MCQs', 'Error Logs', 'Full Tests'],
  },
};

export const FEATURES = [
  {
    id: 'concept-clarity',
    icon: 'book',
    title: 'Structured Concept Modules',
    description:
      'Topic-by-topic lessons designed around NCERT foundations and advanced exam patterns so nothing feels rushed or fragmented.',
    accent: 'brand',
    status: 'Coming soon',
  },
  {
    id: 'daily-practice',
    icon: 'target',
    title: 'Focused Practice Workflows',
    description:
      'Graduated problem sets that move from core recall to exam-level application, keeping daily consistency effortless.',
    accent: 'accent',
    status: 'Coming soon',
  },
  {
    id: 'revision-loops',
    icon: 'repeat',
    title: 'Smart Revision Cycles',
    description:
      'Built-in review checkpoints help students revisit weak chapters before forgetting sets in across Class 11 and 12 syllabi.',
    accent: 'growth',
    status: 'Coming soon',
  },
  {
    id: 'error-tracking',
    icon: 'chart',
    title: 'Insightful Mistake Analysis',
    description:
      'Separate conceptual gaps from calculation slips and time pressure so every practice session yields measurable improvement.',
    accent: 'brand',
    status: 'Coming soon',
  },
  {
    id: 'balanced-tracks',
    icon: 'compass',
    title: 'Dedicated JEE & NEET Tracks',
    description:
      'Tailored subject emphasis for engineering and medical aspirants without forcing both exams into the same generic routine.',
    accent: 'growth',
    status: 'Coming soon',
  },
  {
    id: 'calm-interface',
    icon: 'sparkles',
    title: 'Distraction-Free Experience',
    description:
      'A fast, clean interface crafted for long study hours on desktop, tablet, and mobile—no clutter or noisy pop-ups.',
    accent: 'accent',
  },
];

export const ABOUT_PILLARS = [
  {
    id: 'clarity',
    title: 'Clarity before speed',
    description:
      'Strong fundamentals make difficult questions feel familiar. We prioritize understanding why a method works before optimizing time.',
  },
  {
    id: 'consistency',
    title: 'Consistency over cramming',
    description:
      'Sustainable daily progress beats marathon burnout. Every workflow is structured to fit naturally around school and coaching schedules.',
  },
  {
    id: 'transparency',
    title: 'Honest readiness signals',
    description:
      'Students deserve clear feedback on what is mastered and what needs another pass—not inflated scores or vague encouragement.',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Platform',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Features', to: '/#features' },
      { label: 'About', to: '/#about' },
      { label: 'Get Started', to: '/#get-started' },
    ],
  },
  {
    heading: 'Exam Tracks',
    links: [
      { label: 'JEE Main & Advanced', to: '/#hero', track: 'jee' },
      { label: 'NEET UG', to: '/#hero', track: 'neet' },
      { label: 'Class 11 Foundation', to: '/#about' },
      { label: 'Class 12 & Droppers', to: '/#about' },
    ],
  },
];
